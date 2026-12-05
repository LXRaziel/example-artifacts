---
name: Update Artifacts
description: Download the changed artifacts of the latest release with npm run update.
tags:
  - agents/skill
  - area/app
related:
  - "[[lxraziel-integration]]"
updated: 2026-12-05
---

# Update Artifacts

## Prerequisites

- `.env` as in [[run-the-page]] with a valid `LICENSE_KEY` (unless the repository is free).

## Steps

1. `npm run update`

## Verification

- The command prints the server's message, one `downloaded {name}` line per artifact and the unchanged count.
- Running it again downloads nothing.

## Troubleshooting

> [!failure] "SHA-256 mismatch"
> The download was cut or changed on the way. Run it again; the old file was kept.

> [!failure] Exits with "License: ..."
> `LICENSE_KEY` is wrong, revoked or for another repository.
