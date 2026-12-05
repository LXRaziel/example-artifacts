// Downloads one artifact from its signed link, checks its SHA-256 and only then
// moves it into place, so a broken or tampered download never replaces a good file.

import { createHash } from 'node:crypto';
import { createWriteStream } from 'node:fs';
import { rename, rm } from 'node:fs/promises';
import { basename, join } from 'node:path';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import type { ReadableStream } from 'node:stream/web';

export interface RemoteArtifact {
  name: string;
  size: number;
  sha256: string;
  content_type: string;
  url: string;
}

/** A plain file name: no folders, no `..`, so the download stays inside `dir`. */
export function safeName(name: string): string {
  const n = basename(name);
  if (!n || n !== name || n === '.' || n === '..') throw new Error(`Refusing artifact name "${name}".`);
  return n;
}

export async function downloadArtifact(dir: string, a: RemoteArtifact): Promise<string> {
  const name = safeName(a.name);
  const res = await fetch(a.url, { signal: AbortSignal.timeout(10 * 60_000) });
  if (!res.ok || !res.body) throw new Error(`${name}: download failed with ${res.status}.`);
  const part = join(dir, `${name}.part`);
  const hash = createHash('sha256');
  const body = Readable.fromWeb(res.body as ReadableStream<Uint8Array>);
  body.on('data', (chunk: Buffer) => hash.update(chunk));
  await pipeline(body, createWriteStream(part));
  const got = hash.digest('hex');
  if (got !== a.sha256.toLowerCase()) {
    await rm(part, { force: true });
    throw new Error(`${name}: SHA-256 mismatch (expected ${a.sha256}, got ${got}).`);
  }
  await rename(part, join(dir, name));
  return name;
}
