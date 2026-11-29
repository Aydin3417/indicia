// Player identity (wave 10, code review C1).
//
// With EXPO_PUBLIC_SUPABASE_URL + EXPO_PUBLIC_SUPABASE_ANON_KEY set, every player is a Supabase Auth user: the first
// launch signs in anonymously (POST /auth/v1/signup with no credentials), the session is kept in AsyncStorage and
// refreshed before it expires, and the access token goes to our API (which verifies it against the project's JWKS).
// Linking Apple / Google to the anonymous user comes later and keeps the same user id.
// Without those variables — development only — the identity is a random `dev.<uuid>` token, which only a dev server
// accepts. A release build without them refuses to make one up (the API would reject it anyway).
// Plain REST, no supabase-js: nothing to install, and nothing else of Supabase is used on the device.
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Crypto from 'expo-crypto';

const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL?.replace(/\/$/, '');
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;
/** true when this build signs players in with Supabase Auth */
export const supabaseAuth = !!(SUPABASE_URL && SUPABASE_ANON_KEY);

const DEV_TOKEN_KEY = 'indicia.token.v1';
const SESSION_KEY = 'indicia.auth.v1';
/** refresh this long before the token expires */
const EARLY_MS = 120_000;

interface AuthSession {
  accessToken: string;
  refreshToken: string;
  /** ms */
  expiresAt: number;
  userId: string;
}

/** Sign-in failed. `network` = could not reach Auth (retry later); otherwise the build or project is misconfigured. */
export class AuthError extends Error {
  constructor(message: string, public network: boolean) {
    super(message);
    this.name = 'AuthError';
  }
}

let session: AuthSession | null = null;
let pending: Promise<string> | null = null;

async function readStored(): Promise<AuthSession | null> {
  try {
    const raw = await AsyncStorage.getItem(SESSION_KEY);
    const s = raw ? (JSON.parse(raw) as AuthSession) : null;
    return s?.accessToken && s.refreshToken ? s : null;
  } catch {
    return null;
  }
}

async function store(s: AuthSession | null) {
  session = s;
  try {
    if (s) await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(s));
    else await AsyncStorage.removeItem(SESSION_KEY);
  } catch {
    // storage unavailable: this run only
  }
}

type TokenResponse = { access_token?: string; refresh_token?: string; expires_in?: number; expires_at?: number; user?: { id?: string } };

async function authPost(path: string, body: unknown): Promise<{ status: number; data: TokenResponse | null }> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 15_000);
  try {
    const res = await fetch(`${SUPABASE_URL}/auth/v1/${path}`, {
      method: 'POST',
      headers: { apikey: SUPABASE_ANON_KEY!, authorization: `Bearer ${SUPABASE_ANON_KEY}`, 'content-type': 'application/json' },
      body: JSON.stringify(body),
      signal: ctrl.signal,
    });
    return { status: res.status, data: (await res.json().catch(() => null)) as TokenResponse | null };
  } catch {
    throw new AuthError('Cannot reach sign-in.', true);
  } finally {
    clearTimeout(timer);
  }
}

function toSession(d: TokenResponse | null): AuthSession | null {
  if (!d?.access_token || !d.refresh_token || !d.user?.id) return null;
  const expiresAt = d.expires_at ? d.expires_at * 1000 : Date.now() + (d.expires_in ?? 3600) * 1000;
  return { accessToken: d.access_token, refreshToken: d.refresh_token, expiresAt, userId: d.user.id };
}

async function signInAnonymously(): Promise<AuthSession> {
  const r = await authPost('signup', { data: {} });
  const s = toSession(r.data);
  if (!s) throw new AuthError(`Anonymous sign-in failed (HTTP ${r.status}). Enable anonymous sign-ins in the Supabase project.`, r.status >= 500 || r.status === 429);
  await store(s);
  return s;
}

async function refresh(s: AuthSession): Promise<AuthSession> {
  const r = await authPost('token?grant_type=refresh_token', { refresh_token: s.refreshToken });
  const next = toSession(r.data);
  if (next) {
    await store(next);
    return next;
  }
  if (r.status >= 500 || r.status === 429) throw new AuthError('Sign-in is not answering.', true);
  // the refresh token was revoked or already used: an anonymous player cannot get that identity back
  console.warn('[auth] refresh token rejected; starting a new anonymous identity');
  return signInAnonymously();
}

async function devToken(): Promise<string> {
  let t = await AsyncStorage.getItem(DEV_TOKEN_KEY).catch(() => null);
  if (!t) {
    t = `dev.${Crypto.randomUUID()}`;
    await AsyncStorage.setItem(DEV_TOKEN_KEY, t).catch(() => undefined);
  }
  return t;
}

/**
 * The bearer token for our API. `force` refreshes even a token that looks valid (after a 401).
 * Throws AuthError when no identity can be had.
 */
export function accessToken(force = false): Promise<string> {
  if (pending) return force ? pending.catch(() => undefined).then(() => accessToken(true)) : pending;
  pending = (async () => {
    if (!supabaseAuth) {
      if (__DEV__) return devToken();
      throw new AuthError('This build has no sign-in configured (EXPO_PUBLIC_SUPABASE_URL / EXPO_PUBLIC_SUPABASE_ANON_KEY).', false);
    }
    session ??= await readStored();
    if (!session) return (await signInAnonymously()).accessToken;
    if (force || session.expiresAt - EARLY_MS < Date.now()) return (await refresh(session)).accessToken;
    return session.accessToken;
  })().finally(() => { pending = null; });
  return pending;
}

/** The signed-in Supabase user id (null with dev tokens or before the first sign-in). */
export async function currentUserId(): Promise<string | null> {
  session ??= supabaseAuth ? await readStored() : null;
  return session?.userId ?? null;
}

/** Forget this device's identity (after account deletion, or Settings → Reset). The next request starts a new one. */
export async function signOut() {
  const s = session ?? (supabaseAuth ? await readStored() : null);
  if (s && supabaseAuth) {
    // best effort: revoke the refresh token on the server too
    fetch(`${SUPABASE_URL}/auth/v1/logout`, {
      method: 'POST', headers: { apikey: SUPABASE_ANON_KEY!, authorization: `Bearer ${s.accessToken}` },
    }).catch(() => undefined);
  }
  await store(null);
  await AsyncStorage.removeItem(DEV_TOKEN_KEY).catch(() => undefined);
}
