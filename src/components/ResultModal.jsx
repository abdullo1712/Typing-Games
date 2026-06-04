import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { saveScore } from "../utils/storage";
import { useApp } from "../context/AppContext";
import { FaTrophy, FaGem, FaBolt, FaChartLine, FaSeedling, FaSave, FaTimes } from "react-icons/fa";
import { IoReload, IoCheckmarkCircleOutline } from "react-icons/io5";
import "./ResultModal.css";

export default function ResultModal({ result, onRestart, onClose }) {
  const [name, setName] = useState("");
  const [saved, setSaved] = useState(false);
  const navigate = useNavigate();
  const { t } = useApp();

  const getRank = (wpm) => {
    if (wpm >= 100) return { label: "Master", color: "#f59e0b", icon: <FaTrophy /> };
    if (wpm >= 70) return { label: "Expert", color: "#818cf8", icon: <FaGem /> };
    if (wpm >= 50) return { label: "Advanced", color: "#10b981", icon: <FaBolt /> };
    if (wpm >= 30) return { label: "Intermediate", color: "#3b82f6", icon: <FaChartLine /> };
    return { label: "Beginner", color: "#94a3b8", icon: <FaSeedling /> };
  };

  const rank = getRank(result.wpm);

  const handleSave = () => {
    if (!saved) {
      saveScore({ name: name || "Anonymous", ...result });
      setSaved(true);
    }
  };

  // Helper to draw custom SVG line graph of WPM over time
  const history = result.wpmHistory || [];
  const chartData = (() => {
    if (history.length < 2) return null;

    const width = 500;
    const height = 150;
    const padding = 20;

    const times = history.map((d) => d.time);
    const wpms = history.map((d) => d.wpm);

    const xMin = 0;
    const xMax = Math.max(...times, 1);
    const yMin = 0;
    const yMax = Math.max(...wpms, 20);

    const points = history.map((d) => {
      const x = padding + (d.time / xMax) * (width - padding * 2);
      const y = height - padding - (d.wpm / yMax) * (height - padding * 2);
      return { x, y, time: d.time, wpm: d.wpm };
    });

    const pathData = points.reduce(
      (acc, p, i) => (i === 0 ? `M ${p.x},${p.y}` : `${acc} L ${p.x},${p.y}`),
      ""
    );

    const areaData =
      points.length > 0
        ? `${pathData} L ${points[points.length - 1].x},${height - padding} L ${points[0].x},${height - padding} Z`
        : "";

    return { width, height, padding, points, pathData, areaData, yMax, xMax };
  })();

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>
            <FaTrophy className="modal-header-trophy" /> {t("resultTitle")}
          </h2>
          <button className="modal-close" onClick={onClose} aria-label="Close modal">
            <FaTimes />
          </button>
        </div>

        <div className="rank-badge" style={{ color: rank.color, borderColor: rank.color }}>
          <span className="rank-badge-icon">{rank.icon}</span>
          <span className="rank-badge-label">{rank.label}</span>
        </div>

        {/* Stats Grid */}
        <div className="result-grid">
          <div className="result-item">
            <span className="result-value" style={{ color: "#818cf8" }}>{result.wpm}</span>
            <span className="result-label">{t("resultWpm")}</span>
          </div>
          <div className="result-item">
            <span className="result-value" style={{ color: result.accuracy >= 95 ? "#10b981" : result.accuracy >= 80 ? "#f59e0b" : "#ef4444" }}>
              {result.accuracy}%
            </span>
            <span className="result-label">{t("resultAccuracy")}</span>
          </div>
          <div className="result-item">
            <span className="result-value" style={{ color: "#10b981" }}>{result.correctChars}</span>
            <span className="result-label">{t("resultCorrect")}</span>
          </div>
          <div className="result-item">
            <span className="result-value" style={{ color: "#ef4444" }}>{result.incorrectChars}</span>
            <span className="result-label">{t("resultIncorrect")}</span>
          </div>
          <div className="result-item">
            <span className="result-value" style={{ color: "#94a3b8" }}>{result.time}s</span>
            <span className="result-label">{t("resultTime")}</span>
          </div>
          <div className="result-item">
            <span className="result-value" style={{ color: "#a78bfa" }}>{result.totalChars}</span>
            <span className="result-label">Total</span>
          </div>
        </div>

        {/* SVG Progress Chart */}
        {chartData && (
          <div className="result-chart-container">
            <h3 className="chart-title">WPM Progress Chart</h3>
            <svg
              viewBox={`0 0 ${chartData.width} ${chartData.height}`}
              className="result-chart-svg"
            >
              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={rank.color} stopOpacity="0.4" />
                  <stop offset="100%" stopColor={rank.color} stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              <line
                x1={chartData.padding}
                y1={chartData.padding}
                x2={chartData.width - chartData.padding}
                y2={chartData.padding}
                className="chart-grid-line"
              />
              <line
                x1={chartData.padding}
                y1={(chartData.height - chartData.padding * 2) / 2 + chartData.padding}
                x2={chartData.width - chartData.padding}
                y2={(chartData.height - chartData.padding * 2) / 2 + chartData.padding}
                className="chart-grid-line"
              />
              <line
                x1={chartData.padding}
                y1={chartData.height - chartData.padding}
                x2={chartData.width - chartData.padding}
                y2={chartData.height - chartData.padding}
                className="chart-grid-line"
              />

              {/* Chart Line and Area Fill */}
              {chartData.areaData && (
                <path d={chartData.areaData} fill="url(#chartGrad)" />
              )}
              {chartData.pathData && (
                <path
                  d={chartData.pathData}
                  fill="none"
                  stroke={rank.color}
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="chart-stroke-path"
                />
              )}

              {/* Data points */}
              {chartData.points.map((p, idx) => {
                // Render points at intervals to prevent overlap
                if (idx % Math.ceil(chartData.points.length / 10) === 0 || idx === chartData.points.length - 1) {
                  return (
                    <g key={idx} className="chart-dot-group">
                      <circle
                        cx={p.x}
                        cy={p.y}
                        r="4"
                        fill="#ffffff"
                        stroke={rank.color}
                        strokeWidth="2"
                        className="chart-dot"
                      />
                      <text
                        x={p.x}
                        y={p.y - 8}
                        textAnchor="middle"
                        fontSize="8"
                        fill="var(--text-muted)"
                        fontWeight="700"
                        className="chart-dot-text"
                      >
                        {p.wpm}
                      </text>
                    </g>
                  );
                }
                return null;
              })}
            </svg>
            <div className="chart-labels">
              <span>0s</span>
              <span>Time (seconds)</span>
              <span>{chartData.xMax}s</span>
            </div>
          </div>
        )}

        {/* Save Form */}
        {!saved ? (
          <div className="save-section">
            <input
              type="text"
              placeholder={t("namePlaceholder")}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="name-input"
              maxLength={20}
            />
            <button className="btn btn-save" onClick={handleSave}>
              <FaSave /> {t("saveResultBtn")}
            </button>
          </div>
        ) : (
          <div className="saved-message">
            <IoCheckmarkCircleOutline className="saved-msg-icon" /> {t("clearDataSuccess")}
          </div>
        )}

        <div className="modal-actions">
          <button className="btn btn-primary" onClick={onRestart}>
            <IoReload /> {t("restartBtn")}
          </button>
          <button className="btn btn-secondary" onClick={() => navigate("/leaderboard")}>
            <FaTrophy /> {t("navLeaderboard")}
          </button>
        </div>
      </div>
    </div>
  );
}
