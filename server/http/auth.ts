// SERVER-ONLY. Request authentication (wave 10, code review C1/H2).
//
// Production: the app signs in with Supabase Auth (anonymous first) and sends the access token. The token is verified
// here, locally, with WebCrypto against the project's JWKS (ES256 / RS256; fetched once and cached) — no call to
// /auth/v1/user per request. Legacy HS256 projects verify with SUPABASE_JWT_SECRET. Development: `dev.<id>` tokens,
// only when allowDevAuth is on. No third-party JWT library (works the same on Node and Deno).

export interface AuthConfig {
  allowDevAuth: boolean;
  supabaseUrl?: string;
  supabaseAnonKey?: string;
  /** legacy HS256 projects: the JWT secret (SUPABASE_JWT_SECRET) */
  jwtSecret?: string;
  /** expected `iss`; default `${supabaseUrl}/auth/v1`; '*' skips the check (local `supabase start` behind kong) */
  issuer?: string;
  /** expected `aud` (default 'authenticated') */
  audience?: string;
  /** tests: a fixed key set instead of fetching `${supabaseUrl}/auth/v1/.well-known/jwks.json` */
  jwks?: JsonWebKeySet;
  /** tests: a fetch to use for JWKS */
  fetchImpl?: typeof fetch;
}

export interface JsonWebKeySet {
  keys: (JsonWebKey & { kid?: string; alg?: string })[];
}

interface Claims {
  sub?: string;
  aud?: string | string[];
  iss?: string;
  exp?: number;
  nbf?: number;
  role?: string;
  is_anonymous?: boolean;
  /** W32-S: the sign-in methods on this user (`['apple']`, `['google']`, `['anonymous', 'apple']` …) */
  app_metadata?: { provider?: string; providers?: string[] };
}

/**
 * W32-S: who is calling, beyond the id. `anonymous` = a guest file (no Apple / Google identity linked yet);
 * `providers` = the linked sign-ins, from the token's app_metadata (a freshly linked identity shows up on the new token
 * the link returns). Dev tokens are anonymous with no providers.
 */
export interface Identity {
  userId: string;
  anonymous: boolean;
  providers: string[];
}

/** The linked sign-in providers we show (anonymous / email are not "providers" to the player). */
const SHOWN_PROVIDERS = new Set(['apple', 'google']);

const b64urlBytes = (s: string): Uint8Array => {
  const b64 = s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4);
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
};
const b64urlJson = <T>(s: string): T => JSON.parse(new TextDecoder().decode(b64urlBytes(s))) as T;

