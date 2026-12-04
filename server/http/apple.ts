// SERVER-ONLY. W32-S: revoke a player's Sign in with Apple tokens when they delete their account.
//
// Apple asks apps that offer Sign in with Apple to revoke the user's tokens on account deletion (App Store Review
// Guideline 5.1.1(v); "Revoke tokens" in the Sign in with Apple REST API). Deleting the Supabase user removes the
// identity on our side; this tells Apple too, so the app disappears from the player's "Apps Using Apple ID" list.
//
// The app sends a fresh authorization code (one more Apple sheet just before deletion, iOS only). Here it is exchanged
// for a refresh token (POST /auth/token) and that token is revoked (POST /auth/revoke), both authenticated with a client
// secret: an ES256 JWT signed with the Sign in with Apple key (.p8). No third-party library (Node and Deno alike).
// https://developer.apple.com/documentation/sign_in_with_apple/revoke_tokens
// https://developer.apple.com/documentation/sign_in_with_apple/generate_and_validate_tokens

export interface AppleRevokeConfig {
  /** Apple Developer team id (10 characters) */
  teamId: string;
  /** the Sign in with Apple key's id */
  keyId: string;
  /** the key itself: the .p8 file's PEM text ("-----BEGIN PRIVATE KEY----- …") */
  privateKey: string;
  /** the app's bundle id (native sign-in codes are issued to it) */
  clientId: string;
  fetchImpl?: typeof fetch;
  /** tests: a fixed clock (ms) */
  now?: () => number;
}

const b64url = (bytes: Uint8Array | ArrayBuffer): string => {
  const u = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let bin = '';
  for (let i = 0; i < u.length; i++) bin += String.fromCharCode(u[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};
const b64urlText = (s: string) => b64url(new TextEncoder().encode(s));

function pemToPkcs8(pem: string): Uint8Array {
  const body = pem.replace(/\\n/g, '\n').replace(/-----[^-]+-----/g, '').replace(/\s+/g, '');
  const bin = atob(body);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

/** The client secret Apple's token endpoints expect: an ES256 JWT, valid for five minutes. */
export async function appleClientSecret(cfg: AppleRevokeConfig): Promise<string> {
  const iat = Math.floor((cfg.now?.() ?? Date.now()) / 1000);
  const head = b64urlText(JSON.stringify({ alg: 'ES256', kid: cfg.keyId, typ: 'JWT' }));
  const claims = b64urlText(JSON.stringify({ iss: cfg.teamId, iat, exp: iat + 300, aud: 'https://appleid.apple.com', sub: cfg.clientId }));
  const key = await crypto.subtle.importKey('pkcs8', pemToPkcs8(cfg.privateKey) as BufferSource, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  // WebCrypto signs ECDSA as r||s (IEEE P1363), which is exactly the JWS ES256 form
  const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, new TextEncoder().encode(`${head}.${claims}`) as BufferSource);
  return `${head}.${claims}.${b64url(sig)}`;
}

/** Exchange an authorization code and revoke what it grants. Throws on an Apple error (the caller logs and goes on). */
export function appleTokenRevoker(cfg: AppleRevokeConfig) {
  const f = cfg.fetchImpl ?? fetch;
  const post = async (path: string, form: Record<string, string>) => {
    const res = await f(`https://appleid.apple.com${path}`, {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(form).toString(),
      signal: AbortSignal.timeout(10_000),
    });
    const text = await res.text();
    if (!res.ok) throw new Error(`apple ${path} ${res.status}: ${text.slice(0, 120)}`);
    return text ? (JSON.parse(text) as Record<string, unknown>) : {};
  };
  return async (authorizationCode: string) => {
    const secret = await appleClientSecret(cfg);
    const tokens = await post('/auth/token', {
      client_id: cfg.clientId, client_secret: secret, code: authorizationCode, grant_type: 'authorization_code',
    });
    const token = typeof tokens.refresh_token === 'string' ? tokens.refresh_token : typeof tokens.access_token === 'string' ? tokens.access_token : null;
    if (!token) throw new Error('apple /auth/token: no token to revoke');
    await post('/auth/revoke', {
      client_id: cfg.clientId, client_secret: secret, token,
      token_type_hint: typeof tokens.refresh_token === 'string' ? 'refresh_token' : 'access_token',
    });
  };
}

/** From the function's environment; null (nothing to revoke with) unless all four values are set. */
export function appleRevokerFromEnv(env: Record<string, string | undefined>): ((code: string) => Promise<void>) | null {
  const { APPLE_TEAM_ID: teamId, APPLE_KEY_ID: keyId, APPLE_PRIVATE_KEY: privateKey, APPLE_CLIENT_ID: clientId } = env;
  if (!teamId || !keyId || !privateKey || !clientId) return null;
  return appleTokenRevoker({ teamId, keyId, privateKey, clientId });
}
