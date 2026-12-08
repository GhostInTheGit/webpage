# Automated checks, first version (8 December 2026)

Run by the AI assistant (Claude) in a cloud test environment on the code in `site/`,
served by a local static server. Re-run them yourself on the deployed site (Task 6).

## Static checks

| Check | Command | Result |
|---|---|---|
| Dictionary parity (kk, ru, en, it) | `node scripts/check-i18n.mjs` | 169 keys in each language, 0 errors, 0 warnings |
| Static site rules and secret scan | `node scripts/check-site.mjs` | 0 errors, 0 warnings |
| Diagram syntax | Mermaid 11.4.1 render of all `.mmd` files | 5 of 5 rendered |

## Browser sweep (Playwright, Chromium)

6 pages × 4 languages × 2 themes (light, dark) × 2 viewports (1280×860, 360×760) = **96 page views**.

| What was checked | Result |
|---|---|
| Every `data-i18n` element has text (no empty or raw keys) | Pass, all 96 views |
| `<html lang>` and `<title>` change with the language | Pass |
| No horizontal scrolling | Pass at 360 px and 1280 px |
| Console errors or warnings | None |
| axe-core 4.10.2 (WCAG 2 A/AA, best practice), en and kk, both themes | First run: 1 serious issue (contrast of project numbers). After fix: 0 critical, 0 serious, 0 moderate |

## Behaviour tests

| Test | Result |
|---|---|
| Mobile menu opens, focus moves into the menu, Escape closes it and focus returns to the menu button | Pass |
| Language chosen on one page persists on the next page (RU on Work → Beyond Class opens in Russian) | Pass |
| Project filter "Concept" shows 2 of 7 projects and updates the count text | Pass |
| Empty form submit: localized error under each field, summary shown, focus on "name" | Pass |
| Valid form submit opens `mailto:` with encoded subject and body; success message shown | Pass |
| `<script>` typed in the message stays plain text (no script executed or inserted) | Pass |
| Error and success messages re-translate when the language changes | Pass (checked EN → IT) |

## Defects found and fixed

| ID | Found by | Problem | Fix |
|---|---|---|---|
| D-01 | axe | Project numbers (#46…) had 3.3:1 contrast | Use the muted text colour (6.4:1 light) |
| D-02 | Screenshot review | Mobile graph: labels overlapped the caption; "Жұмыс және жобалар" cut off at the right edge | Caption moved below the graph; edge labels anchored inwards on narrow screens |
| D-03 | Screenshot review | Kazakh footer date shown as "2026 M12 8" in browsers without Kazakh month names | Fallback to dd.mm.yyyy |
| D-04 | Screenshot review | Sidebar colour ended at screen height on long pages | Sidebar colour painted on the full page column |
| D-05 | Screenshot review | Email address broke mid-word on phones | Contact rows stack on narrow screens |

## Not yet tested (needs the real browser, phone and host)

- Deployed site: HTTPS redirect, `.htaccess` headers, 404 page, Kazakh letters on the server
- Safari (macOS and iOS), Firefox, Chrome on Android
- Screen reader pass (NVDA, VoiceOver or TalkBack)
- Manual user test with another person
- Lighthouse performance on the live site
