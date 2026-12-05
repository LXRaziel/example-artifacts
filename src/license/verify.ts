// One license check against POST /api/verify.

import type { Config } from '../config/env.ts';
import { postJson } from '../lxraziel/client.ts';

export interface LicenseStatus {
  valid: boolean;
  /** HTTP style number: 200 valid, 404 token not found, 410 revoked, and so on. */
  code: number;
  message: string;
  checkedAt: string;
}

interface VerifyAnswer {
  valid: boolean;
  code: number;
  message: string;
  checked_at: string;
}

export async function verifyLicense(config: Config): Promise<LicenseStatus> {
  const a = await postJson<VerifyAnswer>(config.apiBase, '/verify', {
    token: config.licenseKey,
    org_slug: config.orgSlug,
    repo_slug: config.repoSlug,
  });
  return { valid: a.valid, code: a.code, message: a.message, checkedAt: a.checked_at };
}
