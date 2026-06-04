import { useState } from "react";
import { useApp } from "../context/AppContext";
import { clearLeaderboard } from "../utils/storage";
import { FaCog, FaGlobe, FaPalette, FaKeyboard, FaTrash, FaInfoCircle, FaCheckCircle, FaCheck } from "react-icons/fa";
import { IoWarningOutline } from "react-icons/io5";
import "./Settings.css";

const LANGS = [
  { code: "uz", label: "O'zbek", flag: "UZB" },
  { code: "ru", label: "Русский", flag: "RUS" },
  { code: "en", label: "English", flag: "ENG" },
];

const THEMES = ["dark", "darker", "purple", "light"];

export default function Settings() {
  const { settings, updateSettings, t } = useApp();
  const [saved, setSaved] = useState(false);
  const [clearConfirm, setClearConfirm] = useState(false);
  const [clearDone, setClearDone] = useState(false);

  const update = (key, value) => {
    updateSettings(key, value);
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  const handleClearData = () => {
    if (clearConfirm) {
      clearLeaderboard();
      setClearConfirm(false);
      setClearDone(true);
      setTimeout(() => setClearDone(false), 2500);
    } else {
      setClearConfirm(true);
      setTimeout(() => setClearConfirm(false), 3000);
    }
  };

  return (
    <div className="settings-page">
      <div className="settings-header">
        <h1>
          <FaCog className="title-settings-icon" /> {t("settingsTitle")}
        </h1>
        <p>
          {settings.language === "en" ? "Customize your typing experience" :
           settings.language === "ru" ? "Настройте свой опыт печати" :
           "Typing test tajribangizni sozlang"}
        </p>
        {saved && (
          <div className="saved-toast">
            <FaCheckCircle />{" "}
            {settings.language === "ru" ? "Сохранено!" :
             settings.language === "en" ? "Saved!" :
             "Saqlandi!"}
          </div>
        )}
      </div>

      <div className="settings-sections">
        {/* Language */}
        <div className="settings-card">
          <h2 className="settings-section-title">
            <FaGlobe className="section-icon lang-icon" /> {t("langLabel")}
          </h2>
          <div className="setting-row lang-row">
            <div className="lang-cards">
              {LANGS.map(({ code, label, flag }) => (
                <button
                  key={code}
                  className={`lang-card ${settings.language === code ? "active" : ""}`}
                  onClick={() => update("language", code)}
                  aria-pressed={settings.language === code}
                >
                  <span className="lang-flag">{flag}</span>
                  <span className="lang-name">{label}</span>
                  {settings.language === code && (
                    <span className="lang-check">
                      <FaCheck />
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Appearance */}
        <div className="settings-card">
          <h2 className="settings-section-title">
            <FaPalette className="section-icon theme-icon" /> {t("themeLabel")}
          </h2>

          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-label">{t("themeLabel")}</span>
              <span className="setting-desc">
                {settings.language === "ru" ? "Выберите цвет интерфейса" :
                 settings.language === "en" ? "Choose interface color" :
                 "Interfeys rangini tanlang"}
              </span>
            </div>
            <div className="theme-options">
              {THEMES.map((theme) => (
                <button
                  key={theme}
                  className={`theme-btn theme-${theme} ${settings.theme === theme ? "active" : ""}`}
                  onClick={() => update("theme", theme)}
                  title={theme}
                  aria-label={theme}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Typing */}
        <div className="settings-card">
          <h2 className="settings-section-title">
            <FaKeyboard className="section-icon kb-icon" /> {t("navTest")}
          </h2>

          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-label">{t("keyboardLabel")}</span>
              <span className="setting-desc">{t("keyboardDesc")}</span>
            </div>
            <label className="toggle">
              <input
                type="checkbox"
                checked={settings.showKeyboard}
                onChange={(e) => update("showKeyboard", e.target.checked)}
              />
              <span className="toggle-slider" />
            </label>
          </div>

          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-label">{t("soundLabel")}</span>
              <span className="setting-desc">{t("soundDesc")}</span>
            </div>
            <label className="toggle">
              <input
                type="checkbox"
                checked={settings.soundEnabled}
                onChange={(e) => update("soundEnabled", e.target.checked)}
              />
              <span className="toggle-slider" />
            </label>
          </div>
        </div>

        {/* Danger zone — clear data */}
        <div className="settings-card danger-card">
          <h2 className="settings-section-title">
            <FaTrash className="section-icon trash-icon" /> {t("clearDataLabel")}
          </h2>
          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-label">{t("clearDataLabel")}</span>
              <span className="setting-desc">{t("clearDataDesc")}</span>
            </div>
            <button
              className={`clear-data-btn ${clearConfirm ? "confirm" : ""}`}
              onClick={handleClearData}
              aria-label="Delete all typing records"
            >
              {clearConfirm ? (
                <>
                  <IoWarningOutline /> {t("clearDataConfirm").split("?")[0]}?
                </>
              ) : (
                <>
                  <FaTrash /> {t("clearDataBtn")}
                </>
              )}
            </button>
          </div>
          {clearDone && (
            <div className="clear-done-msg">
              <FaCheckCircle /> {t("clearDataSuccess")}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="settings-card info-card">
          <h2 className="settings-section-title">
            <FaInfoCircle className="section-icon info-icon" />{" "}
            {settings.language === "ru" ? "Информация" :
             settings.language === "en" ? "Info" :
             "Ma'lumot"}
          </h2>
          <div className="info-grid">
            <div className="info-item">
              <span className="info-label">
                {settings.language === "ru" ? "Версия" :
                 settings.language === "en" ? "Version" :
                 "Versiya"}
              </span>
              <span className="info-value">2.0.0</span>
            </div>
            <div className="info-item">
              <span className="info-label">
                {settings.language === "ru" ? "Слов" :
                 settings.language === "en" ? "Words" :
                 "So'zlar soni"}
              </span>
              <span className="info-value">500+</span>
            </div>
            <div className="info-item">
              <span className="info-label">
                {settings.language === "ru" ? "Хранилище" :
                 settings.language === "en" ? "Storage" :
                 "Saqlash joyi"}
              </span>
              <span className="info-value">LocalStorage</span>
            </div>
            <div className="info-item">
              <span className="info-label">Framework</span>
              <span className="info-value">React + Vite</span>
            </div>
          </div>
        </div>

        {/* Shortcuts */}
        <div className="settings-card">
          <h2 className="settings-section-title">
            <FaKeyboard className="section-icon shortcut-icon" />{" "}
            {settings.language === "ru" ? "Горячие клавиши" :
             settings.language === "en" ? "Keyboard Shortcuts" :
             "Klaviatura Yorliqlari"}
          </h2>
          <div className="shortcuts-list">
            <div className="shortcut-row">
              <kbd>
                {settings.language === "ru" ? "Любая клавиша" :
                 settings.language === "en" ? "Any key" :
                 "Har qanday tugma"}
              </kbd>
              <span>
                {settings.language === "ru" ? "Начать тест" :
                 settings.language === "en" ? "Start test" :
                 "Testni boshlash"}
              </span>
            </div>
            <div className="shortcut-row">
              <kbd>Tab</kbd>
              <span>
                {settings.language === "ru" ? "Перезапустить тест" :
                 settings.language === "en" ? "Restart test" :
                 "Testni qayta boshlash"}
              </span>
            </div>
            <div className="shortcut-row">
              <kbd>Backspace</kbd>
              <span>
                {settings.language === "ru" ? "Удалить последний символ" :
                 settings.language === "en" ? "Delete last character" :
                 "Oxirgi harfni o'chirish"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
