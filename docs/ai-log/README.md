# AI log (Task 7)

The assignment needs **at least 6 meaningful AI exchanges** covering planning,
implementation, testing, debugging, refactoring and review, with exact prompts and
complete responses. Save each one as its own file here, then export them all to
`03_AI_Evidence.pdf`.

How to save an exchange: copy your message and the full AI response from the chat into a
new Markdown file (`01-planning.md`, `02-...`), then fill in the header below.

| ID | File | Date | Tool and model | Phase | Prompt summary | Output used | Problems found | Changes made | Verification |
|---|---|---|---|---|---|---|---|---|---|
| AI-01 | `01-planning.md` | 2–8 Dec 2026 | Claude (claude.ai); claude-opus-5-5 from 7 Dec | Planning | Brief analysis; stack choice (Astro, vanilla, FastAPI); pages, languages, design; VS Code and GitHub setup | Requirements and design (report sections 1–3); DD-01 | First draft assumed 3 languages and another page set; FastAPI cannot run on InfinityFree; Astro needs Node.js | Final scope set 7–8 Dec; vanilla JavaScript | Brief, calendar, host features |
| AI-02 | `00-initial-prompt.md` | 8 Dec 2026 | Claude, claude-opus-5-5 | Implementation | Initial prompt: build v1 from requirements, content, constraints, repository map | Version 1, 53 files | 404 page with relative paths (D-06); Mermaid syntax unverified | Absolute paths; diagrams rendered with Mermaid 11.4.1 | Live Server review; static checks |
| AI-03 | `03-testing.md` | 8 Dec 2026 | Claude, claude-opus-5-5 | Testing | Check scripts; Playwright sweep 4 languages × 2 themes × 2 sizes; axe | `docs/test-evidence/2026-12-08-automated-checks.md` | D-01 to D-05 | All fixed and retested | Second sweep: 0 serious axe issues |
| AI-04 | `04-debugging.md` | 8 Dec 2026 | Claude, claude-opus-5-5 | Debugging (and deployment) | Form message from Outlook not arriving in Gmail; FileZilla deployment | Diagnosis steps; upload steps | mailto cannot confirm delivery | D-07 logged; retest from another account | Live checks TC-22, TC-26 |
| AI-05 | `05-refactoring.md` | [[FILL]] | | Refactoring | | | | | |
| AI-06 | `06-review.md` | [[FILL]] | | Agentic review | Review against requirements, security, accessibility, maintainability | | | Log ≥3 accepted, 1 corrected, 1 rejected | |

Tip: paste the requirements, AGENTS.md and the relevant files into every prompt
(context engineering), and say so in the "Prompt summary" column.
