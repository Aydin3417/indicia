// W32-S: "Keep your file" as plain functions (auth, device, API and store injected) so every path runs under Node
// (flow.test.ts, against the in-memory GoTrue). The UI (./state.ts) supplies the real pieces and the player's choice.
//
//   guest ──link──▶ kept (same user id: progress, career, settings on the server and the RevenueCat customer stay)
//     │
//     └─ the Apple ID / Google account already holds a file (a reinstall, a second phone)
//          ├─ this phone's file has no progress → open the sealed file (the empty guest is erased)
//          └─ it has progress → the player chooses, seeing both files:
//               open the sealed file  → this phone's work is merged into it on the server, the guest is erased,
//                                       RevenueCat logs in as the sealed file's id and re-syncs the receipt
//               keep this phone's file → the sealed file's session is ended; nothing changes here
import type { MergeResult, Profile } from '../../../shared/api';
import { AuthError, type AuthCore, type Pkce } from '../../api/authCore';
import type { AuthSession, Provider } from '../../api/gotrue';

export type KeepOutcome =
  | { kind: 'linked'; provider: Provider }
  | { kind: 'cancelled' }
  | { kind: 'opened'; provider: Provider; moved: number; skipped: number; days: number }
  | { kind: 'kept_here'; provider: Provider }
  | { kind: 'failed'; reason: 'network' | 'not_configured' | 'unknown' };

/** What the choice card shows of one file. */
export interface FileSummary {
  name: string;
  rank: string;
  rankIndex: number;
  casesClosed: number;
  stars: number;
  plus: boolean;
}

export interface ConflictChoice {
  provider: Provider;
  here: FileSummary;
  saved: FileSummary;
}

export type ChoiceAnswer = 'open_saved' | 'keep_here' | 'cancel';

/** The phone's side of a sign-in: the Apple sheet, the browser, randomness. */
export interface SignInDevice {
  /** The native Apple sheet. Null = the player cancelled. */
  apple(hashedNonce: string): Promise<{ identityToken: string; authorizationCode?: string } | null>;
  /** An auth browser session that returns to `redirect`. Null = the player closed it. */
  browser(url: string, redirect: string): Promise<string | null>;
  redirectUri(): string;
  /** a random nonce and its SHA-256 (hex): Apple gets the hash, Supabase the raw value */
  nonce(): Promise<{ raw: string; hashed: string }>;
  pkce(): Promise<Pkce>;
}

export interface FlowDeps {
  auth: Pick<AuthCore, 'accessToken' | 'linkIdToken' | 'signInIdToken' | 'oauthUrl' | 'oauthFinish' | 'adopt' | 'discard'>;
  device: SignInDevice;
  api: {
    me(): Promise<Profile>;
    meAs(token: string): Promise<Profile>;
    merge(into: string, guest: string): Promise<MergeResult>;
    syncEntitlement(): Promise<unknown>;
  };
  store: { configure(appUserId: string): Promise<void>; sync(): Promise<void> };
  /** ask the player (the two-files card); resolves with their answer */
  choose(c: ConflictChoice): Promise<ChoiceAnswer>;
  event?(name: string, props?: Record<string, string | number | boolean>): void;
}

export const summarize = (p: Profile): FileSummary => ({
  name: p.displayName,
  rank: p.rank,
  rankIndex: p.rankIndex,
  casesClosed: p.stats.casesClosed,
  stars: p.stars,
  plus: p.plan === 'plus',
});

/** Anything worth asking about: a case started or closed, stars, or a cold-case day solved. */
export const hasProgress = (p: Profile) =>
  p.history.length > 0 || p.stats.casesClosed > 0 || p.stars > 0 || (p.career?.totals.coldSolved ?? 0) > 0 || (p.career?.totals.coldBestStreak ?? 0) > 0;

function failure(e: unknown): KeepOutcome {
  const err = e as { code?: string } | null;
  if (e instanceof AuthError) {
    if (e.network) return { kind: 'failed', reason: 'network' };
    if (e.code && ['not_configured', 'provider_disabled', 'manual_linking_disabled', 'anonymous_provider_disabled'].includes(e.code)) return { kind: 'failed', reason: 'not_configured' };
    return { kind: 'failed', reason: 'unknown' };
  }
  // ApiFailure from our API (src/api/retry.ts): code 'network' when offline
  if (err?.code === 'network') return { kind: 'failed', reason: 'network' };
  return { kind: 'failed', reason: 'unknown' };
}

/** Seal this phone's file with `provider`; on a conflict, settle the two files. Never throws. */
export async function keepFile(provider: Provider, d: FlowDeps, from = 'settings'): Promise<KeepOutcome> {
  d.event?.('keep_file_started', { provider, from });
  try {
    const out = await run(provider, d);
    if (out.kind === 'linked') d.event?.('keep_file_linked', { provider, from });
    else if (out.kind === 'cancelled') d.event?.('keep_file_cancelled', { provider, from });
    return out;
  } catch (e) {
    const out = failure(e);
    d.event?.('keep_file_failed', { provider, from, reason: out.kind === 'failed' ? out.reason : 'unknown' });
    return out;
  }
}

