// W32-S: the player's identity, as plain logic (storage and GoTrue injected) so every state change is tested under
// Node (authCore.test.ts). src/api/auth.ts is the app's one instance (AsyncStorage + the build's Supabase variables).
//
// States: no session → guest (anonymous Supabase user, created on first use) → kept (an Apple / Google identity linked
// to that same user: same id, so progress and the RevenueCat customer stay) → signed out (back to a fresh guest).
// A sign-in that finds the identity on another user returns a *candidate* session that is not stored until the player
// chooses to open that file (adopt) or keep the one on this phone (discard).
import { AuthError, GoTrue, parseCallback, type AuthSession, type Provider } from './gotrue';

export { AuthError };
export type { AuthSession, Provider };

export interface KV {
  getItem(k: string): Promise<string | null>;
  setItem(k: string, v: string): Promise<void>;
  removeItem(k: string): Promise<void>;
}

export const SESSION_KEY = 'indicia.auth.v1';
export const DEV_TOKEN_KEY = 'indicia.token.v1';
/** a kept file this device lost its sign-in to (refresh rejected): which providers to offer to get it back */
export const LOST_KEY = 'indicia.auth.lost.v1';
/** refresh this long before the token expires */
const EARLY_MS = 120_000;

/** A link attempt's result: the same user now kept under the provider, or the identity is someone else's file. */
export type LinkOutcome = { kind: 'linked'; session: AuthSession } | { kind: 'conflict' };

/** The PKCE pair for one OAuth round trip. */
export interface Pkce {
  verifier: string;
  challenge: string;
}

export interface AuthCoreDeps {
  /** null = this build has no Supabase Auth (development dev tokens, or a misconfigured release) */
  gotrue: GoTrue | null;
  storage: KV;
  dev: boolean;
  randomId: () => string;
  warn?: (msg: string) => void;
  now?: () => number;
}

