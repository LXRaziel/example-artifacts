---
name: 0001 Open Work Is the Task Record
description: The planned task list lives in open-work.md and each task closes with a history entry, instead of a separate task record folder.
tags:
  - agents/decision
date: 2026-12-04
status: accepted
related:
  - "[[open-work]]"
---

# 0001 Open Work Is the Task Record

## Context

Multi step work needs a task list written before the work and a per task account of what landed. `.agents/` reserves `state/` and `history/` for exactly these.

## Decision

The plan is written to [[open-work]] in the first branch. Each later task removes its item from [[open-work]] and adds a history entry in the same commit.

## Consequences

`git log -p .agents/state/open-work.md` replays the plan task by task. No `memory/` folder exists in `.agents/`.

## Evidence

- [[2026-12-04-plan-example-app]]
