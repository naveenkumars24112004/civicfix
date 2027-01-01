# CivicFix Shared

This is the database-backed CivicFix build. Everyone can read public reports. Visitors sign in with ChatGPT to publish a report; the server enforces field lengths, category selection, contact-detail checks, same-origin POSTs, and a limit of three reports per account per UTC day. Reports are stored in Cloudflare D1 through the connected Sites deployment.

## Local development

Run `npm install`, `npm run db:generate` after schema changes, then `npm run build`. Apply each new migration to the local database using the Wrangler command documented in the Sites starter before running `npm start`. The local `/signin-with-chatgpt?return_to=/` route simulates sign-in only on loopback. Hosted authentication is handled by Sites.

## Scope

This is a community prototype, not a government or emergency service. Public reports are visible to everyone. The privacy check catches some contact details but cannot guarantee privacy. A reviewer matching the hosted CIVICFIX_ADMIN_EMAIL secret can change a report status between Open, In review, and Resolved. This is a single-reviewer prototype; it has no multi-person moderation audit log. Do not claim municipal response or resolution.

This source is mirrored in the public challenge repository at https://github.com/naveenkumars24112004/civicfix. The hosted Sites deployment uses a separate source checkout; future changes need to be synchronized with this directory.
