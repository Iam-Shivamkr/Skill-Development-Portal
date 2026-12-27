// Shared browser storage utility. Demo data only; no backend/authentication.
window.PortalStore = {
  save(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },
  get(key, fallback = null) {
    try {
      const v = localStorage.getItem(key);
      return v === null ? fallback : JSON.parse(v);
    } catch {
      return fallback;
    }
  },
  remove(key) {
    localStorage.removeItem(key);
  },
};
