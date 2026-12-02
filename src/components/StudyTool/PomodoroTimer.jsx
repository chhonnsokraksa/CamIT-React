import { useEffect, useRef, useState } from "react";
import { beep } from "../../utils/sound";

const MODES = {
  focus: { label: "Focus", min: 25 },
  short: { label: "Short break", min: 5 },
  long: { label: "Long break", min: 15 },
};

const RADIUS = 96;
const CIRC = 2 * Math.PI * RADIUS;

export default function PomodoroTimer({ sessionsToday, onFocusComplete }) {
  const [mode, setMode] = useState("focus");
  const [remaining, setRemaining] = useState(MODES.focus.min * 60);
  const [running, setRunning] = useState(false);
  const [cycle, setCycle] = useState(0);
  const endRef = useRef(0);

  const total = MODES[mode].min * 60;
  const mm = String(Math.floor(remaining / 60)).padStart(2, "0");
  const ss = String(remaining % 60).padStart(2, "0");

  const goTo = (next) => {
    setMode(next);
    setRemaining(MODES[next].min * 60);
    setRunning(false);
  };

  useEffect(() => {
    if (!running) return undefined;
    endRef.current = Date.now() + remaining * 1000;
    const id = setInterval(() => {
      const left = Math.max(
        0,
        Math.round((endRef.current - Date.now()) / 1000),
      );
      setRemaining(left);
      if (left === 0) {
        clearInterval(id);
        beep();
        if (mode === "focus") {
          onFocusComplete(MODES.focus.min);
          const done = cycle + 1;
          setCycle(done);
          goTo(done % 4 === 0 ? "long" : "short");
        } else {
          goTo("focus");
        }
      }
    }, 250);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks
  }, [running]);

  useEffect(() => {
    if (!running) return undefined;
    const original = document.title;
    document.title = `${mm}:${ss} · ${MODES[mode].label}`;
    return () => {
      document.title = original;
    };
  }, [running, mm, ss, mode]);

  return (
    <div className="tool-card h-100">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h5 className="mb-0">
          <i className="bi bi-stopwatch-fill text-primary me-2"></i>Pomodoro
          timer
        </h5>
        <span className="small text-muted">
          {sessionsToday} focus sessions today
        </span>
      </div>

      <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
        {Object.entries(MODES).map(([key, m]) => (
          <button
            key={key}
            className={`btn btn-filter${mode === key ? " active" : ""}`}
            onClick={() => goTo(key)}
          >
            {m.label} · {m.min}m
          </button>
        ))}
      </div>

      <div className="timer-ring mx-auto">
        <svg
          viewBox="0 0 220 220"
          width="100%"
          role="img"
          aria-label={`${mm}:${ss} remaining`}
        >
          <circle
            cx="110"
            cy="110"
            r={RADIUS}
            className="ring-track"
          />
          <circle
            cx="110"
            cy="110"
            r={RADIUS}
            className={`ring-progress${mode === "focus" ? "" : " is-break"}`}
            strokeDasharray={CIRC}
            strokeDashoffset={CIRC * (1 - remaining / total)}
            transform="rotate(-90 110 110)"
          />
        </svg>
        <div className="timer-readout">
          <div className="timer-time">
            {mm}:{ss}
          </div>
          <div className="small text-muted">{MODES[mode].label}</div>
        </div>
      </div>

      <div className="d-flex justify-content-center gap-2 mt-4">
        <button
          className="btn btn-primary rounded-pill px-4"
          onClick={() => setRunning(!running)}
        >
          <i
            className={`bi ${running ? "bi-pause-fill" : "bi-play-fill"} me-1`}
          ></i>
          {running ? "Pause" : remaining === total ? "Start" : "Resume"}
        </button>
        <button
          className="btn btn-outline-primary rounded-pill px-4"
          onClick={() => goTo(mode)}
        >
          <i className="bi bi-arrow-counterclockwise me-1"></i>Reset
        </button>
      </div>

      <p className="small text-muted text-center mt-3 mb-0">
        Every 4th focus session gives you a long break. Finished sessions count
        toward your daily goal.
      </p>
    </div>
  );
}
