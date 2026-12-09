/*
 * main.js: entry point for every page.
 * Order: shared layout -> page content (with translation keys) -> translations
 * -> reveal the page -> motion. Each page declares itself with <body data-page="...">.
 */
import { init as initI18n, t } from './i18n.js';
import { renderLayout, showToast } from './layout.js';

const PAGE_MODULES = {
  home: () => import('./pages/home.js'),
  education: () => import('./pages/education.js'),
  work: () => import('./pages/work.js'),
  beyond: () => import('./pages/beyond.js'),
  contact: () => import('./pages/contact.js')
};

const root = document.documentElement;

async function start() {
  const page = document.body.dataset.page;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) root.classList.add('motion');

  renderLayout(page);
  const loader = PAGE_MODULES[page];
  if (loader) {
    const module = await loader();
    module.init?.();
  }
  const languageFailed = await initI18n();
  if (languageFailed) showToast(t('lang.loadError'));
}

start()
  .catch(() => { /* the page still shows; the English fallback covers missing text */ })
  .finally(() => root.classList.remove('i18n-pending'));
