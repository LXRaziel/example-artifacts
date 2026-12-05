---
name: Project Status
description: Current state of the repository, including implemented capabilities, build and test health, and maturity, as last verified.
tags:
  - agents/state
updated: 2026-12-04
---

# Project Status

> [!abstract] Snapshot
> Working artifacts example with checks and release CI. The 1.0.0 release is in [[open-work]].

## Implemented Capabilities

- License check with a ten minute cache and a 403 gate: complete, see [[app-structure]]
- Per IP rate limit on the page: complete
- Version check shown on `/`: complete
- Artifact update with `npm run update`: complete, see [[update-artifacts]]
- Release artifacts with `npm run build`: complete, see [[build-artifacts]]
- Checks and release workflows: complete, see [[release-sync]]

## Build and Test Health

| Check | Command | Last Result | Verified |
|-------|---------|-------------|----------|
| Types | `npm run typecheck` | pass | 2026-12-05 |
| Tests | `npm test` | pass (5) | 2026-12-05 |
| Build | `npm run build` | pass | 2026-12-05 |

## Versions and Environment

- Node 20 or later (`engines` in `package.json`); CI uses Node 22.
- tsx 4, TypeScript 5.9, no runtime framework (`package.json`).

## Last Change

- [[2026-12-05-add-release-sync-ci|Add Release Sync CI]]
