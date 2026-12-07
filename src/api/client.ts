import type {
  AskTone, CaseSummary, DailyResponse, DailyView, InvestigationView, Locale, MergeResult, Profile, Pulse, SessionMode, V2Response,
} from '../../shared/api';
import { Platform } from 'react-native';
import Constants from 'expo-constants';
import { AuthError, accessToken, signOut } from './auth';
import { resolveApiBase } from './base';
import { ApiFailure, sendWithRetry, type ResponseLike } from './retry';

export { ApiFailure };

/**
 * H5: a release build must name its API. Without EXPO_PUBLIC_API_URL a non-development build used to talk to
 * localhost:8787; now every request fails with a clear message (and app.config.js stops an EAS release build).
 */
/**
 * W26-N: in development on a phone (Expo Go over LAN) the API is the PC Metro runs on, port 8787 (src/api/base.ts).
 * On the web and in simulators on this PC it stays http://localhost:8787.
 */
const metroHostUri = Platform.OS === 'web'
  ? null
  : (Constants.expoConfig?.hostUri ?? Constants.expoGoConfig?.debuggerHost ?? null);
const BASE = resolveApiBase({ envUrl: process.env.EXPO_PUBLIC_API_URL, dev: __DEV__, hostUri: metroHostUri });
if (!BASE) console.error('[api] EXPO_PUBLIC_API_URL is not set in this build; every request will fail.');
else if (__DEV__) console.log(`[api] headquarters at ${BASE}`);
/** The address requests go to (Settings can show it in development). */
export const apiBase = BASE;

/** Request timeouts (ms). A hung request must never freeze the desk (H5). */
export const TIMEOUT_MS = 15_000;
const ASK_TIMEOUT_MS = 25_000;
/** Retries for idempotent requests (GET / PUT / DELETE) on network errors, timeouts and 502/503/504. */
const RETRIES = 2;
const backoff = (attempt: number) => 400 * 3 ** attempt + Math.random() * 250;
const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/** Forget this device's identity (Settings → Reset). Server data stays; use deleteAccount() to erase it. */
export async function resetIdentity() {
  await signOut();
}

/** The app's UI language, sent as Accept-Language on every request (CONTRACT_V2 §1). Set by src/i18n. */
let requestLocale: Locale = 'en';
export function setRequestLocale(l: Locale) { requestLocale = l; }
export function getRequestLocale(): Locale { return requestLocale; }

/** Shown when the network itself fails; the i18n layer replaces it with the current language. */
let networkMessage = 'Cannot reach headquarters. Check your connection.';
export function setNetworkMessage(m: string) { networkMessage = m; }
/** W19-R: shown when the server answers badly (a 5xx with no game error, an unreadable body); localised by src/i18n. */
let serverMessage = 'Headquarters is not answering properly. Try again in a moment.';
export function setServerMessage(m: string) { serverMessage = m; }

interface RequestOptions {
  timeoutMs?: number;
  /** retry on network errors / timeouts / 502-504; default: only for idempotent methods */
  retry?: boolean;
  /** W32-S: call as this access token instead of the device's session (the file found under a sign-in, before it is opened) */
  bearer?: string;
}

async function once(method: string, path: string, body: unknown, timeoutMs: number, forceToken: boolean, as?: string): Promise<ResponseLike> {
  let bearer: string;
  try {
    bearer = as ?? await accessToken(forceToken);
  } catch (e) {
    if (e instanceof AuthError && !e.network) throw new ApiFailure(e.message, 'unauthorized', 401);
    throw new ApiFailure(networkMessage, 'network', 0);
  }
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(`${BASE}${path}`, {
      method,
      headers: {
        'content-type': 'application/json',
        authorization: `Bearer ${bearer}`,
        'accept-language': requestLocale === 'tr' ? 'tr, en;q=0.5' : requestLocale === 'de' ? 'de, en;q=0.5' : 'en, tr;q=0.5',
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: ctrl.signal,
    });
    // W19-R: the body is read inside the timeout too; a reply that stalls after its headers used to hang forever
    const text = await res.text();
    return { status: res.status, ok: res.ok, json: async () => JSON.parse(text) as unknown };
  } catch {
    // offline, DNS, reset — or our own timeout
    throw new ApiFailure(networkMessage, 'network', 0);
  } finally {
    clearTimeout(timer);
  }
}

