const GOALS = [30, 60, 90, 120]

export default function StudyStreak({ log }) {
  const { goal, minutesToday, streak, last7, setGoal, addMinutes, resetToday } = log
  const pct = Math.min(100, Math.round((minutesToday / goal) * 100))

  return (
    <div className="tool-card">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h5 className="mb-0">
          <i className="bi bi-fire text-accent-pink me-2"></i>Study streak
        </h5>
        <span className="streak-count">
          {streak} {streak === 1 ? 'day' : 'days'}
        </span>
      </div>

      <div className="d-flex justify-content-between mb-3">
        {last7.map((d) => (
          <div className="text-center" key={d.key}>
            <div className={`streak-dot${d.done ? ' done' : ''}`}>
              {d.done && <i className="bi bi-check-lg"></i>}
            </div>
            <div className="small text-muted mt-1">{d.label}</div>
          </div>
        ))}
      </div>

      <div className="d-flex justify-content-between align-items-center small mb-1">
        <span>
          Daily goal: <strong>{minutesToday}</strong> / {goal} min
        </span>
        <select
          className="form-select form-select-sm goal-select"
          value={goal}
          onChange={(e) => setGoal(Number(e.target.value))}
          aria-label="Daily goal in minutes"
        >
          {GOALS.map((g) => (
            <option key={g} value={g}>
              {g} min
            </option>
          ))}
        </select>
      </div>
      <div className="progress" role="progressbar" aria-valuenow={pct} aria-valuemin="0" aria-valuemax="100">
        <div className="progress-bar" style={{ width: `${pct}%` }}></div>
      </div>
      {pct >= 100 && <p className="small text-success mt-2 mb-0">Goal reached today. Great work!</p>}

      <div className="d-flex gap-2 mt-3">
        <button className="btn btn-sm btn-outline-primary rounded-pill" onClick={() => addMinutes(15)}>
          <i className="bi bi-plus-lg me-1"></i>Log 15 min
        </button>
        <button className="btn btn-sm btn-outline-secondary rounded-pill" onClick={resetToday}>
          Reset today
        </button>
      </div>
    </div>
  )
}
