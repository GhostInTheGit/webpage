# TSIS #01 · AI Evidence

- **Student:** Nurzhan Abdik, Information Systems, KBTU, 3rd year
- **Course:** Software Engineering 1, TSIS #01 (vibe-coded personal website)
- **Website:** https://nurzhan.freedev.app
- **Repository:** https://github.com/GhostInTheGit/webpage
- **Vibe-coding platform:** Claude (claude.ai and the Claude desktop app, linked to the VS Code project folder `D:\MyWebpage`)
- **Model shown in the session:** claude-opus-5-5 (from 7 December 2026; the 2–3 December planning used Claude on claude.ai)

## How to read this file

- Six meaningful exchanges are recorded, one per phase the brief names: planning, implementation, testing, debugging, refactoring and review.
- **Prompt** is my message exactly as I typed it (typos kept). Where my message attached a file, the attachment is named.
- **Response** is the assistant's reply text exactly as shown in the chat. Tool activity that ran in between (reading files, writing files into the project, running tests in a browser) is summarised in *italics*, because it is not part of the reply text.
- **Evaluation** is my assessment: what I used, what was wrong, what I changed and how I verified it.

| ID | Date | Phase | Topic |
|---|---|---|---|
| AI-01 | 3 and 7–8 Dec 2026 | Planning | Requirements analysis of the brief; stack choice (Astro, vanilla, FastAPI) |
| AI-02 | 8 Dec 2026 | Implementation | First version generated from the initial prompt |
| AI-03 | 9 Dec 2026 | Testing | Additional live and local tests, Lighthouse, accessibility |
| AI-04 | 8 Dec 2026 | Debugging | Live site showed old files; subjects disappeared (D-08) |
| AI-05 | 8 Dec 2026 | Refactoring | Subjects restructured into two groups, Advanced Statistics added |
| AI-06 | 9 Dec 2026 | Review | Agentic code review with accepted, corrected and rejected findings |

---

## AI-01 · Planning

### Part 1 · Requirements analysis (3 December 2026)

**Prompt** (with the assignment file `SWE TSIS.md` attached)

> here is the full requirements

**Response**

