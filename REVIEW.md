# Engineering review

Review date: 2027-01-01. Scope: CivicFix's report workflow, public board, privacy, tests, and deployment.

## Findings addressed

- The first version displayed browser-local examples under community language. The interface now separates local drafts and public GitHub Issues.
- The public board initially fetched a single page on every render. It now caches for two minutes, shares in-flight requests, times out slow requests, and reads up to three pages.
- The report workflow needed validation of stored data and reset of duplicate confirmation after edits. These are covered by focused and browser tests.
- The review desk now offers a two-step control to delete all browser-local drafts.
- Deployment and checks now run in GitHub Actions; a scheduled smoke check tests the live page and JavaScript asset.

## Limits and risks

- Public report creation requires GitHub sign-in. This is a deliberate limitation of using GitHub Issues as the shared store and does not serve residents without GitHub accounts.
- The local review desk cannot moderate public Issues. GitHub repository maintainers handle those issues.
- The privacy warning detects some contact details; it cannot certify that a report is safe to publish. A human should review public reports.
- This is a prototype for the challenge, not a municipal service. It does not dispatch emergency responders or guarantee issue resolution.

## Verification

Run `npm test` and `npm run build`. The `Check CivicFix` workflow runs both on pushes and pull requests. The `Deploy CivicFix` workflow publishes Pages. The `Check live site` workflow periodically checks the deployed HTML and JavaScript asset.
