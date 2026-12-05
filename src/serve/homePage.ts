// HTML of page "/": the artifacts page with its status and the downloaded files.

import { escapeHtml } from '../http/requireLicense.ts';
import type { LicenseStatus } from '../license/verify.ts';
import type { VersionStatus } from '../version/check.ts';

export function homePage(license: LicenseStatus, version: VersionStatus | null, current: string, files: string[]): string {
  const update = version ? version.message : 'The version check is not available.';
  const list = files.length ? files.map((f) => `<li>${escapeHtml(f)}</li>`).join('') : '<li>None yet. Run <code>npm run update</code>.</li>';
  return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Example artifacts</title>
<body style="font-family:system-ui,sans-serif;max-width:640px;margin:48px auto;padding:0 16px">
<h1>This is artifacts page.</h1>
<p>Version ${escapeHtml(current)}</p>
<ul><li>License: ${escapeHtml(license.message)}</li><li>Updates: ${escapeHtml(update)}</li></ul>
<h2>Downloaded artifacts</h2><ul>${list}</ul>
</body></html>`;
}