> The deadline is **December 06, 2026, 23:59**, which is four days from today. This is mostly an engineering-evidence assignment, with the website as one part of it. A website without verifiable evidence counts as incomplete, so you need to collect evidence as you build rather than reconstruct it afterward.
>
> **What you must deliver (by email to kibo.kz.contact.01@gmail.com, subject "Software Engineering - TSIS #01 - Surname Name")**
>
> 1. `01_Report.pdf`: requirements, backlog, privacy/ethics review, diagrams, design decisions, traceability table, test evidence, launch evidence, 400-600 word reflection
> 2. Repository link: source, README.md, AGENTS.md, PlantUML/Mermaid source
> 3. `03_AI_Evidence.pdf`: at least 6 full prompt/response exchanges plus your evaluation
> 4. `04_Demo.txt`: HTTPS URL, final commit ID, known limitations (no passwords)
>
> Wrong formatting means rejection with no resubmission, so follow the names exactly. Also email the right address and don't cc z.aldamuratov@kbtu.kz.
>
> **Suggested stack**
> Plain HTML, CSS and vanilla JS, with Bootstrap or Tailwind if you want. It uploads straight to InfinityFree with no build step and is easy to explain in the demo. For languages, use a translation file per language (kk, ru, en), `data-i18n` attributes in the HTML, a selector in the header, the choice saved in localStorage, and `<html lang>` updated on switch. A free host can sometimes interfere with fetching JSON files, so put translations in `.js` files instead. That's a good design decision to document, along with the trade-off against a fetch-based approach.
>
> **4-day plan**
>
> | Day | Focus |
> |---|---|
> | **Dec 2 (today)** | Requirements: audience, scope, risks; 8+ FR, 6+ NFR with IDs; 6+ user stories with Given/When/Then; backlog with 2 iterations. Content inventory and public/private/omitted table. Set up the repo and start an "AI log" file. Create your InfinityFree account and subdomain now, since activation can take time. |
> | **Dec 3** | Design: sitemap, mobile and desktop wireframes, one Mermaid sequence/use-case diagram, one component diagram, architecture and language-switching explanation. Write the exact initial prompt (with requirements, design and constraints included) and generate the first version in Bolt.new or similar. Save the prompt and the first usable output. |
> | **Dec 4** | Refine: inspect the generated code, remove placeholders and unused packages, finish all three languages, check Kazakh characters, accessibility (alt text, contrast, semantic HTML, keyboard use), animations. Write README.md and AGENTS.md. Deploy to InfinityFree over HTTPS. |
> | **Dec 5** | Testing: 12+ tests mapped to acceptance criteria in a traceability table, manual testing with one other person, agent code review (3 accepted, 1 corrected, 1 rejected suggestion with reasons), security review. Take screenshots. |
> | **Dec 6** | Write the reflection, assemble the PDFs and `04_Demo.txt`, tag the release, and email well before 23:59. |
>
> **Content to prepare**
> Your site needs the following:
>
> - A home page with a language selector
> - Education (KBTU, your major, your previous high school)
> - Completed subjects
> - Interests and achievements
> - Extracurriculars
> - Future plans
> - Projects
> - Safe contact links
> - A privacy statement
>
> Don't publish your phone number, address, grades, documents or private IDs. Get permission before using anyone else's photo or details. For contact, a professional link or a dedicated email works.
>
> **Two things to do now**
>
> - **Checkpoints:** the five teacher checkpoints (requirements, design, prototype, quality, launch) may be partly past. Ask your instructor or TA which ones still apply, and record what changed after each, since the backlog needs that.
> - **AI evidence:** copy every important prompt and response into a log as you go, with the tool name, date, problems found and your changes. Reconstructing it later is painful.
>
> Do you want me to start with the requirements baseline? If you tell me your major, interests and what you want to showcase, I can draft the FR/NFR list, user stories and acceptance criteria in the exact format they ask for, and then the initial AI prompt for Bolt.new.

### Part 2 · Scope and stack decision (7–8 December 2026)

**Prompt**

