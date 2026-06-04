import "./Stats.css";

export default function Stats({ wpm, accuracy, correctChars, incorrectChars, isRunning }) {
  return (
    <div className="stats-bar">
      <div className="stat-item">
        <span className="stat-value wpm-value">{wpm}</span>
        <span className="stat-label">WPM</span>
      </div>
      <div className="stat-divider" />
      <div className="stat-item">
        <span className={`stat-value accuracy-value ${accuracy < 80 ? "low" : accuracy < 95 ? "mid" : "high"}`}>
          {accuracy}%
        </span>
        <span className="stat-label">Accuracy</span>
      </div>
      <div className="stat-divider" />
      <div className="stat-item">
        <span className="stat-value correct-value">{correctChars}</span>
        <span className="stat-label">Correct</span>
      </div>
      <div className="stat-divider" />
      <div className="stat-item">
        <span className="stat-value error-value">{incorrectChars}</span>
        <span className="stat-label">Errors</span>
      </div>
    </div>
  );
}
