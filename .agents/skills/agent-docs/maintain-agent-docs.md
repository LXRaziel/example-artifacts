---
name: Maintain Agent Docs
description: How AGENTS.md and .agents/ are organized in this repository and the steps to keep them current. Use after every change to the repository.
tags:
  - agents/skill
  - area/agent-docs
updated: 2026-12-04
---

# Maintain Agent Docs

Keep `AGENTS.md` and `.agents/**` accurate after every change to this repository.

## When to Use

- After any change to code, configuration, dependencies, CI or docs in this repository.

## Prerequisites

- None.

## Steps

1. Treat `AGENTS.md` and `.agents/**` as written for AI agents only. Human docs stay in `README.md`.
2. Describe only this repository. Name LXRaziel only at the contract level: endpoint paths and environment variable names. Never link into another repository.
3. Use this folder map: domain docs in `.agents/{domain}/`, procedures in `.agents/skills/{folder}/`, the present in `.agents/state/`, append only history in `.agents/history/{YYYY}/{MM}/`, decisions in `.agents/decisions/`.
4. Name files in lowercase kebab-case, unique across `.agents/`. History entries are `{YYYY-MM-DD}-{slug}.md`; decisions are `{NNNN}-{slug}.md`.
5. Link inside `.agents/` with wikilinks by file name (`[[project-status]]`). `AGENTS.md` uses relative Markdown links.
6. Start every file with frontmatter: `name`, `description`, then optional `tags` (exactly one type tag: `agents/entry`, `agents/overview`, `agents/domain`, `agents/skill`, `agents/state`, `agents/history`, `agents/decision`), `related` (quoted wikilinks), `updated`, `date`, `status`, `source-paths`.
7. At the end of each task: write a history entry, add it to the top of [[history-index]], update [[project-status]] (snapshot, health, Last Change), move finished items out of [[open-work]], and update the `updated` date of every file you changed.
8. Verify: no duplicate file names (`find .agents -name '*.md' -exec basename {} \; | sort | uniq -d` prints nothing) and every file starts with `---`.

## Verification

- `AGENTS.md` links resolve and every wikilink names an existing file.

## Related

- [[project-status]]
- [[history-index]]
