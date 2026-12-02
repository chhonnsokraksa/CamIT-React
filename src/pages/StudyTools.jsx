import PomodoroTimer from "../components/StudyTool/PomodoroTimer";
import StudyStreak from "../components/StudyTool/StudyStreak";
import DailyReminder from "../components/StudyTool/DailyReminder";
import { useStudyLog } from "../hooks/useStudyLog";

export default function StudyTools() {
  const log = useStudyLog();

  return (
    <main className="study-page">
      <section>
        <div className="container">
          <div className="text-center mb-5">
            <h1 className="section-title">
              Study <span className="text-gradient">Tools</span>
            </h1>
            <p className="section-subtitle">
              Stay focused, build a daily habit and never miss a study session.
              Your progress is saved in this browser.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-lg-7">
              <PomodoroTimer
                sessionsToday={log.sessionsToday}
                onFocusComplete={(m) => log.addMinutes(m, true)}
              />
            </div>
            <div className="col-lg-5">
              <StudyStreak log={log} />
              <DailyReminder />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
