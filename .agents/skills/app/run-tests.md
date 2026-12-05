---
name: Run Tests
description: Type check and run the test suites.
tags:
  - agents/skill
  - area/app
updated: 2026-12-04
---

# Run Tests

## Steps

1. `npm run typecheck`
2. `npm test`

## Verification

- `tsc` prints nothing and `node:test` reports `fail 0`.