> 1. I still can pass my work after the deadline because busy for a uni event, but I have around ~20 hours at max
> 2. let's use astro if it is most suitable. I like the obsidian app and website design, simple and practical. Colors also from obsidian: white, light grey, purple for ight mode, black, dark grey and purple for dark mode
> 3. At the top of home page just "Hi, I'm Nurzhan". My major in KBTU is Information systems, 3rd year of study or just write junior, I will provide the photos of my high school and uni later, put placeholders for now in education page
> 4. Linear Algebra, Calculus 1, Calculus 2, Discrete math, ADS, Databases, Statistics, Intro to machine learning, OOP, Web Development
> 5. Internship at AlfaCenter research center July 2026 - October 2026. For projects I will list projects at different stages, make it as Title, one line description below it and stage: published\in progress\concept
> 6. for clubs list these: OTE entertainment, member; IDC KBTU, member; Shade, Head of SMM
> 7. My main focus ML and related fields, I'm open to internship and collaboration
> 8. email: nurzhanabdyk@gmail.com; LinkedIn: https://linkedin.com/in/nurzhan-abdik-753b80343; Github: https://github.com/GhostInTheGit
> 9. I can check kazakh, russian, english and I will ask my friend to review the italian version
> 10. Idk what do you mean by node, I use git and github, I panned to use you as a coder, I don't have an infinityfree account yet, will create rn
> 11. writing about architecture sketch, your forgot the home and contact pages (I will only add email address and maybe links to social networks or nickname as a plain text
> I'm okay with vanilla stack, but what about other easy to understand framework such as FastAPI or is it overkill here?

**Response**

> **FastAPI won't work here.** FastAPI is a Python server framework, and InfinityFree free hosting only runs PHP and static files. A Python app simply can't run on it, so this isn't a question of overkill. FastAPI also solves a problem you don't have: your site has no database, logins or server logic.
>
> **About Node:** Node is the program that runs JavaScript on your computer instead of in a browser. Astro needs it to build the site before uploading. You don't have it and have about 20 hours, so I now recommend **vanilla HTML, CSS and JavaScript**:
>
> - **No installs or build step.** You upload files straight to InfinityFree.
> - **Easy to explain in the demo.** You can walk through every line, and the assignment requires that.
> - **Shareable language links still work.** `yoursite/?lang=it` opens the Italian version, so you can send a recruiter a link in their language. That was Astro's main advantage, so you lose little.
> - **I write the code; you review, commit and deploy.** Save our key exchanges as you go, because they count as your AI evidence. I'll write a proper initial prompt so this conversation counts as the vibe-coding workflow.
>
> **Architecture, corrected with your pages:**
>
> - **Pages:**
>   - Home: "Hi, I'm Nurzhan", a short intro, ML focus, "open to internships and collaboration" and links to the other sections.
>   - Education: KBTU, Information Systems, junior. It includes your high school, the subject list and photo placeholders.
>   - Work & Projects: the AlfaCenter internship, plus project cards with title, one-line description and stage (Published, In progress or Concept).
>   - Beyond Class: clubs, hobbies, achievements and future plans.
>   - Contact: email and links as plain text, plus a short privacy note.
>   - 404 page.
> - **Languages:** one dictionary file each for kk, ru, en and it, so all text lives in one place per language. A selector sits on every page, and your choice is remembered between pages.
> - **Shared parts:** the header, footer and theme toggle are written once and reused on every page.
> - **Theme:** light (white, light grey, purple) and dark (black, dark grey, purple). It follows the device setting by default, and the toggle remembers your choice.
>
> **On the Obsidian look:** we'll take its spirit (calm, practical, sidebar-and-note feel, purple accent) and use our own layout and icons, without Obsidian's logo or exact branding. That also protects you from the similarity rule.
>
> **One conflict to settle:** your original list had a contact form with validation, but now you want only an email and links. Plain text is simpler and more private, and I'd recommend it. If you drop the form, I'll remove it from the requirements so nothing claims a feature that doesn't exist. Form or no form?
>
> **Still needed, rough answers are fine:**
>
> 1. **Projects:** the actual list of title, one-liner and stage for each.
> 2. **AlfaCenter:** your role and one or two things you did or learned, at the level you're comfortable publishing.
> 3. **High school:** its name, and the city if you want it shown.
> 4. **Personality:** hobbies or interests beyond the clubs, and any achievements such as competitions, certificates or hackathons. What do OTE entertainment, IDC KBTU and Shade do, in a few words each?
> 5. **Plans:** anything more specific than ML, such as a target role, a master's, or areas like NLP or computer vision?
> 6. **Subjects:** should I group them by year, or just list them? Term numbers would only matter if you want a filter.
> 7. **Email:** your Gmail will be public on the site. That's acceptable, but a separate address you can abandon later is safer from spam. Do you want to keep this one?
> 8. **Personal photo:** do you want a photo on Home, or only the school and university photos?
> 9. **InfinityFree subdomain:** what did you pick? Avoid putting your student ID in it.
>
> Once I have these, I'll update the report doc to match the new scope, then write the initial prompt and build the site.

### Evaluation

- **Used:** the deliverable list and file names, the evidence-first approach, the requirement and test ID scheme, and the stack decision (design decision DD-01).
- **Problems found:** the first plan counted four days left when only three remained, and it assumed three languages and a different page set. Both were replaced by the final scope on 7–8 December.
- **What I changed:** I added Italian as a fourth language, chose my own six pages, kept the contact form, and dropped Astro because I don't have Node.js installed.
- **Verification:** I compared the deliverables list with the TSIS file myself. I checked that InfinityFree serves only static files and PHP, so FastAPI really cannot run there.

---

## AI-02 · Implementation (8 December 2026)

**Prompt:** the initial prompt is stored word for word in the repository: `docs/ai-log/00-initial-prompt.md`. It contains the goal and audience, hosting constraints, stack, the four languages, the six pages, every content fact (subjects, internship, seven projects, clubs, interests, plans, contacts), the design direction and the architecture. The message that started the build was:

> i cloned it, I see README, but no gitinore

*Tool activity: the assistant wrote 53 files into `D:\MyWebpage` (6 pages, 3 CSS files, 13 JavaScript modules, 4 dictionaries, `.htaccess`, README, AGENTS.md, 2 check scripts, 6 diagram sources), then served the site locally and tested 96 page views (6 pages × 4 languages × 2 themes × 2 screen sizes) with Playwright and axe, fixing five layout and accessibility defects before handing over.*

**Response**

> The first version of your site is now in **D:\MyWebpage**: 6 pages in 4 languages, light and dark themes, the contact form and the graph view on Home. That's 51 of 53 files. VS Code doesn't allow remote tools to write into the `.vscode` folder, so the remaining two files are yours to add.
>
> I tested it in a browser across all 6 pages, 4 languages, both themes, and phone and desktop sizes, 96 views in total. Every view showed text in the right language, with no console errors and no sideways scrolling. The accessibility checker found 0 serious issues after fixes. The menu, the language memory between pages, the project filter and form validation all work. Five bugs from screenshot review are fixed and logged in `docs/test-evidence/` as defects for your report.
>
> **1. Create the two missing files.** In VS Code, make a folder `.vscode`, then add `settings.json` (Live Server root `/site`, UTF-8, LF line endings) and `extensions.json` (recommended extensions).
>
> **2. Look at it.** Right-click `site/index.html` → **Open with Live Server**. Click through the pages and try KZ, RU, EN, IT, the theme toggle, and a narrow window. Double-clicking the HTML file won't work, because browsers block the scripts that way.
>
> **3. Commit this first version.** This commit is the "first usable output" your initial prompt points to: `git add .`, `git commit -m "feat: first version of the site from the initial prompt [AI-02]"`, `git push`. Then put that commit's ID into `docs/ai-log/00-initial-prompt.md`.
>
> **What needs your eyes:**
>
> - **Translations:** read every Kazakh and Russian line in `site/i18n/kk.js` and `ru.js`, and send `it.js` to your friend. Those are your review obligations for the assignment.
> - **Subject descriptions:** I wrote the one-line course descriptions from what these courses usually cover. Check each one against your actual syllabus, since false claims count against you.
> - **Achievements:** the assignment requires them and you haven't given me any. I left the section out rather than invent one. Do you have any, such as competitions, certificates, hackathons or Shade results?
> - **Photos:** see `site/assets/img/README.txt` for how to add them, and remove location data first.
>
> Once you've looked at the site, tell me what you'd change in the design or wording. I'll then update the report doc to this final scope: 4 languages, 6 pages, the vanilla stack, new requirements and tests. I'd rather rewrite it once, after the design is settled.

*(The two JSON files were shown in full in the original reply; they are in the repository under `.vscode/`.)*

### Evaluation

- **Used:** the whole first version, committed as `e5ba6d8` and tagged `v1.0.0`.
- **Problems found:**
  - In code review before the commit, the 404 page used relative paths, which would break on deep URLs (D-06).
  - The screenshot review found 5 layout and accessibility defects (D-01 to D-05): contrast, graph labels on phones, the Kazakh date format, the sidebar colour, and email wrapping. All were fixed before handover.
  - The assistant did not invent achievements, which was right. I added mine later.
- **What I changed:** I created the `.vscode` files and later gave detailed wording changes page by page (9 December).
- **Verification:** I checked every page in Live Server in all four languages, then deployed it and confirmed the HTTPS redirect and the 404 page on the live site.

---

## AI-03 · Testing (9 December 2026)

**Prompt**

> Okay, I checked the languages, the new features, and mobile version
> everything looks good
> do additional tests, the write all need files and report for the submission according to TSIS file
> ask if you need any additional info

*Tool activity: local tests with Playwright (theme memory, reduced motion, missing dictionary, keyboard, link crawl, axe on 24 views), Lighthouse 12.6.1 on 5 pages, and live checks in the browser on the author's computer (headers, network, storage, cookies, 29 assets, Kazakh letters, 404).*

**Response (test part, as reported in the chat)**

> Local results: theme memory, reduced motion, keyboard and skip link, links and accessibility all pass. The accessibility checker found no issues on any page in any language. The missing-language test shows something to fix: if a language file fails on first load, the page falls back to English silently instead of showing a notice. That's my first review finding.
>
> Lighthouse on mobile scores 96–100 on every page, with 100 for accessibility, best practices and SEO everywhere. One miss: Education's largest element loads in 2.7 s against the 2.5 s target, because of the 157 KB KBTU photo. I'll compress it further and re-measure.
>
> Education now loads its largest element in 2.2–2.3 s, within the target, with a performance score of 98.
>
> Almost everything passes live: all security headers are present, there are no third-party requests, and the stray `/site` copy is gone. Five page scripts returned "502" in this burst, likely the free host throttling 29 rapid requests. […] All five load fine (200). The 502s were the free host's limit on rapid requests, which I'll note as a hosting limitation.
>
> The Kazakh letters (Ә, Ұ, Ң, Қ, Ғ, Ө, Ү, І) render correctly on the live site.

*Full results: `docs/test-evidence/2026-12-09-tests.md`.*

### Evaluation

- **Used:** the results for 10 more test cases (TC-17, TC-18, TC-22, TC-23, TC-24, TC-27, TC-29, TC-30, TC-31, plus the security headers) and two new defects: D-10, the slow largest image, and D-11, the host's request throttling.
- **Problems found:** the burst of 502 errors looked like broken files at first. Retesting slowly showed it was the host, not the site. The first live screenshots caught the Home graph mid-animation, so the page screenshots for the report were retaken from the identical local build. The 404 page and the Kazakh-letter screenshots stay live.
- **Not covered by the AI:** a user test with another person (TC-33), Firefox and Safari (TC-28), and the Italian review. Those need people and devices, so I do them myself.
- **Verification:** I re-checked the live site on my phone and computer after the fixes were uploaded.

---

## AI-04 · Debugging (8 December 2026)

**Prompt 1**

> I uploaded the following files and choose overwrite in filezilla, but on the site photos are not rendered and the actual subjects list disappered

**Response 1**

> Most likely your browser is still running the **old JavaScript**. The new `education.html` expects the new `education.js`, but my `.htaccess` tells browsers to cache JS and CSS for a day. With old JS and new HTML, the subject list renders into nothing. The photos are probably a separate issue, a wrong folder or the same cache.
>
> **1. Hard refresh first.** Press **Ctrl+F5** on the Education page, or open it in a private window. If both photos and subjects appear, it was only the cache.
>
> **2. If not, check the files directly** by opening these in the browser:
>
> - `https://nurzhan.freedev.app/assets/img/kbtu.webp`
> - `https://nurzhan.freedev.app/js/pages/education.js`
>
> If either shows the 404 page, that file went into the wrong folder. In FileZilla, check that the files sit in `htdocs/assets/img/` and `htdocs/js/pages/`, not loose in `htdocs/`. If `education.js` opens but doesn't mention `subject-columns`, it's the old version, so re-upload it.
>
> **3. Stop this from happening again.** I'm changing `.htaccess` so browsers always check for newer CSS and JS files.

*Tool activity: `.htaccess` changed to send `Cache-Control: no-cache` for HTML, CSS and JS.*

**Prompt 2** (with a FileZilla screenshot of `htdocs`)

> check what is placed wrong

**Response 2**

> Your FileZilla screenshot shows three files in the wrong place and one that's out of date. The new versions landed in `htdocs/` instead of their subfolders.
>
> | In `htdocs/` | Size | Belongs in |
> |---|---|---|
> | `content.js` | 1,587 (the new version) | `htdocs/js/` |
> | `education.js` | 670 (the new version) | `htdocs/js/pages/` |
> | `favicon.svg` | 7,965 | `htdocs/assets/` |
> | `.htaccess` | 1,923 is the **old** version | replace with the new one (2,206 bytes) |
>
> The photos also aren't on the server yet: `htdocs/assets/img/` needs `kbtu.webp` and `school-54.webp`.

**Prompt 3**

> I did it, still the photos are not formatted correctly and no subject

*Tool activity: the assistant opened the live site in the browser on my computer and fetched each file to compare versions.*

**Response 3**

> I checked the live site in the browser on your computer, and it's now down to one file:
>
> - **Subjects:** fixed on the server. The new `education.js`, `content.js` and all four dictionaries are live, both subject columns render, and the console shows no errors. If your browser still shows no subjects, it's holding the old cached script, so press **Ctrl+F5** once.
> - **New `.htaccess`:** working. The server now tells browsers to re-check scripts every visit, so this won't happen again after one Ctrl+F5.
> - **Photos:** both load, but **`css/components.css` on the server is still the old version**, without the photo banner styles. That's why they look unformatted.
>
> **Fix:** in FileZilla, open `D:\MyWebpage\site\css` on the left and `htdocs/css` on the right, drag `components.css` across, choose Overwrite, then Ctrl+F5 on the Education page.

### Evaluation

- **Used:** the diagnosis method, which was to fetch each file from the live server and compare it with the expected version instead of guessing. I also kept the permanent cache fix (defect D-08).
- **Problems found:** the AI's first guess, cache only, was only half right. The actual causes were files in the wrong folders, one file not uploaded, and the cache rule its own first `.htaccess` had set. The same mistake happened once more on 9 December, when I uploaded the `site` folder itself (D-09).
- **What I changed:** I moved the files, re-uploaded `components.css`, and now upload the whole contents of `site` with overwrite.
- **Verification:** the Education page showed the photos and both subject columns after Ctrl+F5, and later in a private window.

---

## AI-05 · Refactoring (8 December 2026)

**Prompt**

> lastly before the commit add Advanced Statistics and one liner based on this description (Course description: The course gives a solid background on the subject, including fundamental,
> theoretical, and some computational aspects of statistics. A variety of classical and modern statistical
> methods will be covered. In particular, there are applications in machine learning and data science) to completed courses
> add maybe align math courses on one column and programming subjects in second column without explicit label?
> also change the one liner below the completed subject from Courses I have completed at KBTU. 10 subjects to "Some of subjects I have completed at KBTU" without number

*Tool activity: `content.js` changed from a flat `SUBJECTS` list to `SUBJECT_GROUPS` (two arrays); `education.js` rewritten to render one list per group; the count element and its text key removed from the page and all four dictionaries; CSS grid for two columns; tested in English (desktop) and Kazakh (phone) with axe.*

**Response**

> The subjects section is updated in your folder:
>
> - **Advanced Statistics** is added in all 4 languages. The one-liner, based on your course description: "Theory and computation of classical and modern statistical methods, with applications in machine learning and data science."
> - **Two columns, no labels.** Left: Linear Algebra, Calculus 1, Calculus 2, Discrete Mathematics, Statistics, Advanced Statistics. Right: Algorithms and Data Structures, Databases, Introduction to Machine Learning, Object-Oriented Programming, Web Development. On phones the maths column comes first, then the other.
> - **Intro line** is now "Some of the subjects I have completed at KBTU." I added "the", which is correct English. There's no count any more, and the line is translated in all 4 languages.
>
> I checked it in the browser in English and Kazakh, and the accessibility check found no issues. The report now says eleven subjects in two columns.
>
> For Kazakh, I translated Advanced Statistics as "Тереңдетілген статистика". If KBTU uses a different official name, tell me.

### Evaluation

- **Used:** the new data structure. Adding or moving a subject is now a one-line change in `content.js`, which I used again on 9 December to reorder the programming column.
- **Problems found:** none in the code. The AI fixed my wording ("Some of subjects" → "Some of the subjects") and asked about the official Kazakh course name instead of assuming it.
- **Verification:** both columns appeared correctly in Live Server, and after deployment, once the upload problem (AI-04) was fixed.

---

## AI-06 · Agentic code review (9 December 2026)

**Prompt**

> keep the beyond class name as it is
> do code review yourself
> my name Nurzhan, my surname is Abdik

*Tool activity: the assistant read the code against AGENTS.md and the requirements, reproduced each suspected problem in a browser, fixed the accepted ones and re-tested (axe on 24 views, Lighthouse, scripted keyboard and drawer tests).*

**Response (review result)**

> | ID | Finding | Decision |
> |---|---|---|
> | RV-01 | If the chosen language file fails on first load, the page silently falls back to English, but NFR-09 requires a notice | Accepted: a localized notice is now shown |
> | RV-02 | Language buttons show "KZ" but are named only "Қазақша" for screen readers and voice control (WCAG 2.5.3 Label in Name) | Accepted: names are now "KZ (Қазақша)" etc. |
> | RV-03 | With the phone menu open, Tab moves focus behind the overlay into the hidden page | Accepted: the page behind is inert while the drawer is open |
> | RV-04 | "Remove lazy loading from all images" | Corrected: only the first, above-the-fold photo loads eagerly with high priority; it was also compressed (LCP 2.7 s → 2.2–2.3 s) |
> | RV-05 | "Compute 'Last updated' automatically from `document.lastModified`" | Rejected: that value is the server upload time, which changes on every re-upload; a reviewed manual date is more truthful |
>
> Checked with no issue: no unsafe DOM APIs, input only URL-encoded into `mailto:`, strict same-origin Content-Security-Policy (confirmed live), privacy statement matches the stored keys. After the fixes: both check scripts pass, axe reports 0 critical, serious or moderate issues on 24 views, and Lighthouse mobile scores 96–100.

*Full log with evidence: `docs/review/2026-12-09-agentic-review.md`.*

### Evaluation

- **Used:** three accepted fixes (RV-01, RV-02, RV-03), one corrected fix (RV-04) and the reasoning for the rejected suggestion (RV-05).
- **Problems found:** the first version of the RV-03 fix left the top bar focusable while it was hidden behind the overlay. The AI caught this in its own retest and made the whole page behind the drawer inert.
- **Verification:** each fix was re-tested in the browser (keyboard, phone-width menu, Lighthouse before and after); the author accepted the fixes and released them in v1.1.1 (commit 102fff2), and they were confirmed on the live site on 9 Dec.

---

## Overall evaluation

The AI saved the most time on the first working version (six pages in four languages in one session) and on repetitive checks: key parity across 203 keys, accessibility and Lighthouse runs, and the review. Its first answers were not always right: the 404 page used relative paths that broke on the server (D-06), the first RV-03 fix left part of the page focusable, and some deployment problems (D-08, D-09) came from instructions that did not say clearly enough which folder to upload. Every suggestion was therefore tested before it was kept, and one (RV-05) was rejected. Next time, deployment would be automated from the start and a person outside the project would test the site earlier.
