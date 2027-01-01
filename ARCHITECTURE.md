# CivicFix architecture

## Shared site

The `shared-site/` app is the current shared reporting prototype. Public visitors read up to 100 recent reports from a Cloudflare D1 database. ChatGPT sign-in supplies an account ID for report creation. The server validates fields, rejects recognizable contact details, and enforces a per-account daily limit. A reviewer identified by a hosted secret can change status. Report text is public, so visitors should avoid submitting personal details. No audit trail or municipal integration is present.

The Vite flow below describes the earlier GitHub Pages demo.

## Data flow

1. A visitor creates a report draft in the static Vite app. The draft is validated and stored in that browser's local storage.
2. The browser checks for likely duplicates among local drafts and warns when it detects an email address or phone number. These checks are limited and do not guarantee privacy.
3. A visitor may copy a draft and submit a public report through the GitHub Issues template. GitHub authentication and moderation apply to public issues.
4. The public board requests issues from the repository's GitHub API, filters by the report title prefix, and displays their current open or closed status. It caches results briefly and offers a direct link to the full GitHub list.
5. The review desk manages only local drafts. It cannot change public issues. The visitor can export or delete local drafts.

## Trust boundaries

- Browser storage is untrusted and normalized before rendering.
- GitHub issue bodies are untrusted and escaped before insertion into HTML. Public issue links are built from the known repository and numeric issue ID.
- The app has no server secrets, user credentials, analytics, or payment details. GitHub handles sign-in for public issue creation.
- This architecture is appropriate for an openly documented prototype; it is not a replacement for a managed civic case system. Public reporting currently excludes people without GitHub accounts.

## Delivery and checks

GitHub Actions runs unit tests, browser tests, a production build, and a dependency audit on pushes and pull requests. A separate workflow deploys GitHub Pages. A scheduled smoke check verifies the live HTML and JavaScript asset.
