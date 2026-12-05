# example-artifacts

An example Node app written in TypeScript. It shows how software sold on LXRaziel
checks its license, checks for a new version and downloads the release artifacts that
changed.

Page `/` says "This is artifacts page." with the license and version status and the
downloaded artifacts.

## Run

```bash
cp .env.example .env   # then fill in SERVER_URL, ORG_SLUG, REPO_SLUG and LICENSE_KEY
npm install
npm start              # http://localhost:4100
npm run update         # download the changed artifacts into downloads/
npm run build          # write this version's release artifacts into dist/
```

| Variable | Meaning |
|---|---|
| `SERVER_URL` | The LXRaziel server's domain, for example `https://server.example.com`. |
| `ORG_SLUG`, `REPO_SLUG` | This repository on LXRaziel: `/org/{ORG_SLUG}/repo/{REPO_SLUG}`. |
| `LICENSE_KEY` | The buyer's license token (`lic-test` in the example env). |
| `PORT` | Port of the artifacts page (4100). |
| `RATE_LIMIT_PER_MINUTE` | Requests per minute each IP may make (60). |
| `DOWNLOAD_DIR` | Where `npm run update` keeps the artifacts (`downloads`). |

## What it does

- **License:** on start and then at most every ten minutes it calls `POST /api/verify`.
  While the license is not valid the page answers 403 with the reason.
- **Rate limit:** the page is limited per IP.
- **Version:** it calls `POST /api/version` with the version in `package.json`.
- **Update:** `npm run update` sends the name and SHA-256 of every downloaded artifact
  to `POST /api/update/artifact`, downloads every changed artifact in parallel from its
  signed link and keeps a file only if its SHA-256 matches.
- **Release:** when a release is published, `.github/workflows/release-sync.yml` runs
  `npm run build`, attaches `dist/*` to the release, then calls `POST /api/sync` with
  the `SERVER_URL` and `ORG_TOKEN` repository secrets (variables `ORG_SLUG` and
  `REPO_SLUG` default to the GitHub names). Bump `package.json` before tagging, since
  the artifact names carry its version.

## Test

```bash
npm run typecheck
npm test
```
