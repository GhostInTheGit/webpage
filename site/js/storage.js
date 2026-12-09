/*
 * storage.js: the only gateway to browser storage (NFR-04).
 * Allowed keys: "lang", "theme" and "sidebar". Storage can be blocked (private mode,
 * strict settings), so every call is wrapped and falls back to memory.
 */
const ALLOWED = new Set(['lang', 'theme', 'sidebar']);
const memory = new Map();

export const storage = {
  get(key) {
    if (!ALLOWED.has(key)) return null;
    try { return localStorage.getItem(key); } catch { return memory.get(key) ?? null; }
  },
  set(key, value) {
    if (!ALLOWED.has(key)) return;
    try { localStorage.setItem(key, value); } catch { memory.set(key, value); }
  },
  remove(key) {
    try { localStorage.removeItem(key); } catch { memory.delete(key); }
  }
};
