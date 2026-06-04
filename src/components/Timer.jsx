import "./Timer.css";

export default function Timer({ timeLeft, totalTime, isRunning }) {
  const percentage = (timeLeft / totalTime) * 100;
  const isWarning = timeLeft <= 10;
  const isDanger = timeLeft <= 5;

  return (
    <div className={`timer-container ${isWarning ? "warning" : ""} ${isDanger ? "danger" : ""}`}>
      <div className="timer-circle">
        <svg viewBox="0 0 100 100" className="timer-svg">
          <circle cx="50" cy="50" r="45" className="timer-bg-circle" />
          <circle
            cx="50"
            cy="50"
            r="45"
            className="timer-progress-circle"
            strokeDasharray={`${2 * Math.PI * 45}`}
            strokeDashoffset={`${2 * Math.PI * 45 * (1 - percentage / 100)}`}
          />
        </svg>
        <div className="timer-text">
          <span className="timer-number">{timeLeft}</span>
          <span className="timer-label">sec</span>
        </div>
      </div>
      {isRunning && <div className="timer-pulse" />}
    </div>
  );
}
