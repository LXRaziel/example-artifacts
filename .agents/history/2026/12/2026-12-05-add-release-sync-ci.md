---
name: 2026-12-05 Add Release Sync CI
description: "Added GitHub Actions workflows: checks on every push and pull request, and a release workflow that builds and attaches the artifacts, then syncs LXRaziel with an org token."
tags:
  - agents/history
  - area/ci
date: 2026-12-05
related:
  - "[[project-status]]"
---

# 2026-12-05 Add Release Sync CI

## Summary

`checks.yml` type checks and tests. `release-sync.yml` builds the artifacts and attaches them to a published release, then calls `POST {SERVER_URL}/api/sync` with the `ORG_TOKEN` secret, sending CI headers for the org token usage log.

## Changes

- `.github/workflows/checks.yml`: new.
- `.github/workflows/release-sync.yml`: new.

## Verification

- The workflows are the same as in example-source-code-server, where the sync script was run against a LXRaziel server with an org token and `checks.yml` passed on GitHub.
- Both workflow files parse as YAML.

## Agent Docs Updated

- [[release-sync]], [[set-up-release-sync]]: new.
- [[project-status]], [[open-work]]: updated.
