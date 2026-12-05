---
name: Open Work
description: Work that is in progress or planned for this repository, with the evidence for each item.
tags:
  - agents/state
updated: 2026-12-04
---

# Open Work

This list is the task record for the example application, decided on 2026-12-04. Each task is one branch and one pull request, merged in order.

## Planned

- [ ] Task 1, `plan/example-app`: agent docs and this plan.
- [ ] Task 2, `feat/example-app`: TypeScript CLI: license check (`POST /api/verify`, key from `LICENSE_KEY`), version check (`POST /api/version`), artifact update (`POST /api/update/artifact`, signed links downloaded in parallel and checked by SHA-256) into `downloads/`. A build script produces the release artifacts. One responsibility per file.
- [ ] Task 3, `ci/release-sync`: GitHub Actions workflow that calls `POST {SERVER_URL}/api/sync` with the `ORG_TOKEN` secret when a release is published, after building the artifacts and attaching them to the release.
- [ ] Task 4, `release/1.0.0`: version 1.0.0, `wiki/logs/1/0/0/CHANGELOG.md`, closing history entry.
