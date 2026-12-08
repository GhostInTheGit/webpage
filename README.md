# Nurzhan · personal website

Portfolio, networking and a bit of personality: a personal website in Kazakh, Russian,
English and Italian, built for **Software Engineering 1 · TSIS #01** at KBTU.

- **Live site:** https://nurzhan.freedev.app
- **Stack:** plain HTML, CSS and JavaScript (ES modules). No framework, no build step, no dependencies.
- **Hosting:** InfinityFree free hosting with HTTPS.

## Pages

| Page | File | What it shows |
|---|---|---|
| Home | `site/index.html` | Introduction, graph view of the site, "open to" callout, now, next steps |
| Education | `site/education.html` | KBTU and major, high school, completed subjects |
| Work & Projects | `site/work.html` | ML Engineer internship, projects with stage filter |
| Beyond Class | `site/beyond.html` | Clubs and interests |
| Contact | `site/contact.html` | Email and links, contact form, privacy statement |
| 404 | `site/404.html` | Friendly "page not found" in the visitor's language |

## Run it locally

1. Open the folder in VS Code.
2. Install the recommended extensions (VS Code suggests them from `.vscode/extensions.json`).
3. Right-click `site/index.html` → **Open with Live Server**. The site opens at `http://127.0.0.1:5500/`.

Opening the HTML file by double-clicking does **not** work: browsers block JavaScript modules on `file://`.

## Project structure

```
site/                  everything that is uploaded to InfinityFree (htdocs)
  *.html               one file per page; text comes from the dictionaries
  .htaccess            HTTPS redirect, 404 page, security headers
  css/                 tokens.css (colours, type), base.css (layout), components.css
  js/                  main.js (entry), i18n.js, layout.js, storage.js, config.js,
                       content.js (projects, subjects, clubs), dom.js (helpers, icons)
  js/pages/            page-specific code (graph view, filters, contact form)
  i18n/                kk.js, ru.js, en.js, it.js: all visible text
  assets/              favicon and photos
scripts/               optional checks (need Node.js 20+)
docs/                  diagrams, AI log, test evidence
AGENTS.md              rules for AI assistants working on this repository
```

## Common edits

- **Change any text:** edit the key in all four files in `site/i18n/`. Never put text in the HTML.
- **Add a project:** add `{ num: 53, stage: 'progress' }` to `PROJECTS` in `site/js/content.js`,
  then add `"projects.p53.title"` to all four dictionaries. Stages: `progress`, `concept`, `published`.
- **Add the photos:** see `site/assets/img/README.txt`.
- **Change email or links:** `site/js/config.js` and the links in `site/contact.html`.
- **Update the "last updated" date:** `lastUpdated` in `site/js/config.js`.

## Checks

With Node.js installed: `npm run check` runs

- `scripts/check-i18n.mjs`: all four dictionaries have the same keys and placeholders, nothing is left untranslated, every key used in the code exists.
- `scripts/check-site.mjs`: lang, charset, titles, alt text, no external requests, no inline scripts or styles (they would be blocked by the security policy), no unsafe DOM APIs, no secrets in the repository.

## Deploy to InfinityFree

1. Open the InfinityFree control panel → **File Manager** (or connect with FileZilla using the FTP details).
2. Open the `htdocs` folder of `nurzhan.freedev.app` and delete the default `index2.html` if present.
3. Upload the **contents** of `site/` (not the folder itself), including the hidden `.htaccess` file.
4. Open `http://nurzhan.freedev.app` and check that it redirects to `https://`.
5. Test every page in all four languages on a phone and a computer.

Never commit FTP passwords or put them in screenshots.

## Licence

Code: MIT (see `LICENSE`). Text and photos: © 2026 Nurzhan Abdyk, all rights reserved.
Built with AI assistance (Claude); every file was reviewed by the author. See `docs/ai-log/`.
