// W26-N: where a development build finds the API. Pure (no React Native imports) so node:test can cover it.
//
// On a phone (Expo Go over LAN) "localhost" is the phone itself, so the old fallback http://localhost:8787 could
// never work there. Metro already knows the PC's LAN address: Expo Go loads the bundle from `hostUri`
// ("192.168.1.107:8081"), and the dev API runs on the same PC (server/dev.ts listens on 0.0.0.0:8787).

export const DEV_API_PORT = 8787;

/**
 * The API base URL.
 * 1. EXPO_PUBLIC_API_URL when set (any build).
 * 2. Development only: the Metro host with the API port, when the bundle came from another machine.
 * 3. Development only: http://localhost:8787 (web, simulators on this PC).
 * 4. Release without EXPO_PUBLIC_API_URL: '' (every request fails clearly; app.config.js blocks such a build).
 */
export function resolveApiBase(opts: {
  envUrl?: string;
  dev: boolean;
  /** Constants.expoConfig.hostUri (or expoGoConfig.debuggerHost), e.g. "192.168.1.107:8081" */
  hostUri?: string | null;
  port?: number;
}): string {
  const env = opts.envUrl?.trim().replace(/\/+$/, '');
  if (env) return env;
  if (!opts.dev) return '';
  const port = opts.port ?? DEV_API_PORT;
  const host = metroHost(opts.hostUri);
  return `http://${host ?? 'localhost'}:${port}`;
}

/** The bare host of a Metro hostUri, or null when it is missing or a tunnel (the API is not reachable through it). */
export function metroHost(hostUri?: string | null): string | null {
  if (!hostUri) return null;
  const raw = hostUri.replace(/^[a-z]+:\/\//i, '').split('/')[0];
  // [ipv6]:port or host:port
  const host = raw.startsWith('[') ? raw.slice(0, raw.indexOf(']') + 1) : raw.split(':')[0];
  if (!host) return null;
  // `expo start --tunnel` hands out *.exp.direct; only Metro is tunnelled, not port 8787
  if (/\.exp\.direct$|ngrok/i.test(host)) return null;
  return host;
}
