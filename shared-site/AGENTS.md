# CivicFix Shared agent instructions

- Keep report writes authenticated with Sites' ChatGPT identity and authorized on the server.
- Treat request bodies and database records as untrusted; validate before storage and escape on display.
- Never create or alter D1 tables in request handlers. Append schema-only migrations and include them in the build artifact.
- Preserve the public GitHub challenge repository as the submission record and document verified work there.
- Run build, lint, and local API checks before publication. Do not claim production readiness without a tested moderation path.
