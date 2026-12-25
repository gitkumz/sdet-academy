# SDET Academy v2 — Phase 2–4 Deliverable

New static site, no build step. Files:

| File | Purpose |
|---|---|
| `index.html` | Page shell: navy sidebar, topbar search, app container |
| `styles.css` | All styling (navy/white/light-grey, blue/cyan accents, responsive) |
| `data.js` | All content data: 11 modules, 120 topics, detailed lessons, coding/Q&A/quiz/mock/daily/Amazon data |
| `app.js` | Router (hash-based, Back/Forward work), rendering, search, progress (localStorage) |

## What is done in this phase
- Professional dark navy sidebar with branding, navigation, circular progress ring.
- Dashboard: hero, progress overview with circular indicator, continue-learning (resumes last lesson), learning-path cards, daily plan right rail.
- All **11 learning paths / 120 topics** listed with per-path progress.
- Lesson engine with the full **12-section template**: what, why, how, syntax/concepts,
  Java code with comments, real framework example, execution flow, common mistakes,
  interview Q&A (basic/intermediate/advanced), practice, quick revision, one-line answer.
  Previous/next lesson, mark complete (localStorage), table of contents.
- **Search across all 120 topics** from the topbar.
- Feature pages preserved: coding practice (5 problems, hint + solution), Amazon project
  (overview, structure, 8 scenarios, deliverables), Interview Q&A (10, searchable),
  mock test quiz (6 questions with explanations), daily plan checklist (localStorage),
  Java code workspace (editor, per-task autosave, copy), mock interview (7 questions,
  checklist reveal, self-rating saved), progress page with reset.
- Responsive: desktop sidebar layout, tablet stacking, mobile hamburger + slide-in sidebar.

## Detailed vs pending lessons (honest status)
**Detailed (10)** — full 12 sections with real code:
- Selenium: Selenium fundamentals, XPath, Waits and synchronization, Dropdown handling
- TestNG: Lifecycle & Annotations, Parallel Execution, Listeners, Retry Mechanism,
  Parameters & DataProvider, Grouping

**Pending (110)** — topics are listed and searchable, but their lesson pages clearly show
"Detailed lesson in preparation" with the 12-section outline. No shallow/generic text is
presented as finished content.

## Next content batches (priority order)
1. Selenium — remaining 9 topics (CSS Selectors, WebDriver/WebElement methods, Alerts/frames,
   Windows/tabs, Actions, JavaScriptExecutor, POM/PageFactory, Grid)
2. TestNG — remaining 6 (XML, @Test attributes, Assertions, Dependencies, Reporting, Factory/Maven/CI)
3. Core Java — 17 topics
4. Automation Framework Design — 12 topics
5. API Testing & REST Assured — 11 topics
6. SQL & Database Testing — 10 topics
7. Cucumber & BDD — 8 topics
8. Testing Fundamentals — 9 topics
9. DSA for SDET Interviews — 9 topics
10. Git, CI/CD & Engineering Tools — 10 topics
11. Advanced Quality Engineering — 9 topics

To add a lesson: add one entry in `data.js` under `lessons` keyed `"moduleId::Exact Topic Title"`
with the 12 fields (`what, why, how, syntax, code, framework, flow, mistakes, qa{basic,intermediate,advanced},
practice, revision, oneline`). The UI picks it up automatically — no other code change needed.

## How to upload to GitHub / Netlify
Option A — GitHub (recommended, auto-deploys to Netlify):
1. Open https://github.com/gitkumz/sdet-academy
2. Replace/add these 4 files in the repo root: `index.html`, `styles.css`, `app.js`, `data.js`
   (keep the old single-file version in git history — it is not deleted from history).
3. Commit to `main` with a message like "SDET Academy v2: split files, dashboard redesign, 12-section lessons".
4. Netlify auto-deploys from `main`; open the Netlify dashboard and confirm the deploy succeeded.
5. Open https://teal-marzipan-23fe23.netlify.app/ and check: dashboard loads, search "XPath",
   open Selenium Topic 1, mark complete, refresh — progress should persist.
   Also confirm the site is public (no password protection) so anyone can open it.

Option B — Netlify drag-and-drop (quick preview):
1. Put the 4 files in one folder.
2. Netlify dashboard → your site → Deploys → drag the folder in.
3. Verify the live URL. (GitHub repo would then be out of sync — prefer Option A for the real update.)

Notes:
- Progress/daily/mock ratings are stored in the browser (localStorage), per device.
- The code workspace is an editor/copy tool; it does not compile or run Java.