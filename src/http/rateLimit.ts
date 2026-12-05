// Per IP rate limit on the artifacts page, so nobody can flood it
// (or, through it, the license server). Answers 429 with Retry-After.

import type { IncomingMessage, ServerResponse } from 'node:http';

type Next = (err?: unknown) => void;

export function clientIp(req: IncomingMessage): string {
  // Behind one reverse proxy the last X-Forwarded-For hop is the client.
  const hops = String(req.headers['x-forwarded-for'] ?? '').split(',').map((h) => h.trim()).filter(Boolean);
  return hops.at(-1) ?? req.socket.remoteAddress ?? 'unknown';
}

export function perIpLimit(perMinute: number, now = () => Date.now()) {
  const windows = new Map<string, { start: number; count: number }>();
  return (req: IncomingMessage, res: ServerResponse, next: Next) => {
    const ip = clientIp(req);
    const t = now();
    let w = windows.get(ip);
    if (!w || t - w.start >= 60_000) {
      if (windows.size > 10_000) windows.clear();
      w = { start: t, count: 0 };
      windows.set(ip, w);
    }
    w.count += 1;
    if (w.count <= perMinute) return next();
    res.statusCode = 429;
    res.setHeader('Retry-After', String(Math.ceil((w.start + 60_000 - t) / 1000)));
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: { code: 'RATE_LIMITED', message: 'Too many requests. Slow down and try again shortly.' } }));
  };
}
