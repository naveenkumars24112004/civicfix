# CivicFix

Live demo: https://naveenkumars24112004.github.io/civicfix/

Public repository: https://github.com/naveenkumars24112004/civicfix

CivicFix is a prototype for reporting and tracking local infrastructure problems. Residents can submit an issue, see likely duplicates, search and support reports, and review or export them. Data stays in the current browser; there is no shared server or official authority connection.

## Run

```sh
npm install
npm run dev
```

Then open the local URL shown by Vite. Run `npm test` and `npm run build` for verification.

## Challenge scope

The problem: local issues are easy to describe but hard to organize and track. This prototype makes a clear report, catches contact details, surfaces similar reports, and provides a small review desk. Category and urgency suggestions use transparent rules; they are **not** an AI model. Codex was used for project design and implementation. Future work can add authenticated reviewers, consent-based photo uploads, geocoding, and a secure shared backend.

The challenge requires a public GitHub repository with commit history and AGENTS.md, a Codex evidence pack, and a live URL or runnable release. The repository and live demo satisfy those delivery requirements. The product is still a prototype with browser-local data.
