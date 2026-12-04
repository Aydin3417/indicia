// W32-S: the Supabase Auth (GoTrue) REST calls the app makes — plain fetch, no supabase-js (nothing to install, and
// nothing else of Supabase is used on the device). Pure: the fetch is injected, so Node tests run every call against a
// mocked GoTrue (src/api/authCore.test.ts).
//
// The endpoints and bodies follow supabase-js (auth-js GoTrueClient) and the Supabase Auth docs:
//   anonymous sign-in      POST /auth/v1/signup                         {}            (docs: auth-anonymous)
//   refresh                POST /auth/v1/token?grant_type=refresh_token  { refresh_token }
//   ID-token sign-in       POST /auth/v1/token?grant_type=id_token       { provider, id_token, nonce }
//   ID-token link          the same, with the user's access token as Bearer and `link_identity: true`
//                                                                         (auth-js linkIdentity({ token }) → linkIdentityIdToken)
//   OAuth link             GET  /auth/v1/user/identities/authorize?provider=…&redirect_to=…&skip_http_redirect=true
//                               &code_challenge=…&code_challenge_method=s256   (Bearer = the user) → { url }
//   OAuth sign-in          GET  /auth/v1/authorize?provider=…&redirect_to=…&code_challenge=…&code_challenge_method=s256
//   PKCE code exchange     POST /auth/v1/token?grant_type=pkce          { auth_code, code_verifier }
//   sign out               POST /auth/v1/logout?scope=local             (Bearer = the session to end)
// An identity that already belongs to another user fails with error_code `identity_already_exists` (docs: auth error
// codes) — in the JSON body for the ID-token link, in the redirect URL for the OAuth link.

export type Provider = 'apple' | 'google';

/** The user object GoTrue returns with a session. */
export interface GoTrueUser {
  id?: string;
  is_anonymous?: boolean;
  app_metadata?: { provider?: string; providers?: string[] };
}

export interface TokenResponse {
  access_token?: string;
  refresh_token?: string;
  expires_in?: number;
  expires_at?: number;
  user?: GoTrueUser;
}

/** A session as the app keeps it. */
export interface AuthSession {
  accessToken: string;
  refreshToken: string;
  /** ms */
  expiresAt: number;
  userId: string;
  /** a guest file (anonymous user); absent on sessions stored before W32-S = guest */
  anonymous?: boolean;
  /** linked sign-ins (apple / google) */
  providers?: Provider[];
}

/** Sign-in failed. `network` = could not reach Auth (retry later); `code` = GoTrue's error_code when it sent one. */
export class AuthError extends Error {
  constructor(message: string, public network: boolean, public code?: string, public status = 0) {
    super(message);
    this.name = 'AuthError';
  }
}

const SHOWN = new Set<string>(['apple', 'google']);

export function toSession(d: TokenResponse | null, now = Date.now()): AuthSession | null {
  if (!d?.access_token || !d.refresh_token || !d.user?.id) return null;
  const expiresAt = d.expires_at ? d.expires_at * 1000 : now + (d.expires_in ?? 3600) * 1000;
  const listed = d.user.app_metadata?.providers ?? (d.user.app_metadata?.provider ? [d.user.app_metadata.provider] : []);
  const providers = [...new Set(listed.filter((p) => SHOWN.has(p)))].sort() as Provider[];
  const anonymous = d.user.is_anonymous === true || (d.user.is_anonymous === undefined && providers.length === 0);
  return { accessToken: d.access_token, refreshToken: d.refresh_token, expiresAt, userId: d.user.id, anonymous, providers };
}

/** GoTrue's error code from a JSON error body (newer servers: error_code; older: a string `code` or `error`). */
export function errorCode(body: unknown): string | undefined {
  const b = (body ?? {}) as { error_code?: unknown; code?: unknown; error?: unknown; msg?: unknown; message?: unknown; error_description?: unknown };
  if (typeof b.error_code === 'string') return b.error_code;
  if (typeof b.code === 'string') return b.code;
  const text = [b.msg, b.message, b.error_description, b.error].filter((x) => typeof x === 'string').join(' ');
  if (/already (been )?linked|identity.*exists/i.test(text)) return 'identity_already_exists';
  if (/manual linking/i.test(text)) return 'manual_linking_disabled';
  if (/provider.*(not enabled|disabled)|unsupported provider/i.test(text)) return 'provider_disabled';
  return typeof b.error === 'string' ? b.error : undefined;
}

