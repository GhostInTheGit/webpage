/*
 * layout.js: shared sidebar, top bar and footer, rendered once for every page
 * (DD-06), plus the sidebar toggle (collapsible on desktop, a drawer on
 * phones), the language switch and the theme toggle.
 */
import { h, icon } from './dom.js';
import { t, getLanguage, setLanguage, onChange } from './i18n.js';
import { storage } from './storage.js';
import { PAGES, LANGUAGES, SITE } from './config.js';

/* Site root URL, so links also work from the 404 page at any depth. */
const ROOT = new URL('../', import.meta.url);
export const pageUrl = (href) => new URL(href, ROOT).href;

let menuButton;

export function renderLayout(pageId) {
  renderSidebar(pageId);
  renderTopbar(pageId);
  renderFooter();
  setupDrawer();
  onChange(() => { updateThemeButton(); updateLangButtons(); renderUpdatedDate(); updateMenuButton(); });
}

/* ---------- sidebar ---------- */

function renderSidebar(pageId) {
  const slot = document.querySelector('[data-slot="sidebar"]');
  if (!slot) return;
  slot.id = 'sidebar';

  const head = h('div', { class: 'sidebar-head' },
    h('a', { class: 'brand', href: pageUrl('index.html') },
      h('span', { class: 'brand-mark', 'aria-hidden': 'true' }, 'N'),
      h('span', { dataset: { i18n: 'brand.name' } })
    ),
    h('button', { class: 'icon-btn drawer-close', type: 'button', dataset: { i18nAttr: 'aria-label:nav.close' }, onclick: closeDrawer }, icon('close'))
  );

  const list = h('ul', { class: 'nav-list' },
    PAGES.map((page) => h('li', {},
      h('a', {
        class: 'nav-link',
        href: pageUrl(page.href),
        'aria-current': page.id === pageId ? 'page' : null
      }, icon(page.icon), h('span', { dataset: { i18n: page.key } }))
    ))
  );

  const nav = h('nav', { dataset: { i18nAttr: 'aria-label:nav.main' } },
    h('p', { class: 'nav-group-label', 'aria-hidden': 'true', dataset: { i18n: 'nav.pages' } }),
    list
  );

  slot.replaceChildren(head, nav);
}

/* ---------- top bar ---------- */

function renderTopbar(pageId) {
  const slot = document.querySelector('[data-slot="topbar"]');
  if (!slot) return;
  const page = PAGES.find((p) => p.id === pageId);

  menuButton = h('button', {
    class: 'icon-btn menu-btn', type: 'button',
    'aria-controls': 'sidebar', 'aria-expanded': 'false',
    onclick: onMenuButton
  }, icon('sidebar'));

  const crumbs = h('nav', { class: 'crumbs', dataset: { i18nAttr: 'aria-label:nav.breadcrumb' } },
    h('a', { class: 'crumb-root', href: pageUrl('index.html'), dataset: { i18n: 'brand.name' } }),
    h('span', { class: 'sep', 'aria-hidden': 'true' }, '/'),
    h('span', { 'aria-current': 'page', dataset: { i18n: page ? page.key : `meta.${pageId}.crumb` } })
  );

  const langSwitch = h('div', { class: 'lang-switch', role: 'group', dataset: { i18nAttr: 'aria-label:lang.label' } },
    LANGUAGES.map((lang) => h('button', {
      type: 'button',
      lang: lang.code,
      title: lang.name,
      'aria-label': `${lang.label} (${lang.name})`, // contains the visible code: WCAG 2.5.3
      'aria-pressed': 'false',
      dataset: { lang: lang.code },
      onclick: () => chooseLanguage(lang.code)
    }, lang.label))
  );

  const themeButton = h('button', { class: 'icon-btn theme-btn', type: 'button', onclick: toggleTheme });

  slot.replaceChildren(menuButton, crumbs, h('div', { class: 'topbar-actions' }, langSwitch, themeButton));
  updateThemeButton();
  updateMenuButton();
}

async function chooseLanguage(code) {
  if (code === getLanguage()) return;
  try {
    await setLanguage(code, { fromUser: true });
    announce(t('lang.changed'));
  } catch {
    showToast(t('lang.loadError'));
  }
}

function updateLangButtons() {
  for (const button of document.querySelectorAll('.lang-switch button')) {
    button.setAttribute('aria-pressed', String(button.dataset.lang === getLanguage()));
  }
}

