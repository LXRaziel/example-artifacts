// The HTTP server of the artifacts page: per IP rate limit, then the license
// gate, then page "/".

import { createServer } from 'node:http';
import { readdir } from 'node:fs/promises';
import type { Config } from '../config/env.ts';
import { perIpLimit } from '../http/rateLimit.ts';
import { requireLicense } from '../http/requireLicense.ts';
import type { AppStatus } from '../status.ts';
import { homePage } from './homePage.ts';

async function downloaded(dir: string): Promise<string[]> {
  try {
    return (await readdir(dir)).filter((n) => !n.endsWith('.part')).sort();
  } catch {
    return [];
  }
}

export function createApp(config: Config, status: AppStatus, current: string) {
  const limit = perIpLimit(config.rateLimitPerMinute);
  const gate = requireLicense(status.license);
  return createServer((req, res) =>
    limit(req, res, () =>
      void gate(req, res, async () => {
        if (req.url !== '/' || req.method !== 'GET') {
          res.statusCode = 404;
          return res.end('Not found');
        }
        const [license, version, files] = await Promise.all([status.license.get(), status.version.get(), downloaded(config.downloadDir)]);
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.end(homePage(license, version, current, files));
      }),
    ),
  );
}
