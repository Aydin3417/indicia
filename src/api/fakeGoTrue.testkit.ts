// W32-S: an in-memory Supabase Auth (GoTrue) for Node tests of the sign-in state machine (authCore.test.ts,
// src/features/account/flow.test.ts). It answers the same REST calls src/api/gotrue.ts makes, with the behaviour the
// Supabase docs describe: anonymous users, refresh-token rotation, ID-token sign-in and linking (nonce checked),
// OAuth linking/sign-in with PKCE, `identity_already_exists` when the identity is another user's, logout per session.
// Test-only: nothing in the app imports it.

interface User {
  id: string;
  anonymous: boolean;
  /** `${provider}:${sub}` */
  identities: string[];
}

interface Flow {
  mode: 'link' | 'signin';
  provider: string;
  redirectTo: string;
  challenge: string;
  userId?: string;
}

export interface FakeOptions {
  /** access token lifetime, seconds */
  expiresIn?: number;
  /** a clock shared with the code under test (ms) */
  now?: () => number;
}

/** Test PKCE: the challenge is the verifier with a prefix (the real one is base64url(sha256)). */
export const testPkce = (n: number) => ({ verifier: `verifier-${n}-${'x'.repeat(40)}`, challenge: `challenge-verifier-${n}-${'x'.repeat(40)}` });
const challengeOf = (verifier: string) => `challenge-${verifier}`;

/** An ID token the fake accepts: provider, the provider's user id, and the nonce it was issued for (hashed by the app). */
export const idToken = (provider: string, sub: string, hashedNonce = '') => `idt|${provider}|${sub}|${hashedNonce}`;
/** The fake's "hash" of a nonce (the real one is sha256 hex). */
export const fakeHash = (raw: string) => `h(${raw})`;

export class FakeGoTrue {
  users = new Map<string, User>();
  private access = new Map<string, { userId: string; exp: number; refresh: string }>();
  private refresh = new Map<string, string>(); // refresh token → user id
  private flows = new Map<string, Flow>();
  private codes = new Map<string, Flow & { userId: string }>();
  private seq = 0;
  calls: string[] = [];
  /** make the next N requests fail at the network level */
  offline = 0;
  expiresIn: number;
  now: () => number;

  constructor(public url = 'https://proj.supabase.co', opts: FakeOptions = {}) {
    this.expiresIn = opts.expiresIn ?? 3600;
    this.now = opts.now ?? Date.now;
  }

  private id() {
    this.seq += 1;
    return `00000000-0000-4000-8000-${String(this.seq).padStart(12, '0')}`;
  }

  private session(userId: string) {
    const u = this.users.get(userId)!;
    this.seq += 1;
    const at = `at.${userId}.${this.seq}`;
    const rt = `rt.${userId}.${this.seq}`;
    this.access.set(at, { userId, exp: this.now() + this.expiresIn * 1000, refresh: rt });
    this.refresh.set(rt, userId);
    const providers = u.identities.map((i) => i.split(':')[0]);
    return {
      access_token: at, refresh_token: rt, expires_in: this.expiresIn, token_type: 'bearer',
      user: {
        id: userId, is_anonymous: u.anonymous,
        app_metadata: u.anonymous ? {} : { provider: providers[0], providers: [...new Set(providers)] },
      },
    };
  }

  private who(auth: string | null): string | null {
    const t = (auth ?? '').replace(/^Bearer /, '');
    const a = this.access.get(t);
    return a && a.exp > this.now() ? a.userId : null;
  }

  private owner(identity: string) {
    for (const u of this.users.values()) if (u.identities.includes(identity)) return u;
    return null;
  }

  /** Create a kept file directly (an account made on another phone). */
  seedUser(identity: string): string {
    const id = this.id();
    this.users.set(id, { id, anonymous: false, identities: [identity] });
    return id;
  }

  /** Revoke every refresh token of a user (e.g. a password reset elsewhere / a session purge). */
  revokeAll(userId: string) {
    for (const [rt, u] of this.refresh) if (u === userId) this.refresh.delete(rt);
  }

  /** The provider page "returning" to the app: a sign-in by `sub` on the page at `url`. */
  completeOAuth(url: string, sub: string): string {
    const state = new URL(url).searchParams.get('state') ?? '';
    const flow = this.flows.get(state);
    if (!flow) throw new Error(`fake: no flow for ${url}`);
    this.flows.delete(state);
    const identity = `${flow.provider}:${sub}`;
    const owner = this.owner(identity);
    if (flow.mode === 'link') {
      if (owner && owner.id !== flow.userId) {
        return `${flow.redirectTo}?error=invalid_request&error_code=identity_already_exists&error_description=${encodeURIComponent('Identity is already linked to another user')}`;
      }
      const u = this.users.get(flow.userId!)!;
      if (!u.identities.includes(identity)) u.identities.push(identity);
      u.anonymous = false;
      const code = `code-${this.id()}`;
      this.codes.set(code, { ...flow, userId: u.id });
      return `${flow.redirectTo}?code=${code}`;
    }
    let userId = owner?.id;
    if (!userId) userId = this.seedUser(identity);
    const code = `code-${this.id()}`;
    this.codes.set(code, { ...flow, userId });
    return `${flow.redirectTo}?code=${code}`;
  }

