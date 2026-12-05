---
name: Agent Entry File
description: Entry point for AI agents working in example-artifacts. Summarizes the repository and links to detailed docs, skills, current state, and history.
tags:
  - agents/entry
updated: 2026-12-04
---

# Agent Entry File

> [!info] Audience
> This file and everything under `.agents/` are written for AI agents working in this repository. Human-facing documentation lives in `README.md`.

Example TypeScript command line tool that shows how a program sold on LXRaziel verifies its license, checks for a new version and downloads only the changed release artifacts through the LXRaziel developer API.

## Tech Stack

- TypeScript 5.9 on Node 20 or later, run with `tsx` (`package.json`).
- `node:http` for the page; no framework.
- Tests: `node:test` through `tsx --test`.

## Repository Map

| Path | Purpose |
|------|---------|
| `src/` | The app, one responsibility per file. |
| `scripts/` | `build.ts`, the release artifacts. |
| `test/` | Test suites. |
| `.github/workflows/` | Checks and release CI (build, attach, sync). |
| `.env.example` | Environment variables the app reads. |
| `wiki/logs/` | Changelog per release (`wiki/logs/{major}/{minor}/{patch}/CHANGELOG.md`). |
| `README.md` | Human-facing overview. |

## Key Boundaries

- This repository is an example consumer of the LXRaziel developer API. It integrates with LXRaziel only through the HTTP endpoints under `{SERVER_URL}/api`.

## Documentation

- [Application Structure](.agents/app/app-structure.md): files, update flow and invariants.
- [LXRaziel Integration](.agents/app/lxraziel-integration.md): endpoints called and fields used.
- [Release Sync Pipeline](.agents/ci/release-sync.md): workflows, secrets and the sync call.

## Skills

- [Run the Artifacts Page](.agents/skills/app/run-the-page.md): start it locally.
- [Update Artifacts](.agents/skills/app/update-artifacts.md): `npm run update`.
- [Build Release Artifacts](.agents/skills/app/build-artifacts.md): `npm run build`.
- [Run Tests](.agents/skills/app/run-tests.md): type check and tests.
- [Set Up Release Sync](.agents/skills/ci/set-up-release-sync.md): secrets, variables and a first run.
- [Maintain Agent Docs](.agents/skills/agent-docs/maintain-agent-docs.md): how to keep `AGENTS.md` and `.agents/` current after any change.

## State and History

- [Project Status](.agents/state/project-status.md): current state of the repository
- [Open Work](.agents/state/open-work.md): in-progress and planned work
- [Known Issues](.agents/state/known-issues.md): known bugs and limitations
- [History Index](.agents/history/history-index.md): chronological record of changes
- [Decisions Index](.agents/decisions/decisions-index.md): significant technical decisions

## Working Rules

- Before starting a task, read Project Status and Open Work.
- After changing the repository, update the affected `.agents/` files and add a history entry, as described in [Maintain Agent Docs](.agents/skills/agent-docs/maintain-agent-docs.md).
