// The artifacts already downloaded, with their SHA-256, as the update request lists them.

import { mkdir, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { sha256File } from './sha256.ts';

export interface LocalArtifact {
  name: string;
  sha256: string;
}

export async function localArtifacts(dir: string): Promise<LocalArtifact[]> {
  await mkdir(dir, { recursive: true });
  const out: LocalArtifact[] = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.isFile() && !entry.name.endsWith('.part')) out.push({ name: entry.name, sha256: await sha256File(join(dir, entry.name)) });
  }
  return out;
}