  fetch: typeof fetch = (async (input: string | URL | Request, init?: RequestInit) => {
    const url = new URL(String(input));
    const path = url.pathname.replace(/^\/auth\/v1\//, '');
    const method = init?.method ?? 'GET';
    const headers = new Headers(init?.headers);
    this.calls.push(`${method} ${path}${url.search}`);
    if (this.offline > 0) {
      this.offline -= 1;
      throw new TypeError('Network request failed');
    }
    const body = init?.body ? (JSON.parse(String(init.body)) as Record<string, unknown>) : {};
    const json = (status: number, data: unknown) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json' } });
    const err = (status: number, code: string, msg: string) => json(status, { code: status, error_code: code, msg });
    const grant = url.searchParams.get('grant_type');

    if (method === 'POST' && path === 'signup') {
      const id = this.id();
      this.users.set(id, { id, anonymous: true, identities: [] });
      return json(200, this.session(id));
    }
    if (method === 'POST' && path === 'token' && grant === 'refresh_token') {
      const userId = this.refresh.get(String(body.refresh_token));
      if (!userId || !this.users.has(userId)) return err(400, 'refresh_token_not_found', 'Invalid Refresh Token: Refresh Token Not Found');
      this.refresh.delete(String(body.refresh_token)); // rotation: a refresh token works once
      return json(200, this.session(userId));
    }
    if (method === 'POST' && path === 'token' && grant === 'id_token') {
      const [, provider, sub, hashedNonce] = String(body.id_token).split('|');
      if (provider !== body.provider) return err(400, 'bad_jwt', 'Bad ID token');
      if (hashedNonce && (typeof body.nonce !== 'string' || fakeHash(body.nonce) !== hashedNonce)) return err(400, 'bad_jwt', 'Nonces mismatch');
      if (!hashedNonce && body.nonce) return err(400, 'bad_jwt', 'Passed nonce and nonce in id_token should either both exist or not.');
      const identity = `${provider}:${sub}`;
      const owner = this.owner(identity);
      if (body.link_identity) {
        const me = this.who(headers.get('authorization'));
        if (!me) return err(401, 'bad_jwt', 'invalid JWT');
        if (owner && owner.id !== me) return err(422, 'identity_already_exists', 'Identity is already linked to another user');
        const u = this.users.get(me)!;
        if (!u.identities.includes(identity)) u.identities.push(identity);
        u.anonymous = false;
        return json(200, this.session(me));
      }
      return json(200, this.session(owner?.id ?? this.seedUser(identity)));
    }
    if (method === 'GET' && path === 'user/identities/authorize') {
      const me = this.who(headers.get('authorization'));
      if (!me) return err(401, 'bad_jwt', 'invalid JWT');
      if (url.searchParams.get('skip_http_redirect') !== 'true') return err(400, 'validation_failed', 'expected skip_http_redirect');
      const state = `s${this.id()}`;
      this.flows.set(state, {
        mode: 'link', provider: url.searchParams.get('provider')!, redirectTo: url.searchParams.get('redirect_to')!,
        challenge: url.searchParams.get('code_challenge')!, userId: me,
      });
      return json(200, { url: `https://accounts.example/o/oauth?state=${state}` });
    }
    if (method === 'GET' && path === 'authorize') {
      // the app opens this in a browser; the fake browser (completeOAuth) reads the flow off the "provider page"
      const state = `s${this.id()}`;
      this.flows.set(state, {
        mode: 'signin', provider: url.searchParams.get('provider')!, redirectTo: url.searchParams.get('redirect_to')!,
        challenge: url.searchParams.get('code_challenge')!,
      });
      return json(200, { url: `https://accounts.example/o/oauth?state=${state}` });
    }
    if (method === 'POST' && path === 'token' && grant === 'pkce') {
      const code = this.codes.get(String(body.auth_code));
      if (!code) return err(404, 'flow_state_not_found', 'invalid flow state, no valid flow state found');
      if (challengeOf(String(body.code_verifier)) !== code.challenge) return err(400, 'bad_code_verifier', 'code challenge does not match previously saved code verifier');
      this.codes.delete(String(body.auth_code));
      return json(200, this.session(code.userId));
    }
    if (method === 'POST' && path === 'logout') {
      const t = (headers.get('authorization') ?? '').replace(/^Bearer /, '');
      const a = this.access.get(t);
      if (a) { this.refresh.delete(a.refresh); this.access.delete(t); }
      return new Response(null, { status: 204 });
    }
    return err(404, 'not_found', `fake: ${method} ${path}`);
  }) as typeof fetch;

  /** Turn an /authorize URL the app built into the provider page URL a real GoTrue would redirect to. */
  async openSignInPage(authorizeUrl: string): Promise<string> {
    const r = await this.fetch(authorizeUrl, { method: 'GET' });
    return ((await r.json()) as { url: string }).url;
  }
}

/** In-memory AsyncStorage. */
export function memoryStorage(seed: Record<string, string> = {}) {
  const data = new Map(Object.entries(seed));
  return {
    data,
    async getItem(k: string) { return data.get(k) ?? null; },
    async setItem(k: string, v: string) { data.set(k, v); },
    async removeItem(k: string) { data.delete(k); },
  };
}