/* ---------- theme ---------- */

function currentTheme() {
  const set = document.documentElement.getAttribute('data-theme');
  if (set) return set;
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function toggleTheme() {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  storage.set('theme', next);
  updateThemeButton();
}

function updateThemeButton() {
  const button = document.querySelector('.theme-btn');
  if (!button) return;
  const dark = currentTheme() === 'dark';
  button.replaceChildren(icon(dark ? 'sun' : 'moon'));
  const label = t(dark ? 'theme.toLight' : 'theme.toDark');
  button.setAttribute('aria-label', label);
  button.setAttribute('title', label);
}

/* ---------- footer ---------- */

function renderFooter() {
  const slot = document.querySelector('[data-slot="footer"]');
  if (!slot) return;
  slot.replaceChildren(h('div', { class: 'footer-inner' },
    h('a', { href: pageUrl('contact.html#privacy'), dataset: { i18n: 'nav.privacy' } }),
    h('span', { class: 'updated' }),
    h('span', { dataset: { i18n: 'footer.ai' } }),
    h('span', { dataset: { i18n: 'footer.copyright' } })
  ));
}

function renderUpdatedDate() {
  const el = document.querySelector('.site-footer .updated');
  if (!el) return;
  let date = SITE.lastUpdated;
  const when = new Date(`${SITE.lastUpdated}T12:00:00`);
  try {
    date = new Intl.DateTimeFormat(getLanguage(), { dateStyle: 'long' }).format(when);
    // Some browsers have no month names for a language and print "M12"; use dd.mm.yyyy then.
    if (/\bM\d/.test(date)) date = when.toLocaleDateString('ru-RU');
  } catch { /* keep ISO date */ }
  el.textContent = t('footer.updated', { date });
}

/* ---------- sidebar: collapsible on desktop, drawer on phones (AC-05, AC-06) ---------- */

const desktop = matchMedia('(min-width: 900px)');

function setupDrawer() {
  const scrim = document.querySelector('.scrim');
  scrim?.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && document.body.classList.contains('nav-open')) closeDrawer();
  });
  document.querySelector('[data-slot="sidebar"]')?.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeDrawer({ restoreFocus: false });
  });
  desktop.addEventListener('change', (e) => {
    if (e.matches) closeDrawer({ restoreFocus: false });
    updateMenuButton();
  });
}

function onMenuButton() {
  if (desktop.matches) toggleSidebar();
  else openDrawer();
}

/* Desktop: hide or show the sidebar; the choice is remembered (storage key "sidebar"). */
function toggleSidebar() {
  const collapsed = document.documentElement.classList.toggle('sidebar-collapsed');
  storage.set('sidebar', collapsed ? 'collapsed' : 'open');
  updateMenuButton();
}

function updateMenuButton() {
  if (!menuButton) return;
  let expanded;
  let key;
  if (desktop.matches) {
    expanded = !document.documentElement.classList.contains('sidebar-collapsed');
    key = expanded ? 'nav.sidebarHide' : 'nav.sidebarShow';
  } else {
    expanded = document.body.classList.contains('nav-open');
    key = expanded ? 'nav.close' : 'nav.open';
  }
  menuButton.setAttribute('aria-expanded', String(expanded));
  menuButton.setAttribute('aria-label', t(key));
  menuButton.setAttribute('title', t(key));
}

function openDrawer() {
  document.body.classList.add('nav-open');
  setBackgroundInert(true);
  updateMenuButton();
  document.querySelector('#sidebar .nav-link')?.focus();
}

function closeDrawer({ restoreFocus = true } = {}) {
  if (!document.body.classList.contains('nav-open')) return;
  document.body.classList.remove('nav-open');
  setBackgroundInert(false);
  updateMenuButton();
  if (restoreFocus) menuButton?.focus();
}

/* Keyboard focus stays inside the open drawer: the page behind the overlay cannot be
   focused. The drawer's own close button and Escape close it (review finding RV-03). */
function setBackgroundInert(on) {
  for (const el of document.querySelectorAll('.column, .skip-link')) el.inert = on;
}

/* ---------- announcements ---------- */

export function announce(message) {
  const region = document.getElementById('sr-status');
  if (!region) return;
  region.textContent = '';
  setTimeout(() => { region.textContent = message; }, 50);
}

let toastTimer;
export function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = h('div', { class: 'toast', role: 'status' });
    document.body.append(toast);
  }
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 5000);
}
