---
name: 2026-12-04 Plan the Example Application
description: Added the agent docs and the task plan for the example artifacts before any code exists.
tags:
  - agents/history
  - area/agent-docs
date: 2026-12-04
related:
  - "[[open-work]]"
---

# 2026-12-04 Plan the Example Application

## Summary

Bootstrapped `AGENTS.md` and `.agents/` and recorded the planned tasks in [[open-work]]. No application code yet.

## Changes

- `AGENTS.md`: entry file.
- `.agents/`: state, history, decisions and the maintenance skill.

## Verification

- `find .agents -name '*.md' -exec basename {} \; | sort | uniq -d`: prints nothing.

## Agent Docs Updated

- [[open-work]]: the plan.
- [[project-status]]: initial snapshot.

## Follow-ups

- [ ] Build the application, CI and release, as listed in [[open-work]].
