// The only place that talks HTTP to LXRaziel: POST JSON, read JSON.

export class LxrazielError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
    readonly retryAfterSeconds?: number,
  ) {
    super(message);
  }
}

interface ErrorBody {
  error?: { code?: string; message?: string; retry_after_seconds?: number };
}

/** POST `body` to `{apiBase}{path}` and return the JSON answer, or throw an `LxrazielError`. */
export async function postJson<T>(apiBase: string, path: string, body: unknown): Promise<T> {
  const res = await fetch(`${apiBase}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'User-Agent': 'example-artifacts' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(30_000),
  });
  const json = (await res.json().catch(() => ({}))) as T & ErrorBody;
  if (!res.ok) {
    const e = json.error ?? {};
    throw new LxrazielError(res.status, e.code ?? String(res.status), e.message ?? res.statusText, e.retry_after_seconds);
  }
  return json;
}
