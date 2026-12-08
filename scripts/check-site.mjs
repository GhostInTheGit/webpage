#!/usr/bin/env node
/**
 * check-site.mjs  (NFR-03 partial, NFR-04, NFR-05, NFR-07)
 *
 * Fast, heuristic static checks on /site plus a secret scan of the repository.
 * It complements an HTML validator, axe and Lighthouse; it does not replace them.
 *
 * Usage:  node scripts/check-site.mjs
 * Exit code: 0 = pass, 1 = errors found.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = join(ROOT, 'site');
const errors = [];
const warnings = [];
const rel = (f) => relative(ROOT, f);
const err = (f, m) => errors.push(`${rel(f)}: ${m}`);
const warn = (f, m) => warnings.push(`${rel(f)}: ${m}`);
const MARKER = /\[\[FILL|\bTODO\b|\bTBD\b|lorem ipsum/i;

function walk(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (e.name === 'node_modules' || e.name === '.git') continue;
    const full = join(dir, e.name);
    if (e.isDirectory()) walk(full, out); else out.push(full);
  }
  return out;
}
const tags = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'gi'))].map((m) => m[0]);

if (!existsSync(SITE)) { console.error('error    site/ folder not found'); process.exit(1); }

for (const file of walk(SITE)) {
  const name = basename(file);
  if (!/\.(html|js|css|svg|txt)$/i.test(name) && name !== '.htaccess') continue;
  const text = readFileSync(file, 'utf8');
  const inI18n = basename(dirname(file)) === 'i18n'; // dictionaries are checked by check-i18n.mjs

  if (!inI18n && MARKER.test(text)) err(file, 'leftover placeholder marker (TODO, TBD, [[FILL, lorem ipsum)');

  if (name.endsWith('.html')) {
    if (!/<html\b[^>]*\blang=/i.test(text)) err(file, 'missing lang attribute on <html>');
    if (!/<meta\b[^>]*charset=["']?utf-8/i.test(text)) err(file, 'missing <meta charset="utf-8">');
    if (!/<meta\b[^>]*name=["']viewport/i.test(text)) err(file, 'missing viewport meta tag');
    const title = text.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
    if (!title || !title[1].trim()) err(file, 'missing or empty <title>');
    if (!/<main\b/i.test(text)) err(file, 'missing <main> landmark');
    const h1 = (text.match(/<h1\b/gi) || []).length;
    if (h1 !== 1) warn(file, `expected exactly one <h1>, found ${h1}`);
    for (const img of tags(text, 'img')) {
      if (!/\balt=/i.test(img)) err(file, `image without alt: ${img.slice(0, 80)}`);
    }
    for (const a of tags(text, 'a')) {
      if (/target=["']?_blank/i.test(a) && !/rel=["'][^"']*noopener/i.test(a)) err(file, `target=_blank without rel=noopener: ${a.slice(0, 80)}`);
    }
    for (const el of ['script', 'link', 'img', 'iframe', 'source', 'video', 'audio']) {
      for (const tag of tags(text, el)) {
        if (/\b(src|href)=["']?(https?:)?\/\//i.test(tag)) err(file, `external resource (no third-party requests allowed): ${tag.slice(0, 90)}`);
      }
    }
    if (/\son[a-z]+=["']/i.test(text)) err(file, 'inline event handler (blocked by the Content-Security-Policy)');
    if (/<script\b(?![^>]*\bsrc=)[^>]*>/i.test(text)) err(file, 'inline <script> (blocked by the Content-Security-Policy)');
    if (/\sstyle=["']/i.test(text)) err(file, 'inline style attribute (blocked by the Content-Security-Policy)');
  }

  if (name.endsWith('.js') && !inI18n) {
    const rules = [
      [/\.(innerHTML|outerHTML)\s*\+?=/, 'assignment to innerHTML/outerHTML (use textContent)'],
      [/insertAdjacentHTML\s*\(/, 'insertAdjacentHTML (use createElement and textContent)'],
      [/document\.write(ln)?\s*\(/, 'document.write'],
      [/\beval\s*\(/, 'eval'],
      [/new\s+Function\s*\(/, 'new Function'],
      [/document\.cookie/, 'cookie access (site code must not set cookies)'],
      [/\b(fetch|XMLHttpRequest)\b[^;\n]*https?:\/\//, 'request to another origin'],
      [/\bimport\s*\(\s*['"]https?:/, 'remote dynamic import'],
      [/\bfrom\s+['"]https?:/, 'remote module import'],
      [/setAttribute\(\s*['"]style['"]/, 'style attribute set from JS (blocked by the CSP)']
    ];
    for (const [re, msg] of rules) if (re.test(text)) err(file, msg);
    if (/\b(localStorage|sessionStorage)\b/.test(text) && !['storage.js', 'theme-init.js'].includes(name)) warn(file, 'direct web-storage use; go through storage.js');
    if (/console\.(log|debug)\(/.test(text)) warn(file, 'console.log left in code');
  }

  if (name.endsWith('.css') && /@import|url\(\s*["']?(https?:)?\/\//i.test(text)) err(file, 'external @import or url() (no third-party requests allowed)');
}

// Secret scan over the whole repository (NFR-05: secret handling).
const SECRET_FILENAME = /(^\.env|\.pem$|\.key$|id_rsa|credential|secrets?\.|ftp.*(pass|cred))/i;
const SECRET_CONTENT = [
  [/ghp_[A-Za-z0-9]{20,}/, 'GitHub token'],
  [/github_pat_[A-Za-z0-9_]{20,}/, 'GitHub token'],
  [/AKIA[0-9A-Z]{16}/, 'AWS access key'],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, 'private key'],
  [/\b(password|passwd|pwd|api[_-]?key|secret|token)\b\s*[:=]\s*["'][^"']{6,}["']/i, 'possible hard-coded credential']
];
for (const file of walk(ROOT)) {
  const name = basename(file);
  if (rel(file).startsWith('scripts')) continue;
  if (SECRET_FILENAME.test(name) && name !== '.gitignore') err(file, 'file name looks like a secret or credential file');
  if (!/\.(html|js|mjs|css|json|md|txt|yml|yaml|php)$/i.test(name) && name !== '.htaccess') continue;
  const text = readFileSync(file, 'utf8');
  for (const [re, msg] of SECRET_CONTENT) if (re.test(text)) (msg.startsWith('possible') ? warn : err)(file, msg);
}

for (const w of warnings) console.warn(`warning  ${w}`);
for (const e of errors) console.error(`error    ${e}`);
console.log(`\nsite check: ${errors.length} error(s), ${warnings.length} warning(s)`);
process.exit(errors.length ? 1 : 0);
