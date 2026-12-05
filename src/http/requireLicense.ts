// Refuses every request to the artifacts page with 403 while the license is not valid.

import type { IncomingMessage, ServerResponse } from 'node:http';
import type { TimedCache } from '../cache/timedCache.ts';
import type { LicenseStatus } from '../license/verify.ts';

export function requireLicense(license: TimedCache<LicenseStatus>) {
  return async (_req: IncomingMessage, res: ServerResponse, next: (err?: unknown) => void) => {
    const status = await license.get();
    if (status.valid) return next();
    res.statusCode = 403;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.end(`<!doctype html><title>License required</title><h1>License required</h1><p>${escapeHtml(status.message)}</p>`);
  };
}

export function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] ?? c);
}
