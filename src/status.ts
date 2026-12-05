// The license and version status, each cached ten minutes.

import { errorText, TimedCache } from './cache/timedCache.ts';
import type { Config } from './config/env.ts';
import { verifyLicense, type LicenseStatus } from './license/verify.ts';
import { checkVersion, type VersionStatus } from './version/check.ts';

export interface AppStatus {
  license: TimedCache<LicenseStatus>;
  version: TimedCache<VersionStatus | null>;
}

export function createStatus(config: Config, current: string): AppStatus {
  return {
    license: new TimedCache(
      () => verifyLicense(config),
      (e) => ({ valid: false, code: 503, message: `The license could not be checked: ${errorText(e)}`, checkedAt: new Date().toISOString() }),
    ),
    version: new TimedCache<VersionStatus | null>(
      () => checkVersion(config, current),
      () => null,
    ),
  };
}