async function request<T>(method: string, path: string, body?: unknown, opts: RequestOptions = {}): Promise<T> {
  if (!BASE) throw new ApiFailure('This build has no API address (EXPO_PUBLIC_API_URL).', 'server', 0);
  return sendWithRetry<T>({
    send: (force) => once(method, path, body, opts.timeoutMs ?? TIMEOUT_MS, force, opts.bearer),
    retry: opts.retry ?? method !== 'POST',
    retries: RETRIES,
    backoff,
    sleep,
    serverMessage: () => serverMessage,
  });
}

/** Every v2 action path: POST /sessions/:id/v2/<path>. */
export type V2Path =
  | 'travel' | 'inspect' | 'probe' | 'detail' | 'collect' | 'lab' | 'lab/collect'
  | 'interview' | 'interview/leave' | 'topic' | 'press' | 'present' | 'ask'
  | 'deduce' | 'hint' | 'end-day' | 'finale' | 'finale/answer' | 'finale/suggest' | 'assist' | 'rewind';

const v2post = (id: string, path: string, body?: unknown) => {
  const clean = path.replace(/^\/+/, '');
  // a free question may wait on the AI router; everything else is quick
  return request<V2Response>('POST', `/sessions/${id}/v2/${clean}`, body ?? {}, clean === 'ask' ? { timeoutMs: ASK_TIMEOUT_MS } : {});
};

/** Typed v2 endpoints (CONTRACT_V2 §3). Every POST resolves to { view, event }. */
export const v2 = {
  view: (id: string) => request<InvestigationView>('GET', `/sessions/${id}/v2`),
  /** generic form used by the desk store's act(path, body) */
  post: v2post,
  travel: (id: string, locationId: string) => v2post(id, 'travel', { locationId }),
  inspect: (id: string, zoneId: string) => v2post(id, 'inspect', { zoneId }),
  probe: (id: string, locationId: string, tool: 'uv' | 'dust', x: number, y: number) => v2post(id, 'probe', { locationId, tool, x, y }),
  detail: (id: string, zoneId: string, detailId: string, tool?: 'uv' | 'dust' | 'camera') => v2post(id, 'detail', { zoneId, detailId, tool }),
  /** wave 10: tap-to-find — a point (0..1 of the close-up card); the server hit-tests (outcome 'miss' when empty) */
  tap: (id: string, zoneId: string, x: number, y: number, tool?: 'uv' | 'dust' | 'camera') => v2post(id, 'detail', { zoneId, x, y, tool }),
  collect: (id: string, evidenceId: string, key: string) => v2post(id, 'collect', { evidenceId, key }),
  lab: (id: string, analysisId: string) => v2post(id, 'lab', { analysisId }),
  labCollect: (id: string, analysisId?: string) => v2post(id, 'lab/collect', analysisId ? { analysisId } : {}),
  interview: (id: string, suspectId: string) => v2post(id, 'interview', { suspectId }),
  leaveInterview: (id: string, suspectId: string) => v2post(id, 'interview/leave', { suspectId }),
  topic: (id: string, suspectId: string, topicId: string) => v2post(id, 'topic', { suspectId, topicId }),
  press: (id: string, suspectId: string, claimId: string) => v2post(id, 'press', { suspectId, claimId }),
  present: (id: string, suspectId: string, claimId: string, itemId: string) => v2post(id, 'present', { suspectId, claimId, itemId }),
  /** W37-A (A3): `tone` = the player's choice (Ask / Press hard / Go gently); absent, the server reads it from the words */
  ask: (id: string, suspectId: string, text: string, tone?: AskTone) => v2post(id, 'ask', { suspectId, text, ...(tone ? { tone } : {}) }),
  deduce: (id: string, deductionId: string, body: { fills?: Record<string, string>; order?: string[]; outlier?: string }) =>
    v2post(id, 'deduce', { deductionId, ...body }),
  hint: (id: string) => v2post(id, 'hint'),
  endDay: (id: string) => v2post(id, 'end-day'),
  finale: (id: string, accusedId: string) => v2post(id, 'finale', { accusedId }),
  finaleAnswer: (id: string, itemId: string) => v2post(id, 'finale/answer', { itemId }),
  /** W37-A (A8): after a weak or wrongful close (`result.rewind` set), reopen the file from that morning (once per run) */
  rewind: (id: string) => v2post(id, 'rewind'),
  /** wave 10: this player's assist level in this session */
  assist: (id: string, level: 'guided' | 'detective') => v2post(id, 'assist', { level }),
};

