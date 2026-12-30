const PRIVY_SESSION_KEYS = [
  "privy:token",
  "privy-token",
  "privy:refresh_token",
  "privy-refresh-token",
];

const hasPrivySessionHint = () => {
  if (typeof window === "undefined") return false;
  try {
    return PRIVY_SESSION_KEYS.some((key) => Boolean(window.localStorage.getItem(key)));
  } catch {
    return false;
  }
};

export default hasPrivySessionHint;
