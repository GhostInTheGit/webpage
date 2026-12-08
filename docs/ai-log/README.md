# AI log (Task 7)

The assignment needs **at least 6 meaningful AI exchanges** covering planning,
implementation, testing, debugging, refactoring and review, with exact prompts and
complete responses. Save each one as its own file here, then export them all to
`03_AI_Evidence.pdf`.

How to save an exchange: copy your message and the full AI response from the chat into a
new Markdown file (`01-planning.md`, `02-...`), then fill in the header below.

| ID | File | Date | Tool and model | Phase | Prompt summary | Output used | Problems found | Changes made | Verification |
|---|---|---|---|---|---|---|---|---|---|
| AI-01 | `01-planning.md` | 2–7 Dec 2026 | Claude (claude.ai) | Planning | Requirements analysis of the brief, scope, stack choice (Astro vs vanilla vs FastAPI), content questions | Requirements baseline, design decisions, report draft | First plan assumed 3 languages and a different page set; FastAPI not possible on InfinityFree | Scope changed to 4 languages, 6 pages, vanilla stack | Checked against the assignment brief and InfinityFree docs |
| AI-02 | `00-initial-prompt.md` | 8 Dec 2026 | Claude, claude-opus-5-5 | Implementation | Initial prompt: build v1 from requirements | All files in the first `site/` commit | [[FILL after review]] | [[FILL]] | Live Server, checks, browser tests |
| AI-03 | `03-testing.md` | 8 Dec 2026 | Claude, claude-opus-5-5 | Testing | Automated checks: i18n parity, static checks, Playwright in 4 languages × 2 themes × 2 sizes, axe | Test results in `docs/test-evidence/` | Low contrast on project numbers; mobile graph labels overlapping; date shown as "M12" for Kazakh | Fixed all three | Re-ran axe: 0 serious violations |
| AI-04 | `04-debugging.md` | [[FILL]] | | Debugging | | | | | |
| AI-05 | `05-refactoring.md` | [[FILL]] | | Refactoring | | | | | |
| AI-06 | `06-review.md` | [[FILL]] | | Agentic review | Ask an agent to review the code against requirements, security, accessibility, maintainability | | | Log ≥3 accepted, 1 corrected, 1 rejected suggestion | |

Tip: paste the requirements, AGENTS.md and the relevant files into every prompt
(context engineering), and say so in the "Prompt summary" column.
