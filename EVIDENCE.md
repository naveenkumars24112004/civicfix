# Codex evidence pack

Project: CivicFix  
Repository: https://github.com/naveenkumars24112004/civicfix  
Live site: https://naveenkumars24112004.github.io/civicfix/  
Working period documented here: 2027-01-01. Exact per-message timestamps, token counts, and reasoning effort were not exposed to the project workspace, so they are not invented.

Workshop attendance date: 2026-12-26, supplied directly by the participant. The one-month submission date is 2027-01-26 under the challenge's stated timeline.

## Verified work

| Lifecycle stage | Codex work | Model and effort | Evidence |
| --- | --- | --- | --- |
| Understand | Reviewed GfG challenge requirements and selected a local civic reporting problem | GPT-6 Sol; effort not exposed | Challenge page and conversation |
| Plan | Scoped the first version around local drafts, duplicates, privacy, review, and export | GPT-6 Sol; effort not exposed | README.md and AGENTS.md |
| Build | Implemented responsive UI, report logic, local storage, CSV export, and a public GitHub issue path | GPT-6 Sol; effort not exposed | `src/`, `.github/ISSUE_TEMPLATE/` |
| Test | Added focused tests for privacy, classification, duplicate detection, and text cleaning | GPT-6 Sol; effort not exposed | `src/logic.test.js` |
| Review | Corrected misleading shared-board language after checking the actual storage architecture; inspected the deployed page in a browser | GPT-6 Sol; effort not exposed | commit `e1644ac`, live browser review |
| Document | Added setup, limitations, agent instructions, and this evidence pack | GPT-6 Sol; effort not exposed | README.md, AGENTS.md, EVIDENCE.md |
| Ship | Published a public repository and deployed GitHub Pages | GPT-6 Sol; effort not exposed | Git history, deploy workflow, live URL |
| Automate | Added GitHub Actions checks for pushes and pull requests and automatic Pages deployment | GPT-6 Sol; effort not exposed | `.github/workflows/` |

Verification on 2027-01-01: `npm test` passed 4/4 tests; `npm run build` completed successfully.

Deployment on 2027-01-01: created the public GitHub repository, committed the prototype, added a GitHub Pages workflow, and verified a successful workflow run (`53133327263`) and HTTP 200 at the live URL. This covers the Deploy stage.

Iteration: added a public GitHub Issues template for shared reports, clarified that browser reports are local drafts, and added an independent push/PR check workflow. This provides an actual public reporting route for users with GitHub accounts; it is not a general shared backend.

## Verification and limits

- Local `npm test`: 4/4 passed. Local `npm run build`: passed.
- GitHub Pages workflow run `53133327263`: succeeded. The live URL returned HTTP 200.
- On the later deployment, the live browser showed the public board link, local-draft wording, and sample reports. GitHub Actions check run `53134776984`: succeeded.
- Public reports require a GitHub account and are stored as GitHub Issues. The app's drafts and review desk remain browser-local. No AI model runs inside the end-user app; Codex was the AI used to build it. No map, municipal integration, real-time synchronization, or government response is claimed.
- This pack records meaningful verifiable work. It is not a raw chat export and cannot truthfully include unavailable token counts or hidden reasoning-effort settings.

Subsequent iteration: added a live public board that reads community reports from the GitHub Issues API, filters unrelated issues and pull requests, and gives a fallback link if the API is unavailable. Added a focused parser test. Local checks passed 5/5 tests and the production build.

Engineering review: documented concrete findings, fixes, and remaining product limits in `REVIEW.md`. The scheduled `Check live site` workflow adds automated availability checks. These changes were made after a read-only audit of the code and challenge artifacts.

After review fixes, local `npm test` passed 7/7 tests and `npm run build` passed. Stored report validation and duplicate confirmation reset were independently committed before the public-board reliability update.

Next iteration: added a clipboard handoff from local drafts to the public GitHub issue form, a control to erase local drafts, trusted issue URLs built from issue numbers, and a full-list link when the embedded public board is capped. The public issue form was opened and its required fields verified in the browser without posting a fictional report.

