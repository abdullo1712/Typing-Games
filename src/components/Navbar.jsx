import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useApp } from "../context/AppContext";
import AuthModal from "./AuthModal";
import "./Navbar.css";
import { FaKey, FaRegKeyboard, FaTrophy, FaCog, FaSignOutAlt, FaBars, FaTimes, FaGlobe } from "react-icons/fa";
import { BsMoonFill } from "react-icons/bs";
import { IoSettingsOutline, IoSunnyOutline, IoChevronUp, IoChevronDown } from "react-icons/io5";
import { IoIosHome } from "react-icons/io";

const LANGS = [
  { code: "uz", label: "O'zbek" },
  { code: "ru", label: "Русский" },
  { code: "en", label: "English" },
];

export default function Navbar() {
  const { settings, updateSettings, user, handleLogout, t } = useApp();
  const [showAuth, setShowAuth] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);

  const isLight = settings.theme === "light";
  const currentLang = settings.language || "uz";

  const toggleTheme = () => {
    updateSettings("theme", isLight ? "dark" : "light");
  };

  const handleLangChange = (code) => {
    updateSettings("language", code);
  };

  return (
    <>
      <nav className="navbar">
        {/* Brand */}
        <div className="navbar-brand">
          <span className="brand-icon">
            <img src="/public/typing_games.png" alt="TypeMaster Logo" />
          </span>
          <span className="brand-name">Typing GAMES</span>
        </div>

        {/* Links (Desktop) */}
        <ul className="navbar-links">
          <li>
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              <IoIosHome /> {t("navHome")}
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/test"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              <FaRegKeyboard /> {t("navTest")}
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/leaderboard"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              <FaTrophy /> {t("navLeaderboard")}
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/settings"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              <IoSettingsOutline /> {t("navSettings")}
            </NavLink>
          </li>
        </ul>

        {/* Right side */}
        <div className="navbar-right">
          {/* Dropdown Language selector */}
          <div className="lang-dropdown-wrapper">
            <button
              className="lang-dropdown-btn"
              onClick={() => {
                setShowLangMenu(!showLangMenu);
                setShowUserMenu(false);
                setShowMobileMenu(false);
              }}
              aria-label="Language Selector"
              aria-expanded={showLangMenu}
            >
              <FaGlobe />
              <span className="lang-current-code">{currentLang.toUpperCase()}</span>
              <IoChevronDown className={`chevron-arrow ${showLangMenu ? "open" : ""}`} />
            </button>
            {showLangMenu && (
              <div className="lang-dropdown-menu">
                {LANGS.map(({ code, label }) => (
                  <button
                    key={code}
                    className={`lang-dropdown-item ${currentLang === code ? "active" : ""}`}
                    onClick={() => {
                      handleLangChange(code);
                      setShowLangMenu(false);
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Theme toggle */}
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            title={isLight ? "Tungi rejim" : "Kunduzgi rejim"}
            aria-label="Toggle theme"
          >
            <span className="theme-toggle-track">
              <span
                className={`theme-toggle-thumb ${isLight ? "light" : "dark"}`}
              />
            </span>
            <span className="theme-toggle-icon">
              {isLight ? <IoSunnyOutline /> : <BsMoonFill className="moon" />}
            </span>
          </button>

          {/* User area */}
          {user ? (
            <div className="user-menu-wrapper">
              <button
                className="user-avatar-btn"
                onClick={() => {
                  setShowUserMenu(!showUserMenu);
                  setShowLangMenu(false);
                  setShowMobileMenu(false);
                }}
                title={user.username}
              >
                <span className="user-avatar">{user.avatar}</span>
                <span className="user-name">{user.username}</span>
                <span className="chevron">
                  {showUserMenu ? <IoChevronUp /> : <IoChevronDown />}
                </span>
              </button>
              {showUserMenu && (
                <div
                  className="user-dropdown"
                  onClick={() => setShowUserMenu(false)}
                >
                  <div className="dropdown-header">
                    <span className="dropdown-avatar">{user.avatar}</span>
                    <div>
                      <div className="dropdown-username">{user.username}</div>
                      <div className="dropdown-role">{t("userRole")}</div>
                    </div>
                  </div>
                  <div className="dropdown-divider" />
                  <NavLink to="/leaderboard" className="dropdown-item">
                    <FaTrophy /> {t("myResults")}
                  </NavLink>
                  <NavLink to="/settings" className="dropdown-item">
                    <FaCog /> {t("navSettings")}
                  </NavLink>
                  <div className="dropdown-divider" />
                  <button
                    className="dropdown-item logout"
                    onClick={handleLogout}
                  >
                    <FaSignOutAlt /> {t("logout")}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button className="login-btn" onClick={() => setShowAuth(true)}>
              <FaKey /> {t("login")}
            </button>
          )}

          {/* Hamburger Menu Toggle Button (Visible on screen <= 850px) */}
          <button
            className="mobile-menu-toggle"
            onClick={() => {
              setShowMobileMenu(!showMobileMenu);
              setShowUserMenu(false);
              setShowLangMenu(false);
            }}
            aria-label="Toggle navigation menu"
            aria-expanded={showMobileMenu}
          >
            {showMobileMenu ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {showMobileMenu && (
          <div
            className="mobile-dropdown-menu"
            onClick={() => setShowMobileMenu(false)}
          >
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive ? "mobile-dropdown-item active" : "mobile-dropdown-item"
              }
            >
              <IoIosHome /> {t("navHome")}
            </NavLink>
            <NavLink
              to="/test"
              className={({ isActive }) =>
                isActive ? "mobile-dropdown-item active" : "mobile-dropdown-item"
              }
            >
              <FaRegKeyboard /> {t("navTest")}
            </NavLink>
            <NavLink
              to="/leaderboard"
              className={({ isActive }) =>
                isActive ? "mobile-dropdown-item active" : "mobile-dropdown-item"
              }
            >
              <FaTrophy /> {t("navLeaderboard")}
            </NavLink>
            <NavLink
              to="/settings"
              className={({ isActive }) =>
                isActive ? "mobile-dropdown-item active" : "mobile-dropdown-item"
              }
            >
              <IoSettingsOutline /> {t("navSettings")}
            </NavLink>
          </div>
        )}
      </nav>

      {/* Click outside to close user menu or language menu */}
      {(showUserMenu || showLangMenu) && (
        <div
          className="dropdown-backdrop"
          onClick={() => {
            setShowUserMenu(false);
            setShowLangMenu(false);
          }}
        />
      )}

      {/* Click outside to close mobile menu */}
      {showMobileMenu && (
        <div
          className="mobile-menu-backdrop"
          onClick={() => setShowMobileMenu(false)}
        />
      )}

      {/* Auth Modal */}
      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
    </>
  );
}
