import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { getSettings, saveSettings, getCurrentUser, logoutUser } from "../utils/storage";
import { getTranslation } from "../utils/i18n";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [settings, setSettings] = useState(getSettings);
  const [user, setUser] = useState(getCurrentUser);

  // Apply theme to <html> element whenever it changes
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", settings.theme);
  }, [settings.theme]);

  const updateSettings = (key, value) => {
    const updated = { ...settings, [key]: value };
    setSettings(updated);
    saveSettings(updated);
  };

  // Translation helper — t("key") returns translated string for current language
  const t = useCallback(
    (key) => getTranslation(settings.language || "uz", key),
    [settings.language]
  );

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    logoutUser();
    setUser(null);
  };

  return (
    <AppContext.Provider value={{ settings, updateSettings, user, handleLogin, handleLogout, t }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