async function run(provider: Provider, d: FlowDeps): Promise<KeepOutcome> {
  let candidate: AuthSession;
  if (provider === 'apple') {
    const n = await d.device.nonce();
    const cred = await d.device.apple(n.hashed);
    if (!cred) return { kind: 'cancelled' };
    const r = await d.auth.linkIdToken('apple', cred.identityToken, n.raw);
    if (r.kind === 'linked') return { kind: 'linked', provider };
    // the same Apple token signs in to the file that holds the identity (no second sheet)
    candidate = await d.auth.signInIdToken('apple', cred.identityToken, n.raw);
  } else {
    const redirect = d.device.redirectUri();
    const p1 = await d.device.pkce();
    const back = await d.device.browser(await d.auth.oauthUrl(provider, 'link', redirect, p1), redirect);
    if (!back) return { kind: 'cancelled' };
    const r = await d.auth.oauthFinish('link', back, p1);
    if (r.kind === 'linked') return { kind: 'linked', provider };
    // the account is another file's: one more trip to the provider, this time to sign in to that file
    const p2 = await d.device.pkce();
    const back2 = await d.device.browser(await d.auth.oauthUrl(provider, 'signin', redirect, p2), redirect);
    if (!back2) return { kind: 'cancelled' };
    const r2 = await d.auth.oauthFinish('signin', back2, p2);
    if (r2.kind !== 'candidate') throw new AuthError('Sign-in did not return a file.', false, 'unexpected');
    candidate = r2.session;
  }
  return settle(provider, candidate, d);
}

/** Two files: ask (when this phone's file has progress), then open the sealed one (merging) or keep this one. */
async function settle(provider: Provider, candidate: AuthSession, d: FlowDeps): Promise<KeepOutcome> {
  d.event?.('keep_file_conflict', { provider });
  let answer: ChoiceAnswer;
  try {
    const [here, saved] = await Promise.all([d.api.me(), d.api.meAs(candidate.accessToken)]);
    answer = hasProgress(here) ? await d.choose({ provider, here: summarize(here), saved: summarize(saved) }) : 'open_saved';
  } catch (e) {
    await d.auth.discard(candidate);
    throw e;
  }
  if (answer !== 'open_saved') {
    await d.auth.discard(candidate);
    return answer === 'keep_here' ? { kind: 'kept_here', provider } : { kind: 'cancelled' };
  }
  // merge first: if it fails, nothing on this phone changes (and a retry is safe — the server erases the guest last)
  const guest = await d.auth.accessToken();
  let merged: MergeResult;
  try {
    merged = await d.api.merge(candidate.accessToken, guest);
  } catch (e) {
    await d.auth.discard(candidate);
    throw e;
  }
  await d.auth.adopt(candidate);
  // Plus follows the id: RevenueCat logs in as the sealed file, the receipt is re-sent, the server re-checks
  await d.store.configure(candidate.userId).catch(() => undefined);
  await d.store.sync().catch(() => undefined);
  await d.api.syncEntitlement().catch(() => undefined);
  return { kind: 'opened', provider, moved: merged.moved, skipped: merged.skipped, days: merged.days };
}

/** Which sign-ins to offer on this device (App Store 4.8: on iOS, Google only next to Sign in with Apple). */
export function offeredProviders(o: { os: string; enabled: Provider[]; appleAvailable: boolean }): Provider[] {
  const apple = o.os === 'ios' && o.enabled.includes('apple') && o.appleAvailable;
  const google = (o.os === 'ios' || o.os === 'android') && o.enabled.includes('google') && (o.os !== 'ios' || apple);
  return [...(apple ? ['apple' as const] : []), ...(google ? ['google' as const] : [])];
}

/** EXPO_PUBLIC_SIGNIN_PROVIDERS ("apple,google") → the providers the owner switched on in Supabase. */
export const parseProviders = (raw: string | undefined): Provider[] =>
  (raw ?? '').split(',').map((x) => x.trim().toLowerCase()).filter((x): x is Provider => x === 'apple' || x === 'google');

/**
 * The one gentle prompt: after the first real (non-tutorial) case is closed, for a guest file, once. Never during the
 * tutorial, never again once answered either way.
 */
export function shouldPrompt(o: {
  profile: Pick<Profile, 'history'> & { account?: { anonymous: boolean } };
  tutorialIds: string[];
  answered: boolean;
  available: boolean;
}): boolean {
  if (o.answered || !o.available) return false;
  if (o.profile.account && !o.profile.account.anonymous) return false;
  return o.profile.history.some((h) => h.status === 'closed' && !o.tutorialIds.includes(h.caseId));
}
