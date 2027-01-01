# CivicFix

Shared live app: https://civicfix-shared-2027.noisystingray128.chatgpt.site/

Original browser-local demo: https://naveenkumars24112004.github.io/civicfix/

Public repository: https://github.com/naveenkumars24112004/civicfix

Privacy and safety: [PRIVACY.md](PRIVACY.md)

Architecture and trust boundaries: [ARCHITECTURE.md](ARCHITECTURE.md)

CivicFix helps residents describe and track local infrastructure problems. The new [shared app](shared-site/README.md) lets everyone browse reports and lets visitors sign in with ChatGPT to submit one. It stores reports in a shared Cloudflare D1 database. A designated reviewer can set a report to Open, In review, or Resolved. The earlier GitHub Pages demo remains available for local drafts, duplicate checks, CSV export, and a GitHub Issues board. There is no official authority connection.

## Run

```sh
npm install
npm run dev
```

Then open the local URL shown by Vite. Run `npm test` and `npm run build` for verification.

## Challenge scope

The problem: local issues are easy to describe but hard to organize and track. This prototype makes a clear report, catches contact details, surfaces similar local drafts, and provides a small review desk. The public issue template offers a shared path for GitHub users. Category and urgency suggestions use transparent rules; they are **not** an AI model. Codex was used for project design and implementation. Future work can add authenticated reviewers, consent-based photo uploads, geocoding, and a secure shared backend.

The challenge requires a public GitHub repository with commit history and AGENTS.md, a Codex evidence pack, and a live URL or runnable release. This repository contains both app versions, including the shared backend source and migration. The shared site has persistent reports; the earlier demo retains browser-local drafts. Both remain prototypes.
