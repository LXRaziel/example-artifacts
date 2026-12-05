// Keeps the last answer of a remote check for a while, so visitors never cause
// a call to LXRaziel per request. Parallel callers share one call, and a failed
// call becomes `onError`'s value and is retried by the next caller.

export const TEN_MINUTES_MS = 10 * 60 * 1000;

export class TimedCache<T> {
  private value: T | null = null;
  private readAt = 0;
  private inFlight: Promise<T> | null = null;

  constructor(
    private readonly load: () => Promise<T>,
    private readonly onError: (e: unknown) => T,
    private readonly ttlMs = TEN_MINUTES_MS,
    private readonly now = () => Date.now(),
  ) {}

  async get(): Promise<T> {
    if (this.value !== null && this.now() - this.readAt < this.ttlMs) return this.value;
    this.inFlight ??= this.load()
      .then((v) => {
        this.value = v;
        this.readAt = this.now();
        return v;
      })
      .catch((e: unknown) => this.onError(e))
      .finally(() => {
        this.inFlight = null;
      });
    return this.inFlight;
  }
}

export function errorText(e: unknown): string {
  return e instanceof Error ? e.message : String(e);
}
