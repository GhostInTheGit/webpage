# AGENTS.md: instructions for AI coding assistants

Read this file before changing anything in this repository.

## Scope

Personal website of Nurzhan (Information Systems, KBTU) for Software Engineering TSIS #01.
Purpose: portfolio + networking + personality. Six pages: Home, Education, Work & Projects,
Beyond Class, Contact (with privacy statement), 404.
Languages: Kazakh (`kk`, button "KZ"), Russian (`ru`), English (`en`), Italian (`it`).

**Out of scope:** accounts or login, databases, server-side code, analytics, ads, cookies,
third-party scripts, fonts or CDNs, embeds.

## Hard rules

1. **No invented facts.** Only use content the author provided. If something is missing, ask.
2. **No private data:** no phone number, home address, student ID, grades or documents.
3. **Text lives only in `site/i18n/*.js`.** Every key must exist in all four files with the
   same `{placeholders}`. Plain text only: no HTML in strings.
4. **Safe DOM:** set text with `textContent` / `setAttribute`. Never use `innerHTML`,
   `insertAdjacentHTML`, `document.write` or `eval`.
5. **Content-Security-Policy compatible:** no inline `<script>`, no `onclick=` attributes,
   no `style=` attributes. Use CSS classes and `el.style.setProperty` for dynamic values.
6. **Same-origin only:** no `fetch` or imports from other domains (the host blocks them anyway).
7. **Storage:** only `localStorage` keys `lang` and `theme`, only through `js/storage.js`
   (`theme-init.js` is the single exception because it runs before modules).
8. **Accessibility:** semantic landmarks, one `h1` per page, visible focus, keyboard support,
   alt text, contrast at least 4.5:1, respect `prefers-reduced-motion`.
9. **External links:** `target="_blank" rel="noopener noreferrer"` plus the
   `common.newTab` screen-reader text.
10. **No new dependencies** for the website. Dev tools in `scripts/` must be optional.

## Repository map

| Path | Role |
|---|---|
| `site/*.html` | Page skeletons with `data-i18n` keys; `<body data-page="...">` selects the page module |
| `site/js/main.js` | Entry point: layout, page module, translations |
| `site/js/i18n.js` | Language detection (URL `?lang=`, saved, browser, English), loading, `t()`, `apply()` |
| `site/js/layout.js` | Shared sidebar, top bar, footer, mobile drawer, language and theme switches |
| `site/js/config.js` | Contacts, languages, page list, last-updated date |
| `site/js/content.js` | Subjects, projects, stages, clubs, interests (ids and facts) |
| `site/js/pages/*.js` | Graph view, subject list, project filter, clubs, contact form |
| `site/css/tokens.css` | Colours (light and dark), type scale, spacing |
| `site/.htaccess` | HTTPS redirect, 404, security headers, caching |
| `scripts/` | `check-i18n.mjs`, `check-site.mjs` |
| `docs/` | Diagrams (Mermaid/PlantUML), AI log, test evidence |

## Commands

- Run locally: VS Code **Live Server** on `site/` (configured in `.vscode/settings.json`).
- Checks (Node.js 20+): `npm run check`, or `node scripts/check-i18n.mjs --unused`.
- Deploy: upload the contents of `site/` to InfinityFree `htdocs` (see README).

## Conventions

- Commit messages: `type(scope): summary [IDs]`, e.g. `feat(i18n): add Italian dictionary [FR-02]`.
  Types: feat, fix, refactor, style, docs, test, chore.
- Translation keys: lowercase dotted paths, `page.section.item` (e.g. `work.filter.count`).
- CSS: use tokens (`var(--accent)`), no hard-coded colours outside `tokens.css`.
- Keep functions small and commented; the author must be able to explain every line.

## Acceptance criteria to keep green

- Language switch on every page changes all text, `<title>` and `<html lang>`; the choice
  persists across pages; `?lang=kk|ru|en|it` (and `kz`) opens that language.
- Works from 320 px to wide screens with no horizontal scrolling; mobile menu closes on Escape
  and returns focus to the menu button.
- Contact form: localized error next to each invalid field, focus on the first one; a valid form
  opens the email app with the message prepared; nothing is stored.
- No critical or serious axe violations on any page in any language or theme.
- `npm run check` passes with 0 errors.
- Deployed site: `http://` redirects to `https://`; no broken links or missing files; 404 page works.

## When you finish a change

1. Run the checks and test the affected page in all four languages, light and dark, mobile and desktop.
2. Report what you changed, what you verified and anything you could not verify.
3. The author records the exchange in `docs/ai-log/`.
