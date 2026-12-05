---
name: Set Up Release Sync
description: Configure the secrets and variables the release sync workflow needs, and check it works. Use once per repository or after rotating the org token.
tags:
  - agents/skill
  - area/ci
related:
  - "[[release-sync]]"
updated: 2026-12-05
---

# Set Up Release Sync

Make every published release reach LXRaziel without anyone signing in.

## Prerequisites

- An org token from LXRaziel, Organization settings, Tokens (`/org/{org}/settings/tokens`).

## Steps

1. In GitHub, Settings, Secrets and variables, Actions, add secrets `SERVER_URL` and `ORG_TOKEN`.
2. If the LXRaziel names differ from GitHub's, add variables `ORG_SLUG` and `REPO_SLUG`.
3. Run the `Release sync` workflow by hand (`workflow_dispatch`), or publish a release.

## Verification

- The job prints `{"code":200,"message":"Repository synced: ..."}`.
- LXRaziel, Organization settings, Tokens shows the call in the usage log with the run URL.

## Troubleshooting

> [!failure] 401 INVALID_SYNC_TOKEN
> The secret is wrong or the token was revoked. Create a new org token and update `ORG_TOKEN`.

> [!failure] 403 ORG_TOKEN_MISMATCH
> The token belongs to another organization than `ORG_SLUG`.
