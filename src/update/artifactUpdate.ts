// Brings the downloaded artifacts to the latest release through
// POST /api/update/artifact, downloading every changed artifact in parallel.

import type { Config } from '../config/env.ts';
import { postJson } from '../lxraziel/client.ts';
import { downloadArtifact, type RemoteArtifact } from './download.ts';
import { localArtifacts } from './localArtifacts.ts';

interface ArtifactAnswer {
  code: number;
  message: string;
  latest_version: string | null;
  artifacts: RemoteArtifact[];
  removed: string[];
  unchanged: number;
}

export interface ArtifactResult {
  message: string;
  downloaded: string[];
  failed: string[];
  removed: string[];
  unchanged: number;
}

export async function updateArtifacts(config: Config, current: string): Promise<ArtifactResult> {
  const answer = await postJson<ArtifactAnswer>(config.apiBase, '/update/artifact', {
    org_slug: config.orgSlug,
    repo_slug: config.repoSlug,
    version: current,
    token: config.licenseKey,
    artifacts: await localArtifacts(config.downloadDir),
  });
  const results = await Promise.allSettled((answer.artifacts ?? []).map((a) => downloadArtifact(config.downloadDir, a)));
  const result: ArtifactResult = { message: answer.message, downloaded: [], failed: [], removed: answer.removed ?? [], unchanged: answer.unchanged ?? 0 };
  for (const r of results) {
    if (r.status === 'fulfilled') result.downloaded.push(r.value);
    else result.failed.push(r.reason instanceof Error ? r.reason.message : String(r.reason));
  }
  return result;
}
