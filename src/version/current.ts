// The version this copy runs: the "version" in package.json.

import { readFileSync } from 'node:fs';

export function currentVersion(packageJsonUrl = new URL('../../package.json', import.meta.url)): string {
  const pkg = JSON.parse(readFileSync(packageJsonUrl, 'utf8')) as { version?: string };
  return pkg.version ?? '0.0.0';
}