export function createAuthCore(d: AuthCoreDeps) {
  const now = d.now ?? Date.now;
  let session: AuthSession | null = null;
  let pending: Promise<string> | null = null;
  /** held while the identity changes (link, adopt, sign out): token requests wait for it */
  let lock: Promise<void> | null = null;
  const listeners = new Set<(s: AuthSession | null) => void>();

  const readStored = async (): Promise<AuthSession | null> => {
    try {
      const raw = await d.storage.getItem(SESSION_KEY);
      const s = raw ? (JSON.parse(raw) as AuthSession) : null;
      return s?.accessToken && s.refreshToken ? s : null;
    } catch {
      return null;
    }
  };

  const store = async (s: AuthSession | null) => {
    const changed = session?.userId !== s?.userId || session?.anonymous !== s?.anonymous || (session?.providers ?? []).join() !== (s?.providers ?? []).join();
    session = s;
    try {
      if (s) await d.storage.setItem(SESSION_KEY, JSON.stringify(s));
      else await d.storage.removeItem(SESSION_KEY);
    } catch {
      // storage unavailable: this run only
    }
    if (changed) for (const fn of listeners) fn(s);
  };

  const current = async () => (session ??= d.gotrue ? await readStored() : null);

  const signInAnonymously = async (): Promise<AuthSession> => {
    let s: AuthSession;
    try {
      s = await d.gotrue!.signUpAnonymously();
    } catch (e) {
      if (e instanceof AuthError && !e.network) throw new AuthError(`${e.message} Enable anonymous sign-ins in the Supabase project.`, false, e.code, e.status);
      throw e;
    }
    await store(s);
    return s;
  };

  const refresh = async (s: AuthSession): Promise<AuthSession> => {
    try {
      const next = await d.gotrue!.refresh(s.refreshToken);
      await store(next);
      return next;
    } catch (e) {
      if (e instanceof AuthError && (e.network || e.status >= 500 || e.status === 429)) throw new AuthError('Sign-in is not answering.', true, e.code, e.status);
      // the refresh token was revoked or already used. A guest cannot get that identity back; a kept file can — by
      // signing in again — so remember which sign-ins to offer, and carry on with a fresh guest file meanwhile.
      if (s.anonymous === false && s.providers?.length) {
        await d.storage.setItem(LOST_KEY, JSON.stringify(s.providers)).catch(() => undefined);
      }
      d.warn?.('[auth] refresh token rejected; starting a new anonymous identity');
      return signInAnonymously();
    }
  };

  const devToken = async (): Promise<string> => {
    let t = await d.storage.getItem(DEV_TOKEN_KEY).catch(() => null);
    if (!t) {
      t = `dev.${d.randomId()}`;
      await d.storage.setItem(DEV_TOKEN_KEY, t).catch(() => undefined);
    }
    return t;
  };

  const needGoTrue = () => {
    if (!d.gotrue) throw new AuthError('Sign-in is not set up in this build.', false, 'not_configured');
    return d.gotrue;
  };

  /** The signed-in session, fresh (refreshed when close to expiry). Creates a guest if there is none. */
  const fresh = async (): Promise<AuthSession> => {
    await accessToken();
    return session!;
  };

  /**
   * The bearer token for our API. `force` refreshes even a token that looks valid (after a 401).
   * Throws AuthError when no identity can be had.
   */
  function accessToken(force = false): Promise<string> {
    if (lock) return lock.then(() => accessToken(force));
    if (pending) return force ? pending.catch(() => undefined).then(() => accessToken(true)) : pending;
    pending = (async () => {
      if (!d.gotrue) {
        if (d.dev) return devToken();
        throw new AuthError('This build has no sign-in configured (EXPO_PUBLIC_SUPABASE_URL / EXPO_PUBLIC_SUPABASE_ANON_KEY).', false);
      }
      const s = await current();
      if (!s) return (await signInAnonymously()).accessToken;
      if (force || s.expiresAt - EARLY_MS < now()) return (await refresh(s)).accessToken;
      return s.accessToken;
    })().finally(() => { pending = null; });
    return pending;
  }

  /** Serialise identity changes with token use (no request goes out on a half-switched identity). */
  const exclusive = async <T>(fn: () => Promise<T>): Promise<T> => {
    for (;;) {
      if (lock) { await lock; continue; }
      if (pending) { await pending.catch(() => undefined); continue; }
      break;
    }
    let release!: () => void;
    lock = new Promise<void>((ok) => { release = ok; });
    try {
      return await fn();
    } finally {
      lock = null;
      release();
    }
  };

  return {
    accessToken,

    /** The signed-in Supabase user id (null with dev tokens or before the first sign-in). */
    async currentUserId(): Promise<string | null> {
      return (await current())?.userId ?? null;
    },

    /** How this file is kept: a guest file, or linked to these providers. Null before the first sign-in / with dev tokens. */
    async account(): Promise<{ anonymous: boolean; providers: Provider[] } | null> {
      const s = await current();
      return s ? { anonymous: s.anonymous !== false, providers: s.providers ?? [] } : null;
    },

    /** Called when the user id or how the file is kept changes. */
    onChange(fn: (s: AuthSession | null) => void) {
      listeners.add(fn);
      return () => { listeners.delete(fn); };
    },

    /** The providers of a kept file this device lost its sign-in to (see refresh), or null. */
    async lostProviders(): Promise<Provider[] | null> {
      try {
        const raw = await d.storage.getItem(LOST_KEY);
        const v = raw ? (JSON.parse(raw) as Provider[]) : null;
        return v?.length ? v : null;
      } catch {
        return null;
      }
    },

    async clearLost() {
      await d.storage.removeItem(LOST_KEY).catch(() => undefined);
    },

    /** Link an ID token (Apple native) to this player's user: same id. A conflict means another file owns the identity. */
    async linkIdToken(provider: Provider, idToken: string, nonce?: string): Promise<LinkOutcome> {
      const g = needGoTrue();
      return exclusive(async () => {
        const s = await freshUnlocked();
        try {
          const linked = await g.linkIdToken(s.accessToken, provider, idToken, nonce);
          if (linked.userId !== s.userId) throw new AuthError('Link returned another user.', false, 'unexpected_user');
          await store(linked);
          await d.storage.removeItem(LOST_KEY).catch(() => undefined);
          return { kind: 'linked', session: linked } as const;
        } catch (e) {
          if (e instanceof AuthError && e.code === 'identity_already_exists') return { kind: 'conflict' } as const;
          throw e;
        }
      });
    },

    /** Sign in with an ID token without storing the session: the file kept under that identity (a candidate). */
    async signInIdToken(provider: Provider, idToken: string, nonce?: string): Promise<AuthSession> {
      return needGoTrue().signInWithIdToken(provider, idToken, nonce);
    },

    /** Step 1 of an OAuth round trip: the page to open. `link` = add to this player's user; otherwise sign in. */
    async oauthUrl(provider: Provider, mode: 'link' | 'signin', redirectTo: string, pkce: Pkce): Promise<string> {
      const g = needGoTrue();
      if (mode === 'signin') return g.signInOAuthUrl(provider, redirectTo, pkce.challenge);
      const s = await fresh();
      return g.linkOAuthUrl(s.accessToken, provider, redirectTo, pkce.challenge);
    },

    /**
     * Step 2: the URL the browser came back with. For `link`, stores the (same-user) session or reports a conflict; for
     * `signin`, returns the candidate session without storing it.
     */
    async oauthFinish(mode: 'link' | 'signin', callbackUrl: string, pkce: Pkce): Promise<LinkOutcome | { kind: 'candidate'; session: AuthSession }> {
      const g = needGoTrue();
      const cb = parseCallback(callbackUrl);
      if (cb.error === 'identity_already_exists' && mode === 'link') return { kind: 'conflict' };
      if (cb.error || !cb.code) throw new AuthError(cb.description ?? 'Sign-in did not finish.', false, cb.error ?? 'bad_oauth_callback');
      const got = await g.exchangeCode(cb.code, pkce.verifier);
      if (mode === 'signin') return { kind: 'candidate', session: got };
      return exclusive(async () => {
        const s = await current();
        if (s && got.userId !== s.userId) throw new AuthError('Link returned another user.', false, 'unexpected_user');
        await store(got);
        await d.storage.removeItem(LOST_KEY).catch(() => undefined);
        return { kind: 'linked', session: got } as const;
      });
    },

    /** Open the candidate's file on this device (after the player chose it). The guest session is ended. */
    adopt(candidate: AuthSession): Promise<void> {
      return exclusive(async () => {
        const old = await current();
        await store(candidate);
        await d.storage.removeItem(LOST_KEY).catch(() => undefined);
        // best effort, never waited on (offline must not hold the switch)
        if (old && old.userId !== candidate.userId && d.gotrue) void d.gotrue.logout(old.accessToken);
      });
    },

    /** The player kept this phone's file: end the candidate's session (its file stays as it is on the server). */
    async discard(candidate: AuthSession): Promise<void> {
      if (d.gotrue) void d.gotrue.logout(candidate.accessToken);
    },

    /** Forget this device's identity (Sign out, Reset, after account deletion). The next request starts a new guest. */
    signOut(): Promise<void> {
      return exclusive(async () => {
        const s = await current();
        // best effort: revoke the refresh token on the server too (never waited on)
        if (s && d.gotrue) void d.gotrue.logout(s.accessToken);
        await store(null);
        await d.storage.removeItem(DEV_TOKEN_KEY).catch(() => undefined);
        await d.storage.removeItem(LOST_KEY).catch(() => undefined);
      });
    },
  };

  /** Inside `exclusive`: a fresh session without going through the (held) accessToken gate. */
  async function freshUnlocked(): Promise<AuthSession> {
    const s = await current();
    if (!s) return signInAnonymously();
    if (s.expiresAt - EARLY_MS < now()) return refresh(s);
    return s;
  }
}

export type AuthCore = ReturnType<typeof createAuthCore>;
