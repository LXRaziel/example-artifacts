import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { createServer } from 'node:http';
import { mkdtemp, readdir, readFile } from 'node:fs/promises';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { downloadArtifact, safeName } from '../src/update/download.ts';
import { localArtifacts } from '../src/update/localArtifacts.ts';

const body = 'artifact bytes\n';
const sha = createHash('sha256').update(body).digest('hex');

async function withServer<T>(fn: (url: string) => Promise<T>): Promise<T> {
  const server = createServer((_req, res) => res.end(body)).listen(0);
  try {
    return await fn(`http://127.0.0.1:${(server.address() as AddressInfo).port}/`);
  } finally {
    server.close();
  }
}

test('a download with the right SHA-256 lands in the folder and is listed', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'art-'));
  await withServer((url) => downloadArtifact(dir, { name: 'a.txt', size: body.length, sha256: sha.toUpperCase(), content_type: 'text/plain', url }));
  assert.equal(await readFile(join(dir, 'a.txt'), 'utf8'), body);
  assert.deepEqual(await localArtifacts(dir), [{ name: 'a.txt', sha256: sha }]);
});

test('a download with the wrong SHA-256 is rejected and leaves nothing behind', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'art-'));
  await assert.rejects(
    withServer((url) => downloadArtifact(dir, { name: 'b.txt', size: 1, sha256: '0'.repeat(64), content_type: 'text/plain', url })),
    /SHA-256 mismatch/,
  );
  assert.deepEqual(await readdir(dir), []);
});

test('artifact names cannot leave the download folder', () => {
  assert.equal(safeName('app.zip'), 'app.zip');
  assert.throws(() => safeName('../x'));
  assert.throws(() => safeName('dir/x'));
  assert.throws(() => safeName('..'));
});
