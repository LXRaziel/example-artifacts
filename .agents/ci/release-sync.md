---
name: Release Sync Pipeline
description: The GitHub Actions workflows of this repository, the release sync call to LXRaziel and the secrets and variables they read.
tags:
  - agents/domain
  - area/ci
related:
  - "[[set-up-release-sync]]"
source-paths:
  - .github/workflows/
updated: 2026-12-05
---

# Release Sync Pipeline

Two workflows in `.github/workflows/`.

## Structure

| Path | Role |
|------|------|
| `.github/workflows/checks.yml` | On push to `master` and every pull request: `npm ci`, `npm run typecheck`, `npm test` on Node 22. It checks out with plain `git init --object-format=sha256`, because the repository uses SHA-256 object names and `actions/checkout` cannot fetch them. |
| `.github/workflows/release-sync.yml` | On `release: published` and `workflow_dispatch`: the `artifacts` job runs `npm run build` and attaches `dist/*` to the release (`contents: write`), then `POST {SERVER_URL}/api/sync` with `Authorization: Bearer $ORG_TOKEN`. |

## Key Concepts

- Secrets: `SERVER_URL` (the LXRaziel domain; a missing scheme becomes `https://`, a trailing `/` or `/api` is dropped) and `ORG_TOKEN` (an org token, `org_...`).
- Variables: `ORG_SLUG` and `REPO_SLUG`, defaulting to the GitHub owner and repository name.
- The call sends `User-Agent: github-actions-release-sync` and the `X-CI-Provider`, `X-CI-Repository`, `X-CI-Ref`, `X-CI-Event`, `X-CI-Actor` and `X-CI-Run-Url` headers, which LXRaziel keeps in the org token usage log.
- `curl --retry 3 --retry-all-errors` waits out a 429 (`SYNC_COOLDOWN`, `RATE_LIMITED`) using `Retry-After`; `--fail-with-body` fails the job on any other error and prints the server's message.

## Rules and Invariants

- Never print or echo `ORG_TOKEN`. Never put it in a variable instead of a secret.
- The job fails with `::error::` when either secret is missing.
