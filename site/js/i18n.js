/*
 * i18n.js: language detection, dictionary loading and translation (FR-02, FR-11).
 *
 * Text lives in site/i18n/{kk,ru,en,it}.js as flat "dotted.key": "text" objects.
 * HTML elements ask for text with:
 *   data-i18n="key"                       -> element.textContent
 *   data-i18n-attr="aria-label:key;alt:k" -> attributes
 * Text is always inserted with textContent / setAttribute, never as HTML.
 *
 * Language precedence: ?lang= in the URL, then the saved choice, then the
 * browser's languages, then English. English is always loaded as the fallback
 * for any missing key.
 */
import { storage } from './storage.js';
import { LANGUAGES, DEFAULT_LANG, LANG_ALIASES } from './config.js';

const CODES = LANGUAGES.map((l) => l.code);
const cache = new Map();          // code -> dictionary
const listeners = new Set();
let current = DEFAULT_LANG;
let dict = {};
let fallback = {};

export const getLanguage = () => current;
export const onChange = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };

export function normalize(code) {
  if (!code) return null;
  const short = String(code).trim().toLowerCase().slice(0, 2);
  const mapped = LANG_ALIASES[short] || short;
  return CODES.includes(mapped) ? mapped : null;
}

export function detect() {
  const fromUrl = normalize(new URLSearchParams(location.search).get('lang'));
  if (fromUrl) return fromUrl;
  const saved = normalize(storage.get('lang'));
  if (saved) return saved;
  for (const lang of navigator.languages || [navigator.language]) {
    const match = normalize(lang);
    if (match) return match;
  }
  return DEFAULT_LANG;
}

async function load(code) {
  if (cache.has(code)) return cache.get(code);
  const module = await import(`../i18n/${code}.js`);   // same-origin module
  cache.set(code, module.default);
  return module.default;
}

/** Translate a key; {name} placeholders are filled from `vars`. Missing keys fall back to English. */
export function t(key, vars) {
  let text = dict[key] ?? fallback[key];
  if (text === undefined) return key;
  if (vars) text = text.replace(/\{(\w+)\}/g, (m, name) => (name in vars ? String(vars[name]) : m));
  return text;
}

/** Apply translations to every marked element inside `root`. */
export function apply(root = document) {
  for (const el of root.querySelectorAll('[data-i18n]')) {
    el.textContent = t(el.dataset.i18n);
  }
  for (const el of root.querySelectorAll('[data-i18n-attr]')) {
    for (const pair of el.dataset.i18nAttr.split(';')) {
      const [attr, key] = pair.split(':').map((part) => part.trim());
      if (attr && key) el.setAttribute(attr, t(key));
    }
  }
}

function applyDocument() {
  const page = document.body.dataset.page;
  document.documentElement.lang = current;
  document.title = t(`meta.${page}.title`);
  document.querySelector('meta[name="description"]')?.setAttribute('content', t(`meta.${page}.description`));
}

function rememberInUrl(code) {
  const url = new URL(location.href);
  url.searchParams.set('lang', code);
  history.replaceState(history.state, '', url);
}

/**
 * Switch language. On failure the current language stays and the error is
 * rethrown so the caller can show a notice (NFR-09).
 */
export async function setLanguage(code, { fromUser = false } = {}) {
  const next = normalize(code) || DEFAULT_LANG;
  const nextDict = await load(next);
  dict = nextDict;
  current = next;
  storage.set('lang', next);
  if (fromUser) rememberInUrl(next);
  apply();
  applyDocument();
  for (const fn of listeners) fn(next);
}

/**
 * First load: English fallback plus the detected language. Never leaves the page
 * untranslated. Returns true if the wanted language failed and English is shown
 * instead, so the caller can tell the visitor (NFR-09, review finding RV-01).
 */
export async function init() {
  try {
    fallback = await load(DEFAULT_LANG);
  } catch {
    fallback = {};
  }
  const wanted = detect();
  try {
    await setLanguage(wanted);
    return false;
  } catch {
    await setLanguage(DEFAULT_LANG);
    return wanted !== DEFAULT_LANG;
  }
}
