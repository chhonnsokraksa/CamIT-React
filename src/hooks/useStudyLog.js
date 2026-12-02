import { useCallback, useEffect, useState } from 'react'

const KEY = 'camitlibrary-study-log'
const fmt = (d) => d.toLocaleDateString('en-CA')

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY))
    return { days: raw?.days || {}, sessions: raw?.sessions || {}, goal: raw?.goal || 60 }
  } catch {
    return { days: {}, sessions: {}, goal: 60 }
  }
}

export function useStudyLog() {
  const [log, setLog] = useState(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(log))
    } catch {
      /* storage can be unavailable */
    }
  }, [log])

  const addMinutes = useCallback((minutes, session = false) => {
    const day = fmt(new Date())
    setLog((l) => ({
      ...l,
      days: { ...l.days, [day]: (l.days[day] || 0) + minutes },
      sessions: session ? { ...l.sessions, [day]: (l.sessions[day] || 0) + 1 } : l.sessions,
    }))
  }, [])

  const setGoal = useCallback((goal) => setLog((l) => ({ ...l, goal })), [])
  const resetToday = useCallback(() => {
    const day = fmt(new Date())
    setLog((l) => ({
      ...l,
      days: { ...l.days, [day]: 0 },
      sessions: { ...l.sessions, [day]: 0 },
    }))
  }, [])

  const today = fmt(new Date())
  const minutesToday = log.days[today] || 0
  const sessionsToday = log.sessions[today] || 0

  let streak = 0
  const cursor = new Date()
  if (!(log.days[fmt(cursor)] > 0)) cursor.setDate(cursor.getDate() - 1)
  while (log.days[fmt(cursor)] > 0) {
    streak += 1
    cursor.setDate(cursor.getDate() - 1)
  }

  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (6 - i))
    return {
      key: fmt(d),
      label: d.toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 2),
      done: log.days[fmt(d)] > 0,
    }
  })

  return { goal: log.goal, minutesToday, sessionsToday, streak, last7, addMinutes, setGoal, resetToday }
}
