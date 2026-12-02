import { useEffect, useRef, useState } from "react";
import { beep } from "../../utils/sound";

const KEY = "camitlibrary-reminder";
const LAST_KEY = "camitlibrary-reminder-last";
const defaults = {
  enabled: false,
  time: "19:00",
  message: "Time to study! Open CamIT Library and finish one lesson.",
};

function load() {
  try {
    return { ...defaults, ...JSON.parse(localStorage.getItem(KEY)) };
  } catch {
    return defaults;
  }
}

export default function DailyReminder() {
  const [settings, setSettings] = useState(load);
  const [banner, setBanner] = useState(false);
  const [permission, setPermission] = useState(
    typeof Notification === "undefined"
      ? "unsupported"
      : Notification.permission,
  );
  const lastFired = useRef(localStorage.getItem(LAST_KEY) || "");

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(settings));
    } catch {}
  }, [settings]);

  const fire = () => {
    setBanner(true);
    beep();
    if (
      typeof Notification !== "undefined" &&
      Notification.permission === "granted"
    ) {
      new Notification("CamIT Library reminder", { body: settings.message });
    }
  };

  useEffect(() => {
    if (!settings.enabled) return undefined;
    const check = () => {
      const now = new Date();
      const hhmm = now.toTimeString().slice(0, 5);
      const day = now.toLocaleDateString("en-CA");
      if (hhmm === settings.time && lastFired.current !== day) {
        lastFired.current = day;
        try {
          localStorage.setItem(LAST_KEY, day);
        } catch {}
        fire();
      }
    };
    check();
    const id = setInterval(check, 20000);
    return () => clearInterval(id);
  }, [settings.enabled, settings.time, settings.message]);

  const toggle = async () => {
    const next = !settings.enabled;
    setSettings({ ...settings, enabled: next });
    if (next && permission === "default") {
      setPermission(await Notification.requestPermission());
    }
  };

  return (
    <div className="tool-card mt-4">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h5 className="mb-0">
          <i className="bi bi-bell-fill text-warning me-2"></i>Daily reminder
        </h5>
        <div className="form-check form-switch mb-0">
          <input
            className="form-check-input"
            type="checkbox"
            role="switch"
            id="reminderSwitch"
            checked={settings.enabled}
            onChange={toggle}
          />
          <label className="form-check-label small" htmlFor="reminderSwitch">
            {settings.enabled ? "On" : "Off"}
          </label>
        </div>
      </div>

      {banner && (
        <div
          className="alert alert-warning d-flex justify-content-between align-items-center py-2"
          role="alert"
        >
          <span>
            <i className="bi bi-bell me-2"></i>
            {settings.message}
          </span>
          <button
            type="button"
            className="btn-close"
            aria-label="Dismiss"
            onClick={() => setBanner(false)}
          ></button>
        </div>
      )}

      <div className="row g-2">
        <div className="col-5">
          <label
            className="form-label small fw-semibold"
            htmlFor="reminderTime"
          >
            Time
          </label>
          <input
            id="reminderTime"
            type="time"
            className="form-control"
            value={settings.time}
            onChange={(e) => setSettings({ ...settings, time: e.target.value })}
          />
        </div>
        <div className="col-7">
          <label className="form-label small fw-semibold" htmlFor="reminderMsg">
            Message
          </label>
          <input
            id="reminderMsg"
            type="text"
            className="form-control"
            value={settings.message}
            maxLength={80}
            onChange={(e) =>
              setSettings({ ...settings, message: e.target.value })
            }
          />
        </div>
      </div>

      <div className="d-flex align-items-center gap-2 mt-3">
        <button
          className="btn btn-sm btn-outline-primary rounded-pill"
          onClick={fire}
        >
          Send test reminder
        </button>
      </div>
      <p className="small text-muted mt-3 mb-0">
        {permission === "denied"
          ? "Browser notifications are blocked, so you will only see the reminder on this page."
          : permission === "unsupported"
            ? "This browser has no notifications, so the reminder shows on this page."
            : "The reminder works while this site is open in a browser tab."}
      </p>
    </div>
  );
}
