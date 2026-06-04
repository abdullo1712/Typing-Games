import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { FaBolt, FaRegClock, FaChartLine, FaKeyboard, FaTrophy, FaArrowRight } from "react-icons/fa";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();
  const { t } = useApp();

  const features = [
    { icon: <FaBolt className="feat-icon-bolt" />, title: t("featWordsTitle"), desc: t("featWordsDesc") },
    { icon: <FaRegClock className="feat-icon-clock" />, title: t("featTimerTitle"), desc: t("featTimerDesc") },
    { icon: <FaChartLine className="feat-icon-chart" />, title: t("featStatsTitle"), desc: t("featStatsDesc") },
    { icon: <FaKeyboard className="feat-icon-kb" />, title: t("featKeyboardTitle"), desc: t("featKeyboardDesc") },
  ];

  return (
    <div className="home-page">
      <div className="hero-section">
        {/* <div className="hero-badge">
          <span className="badge-pulse" />
          TypeMaster Pro v2.0
        </div> */}
        <h1 className="hero-title">
          {t("heroTitle").split(" ").slice(0, -1).join(" ")}
          <span className="gradient-text"> {t("heroTitle").split(" ").slice(-1)}</span>
        </h1>
        <p className="hero-subtitle">{t("heroSubtitle")}</p>
        <div className="hero-actions">
          <button className="btn-start" onClick={() => navigate("/test")}>
            <FaKeyboard /> {t("startTest")}
          </button>
          <button className="btn-leaderboard" onClick={() => navigate("/leaderboard")}>
            <FaTrophy /> {t("viewLeaderboard")}
          </button>
        </div>

        <div className="hero-stats">
          <div className="hero-stat">
            <span className="hero-stat-value">500+</span>
            <span className="hero-stat-label">{t("featWordsTitle").split(" ")[0]}</span>
          </div>
          <div className="hero-stat-divider" />
          <div className="hero-stat">
            <span className="hero-stat-value">4</span>
            <span className="hero-stat-label">{t("featTimerTitle").split(" ")[0]}</span>
          </div>
          <div className="hero-stat-divider" />
          <div className="hero-stat">
            <span className="hero-stat-value">∞</span>
            <span className="hero-stat-label">{t("navTest")}</span>
          </div>
        </div>
      </div>

      <div className="features-section">
        <h2 className="section-title">{t("featuresTitle")}</h2>
        <div className="features-grid">
          {features.map((f, i) => (
            <div key={i} className="feature-card">
              <div className="feature-icon">{f.icon}</div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="cta-section">
        <div className="cta-glow" />
        <h2>{t("heroTitle")}</h2>
        <p>{t("heroSubtitle")}</p>
        <button className="btn-start large" onClick={() => navigate("/test")}>
          <FaKeyboard /> {t("startTest")} <FaArrowRight className="arrow-icon" />
        </button>
      </div>
    </div>
  );
}
