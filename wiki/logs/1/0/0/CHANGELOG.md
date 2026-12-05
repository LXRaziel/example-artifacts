# 1.0.0

First release of the example artifacts app for the LXRaziel developer API.

## Added

- Page `/` says "This is artifacts page." with the license and version check results
  and the downloaded artifacts.
- License check: `POST {SERVER_URL}/api/verify` with `LICENSE_KEY` (default `lic-test`),
  cached for ten minutes. A refused license answers 403 with the reason.
- Per IP rate limit on the page (`RATE_LIMIT_PER_MINUTE`, default 60), answering 429.
- Version check against `POST {SERVER_URL}/api/version` with the `package.json` version.
- Artifact update: `npm run update` sends the name and SHA-256 of each file in
  `DOWNLOAD_DIR` to `POST {SERVER_URL}/api/update/artifact`, downloads every changed
  artifact in parallel from its signed link and keeps it only if its SHA-256 matches.
- `npm run build` writes this version's release artifacts into `dist/`.
- CI: `checks.yml` type checks and tests on every push and pull request.
  `release-sync.yml` builds and attaches the artifacts to a published release, then
  syncs it to LXRaziel with the `ORG_TOKEN` secret and `SERVER_URL`.
