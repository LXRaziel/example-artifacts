import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { test } from 'node:test';
import { TimedCache } from '../src/cache/timedCache.ts';
import { perIpLimit } from '../src/http/rateLimit.ts';
import { requireLicense } from '../src/http/requireLicense.ts';
import type { LicenseStatus } from '../src/license/verify.ts';

async function codes(license: LicenseStatus, times: number): Promise<number[]> {
  const limit = perIpLimit(3);
  const gate = requireLicense(new TimedCache(async () => license, () => license));
  const server = createServer((req, res) => limit(req, res, () => void gate(req, res, () => res.end('ok')))).listen(0);
  const { port } = server.address() as AddressInfo;
  const out: number[] = [];
  for (let i = 0; i < times; i++) out.push((await fetch(`http://127.0.0.1:${port}/`)).status);
  server.close();
  return out;
}

test('a valid license passes until the IP hits its limit', async () => {
  assert.deepEqual(await codes({ valid: true, code: 200, message: 'ok', checkedAt: '' }, 4), [200, 200, 200, 429]);
});

test('an invalid license is refused with 403', async () => {
  assert.deepEqual(await codes({ valid: false, code: 404, message: 'not found', checkedAt: '' }, 2), [403, 403]);
});
