---
name: Application Structure
description: How the example artifacts app is laid out, one responsibility per file, and how an artifact update runs.
tags:
  - agents/domain
  - area/app
related:
  - "[[lxraziel-integration]]"
source-paths:
  - src/
  - scripts/
  - test/
updated: 2026-12-05
---

# Application Structure

A Node app in TypeScript, run with `tsx` (no build step for the code itself). It has three entry points: the artifacts page (`npm start`), the artifact update (`npm run update`) and the release build (`npm run build`). Every file holds one responsibility.

## Structure

| Path | Role |
|------|------|
| `src/index.ts` | Entry of the page: first license and version check, then listen on `PORT`. |
| `src/serve/app.ts` | `node:http` server: per IP limit, license gate, `GET /`. |
| `src/serve/homePage.ts` | HTML of `/`: "This is artifacts page.", status lines, downloaded files. |
| `src/config/env.ts` | Reads `SERVER_URL`, `ORG_SLUG`, `REPO_SLUG`, `LICENSE_KEY`, `PORT`, `RATE_LIMIT_PER_MINUTE`, `DOWNLOAD_DIR`. |
| `src/cache/timedCache.ts`, `src/status.ts` | Ten minute caches for both checks. |
| `src/license/verify.ts`, `src/version/{current,check}.ts` | One `POST /api/verify` and one `POST /api/version` call; the running version from `package.json`. |
| `src/lxraziel/client.ts` | The only API client; throws `LxrazielError` on non 2xx. |
| `src/http/rateLimit.ts`, `src/http/requireLicense.ts` | Per IP one minute window (429) and 403 page. |
| `src/update/sha256.ts`, `src/update/localArtifacts.ts` | SHA-256 of each file in `DOWNLOAD_DIR`. |
| `src/update/download.ts` | One signed link: stream to `{name}.part`, check SHA-256, rename. |
| `src/update/artifactUpdate.ts` | `POST /api/update/artifact`, then every changed artifact in parallel (`Promise.allSettled`). |
| `src/update/cli.ts` | `npm run update`: license first, then the update; exit 1 on any failed download. |
| `scripts/build.ts` | Writes the release artifacts to `dist/`. |

## Rules and Invariants

- A download replaces a file only after its SHA-256 matches; a mismatch deletes the `.part` file.
- `safeName` refuses names with folders or `..`, so nothing is written outside `DOWNLOAD_DIR`.
- Files the release no longer has are listed, never deleted.
- `clientIp` takes the last `X-Forwarded-For` hop, which assumes one reverse proxy in front.
