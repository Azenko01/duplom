/** @typedef {{ id: string, email: string, passwordHash: string }} StoredUser */

const USERS_KEY = 'pca_users_v1';
const SESSION_KEY = 'pca_session_v1';
const LANG_KEY = 'pca_lang';
const THEME_KEY = 'pca_theme';
const NOTES_PREFIX = 'pca_notes_';

export function simpleHash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i += 1) h = (Math.imul(31, h) + str.charCodeAt(i)) | 0;
  return String(h);
}

/** @returns {StoredUser[]} */
export function getUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

/** @returns {{ id: string, email: string } | null} */
export function getSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const s = JSON.parse(raw);
    if (s?.id && s?.email) return { id: s.id, email: s.email };
    return null;
  } catch {
    return null;
  }
}

export function setSession(session) {
  if (!session) localStorage.removeItem(SESSION_KEY);
  else localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

/**
 * @param {{ email: string, password: string }} creds
 * @returns {{ ok: true } | { ok: false, code: string }}
 */
export function registerUser(creds) {
  const email = creds.email.trim().toLowerCase();
  const users = getUsers();
  if (users.some((u) => u.email === email)) return { ok: false, code: 'exists' };
  const id = crypto.randomUUID();
  const passwordHash = simpleHash(creds.password);
  users.push({ id, email, passwordHash });
  saveUsers(users);
  return { ok: true };
}

/**
 * @param {{ email: string, password: string }} creds
 * @returns {{ ok: true, user: { id: string, email: string } } | { ok: false, code: string }}
 */
export function loginUser(creds) {
  const email = creds.email.trim().toLowerCase();
  const hash = simpleHash(creds.password);
  const users = getUsers();
  const found = users.find((u) => u.email === email && u.passwordHash === hash);
  if (!found) return { ok: false, code: 'invalid' };
  const session = { id: found.id, email: found.email };
  setSession(session);
  return { ok: true, user: session };
}

export function logoutUser() {
  setSession(null);
}

export function getLang() {
  return localStorage.getItem(LANG_KEY) || 'en';
}

export function setLang(code) {
  localStorage.setItem(LANG_KEY, code);
}

export function getTheme() {
  return localStorage.getItem(THEME_KEY) || 'light';
}

export function setTheme(theme) {
  localStorage.setItem(THEME_KEY, theme);
}

export function getNotes(userId) {
  try {
    return localStorage.getItem(NOTES_PREFIX + userId) || '';
  } catch {
    return '';
  }
}

export function saveNotes(userId, text) {
  localStorage.setItem(NOTES_PREFIX + userId, text);
}
