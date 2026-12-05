---
name: 2026-12-05 Audit Agent Docs
description: "Audited AGENTS.md and .agents against the agent docs rules and fixed invalid frontmatter."
tags:
  - agents/history
  - area/agent-docs
date: 2026-12-05
related:
  - "[[project-status]]"
---

# 2026-12-05 Audit Agent Docs

## Summary

Checked every agent file for frontmatter keys and order, one type tag, an H1 matching `name`, unique file names and resolving links. One history entry had an unquoted colon in `description`, which made its frontmatter invalid YAML; it is now quoted.

## Changes

- The release sync history entry: `description` quoted.

## Verification

- Every agent file parses as YAML with `name` and `description` first, one type tag and a matching H1.
- Every wikilink and every `AGENTS.md` link resolves; file names are unique.

## Agent Docs Updated

- [[history-index]]: new entry.
