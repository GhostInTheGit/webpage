# Agentic code review (9 December 2026)

- **Reviewer:** Claude (claude-opus-5-5), acting as code-review agent on the author's request
- **Scope:** everything in `site/` (6 pages, `.htaccess`, 3 CSS files, 13 JavaScript modules,
  4 dictionaries) and `scripts/`, against `AGENTS.md` and the report's requirements:
  four-language behaviour, accessibility (WCAG 2.2 AA target), privacy, security,
  maintainability, dependability
- **Method:** read the code; ran `check-i18n.mjs` and `check-site.mjs`; reproduced each
  suspected problem in a browser (Playwright) before proposing a fix; re-tested after fixing
- **Verification by the author:** [[FILL: e.g. "I read each finding and the diff, and
  re-checked the site in Live Server and on the phone"]]

## Findings and decisions

| ID | Area | Finding (evidence) | Decision | Reason | Change |
|---|---|---|---|---|---|
| RV-01 | Dependability (NFR-09) | If the chosen language file fails on first load, `i18n.init()` silently falls back to English, while NFR-09 requires a notice. Reproduced by blocking `kk.js` and opening `?lang=kk`: English shown, no message | Accepted | Requirement says a notice must be shown; silent fallback confuses a Kazakh visitor | `init()` now returns whether the wanted language failed; `main.js` shows the localized notice. Retested: notice shown |
| RV-02 | Accessibility (WCAG 2.5.3 Label in Name) | Language buttons show "KZ", "RU"… but their accessible name was only "Қазақша", "Русский"…, so a voice-control user saying "click KZ" fails | Accepted | WCAG AA failure that automated axe does not flag | `aria-label` is now "KZ (Қазақша)" etc.; visible code + full name |
| RV-03 | Accessibility (focus management) | With the phone drawer open, Tab moved focus behind the dark overlay into the hidden page. Reproduced at 360 px | Accepted | Keyboard users lose track of focus; WCAG 2.4.11 Focus Not Obscured | Page column and skip link are `inert` while the drawer is open; Escape and the drawer's close button still close it. Retested: Tab stays in the drawer |
| RV-04 | Performance (NFR-06) | Suggested: "remove `loading="lazy"` from all images, because lazy loading delays the largest image" | Corrected | Only the first photo is above the fold; making the school photo eager would load 190 KB that most visitors never scroll to. Lighthouse confirmed the issue only for the first image (D-10) | First photo: `fetchpriority="high"`, eager, re-encoded to 87 KB; school photo stays lazy. LCP 2.7 s → 2.2–2.3 s |
| RV-05 | Maintainability | Suggested: compute the footer's "Last updated" date automatically from `document.lastModified` instead of `SITE.lastUpdated` in `config.js` | Rejected | `document.lastModified` reports the file's upload time on the server (or the request time for some responses), which changes on every re-upload even without content changes and differs between pages. A manual, reviewed date is more truthful and is documented in the README | None |
| RV-06 | Security | Checked: no `innerHTML`/`eval`; form input only URL-encoded into `mailto:`; external links `rel="noopener noreferrer"`; CSP allows only same-origin files; no secrets in the repository | No issue | Verified live: CSP and security headers present | None |
| RV-07 | Privacy | Checked: privacy statement matches behaviour after the sidebar change (storage keys `lang`, `theme`, `sidebar`; host cookie `__test` disclosed) | No issue | Verified live in DevTools-style inspection: no third-party requests | None |
| RV-08 | Optional, debatable | The 3-second safety timer in `theme-init.js` may show untranslated (empty) text on a very slow connection before translations arrive | Kept as is | Showing the page late is better than a blank page forever if a script fails; English loads in parallel and the dictionaries are small (3–5 KB compressed) | None |

## Result

3 accepted (RV-01, RV-02, RV-03), 1 corrected (RV-04), 1 rejected (RV-05).
After the fixes: both check scripts pass with 0 errors; axe reports 0 critical, serious or
moderate issues on 24 page views (6 pages × 4 languages); Lighthouse mobile scores 96–100.
