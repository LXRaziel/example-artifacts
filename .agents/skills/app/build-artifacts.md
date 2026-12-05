---
name: Build Release Artifacts
description: Produce the release artifacts in dist/ that CI attaches to a GitHub release.
tags:
  - agents/skill
  - area/app
updated: 2026-12-05
---

# Build Release Artifacts

## Steps

1. `npm run build`

## Verification

- `dist/` holds `example-{version}.txt` and `manifest-{version}.json`, with the `package.json` version.
