/*
 * config.js: site-wide settings. Edit here, not in the pages.
 */
export const SITE = {
  lastUpdated: '2026-12-08',          // shown in the footer, formatted per language
  email: 'nurzhanabdyk@gmail.com',
  linkedin: 'https://linkedin.com/in/nurzhan-abdik-753b80343',
  github: 'https://github.com/GhostInTheGit',
  githubHandle: 'GhostInTheGit'
};

/* Supported languages. `code` is the HTML lang value, `label` is the button text. */
export const LANGUAGES = [
  { code: 'kk', label: 'KZ', name: 'Қазақша' },
  { code: 'ru', label: 'RU', name: 'Русский' },
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'it', label: 'IT', name: 'Italiano' }
];
export const DEFAULT_LANG = 'en';
export const LANG_ALIASES = { kz: 'kk' };   // ?lang=kz also works

/* Pages shown in the sidebar, in order. */
export const PAGES = [
  { id: 'home', href: 'index.html', key: 'nav.home', icon: 'home' },
  { id: 'education', href: 'education.html', key: 'nav.education', icon: 'book' },
  { id: 'work', href: 'work.html', key: 'nav.work', icon: 'briefcase' },
  { id: 'beyond', href: 'beyond.html', key: 'nav.beyond', icon: 'spark' },
  { id: 'contact', href: 'contact.html', key: 'nav.contact', icon: 'mail' }
];
