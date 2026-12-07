// Hashes passwords before they are stored. A demo-level measure: real launches need a server-side auth system.
export async function hashPassword(text) {
  try {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('ga:' + text));
    return [...new Uint8Array(buf)].map((x) => x.toString(16).padStart(2, '0')).join('');
  } catch {
    return 'p:' + text;
  }
}
export const newId = (prefix) => prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

/** Drops a "Forgot password" override so a password set by the owner or trainer takes effect again. */
export function clearPwOverride(username) {
  try {
    const k = 'gymaddicts:pwOverrides', all = JSON.parse(localStorage.getItem(k) || '{}');
    const u = (username || '').trim().toLowerCase();
    if (u in all) { delete all[u]; localStorage.setItem(k, JSON.stringify(all)); }
  } catch { /* storage blocked */ }
}
