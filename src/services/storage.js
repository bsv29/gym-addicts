// Local persistence layer. Swap these functions for API calls (e.g. a FastAPI backend) without touching the UI.
const PREFIX = 'gymaddicts:';
export const storage = {
  get(key, fallback) {
    try { const v = localStorage.getItem(PREFIX + key); return v == null ? fallback : JSON.parse(v); } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch { /* storage full or blocked */ }
  },
};
