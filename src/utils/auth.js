const TOKEN_KEYS = ["token", "placementToken", "accessToken"];

export const getStoredUser = () => {
  try {
    const raw = localStorage.getItem("loggedUser");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const getAuthToken = () => {
  for (const key of TOKEN_KEYS) {
    const value = localStorage.getItem(key);
    if (value) return value;
  }
  const user = getStoredUser();
  return user?.token || user?.accessToken || null;
};

export const getUserRole = () => {
  const user = getStoredUser();
  const role = String(user?.role || "").toLowerCase();
  return role === "admin" || role === "student" ? role : null;
};

export const isAuthenticated = () => Boolean(getAuthToken() && getUserRole());

export const clearAuthSession = () => {
  TOKEN_KEYS.forEach((key) => localStorage.removeItem(key));
  localStorage.removeItem("loggedUser");
};