/** The result of an OAuth redirect back into the app: a PKCE code, or GoTrue's error. */
export function parseCallback(url: string): { code?: string; error?: string; description?: string } {
  const params = new URLSearchParams();
  const q = url.indexOf('?');
  const h = url.indexOf('#');
  const query = q >= 0 ? url.slice(q + 1, h > q ? h : undefined) : '';
  const frag = h >= 0 ? url.slice(h + 1) : '';
  for (const part of [query, frag]) new URLSearchParams(part).forEach((v, k) => { if (!params.has(k)) params.set(k, v); });
  const code = params.get('code') ?? undefined;
  const description = params.get('error_description') ?? undefined;
  const rawError = params.get('error_code') ?? params.get('error') ?? undefined;
  const error = rawError ? errorCode({ error_code: params.get('error_code') ?? undefined, error: params.get('error') ?? undefined, error_description: description }) ?? rawError : undefined;
  return { code: error ? undefined : code, error, description };
}

export class GoTrue {
  constructor(private url: string, private anonKey: string, private fetchImpl: typeof fetch = (...a) => fetch(...a), private now: () => number = Date.now) {}

  private async call(method: 'GET' | 'POST', path: string, body?: unknown, bearer?: string): Promise<{ status: number; data: unknown }> {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 15_000);
    try {
      const res = await this.fetchImpl(`${this.url}/auth/v1/${path}`, {
        method,
        headers: {
          apikey: this.anonKey,
          authorization: `Bearer ${bearer ?? this.anonKey}`,
          ...(body === undefined ? {} : { 'content-type': 'application/json' }),
        },
        body: body === undefined ? undefined : JSON.stringify(body),
        signal: ctrl.signal,
      });
      return { status: res.status, data: await res.json().catch(() => null) };
    } catch {
      throw new AuthError('Cannot reach sign-in.', true);
    } finally {
      clearTimeout(timer);
    }
  }

  private fail(r: { status: number; data: unknown }, what: string): never {
    throw new AuthError(`${what} failed (HTTP ${r.status}).`, r.status >= 500 || r.status === 429, errorCode(r.data), r.status);
  }

  private session(r: { status: number; data: unknown }, what: string): AuthSession {
    const s = toSession(r.data as TokenResponse | null, this.now());
    if (!s) this.fail(r, what);
    return s;
  }

  signUpAnonymously() {
    return this.call('POST', 'signup', { data: {} }).then((r) => this.session(r, 'Anonymous sign-in'));
  }

  refresh(refreshToken: string) {
    return this.call('POST', 'token?grant_type=refresh_token', { refresh_token: refreshToken }).then((r) => this.session(r, 'Refresh'));
  }

  /** Sign in with a provider's ID token (Apple native). Returns that identity's user — a new one if it is new. */
  signInWithIdToken(provider: Provider, idToken: string, nonce?: string) {
    return this.call('POST', 'token?grant_type=id_token', { provider, id_token: idToken, ...(nonce ? { nonce } : {}) })
      .then((r) => this.session(r, 'Sign-in'));
  }

  /** Link a provider's ID token to the signed-in user (keeps the user id). Throws AuthError code identity_already_exists. */
  linkIdToken(accessToken: string, provider: Provider, idToken: string, nonce?: string) {
    return this.call('POST', 'token?grant_type=id_token', { provider, id_token: idToken, ...(nonce ? { nonce } : {}), link_identity: true }, accessToken)
      .then((r) => this.session(r, 'Link'));
  }

  /** The provider page to open for linking (OAuth + PKCE). */
  async linkOAuthUrl(accessToken: string, provider: Provider, redirectTo: string, codeChallenge: string): Promise<string> {
    const q = new URLSearchParams({ provider, redirect_to: redirectTo, skip_http_redirect: 'true', code_challenge: codeChallenge, code_challenge_method: 's256' });
    const r = await this.call('GET', `user/identities/authorize?${q}`, undefined, accessToken);
    const url = (r.data as { url?: unknown } | null)?.url;
    if (r.status >= 400 || typeof url !== 'string') this.fail(r, 'Link');
    return url;
  }

  /** The provider page to open for signing in (OAuth + PKCE); no request needed. */
  signInOAuthUrl(provider: Provider, redirectTo: string, codeChallenge: string): string {
    const q = new URLSearchParams({ provider, redirect_to: redirectTo, code_challenge: codeChallenge, code_challenge_method: 's256' });
    return `${this.url}/auth/v1/authorize?${q}`;
  }

  exchangeCode(authCode: string, codeVerifier: string) {
    return this.call('POST', 'token?grant_type=pkce', { auth_code: authCode, code_verifier: codeVerifier }).then((r) => this.session(r, 'Sign-in'));
  }

  /** End one session (this device only). Best effort. */
  async logout(accessToken: string): Promise<void> {
    await this.call('POST', 'logout?scope=local', undefined, accessToken).catch(() => undefined);
  }
}
