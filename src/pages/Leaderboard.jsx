import { useState } from "react";
import { getLeaderboard, clearLeaderboard } from "../utils/storage";
import { useApp } from "../context/AppContext";
import { FaTrophy, FaTrashAlt, FaCrown, FaMedal, FaBullseye } from "react-icons/fa";
import { IoWarningOutline } from "react-icons/io5";
import "./Leaderboard.css";

export default function Leaderboard() {
  const [scores, setScores] = useState(getLeaderboard());
  const [confirmClear, setConfirmClear] = useState(false);
  const { t } = useApp();

  const handleClear = () => {
    if (confirmClear) {
      clearLeaderboard();
      setScores([]);
      setConfirmClear(false);
    } else {
      setConfirmClear(true);
      setTimeout(() => setConfirmClear(false), 3000);
    }
  };

  const getRankIcon = (index) => {
    if (index === 0) return <FaCrown className="rank-icon rank-gold" />;
    if (index === 1) return <FaMedal className="rank-icon rank-silver" />;
    if (index === 2) return <FaMedal className="rank-icon rank-bronze" />;
    return <span className="rank-number">#{index + 1}</span>;
  };

  const getWpmColor = (wpm) => {
    if (wpm >= 100) return "#f59e0b"; // Master
    if (wpm >= 70) return "#818cf8";  // Expert
    if (wpm >= 50) return "#10b981";  // Advanced
    if (wpm >= 30) return "#3b82f6";  // Intermediate
    return "#94a3b8";                 // Beginner
  };

  const getAccuracyColor = (acc) => {
    if (acc >= 98) return "#10b981";
    if (acc >= 90) return "#3b82f6";
    if (acc >= 80) return "#f59e0b";
    return "#ef4444";
  };

  return (
    <div className="leaderboard-page">
      <div className="lb-header">
        <div className="lb-header-text">
          <h1 className="lb-title">
            <FaTrophy className="title-trophy-icon" /> {t("leaderboardTitle")}
          </h1>
          <p className="lb-subtitle">{t("leaderboardSub")}</p>
        </div>
        {scores.length > 0 && (
          <button
            className={`clear-btn ${confirmClear ? "confirm" : ""}`}
            onClick={handleClear}
            aria-label="Clear all leaderboard records"
          >
            {confirmClear ? (
              <>
                <IoWarningOutline /> {t("clearDataConfirm").split("?")[0]}?
              </>
            ) : (
              <>
                <FaTrashAlt /> {t("clearDataBtn")}
              </>
            )}
          </button>
        )}
      </div>

      {scores.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon-wrapper">
            <FaBullseye className="empty-icon" />
          </div>
          <h3>{t("noData").split(".")[0]}.</h3>
          <p>{t("noData").split(".").slice(1).join(".").trim()}</p>
        </div>
      ) : (
        <>
          {/* Top 3 podium */}
          {scores.length >= 3 && (
            <div className="podium">
              {/* Second Place (Left) */}
              <div className="podium-item second">
                <div className="podium-rank-badge rank-silver-bg">
                  <FaMedal />
                </div>
                <div className="podium-avatar">
                  {scores[1].name.charAt(0).toUpperCase()}
                </div>
                <div className="podium-name">{scores[1].name}</div>
                <div
                  className="podium-wpm"
                  style={{ color: getWpmColor(scores[1].wpm) }}
                >
                  {scores[1].wpm} <span className="unit">WPM</span>
                </div>
                <div className="podium-block p2">2</div>
              </div>

              {/* First Place (Center) */}
              <div className="podium-item first">
                <div className="podium-crown-wrapper">
                  <FaCrown className="crown-royal" />
                </div>
                <div className="podium-avatar">
                  {scores[0].name.charAt(0).toUpperCase()}
                </div>
                <div className="podium-name">{scores[0].name}</div>
                <div
                  className="podium-wpm"
                  style={{ color: getWpmColor(scores[0].wpm) }}
                >
                  {scores[0].wpm} <span className="unit">WPM</span>
                </div>
                <div className="podium-block p1">1</div>
              </div>

              {/* Third Place (Right) */}
              <div className="podium-item third">
                <div className="podium-rank-badge rank-bronze-bg">
                  <FaMedal />
                </div>
                <div className="podium-avatar">
                  {scores[2].name.charAt(0).toUpperCase()}
                </div>
                <div className="podium-name">{scores[2].name}</div>
                <div
                  className="podium-wpm"
                  style={{ color: getWpmColor(scores[2].wpm) }}
                >
                  {scores[2].wpm} <span className="unit">WPM</span>
                </div>
                <div className="podium-block p3">3</div>
              </div>
            </div>
          )}

          {/* Full table */}
          <div className="lb-table-wrapper">
            <table className="lb-table">
              <thead>
                <tr>
                  <th>{t("rankCol")}</th>
                  <th>{t("nameCol")}</th>
                  <th>{t("wpmCol")}</th>
                  <th>{t("accCol")}</th>
                  <th>{t("timeCol")}</th>
                  <th>{t("dateCol")}</th>
                </tr>
              </thead>
              <tbody>
                {scores.map((score, idx) => (
                  <tr key={score.id} className={idx < 3 ? "top-row" : ""}>
                    <td className="rank-cell">{getRankIcon(idx)}</td>
                    <td className="name-cell">{score.name}</td>
                    <td
                      className="wpm-cell"
                      style={{ color: getWpmColor(score.wpm) }}
                    >
                      {score.wpm}
                    </td>
                    <td
                      className="acc-cell"
                      style={{ color: getAccuracyColor(score.accuracy) }}
                    >
                      {score.accuracy}%
                    </td>
                    <td className="time-cell">{score.time}s</td>
                    <td className="date-cell">{score.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
