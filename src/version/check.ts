// One version check against POST /api/version.

import type { Config } from '../config/env.ts';
import { postJson } from '../lxraziel/client.ts';

export interface VersionStatus {
  updateAvailable: boolean;
  /** 200 latest, 426 update available, 204 no version tags. */
  code: number;
  message: string;
  current: string;
  latest: string | null;
}

interface VersionAnswer {
  update_available: boolean;
  code: number;
  message: string;
  latest_version: string | null;
}

export async function checkVersion(config: Config, current: string): Promise<VersionStatus> {
  const a = await postJson<VersionAnswer>(config.apiBase, '/version', {
    org_slug: config.orgSlug,
    repo_slug: config.repoSlug,
    version: current,
  });
  return { updateAvailable: a.update_available, code: a.code, message: a.message, current, latest: a.latest_version };
}
