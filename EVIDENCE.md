# Codex evidence pack

## Verified work

| Lifecycle stage | Codex work | Model and effort | Evidence |
| --- | --- | --- | --- |
| Understand | Reviewed GfG challenge requirements and selected a local civic reporting problem | GPT-6 Sol; effort not exposed | Challenge page and conversation |
| Plan | Scoped a browser-only prototype around reporting, duplicates, privacy, review, and export | GPT-6 Sol; effort not exposed | README.md and AGENTS.md |
| Build | Implemented responsive UI and report logic | GPT-6 Sol; effort not exposed | `src/` |
| Test | Added focused tests for privacy, classification, duplicate detection, and text cleaning | GPT-6 Sol; effort not exposed | `src/logic.test.js` |

Verification on 2027-01-01: `npm test` passed 4/4 tests; `npm run build` completed successfully.

Deployment on 2027-01-01: created the public GitHub repository, committed the prototype, added a GitHub Pages workflow, and verified a successful workflow run (`53133327263`) and HTTP 200 at the live URL. This covers the Deploy stage.

Iteration: added a public GitHub Issues template for shared reports, clarified that browser reports are local drafts, and added an independent push/PR check workflow. This provides an actual public reporting route for users with GitHub accounts; it is not a general shared backend.

## Remaining before submission

- Record actual verification output and any subsequent Codex tasks.
- Add accessibility and live browser review evidence.
- Complete later lifecycle stages, including monitoring and automation, with real evidence. Do not mark unperformed stages complete.

Challenge source: https://www.geeksforgeeks.org/build-with-codex-access-code
