---
name: Run the Artifacts Page
description: Start the example artifacts page locally against an LXRaziel server.
tags:
  - agents/skill
  - area/app
related:
  - "[[app-structure]]"
updated: 2026-12-05
---

# Run the Artifacts Page

## Prerequisites

- Node 20 or later. `.env` copied from `.env.example` with `SERVER_URL`, `ORG_SLUG`, `REPO_SLUG`, `LICENSE_KEY`.

## Steps

1. `npm install`
2. `npm start`

## Verification

- The console prints `License: ...`, the version line and `Listening on http://localhost:{PORT}`.
- `curl -i localhost:4100/` answers 200 with "This is artifacts page." for a valid license, 403 otherwise.
