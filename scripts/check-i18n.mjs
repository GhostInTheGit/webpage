#!/usr/bin/env node
/**
 * check-i18n.mjs  (AC-29, NFR-10, NFR-11)
 *
 * Keeps the four dictionaries in sync and verifies that every key used in
 * the HTML and JavaScript exists.
 *
 * Usage:  node scripts/check-i18n.mjs [--strict] [--unused]
 *   --strict  treat "identical to English" warnings as errors
 *   --unused  list English keys that no HTML or JS file references
 * Exit code: 0 = pass, 1 = errors found.
 *
 * Dictionary contract: site/i18n/{en,ru,kk,it}.js, each `export default { "dotted.key": "text" }`.
 * HTML contract: data-i18n="key" and data-i18n-attr="attribute:key;attribute2:key2".
 * JS contract: t('key') or data-i18n keys set through `i18nKey: 'key'` in content.js.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = join(ROOT, 'site');
const LANGS = ['en', 'ru', 'kk', 'it'];
const REFERENCE = 'en';
const STRICT = process.argv.includes('--strict');
const SHOW_UNUSED = process.argv.includes('--unused');

// Keys whose value may legitimately be the same in English and another language.
// Proper names, brands and words that Italian borrows from English.
const SAME_OK = new Set([
  'brand.name', 'form.counter', 'interest.ufc', 'contact.email.label',
  'contact.linkedin.label', 'contact.github.label', 'graph.alfa', 'graph.me',
  'graph.kbtu', 'graph.ml', 'interest.ml', 'tag.ml', 'edu.uni.name', 'edu.uni.city',
  'edu.school.city', 'nav.home', 'nav.privacy', 'privacy.title', 'footer.copyright',
  'tag.data', 'interest.films.gits.title', 'interest.films.lock.title', 'interest.films.departures.title',
  'interest.ufc.volk.title', 'interest.ufc.merab.title', 'interest.ufc.strickland.title'
]);
// Kazakh strings that legitimately contain no Kazakh-specific letters.
const KK_PLAIN_OK = new Set(['work.projects.more', 'interest.ufc.volk.title', 'interest.ufc.merab.title']);
const MARKER = /\[\[FILL|\bTODO\b|\bTBD\b|lorem ipsum/i;
const PLACEHOLDER = /\{(\w+)\}/g;
const KAZAKH_LETTERS = /[ӘәҒғҚқҢңӨөҰұҮүҺһІі]/;
const CYRILLIC = /[Ѐ-ӿ]/;

const errors = [];
const warnings = [];
const err = (m) => errors.push(m);
const warn = (m) => (STRICT ? errors : warnings).push(m);
const placeholdersOf = (s) => [...s.matchAll(PLACEHOLDER)].map((m) => m[1]).sort().join(',');

function walk(dir, exts, out = []) {
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) walk(full, exts, out);
    else if (exts.some((e) => entry.name.endsWith(e))) out.push(full);
  }
  return out;
}

async function load(lang) {
  const file = join(SITE, 'i18n', `${lang}.js`);
  if (!existsSync(file)) { err(`[${lang}] dictionary missing: site/i18n/${lang}.js`); return null; }
  let mod;
  try { mod = await import(pathToFileURL(file).href); }
  catch (e) { err(`[${lang}] cannot be imported: ${e.message}`); return null; }
  const dict = mod.default;
  if (!dict || typeof dict !== 'object' || Array.isArray(dict)) {
    err(`[${lang}] the default export must be a flat object`); return null;
  }
  for (const [k, v] of Object.entries(dict)) {
    if (typeof v !== 'string') err(`[${lang}] value of "${k}" is not a string`);
  }
  return dict;
}

const dicts = {};
for (const lang of LANGS) dicts[lang] = await load(lang);
const ref = dicts[REFERENCE];

if (ref) {
  for (const lang of LANGS) {
    const d = dicts[lang];
    if (!d) continue;
    for (const [k, v] of Object.entries(d)) {
      if (typeof v !== 'string') continue;
      if (v.trim() === '') err(`[${lang}] empty value: ${k}`);
      if (MARKER.test(v)) err(`[${lang}] placeholder text left in: ${k}`);
      if (/<[a-z][^>]*>/i.test(v)) err(`[${lang}] HTML tag inside a string (not allowed): ${k}`);
    }
    if (lang === REFERENCE) continue;

    for (const k of Object.keys(ref)) if (!(k in d)) err(`[${lang}] missing key: ${k}`);
    for (const k of Object.keys(d)) if (!(k in ref)) err(`[${lang}] key not present in ${REFERENCE}: ${k}`);

    for (const [k, v] of Object.entries(d)) {
      const r = ref[k];
      if (typeof r !== 'string' || typeof v !== 'string') continue;
      if (placeholdersOf(r) !== placeholdersOf(v)) err(`[${lang}] placeholders differ from ${REFERENCE}: ${k}`);
      if (v === r && !SAME_OK.has(k) && /[A-Za-z]{4,}/.test(r)) warn(`[${lang}] identical to English (untranslated?): ${k}`);
      if (lang === 'kk' && !KK_PLAIN_OK.has(k) && v.length > 25 && CYRILLIC.test(v) && !KAZAKH_LETTERS.test(v)) {
        warn(`[kk] long string without any Kazakh-specific letter (Russian text?): ${k}`);
      }
      if (lang === 'it' && CYRILLIC.test(v)) err(`[it] Cyrillic text in Italian dictionary: ${k}`);
    }
  }
}

// Keys used in HTML and JS must exist in the reference dictionary.
const used = new Map();
const addUse = (key, file) => {
  if (!used.has(key)) used.set(key, new Set());
  used.get(key).add(relative(ROOT, file));
};
for (const file of walk(SITE, ['.html'])) {
  const text = readFileSync(file, 'utf8');
  for (const m of text.matchAll(/data-i18n="([^"]+)"/g)) addUse(m[1].trim(), file);
  for (const m of text.matchAll(/data-i18n-attr="([^"]+)"/g)) {
    for (const pair of m[1].split(';')) {
      const key = pair.split(':')[1];
      if (key) addUse(key.trim(), file);
    }
  }
}
for (const file of walk(join(SITE, 'js'), ['.js'])) {
  const text = readFileSync(file, 'utf8');
  for (const m of text.matchAll(/\bt\(\s*['"]([\w.-]+)['"]/g)) addUse(m[1], file);
  for (const m of text.matchAll(/\b(?:key|i18n|labelKey|titleKey|descKey|roleKey)\s*:\s*['"]([\w.-]+\.[\w.-]+)['"]/g)) addUse(m[1], file);
}
if (ref) {
  for (const [key, files] of used) {
    if (!(key in ref)) err(`key used but missing in ${REFERENCE}.js: ${key}  (${[...files].join(', ')})`);
  }
  if (SHOW_UNUSED) {
    for (const key of Object.keys(ref)) if (!used.has(key)) warnings.push(`unreferenced key (maybe built dynamically): ${key}`);
  }
}

const total = ref ? Object.keys(ref).length : 0;
for (const w of warnings) console.warn(`warning  ${w}`);
for (const e of errors) console.error(`error    ${e}`);
console.log(`\ni18n check: ${total} keys in ${REFERENCE}.js, ${LANGS.length} languages, ${used.size} keys referenced, ${errors.length} error(s), ${warnings.length} warning(s)`);
process.exit(errors.length ? 1 : 0);