export const api = {
  cases: () => request<CaseSummary[]>('GET', '/cases'),
  me: () => request<Profile>('GET', '/me'),
  rename: (displayName: string) => request<Profile>('PUT', '/me', { displayName }),
  /**
   * H6: erase this player — sessions (a shared room carries on without them), profile, quotas, analytics identity
   * and, in production, the sign-in identity — then forget the identity on this device. Settings needs a button for
   * it (Apple 5.1.1(v)); after it resolves, send the player to onboarding as Reset does.
   */
  deleteAccount: async (opts: { appleAuthorizationCode?: string } = {}) => {
    // W32-S: with a fresh Apple authorization code the server also revokes Sign in with Apple's tokens
    await request<{ ok: true }>('DELETE', '/me', opts.appleAuthorizationCode ? { appleAuthorizationCode: opts.appleAuthorizationCode } : undefined);
    await signOut();
  },

  /** W32-S: the profile of the file kept under a sign-in, read with that file's token (before the player opens it) */
  meAs: (bearer: string) => request<Profile>('GET', '/me', undefined, { bearer }),
  /** W32-S: fold the guest file (its token) into the kept file (`into`, its token); the guest is erased on the server */
  merge: (into: string, guest: string) => request<MergeResult>('POST', '/me/merge', { from: guest }, { bearer: into, retry: false }),

  /** W29-M: a copy of everything kept under this id (GDPR access / portability); plain JSON */
  exportData: () => request<Record<string, unknown>>('GET', '/me/export'),

  /** v2: content language; null = follow the device */
  setLocale: (locale: Locale | null) => request<Profile>('PUT', '/me/locale', { locale }),
  start: (caseId: string, restart = false, mode: SessionMode = 'solo') =>
    request<{ sessionId: string; roomCode?: string }>('POST', '/sessions', { caseId, restart, mode }),
  join: (code: string) => request<{ sessionId: string }>('POST', '/rooms/join', { code }),
  pulse: (id: string) => request<Pulse>('GET', `/sessions/${id}/pulse`),
  lockRoom: (id: string, locked: boolean) => request<{ ok: true }>('POST', `/sessions/${id}/room/lock`, { locked }),
  removePlayer: (id: string, userId: string) => request<{ ok: true }>('POST', `/sessions/${id}/room/remove`, { userId }),
  leave: (id: string) => request<{ ok: true }>('POST', `/sessions/${id}/leave`),
  syncEntitlement: (devGrant = false) => request<Profile>('POST', '/me/entitlement/sync', { devGrant }),
  devResetPlan: () => request<Profile>('POST', '/me/entitlement/dev-reset'),
  setPrivacy: (analyticsOptOut: boolean) => request<Profile>('PUT', '/me/privacy', { analyticsOptOut }),
  /** wave 11: the daily cold case (GET reads only; start opens the file once; answer is judged on the server) */
  daily: () => request<DailyView>('GET', '/v2/daily'),
  dailyStart: () => request<DailyResponse>('POST', '/v2/daily/start', {}),
  dailyAnswer: (body: { day: string; pickId?: string; proofId?: string }) => request<DailyResponse>('POST', '/v2/daily/answer', body),
  /** fire-and-forget; analytics must never interrupt play */
  event: (name: string, props: Record<string, string | number | boolean> = {}) => {
    request('POST', '/events', { name, props }).catch(() => undefined);
  },
};