const ALGS = {
  ES256: { import: { name: 'ECDSA', namedCurve: 'P-256' }, verify: { name: 'ECDSA', hash: 'SHA-256' } },
  RS256: { import: { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, verify: { name: 'RSASSA-PKCS1-v1_5' } },
} as const;
type AsymAlg = keyof typeof ALGS;

/** JWKS cache per URL: keys by kid, refetched at most once a minute when an unknown kid shows up. */
type CacheEntry = { keys: Map<string, CryptoKey>; at: number };
const jwksCache = new Map<string, CacheEntry>();
const JWKS_TTL = 10 * 60_000;

async function importJwk(jwk: JsonWebKey & { alg?: string }, alg: AsymAlg): Promise<CryptoKey | null> {
  try {
    return await crypto.subtle.importKey('jwk', { ...jwk, alg: undefined, key_ops: undefined, ext: true } as JsonWebKey, ALGS[alg].import, false, ['verify']);
  } catch {
    return null;
  }
}

async function loadKeys(set: JsonWebKeySet): Promise<Map<string, CryptoKey>> {
  const out = new Map<string, CryptoKey>();
  for (const jwk of set.keys ?? []) {
    const alg: AsymAlg | null = jwk.kty === 'EC' ? 'ES256' : jwk.kty === 'RSA' ? 'RS256' : null;
    if (!alg) continue;
    const key = await importJwk(jwk, alg);
    if (key) out.set(`${alg}:${jwk.kid ?? ''}`, key);
  }
  return out;
}

const inflight = new Map<string, Promise<CacheEntry | undefined>>();

function refresh(url: string, cfg: AuthConfig): Promise<CacheEntry | undefined> {
  let p = inflight.get(url);
  if (!p) {
    p = (async () => {
      try {
        let set: JsonWebKeySet;
        if (cfg.jwks) set = cfg.jwks;
        else {
          const res = await (cfg.fetchImpl ?? fetch)(url, { headers: cfg.supabaseAnonKey ? { apikey: cfg.supabaseAnonKey } : {}, signal: AbortSignal.timeout(5000) });
          if (!res.ok) throw new Error(`jwks ${res.status}`);
          set = (await res.json()) as JsonWebKeySet;
        }
        const entry = { keys: await loadKeys(set), at: Date.now() };
        jwksCache.set(url, entry);
        return entry;
      } catch (e) {
        console.warn('[auth] could not load JWKS', (e as Error).message);
        return jwksCache.get(url);
      } finally {
        inflight.delete(url);
      }
    })();
    inflight.set(url, p);
  }
  return p;
}

async function keyFor(cfg: AuthConfig, alg: AsymAlg, kid: string): Promise<CryptoKey | null> {
  const url = cfg.jwks ? `inline:${cfg.jwks.keys.map((k) => k.kid ?? '').join(',')}` : `${cfg.supabaseUrl}/auth/v1/.well-known/jwks.json`;
  const pick = (e?: CacheEntry): CryptoKey | null => {
    if (!e) return null;
    if (kid) return e.keys.get(`${alg}:${kid}`) ?? null;
    const same = [...e.keys.entries()].filter(([k]) => k.startsWith(`${alg}:`));
    return same.length === 1 ? same[0][1] : null;
  };
  let e = jwksCache.get(url);
  const now = Date.now();
  if (e && now - e.at < JWKS_TTL && pick(e)) return pick(e);
  // stale, or an unknown kid (key rotation): refetch, at most once a minute
  if (!e || now - e.at > 60_000) e = await refresh(url, cfg);
  return pick(e);
}

/** Tests: forget cached key sets. */
export function resetJwksCache() {
  jwksCache.clear();
}

/** Verify a Supabase access token; returns the user id (sub) or null. */
export async function verifySupabaseJwt(token: string, cfg: AuthConfig, now = Date.now()): Promise<string | null> {
  return (await verifySupabaseIdentity(token, cfg, now))?.userId ?? null;
}

/** W32-S: verify a Supabase access token; returns the caller's identity (id, guest or not, linked providers) or null. */
export async function verifySupabaseIdentity(token: string, cfg: AuthConfig, now = Date.now()): Promise<Identity | null> {
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  let header: { alg?: string; kid?: string; typ?: string };
  let claims: Claims;
  try {
    header = b64urlJson(parts[0]);
    claims = b64urlJson(parts[1]);
  } catch {
    return null;
  }
  const data = new TextEncoder().encode(`${parts[0]}.${parts[1]}`);
  let sig: Uint8Array;
  try {
    sig = b64urlBytes(parts[2]);
  } catch {
    return null;
  }
  let ok = false;
  if (header.alg === 'ES256' || header.alg === 'RS256') {
    const key = await keyFor(cfg, header.alg, header.kid ?? '');
    if (!key) return null;
    ok = await crypto.subtle.verify(ALGS[header.alg].verify, key, sig as BufferSource, data as BufferSource);
  } else if (header.alg === 'HS256' && cfg.jwtSecret) {
    const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(cfg.jwtSecret), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']);
    ok = await crypto.subtle.verify('HMAC', key, sig as BufferSource, data as BufferSource);
  } else {
    return null; // 'none', unknown algorithms, HS256 without a secret
  }
  if (!ok) return null;
  const t = Math.floor(now / 1000);
  if (typeof claims.exp !== 'number' || claims.exp < t - 30) return null;
  if (typeof claims.nbf === 'number' && claims.nbf > t + 30) return null;
  const aud = cfg.audience ?? 'authenticated';
  const auds = Array.isArray(claims.aud) ? claims.aud : [claims.aud];
  if (!auds.includes(aud)) return null;
  const iss = cfg.issuer ?? (cfg.supabaseUrl ? `${cfg.supabaseUrl.replace(/\/$/, '')}/auth/v1` : undefined);
  if (iss && iss !== '*' && claims.iss !== iss) return null;
  if (claims.role && claims.role !== 'authenticated') return null;
  if (typeof claims.sub !== 'string' || !/^[0-9a-fA-F-]{36}$/.test(claims.sub)) return null;
  const listed = claims.app_metadata?.providers ?? (claims.app_metadata?.provider ? [claims.app_metadata.provider] : []);
  const providers = [...new Set(listed.filter((p) => typeof p === 'string' && SHOWN_PROVIDERS.has(p)))].sort();
  // a token without the claim (older GoTrue) counts as a guest only when nothing is linked
  const anonymous = claims.is_anonymous === true || (claims.is_anonymous === undefined && providers.length === 0);
  return { userId: claims.sub, anonymous, providers };
}

/** The player behind an Authorization header, or null. */
export async function authenticateToken(header: string | undefined, cfg: AuthConfig): Promise<string | null> {
  return (await authenticate(header, cfg))?.userId ?? null;
}

/** W32-S: the caller behind an Authorization header (id + guest flag + linked providers), or null. */
export async function authenticate(header: string | undefined, cfg: AuthConfig): Promise<Identity | null> {
  const h = header ?? '';
  const token = h.startsWith('Bearer ') ? h.slice(7).trim() : '';
  return token ? identifyToken(token, cfg) : null;
}

/** W32-S: a bare access token (no "Bearer ") to an identity, or null. Also used for the guest file in POST /me/merge. */
export async function identifyToken(token: string, cfg: AuthConfig): Promise<Identity | null> {
  if (!token) return null;
  if (token.startsWith('dev.')) {
    if (!cfg.allowDevAuth) return null;
    const devId = token.slice(4);
    return /^[a-zA-Z0-9-]{8,64}$/.test(devId) ? { userId: `dev-${devId}`, anonymous: true, providers: [] } : null;
  }
  if (!cfg.supabaseUrl && !cfg.jwks && !cfg.jwtSecret) return null;
  return verifySupabaseIdentity(token, cfg);
}

/**
 * Supabase Auth admin: delete the sign-in identity (H6). Cascades to every row keyed on auth.users — including
 * auth.identities, so a linked Apple / Google sign-in goes with it (W32-S): the same Apple ID or Google account starts a
 * new, empty file next time.
 */
export function supabaseUserDeleter(supabaseUrl: string, serviceKey: string, fetchImpl: typeof fetch = fetch) {
  return async (userId: string) => {
    if (!/^[0-9a-fA-F-]{36}$/.test(userId)) return; // dev ids have no auth user
    const res = await fetchImpl(`${supabaseUrl}/auth/v1/admin/users/${encodeURIComponent(userId)}`, {
      method: 'DELETE',
      headers: { apikey: serviceKey, authorization: `Bearer ${serviceKey}` },
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok && res.status !== 404) throw new Error(`auth delete ${res.status}`);
  };
}
