---
name: 2026-12-05 Build the Example Artifacts App
description: Added the artifacts app with license, version and artifact update through LXRaziel.
tags:
  - agents/history
  - area/app
date: 2026-12-05
related:
  - "[[project-status]]"
---

# 2026-12-05 Build the Example Artifacts App

## Summary

Built the TypeScript example: page / with license and version status behind a per IP rate limit and license gate, npm run update that downloads changed artifacts in parallel and checks each SHA-256, and npm run build that writes the release artifacts.

## Changes

- `package.json`, `tsconfig.json`, `.env.example`, `.gitignore`: project setup.
- `src/`: the app, one responsibility per file.
- `scripts/build.ts`: release artifacts.
- `test/`: `node:test` suites.
- `README.md`: how to run, test, update and build.

## Verification

- `npm run typecheck`: no errors.
- `npm test`: 5 passed, 0 failed.
- `npm run build` writes two files to `dist/`.
- Started with an unreachable server and a limit of 2: 403, 403, then 429.

## Agent Docs Updated

- [[app-structure]], [[lxraziel-integration]]: new.
- [[run-the-page]], [[update-artifacts]], [[build-artifacts]], [[run-tests]]: new skills.
- [[project-status]], [[open-work]]: updated.
