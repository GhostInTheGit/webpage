# AI-01 · Initial prompt (first version of the website)

- **Date:** 8 December 2026
- **Tool:** Claude (claude.ai, linked to VS Code project folder D:\MyWebpage)
- **Model:** claude-opus-5-5 (as shown in the session)
- **Phase:** Implementation, first version
- **How this prompt was made:** compiled from my answers to the assistant's questions in the
  same chat (scope, pages, languages, content, design wishes, stack). Below is the exact
  specification the first version was generated from.
- **First usable output:** the first commit that adds `site/` (record its commit ID here: `[[FILL: commit ID]]`)

---

## Prompt

You are my coding assistant for the Software Engineering TSIS #01 assignment at KBTU.
Build the first version of my personal website from the requirements below. I am
responsible for every line, so write clear, commented, minimal code that I can explain.

### Goal and audience
A personal website that is **portfolio + networking + a bit of personality**.
Audience: instructor and TAs (grading), recruiters and ML teams (internships),
classmates and collaborators. Main message: I focus on machine learning and I am
open to internships and collaboration.

### Hard constraints
- Hosting: InfinityFree free hosting, subdomain `nurzhan.freedev.app`, HTTPS.
  Plain static files only (PHP possible but not needed). No build step, no Node needed to run.
- Host facts: files must be inside `htdocs`; max 10 MB per file; HTTPS exists on free
  subdomains but is not forced, so add a redirect in `.htaccess`; a mandatory browser
  check sets a `__test` cookie and blocks cross-origin requests and non-browser clients.
- Stack: vanilla HTML, CSS and JavaScript (ES modules). No frameworks, no CDNs,
  no third-party requests, no web fonts, no analytics, no cookies set by site code.
- Languages: **Kazakh (kk, shown as KZ), Russian (RU), English (EN), Italian (IT)**,
  complete for all content, navigation, buttons, validation messages, page titles.
  Correct `<html lang>`, UTF-8. Switch on every page; remember the choice;
  `?lang=xx` link opens a given language (also accept `kz`).
- Responsive (320 px to wide desktop), accessible (WCAG 2.2 AA target: landmarks,
  skip link, keyboard, visible focus, contrast, alt text), fast.
- Security: insert translated text with `textContent` only; validate form input;
  `rel="noopener noreferrer"` on external links; strict Content-Security-Policy via `.htaccess`.
- Do not invent facts. Use only the content below. Mark missing content clearly.

### Pages
1. **Home**: heading "Hi, I'm Nurzhan"; short intro; ML focus; "open to internships
   and collaboration" callout; what I'm doing now; links to the other pages; future plans.
2. **Education**: KBTU, major Information Systems, 3rd year (junior); previous high
   school School-Lyceum №54, Astana; photo placeholders for university and school
   (I will add photos later); completed subjects.
3. **Work & Projects**: internship + projects with stage.
4. **Beyond Class**: clubs and interests.
5. **Contact**: email and links, contact form with client-side validation and
   privacy-preserving delivery (form opens the visitor's email app via `mailto:`,
   nothing stored on the site), privacy statement.
6. **404** page in the visitor's language.

### Content
- Completed subjects (in this order): Linear Algebra, Calculus 1, Calculus 2,
  Discrete math, ADS, Databases, Statistics, Intro to machine learning, OOP,
  Web Development. Add one accurate one-line description each (I will verify).
- Internship: AlfaCenter research center, ML Engineer, July 2026 – October 2026.
  Nothing about the project done there.
- Projects (number – one-liner – stage):
  - Project 46 – Analysis of EV adoption likelihood dataset – in progress
  - Project 47 – Comparison of Tabular ML, DL, FM Models – in progress
  - Project 48 – Sleep Stages Classification – in progress
  - Project 49 – Fraud Detection using unsupervised ML – concept
  - Project 50 – Academy Award Dataset Analysis – in progress
  - Project 51 – Spotify Music Dataset Analysis – in progress
  - Project 52 – MLB: ML-driven Bank – concept
  Stages: published / in progress / concept. Show the number small (#46) and the
  one-liner as the card title.
- Clubs: OTE entertainment – member; IDC KBTU – member; Shade – Head of SMM.
- Interests: machine learning, films, music, UFC.
- Plans: get a junior ML engineer position; a master's in data science or a related field.
- Contact: nurzhanabdyk@gmail.com; LinkedIn https://linkedin.com/in/nurzhan-abdik-753b80343;
  GitHub https://github.com/GhostInTheGit
- No phone, address, student ID, grades or documents.

### Design
Inspired by the calm, practical feel of the Obsidian note app (not a copy: no logo,
no exact branding). Left sidebar like a file explorer, note-like content column,
callouts and tags. Colours: light mode white / light grey / purple; dark mode black /
dark grey / purple. Follow the system theme by default, with a toggle that is remembered.
Subtle animations that respect `prefers-reduced-motion`.

### Architecture
- One HTML file per page; visible text only in `site/i18n/{kk,ru,en,it}.js`
  (flat dotted keys), bound with `data-i18n` / `data-i18n-attr`.
- Shared sidebar, top bar and footer rendered once by `js/layout.js`.
- Structured content (subjects, projects, clubs, contacts) in `js/content.js` and `js/config.js`.
- Storage: `localStorage` keys `lang` and `theme` only, through `js/storage.js`.

### Repository deliverables
README.md, AGENTS.md (scope, commands, conventions, acceptance criteria), .gitignore,
LICENSE, `.vscode` settings for Live Server, diagram sources in `docs/diagrams/`,
static check scripts in `scripts/`.
