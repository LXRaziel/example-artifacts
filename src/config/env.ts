// Reads and checks the environment once. Every other file takes its settings from here.

export interface Config {
  /** The LXRaziel API base, `{SERVER_URL}/api`. */
  apiBase: string;
  orgSlug: string;
  repoSlug: string;
  licenseKey: string;
  port: number;
  rateLimitPerMinute: number;
  /** Where `npm run update` keeps the artifacts. */
  downloadDir: string;
}

function required(env: NodeJS.ProcessEnv, name: string): string {
  const value = env[name]?.trim();
  if (!value) throw new Error(`Set ${name} in the environment (see .env.example).`);
  return value;
}

/** `server.example.com`, `https://server.example.com/` or `.../api` all become `https://server.example.com/api`. */
export function apiBaseFrom(serverUrl: string): string {
  let url = serverUrl.trim().replace(/\/+$/, '').replace(/\/api$/, '');
  if (!/^https?:\/\//.test(url)) url = `${url.startsWith('localhost') ? 'http' : 'https'}://${url}`;
  return `${url}/api`;
}

function positive(raw: string | undefined, fallback: number): number {
  const n = Number(raw);
  return Number.isInteger(n) && n > 0 ? n : fallback;
}

export function loadConfig(env: NodeJS.ProcessEnv = process.env): Config {
  return {
    apiBase: apiBaseFrom(required(env, 'SERVER_URL')),
    orgSlug: required(env, 'ORG_SLUG'),
    repoSlug: required(env, 'REPO_SLUG'),
    licenseKey: env.LICENSE_KEY?.trim() || 'lic-test',
    port: positive(env.PORT, 4100),
    rateLimitPerMinute: positive(env.RATE_LIMIT_PER_MINUTE, 60),
    downloadDir: env.DOWNLOAD_DIR?.trim() || 'downloads',
  };
}