Browser verification: added Playwright tests for privacy warnings and local persistence, duplicate rechecks after edits, and public-board filtering. On 2027-01-01, `npm test` passed 9/9 and `npm run test:e2e` passed 3/3 locally. GitHub Actions now runs both suites on pushes and pull requests.

Public integration check: created clearly fictional GitHub Issue #1 as demonstration data, then refreshed the live site and observed it on the public board with the correct issue link and open status. The `Check CivicFix` workflow for commit `cc7f1cc` completed successfully, including the Playwright browser suite; Pages deployment also succeeded.

Accessibility iteration: added a skip link, current-view navigation state, focus movement to view headings, clearer form announcements and table labels, visible keyboard focus, and larger mobile touch targets. Local verification passed 9/9 unit tests and 4/4 browser tests.

Challenge source: https://www.geeksforgeeks.org/build-with-codex-access-code

## Shared backend iteration

Codex built and deployed a second, database-backed CivicFix app. Source and migration are in `shared-site/`; the public app is https://civicfix-shared-2027.noisystingray128.chatgpt.site/. This addressed the original prototype's main limitation: only GitHub account holders could publish to its shared board.

- **Plan and build:** Added a Cloudflare D1 reports table, public report listing, ChatGPT sign-in for report creation, server-side field and category checks, contact-detail rejection, a three-report daily limit per account, and reviewer-only status changes.
- **Test:** Local Vinext preview returned HTTP 201 for a signed-in fictional report and then listed it through the public API. A report containing a phone number returned a validation error. A nonreviewer status change returned an access error. The production build and targeted ESLint checks passed.
- **Deploy:** The Sites deployment succeeded, and the public hosted API returned HTTP 200 on unauthenticated GET. Unauthenticated POST returned 401 and status PATCH returned 403. The hosted sign-in flow was reached but an authenticated hosted write has not been verified; the local preview uses a simulated sign-in.
- **Limits:** This is a community prototype. It is not an emergency or municipal service. Reports are public; contact checks cannot guarantee privacy. A single reviewer can change status, and there is no moderation audit log. The site does not run an AI model for report classification; Codex was the AI used to develop and test it. No real user reports or government response are claimed.

## Public site redesign

After user feedback that the GitHub Pages site looked too simple, Codex redesigned its landing page with a responsive map illustration, clearer report action, workspace overview, three-step guide, improved report cards, and prominent links to the shared app. It clarified that the embedded GitHub board contains examples from the original workflow. Local draft data and review controls retain their earlier behavior. Verification: 9 unit tests, 4 Playwright browser tests, and Vite production build passed; desktop and narrow viewport layouts were visually reviewed.

## Shared board release checks

GPT-6.3 Astra, effort unavailable. Build, test and review. Added cursor pagination and an atomic daily submission limit. In an isolated local database, 101 records returned in pages of 100 and 1. Six concurrent requests from one simulated account produced three HTTP 201 and three HTTP 429 responses. An attempted non-reviewer update returned 403. Earlier hosted testing verified the approval sequence with one reviewer account and removed three fictional records. Independent hosted reporter verification remains outstanding.


## 2027-01-02 verification iteration

High-priority improvement: added `.github/workflows/shared-check.yml` so changes under `shared-site/` are automatically checked with Node.js 22, `npm ci`, `npm run lint`, and `npm run build`. This closes the previous gap where repository CI covered the browser-local demo but not the shared database-backed app source.

Verified connected evidence:

- Commit `1969d33f8fef2acde67f0d73451869ee183c4f7e` triggered the existing `Check CivicFix` workflow (run `53302302430`) and the new `Shared app checks` workflow (run `53302302457`); both completed successfully. The Pages deploy run `53302302387` also completed successfully.
- On 2027-01-02, the hosted shared API `GET /api/reports` returned HTTP 200 with `{"reports":[],"next":null}`. This confirms the public read endpoint is reachable at the time of checking; it does not prove authenticated submission or municipal response.
- The shared Sites project remains a separate hosted source checkout. The new workflow verifies the mirrored repository source, but it does not automatically publish that source to the Sites project. The live shared deployment was therefore not changed by this iteration.
