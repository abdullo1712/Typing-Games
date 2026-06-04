import { useState } from "react";
import { loginUser, registerUser } from "../utils/storage";
import { useApp } from "../context/AppContext";
import { FaKey, FaRegKeyboard, FaUser, FaLock, FaRocket, FaUserPlus, FaLightbulb, FaTimes } from "react-icons/fa";
import { IoWarningOutline } from "react-icons/io5";
import "./AuthModal.css";

export default function AuthModal({ onClose }) {
  const { handleLogin, t } = useApp();
  const [mode, setMode] = useState("login"); // "login" | "register"
  const [form, setForm] = useState({ username: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!form.username.trim() || !form.password.trim()) {
      setError(t("authErrFields"));
      return;
    }
    if (form.username.trim().length < 3) {
      setError(t("authErrUserLength"));
      return;
    }
    if (form.password.length < 4) {
      setError(t("authErrPassLength"));
      return;
    }

    setLoading(true);
    setTimeout(() => {
      if (mode === "register") {
        if (form.password !== form.confirm) {
          setError(t("authErrPassMatch"));
          setLoading(false);
          return;
        }
        const result = registerUser(form.username.trim(), form.password);
        if (!result.success) {
          setError(t(result.error));
          setLoading(false);
          return;
        }
        // Auto-login after register
        const loginResult = loginUser(form.username.trim(), form.password);
        if (loginResult.success) {
          handleLogin(loginResult.user);
          onClose();
        }
      } else {
        const result = loginUser(form.username.trim(), form.password);
        if (!result.success) {
          setError(t(result.error));
          setLoading(false);
          return;
        }
        handleLogin(result.user);
        onClose();
      }
      setLoading(false);
    }, 400);
  };

  const switchMode = () => {
    setMode((m) => (m === "login" ? "register" : "login"));
    setError("");
    setForm({ username: "", password: "", confirm: "" });
  };

  return (
    <div className="auth-overlay" onClick={onClose}>
      <div className="auth-card" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="auth-header">
          <div className="auth-logo">
            <FaRegKeyboard />
          </div>
          <h2>{mode === "login" ? t("authTitleLogin") : t("authTitleRegister")}</h2>
          <p>{mode === "login" ? t("authSubLogin") : t("authSubRegister")}</p>
          <button className="auth-close" onClick={onClose} aria-label="Close modal">
            <FaTimes />
          </button>
        </div>

        {/* Tabs */}
        <div className="auth-tabs">
          <button
            className={`auth-tab ${mode === "login" ? "active" : ""}`}
            onClick={() => { setMode("login"); setError(""); setForm({ username: "", password: "", confirm: "" }); }}
          >
            <FaKey /> {t("authTabLogin")}
          </button>
          <button
            className={`auth-tab ${mode === "register" ? "active" : ""}`}
            onClick={() => { setMode("register"); setError(""); setForm({ username: "", password: "", confirm: "" }); }}
          >
            <FaUserPlus /> {t("authTabRegister")}
          </button>
        </div>

        {/* Form */}
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>
              <FaUser className="form-label-icon" /> {t("authLabelUsername")}
            </label>
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              placeholder="username"
              autoComplete="username"
              autoFocus
            />
          </div>

          <div className="form-group">
            <label>
              <FaLock className="form-label-icon" /> {t("authLabelPassword")}
            </label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              autoComplete={mode === "login" ? "current-password" : "new-password"}
            />
          </div>

          {mode === "register" && (
            <div className="form-group">
              <label>
                <FaLock className="form-label-icon" /> {t("authLabelConfirm")}
              </label>
              <input
                type="password"
                name="confirm"
                value={form.confirm}
                onChange={handleChange}
                placeholder="••••••••"
                autoComplete="new-password"
              />
            </div>
          )}

          {error && (
            <div className="auth-error">
              <IoWarningOutline /> {error}
            </div>
          )}

          <button type="submit" className="auth-submit" disabled={loading}>
            {loading ? (
              <span className="auth-spinner" />
            ) : mode === "login" ? (
              <>
                <FaRocket /> {t("authSubmitLogin")}
              </>
            ) : (
              <>
                <FaUserPlus /> {t("authSubmitRegister")}
              </>
            )}
          </button>
        </form>

        {/* Footer */}
        <div className="auth-footer">
          {mode === "login" ? (
            <>
              {t("authFooterNoAccount")}{" "}
              <button className="auth-switch" onClick={switchMode}>
                {t("authSwitchRegister")}
              </button>
            </>
          ) : (
            <>
              {t("authFooterHaveAccount")}{" "}
              <button className="auth-switch" onClick={switchMode}>
                {t("authSwitchLogin")}
              </button>
            </>
          )}
        </div>

        {/* Demo hint */}
        <div className="auth-demo">
          <FaLightbulb /> {t("authDemoHint")}
        </div>
      </div>
    </div>
  );
}
