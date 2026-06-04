const LEADERBOARD_KEY = "typing_leaderboard";
const SETTINGS_KEY = "typing_settings";
const USERS_KEY = "typing_users";
const CURRENT_USER_KEY = "typing_current_user";

// ─── Leaderboard ────────────────────────────────────────────────────────────
export function getLeaderboard() {
  try {
    const data = localStorage.getItem(LEADERBOARD_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveScore(entry) {
  const leaderboard = getLeaderboard();
  const newEntry = {
    id: Date.now(),
    name: entry.name || "Anonymous",
    wpm: entry.wpm,
    accuracy: entry.accuracy,
    time: entry.time,
    date: new Date().toLocaleDateString("uz-UZ"),
    timestamp: Date.now(),
  };
  leaderboard.push(newEntry);
  leaderboard.sort((a, b) => b.wpm - a.wpm);
  const top20 = leaderboard.slice(0, 20);
  localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(top20));
  return top20;
}

export function clearLeaderboard() {
  localStorage.removeItem(LEADERBOARD_KEY);
}

// ─── Settings ────────────────────────────────────────────────────────────────
export function getSettings() {
  try {
    const data = localStorage.getItem(SETTINGS_KEY);
    const parsed = data ? JSON.parse(data) : null;
    return parsed
      ? { language: "uz", ...parsed }
      : { theme: "dark", soundEnabled: true, showKeyboard: true, language: "uz" };
  } catch {
    return { theme: "dark", soundEnabled: true, showKeyboard: true, language: "uz" };
  }
}

export function saveSettings(settings) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

// ─── Auth ─────────────────────────────────────────────────────────────────────
export function getUsers() {
  try {
    const data = localStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function registerUser(username, password) {
  const users = getUsers();
  if (users.find((u) => u.username.toLowerCase() === username.toLowerCase())) {
    return { success: false, error: "authErrUserExists" };
  }
  const newUser = {
    id: Date.now(),
    username,
    password, // NOTE: plain text — demo only, not for production
    avatar: username.charAt(0).toUpperCase(),
    createdAt: new Date().toISOString(),
  };
  users.push(newUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  return { success: true, user: newUser };
}

export function loginUser(username, password) {
  const users = getUsers();
  const user = users.find(
    (u) =>
      u.username.toLowerCase() === username.toLowerCase() &&
      u.password === password
  );
  if (!user) {
    return { success: false, error: "authErrInvalidCredentials" };
  }
  const safeUser = { id: user.id, username: user.username, avatar: user.avatar };
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safeUser));
  return { success: true, user: safeUser };
}

export function logoutUser() {
  localStorage.removeItem(CURRENT_USER_KEY);
}

export function getCurrentUser() {
  try {
    const data = localStorage.getItem(CURRENT_USER_KEY);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}
