---
name: LXRaziel Integration
description: Which LXRaziel endpoints this repository calls, with which fields and environment variables.
tags:
  - agents/domain
  - area/integration
related:
  - "[[app-structure]]"
source-paths:
  - src/license/
  - src/version/
  - src/update/
  - .github/workflows/
updated: 2026-12-05
---

# LXRaziel Integration

Contract level only. Base URL is `{SERVER_URL}/api` (`apiBaseFrom` in `src/config/env.ts`).

| Endpoint | Caller | Sends | Reads |
|----------|--------|-------|-------|
| `POST /verify` | `src/license/verify.ts` | `token` (`LICENSE_KEY`), `org_slug`, `repo_slug` | `valid`, `code`, `message`, `checked_at` |
| `POST /version` | `src/version/check.ts` | `org_slug`, `repo_slug`, `version` (package.json) | `update_available`, `code`, `message`, `latest_version` |
| `POST /update/artifact` | `src/update/artifactUpdate.ts` | `org_slug`, `repo_slug`, `version`, `token`, `artifacts[{name, sha256}]` | `artifacts[{name, size, sha256, content_type, url}]`, `removed`, `unchanged`, `message` |
| `GET {url}` (signed link) | `src/update/download.ts` | nothing | the file bytes; links expire after ten minutes |

Errors are `{ error: { code, message, retry_after_seconds? } }` with a non 2xx status. `POST /verify` answers 200 even for an invalid license. The answer also has `bundle_url` (one zip of every changed artifact), which this app does not use.
