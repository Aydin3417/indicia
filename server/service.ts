// SERVER-ONLY. Orchestrates registry, store, engine and AI. Server-authoritative: the client
// sends intents (travel, press a claim, file a deduction), never state. Solo and shared investigations use
// the same session; a shared one simply has several members, a room code and a version counter.
import type {
  CaseSummary, ErrorReason, InvestigationView, Profile, Pulse, SessionMode, V2Event, V2Response,
} from '../shared/api.ts';
import type { Locale } from './engine/types.ts';
import { caseLocale, sys, tx, type SysKey } from './engine/i18n.ts';
import * as v2 from './engine/v2/actions.ts';
import type { Ctx as V2Ctx } from './engine/v2/actions.ts';
import { projectV2, refText } from './engine/v2/projection.ts';
import * as team from './engine/v2/team.ts';
import { asPlayer, asPlayerAsync, clockOf, everyoneDone, refreshBudget, teamOf } from './engine/v2/coop.ts';
import type { IntentKind } from './engine/v2/state.ts';
import { loadRegistry, type LockedCase } from './cases/index.ts';
import { MAX_PLAYERS, logActivity, newSessionState, normaliseState } from './engine/state.ts';
import { nameOf } from './engine/projection.ts';
import { ActionError } from './engine/actions.ts';
import { classifyQuestion, type GatewayConfig } from './ai/gateway.ts';
import {
  KeyedMutex, MemoryRateLimiter, isRevConflict, type ProfileRecord, type SessionRecord, type SessionSummary, type Store,
} from './store/store.ts';
import { logicHash } from './store/editions.ts';
import { deleteSubscriber, fetchEntitlement, interpretWebhook, safeEqual, webhookSubject, type BillingConfig } from './billing.ts';
import { CLIENT_EVENTS, NoopAnalytics, type Analytics, type Props } from './analytics.ts';
import { ColdDesk, ColdError, type AnswerBody } from './cold/desk.ts';
import type { AskTone, DailyResponse, DailyView } from '../shared/api.ts';
import { buildCareer, markAssistRun } from './career.ts';
import { coldDay } from './cold/calendar.ts';

export class ServiceError extends Error {
  constructor(
    message: string,
    public code: 'unauthorized' | 'not_found' | 'bad_request' | 'quota' | 'rate_limited' | 'locked' | 'conflict' | 'server',
    public reason?: ErrorReason,
  ) {
    super(message);
    this.name = 'ServiceError';
  }
}

/**
 * True for a ServiceError even when it comes from a second copy of this module (an in-process driver that imports
 * the service through another path got HTTP 500 for a plain 409 `phase`; see docs/handoff/O.md).
 */
export function isServiceError(e: unknown): e is ServiceError {
  if (e instanceof ServiceError) return true;
  const x = e as { name?: unknown; code?: unknown } | null;
  return !!x && x.name === 'ServiceError' && typeof x.code === 'string';
}

/**
 * Ranks by the sum of the best stars per case (names: sys rank_0 … rank_5). W41-E (P1 #22, P2 #4): the ladder is
 * stretched over the catalogue (9 cases, 27 stars): a perfect player is promoted after cases 1, 3, 4, 6 and 8 (3, 9,
 * 12, 18, 24 stars) and reaches Chief near the end; a 2★-a-case player reaches Lead after the ninth case. Was
 * [0, 2, 4, 6, 9, 12] (Lead after 4 perfect cases).
 */
export const RANK_STARS = [0, 3, 7, 12, 17, 23];

/** Stars of a closed v2 session (undefined while open). */
const starsOf = (s: SessionSummary): number | undefined => (s.status === 'closed' ? s.stars : undefined);

const DAILY_LIMIT = { free: 80, plus: 400 } as const;
/** C4: how often an action is re-run on the fresh state after losing a save race */
const SAVE_RETRIES = 4;
/** H2: profiles are read many times per request (locale, seat names, analytics plan); keep them this long */
const PROFILE_TTL_MS = 3_000;

/** M2: per-user request budgets (fixed one-minute windows). */
export interface Limits {
  /** v2 actions and room management (in-process, cheap) */
  actionsPerMinute: number;
  /** GET view / pulse (in-process) */
  readsPerMinute: number;
  /** room joins (shared across instances: codes must not be brute-forced) */
  joinsPerMinute: number;
  /** entitlement re-checks (each one calls RevenueCat) */
  syncsPerMinute: number;
  /** new sessions */
  startsPerMinute: number;
  /** profile writes, client events, account deletion */
  writesPerMinute: number;
}
const PER_MINUTE = 12;
/** a member counts as online if they pulsed within this window */
const ONLINE_MS = 12_000;
/** wave 5: a member may take the lead when the lead has not pulsed for this long */
const LEAD_AWAY_MS = 90_000;
const ROOM_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

type Def = LockedCase['def'];

export interface ServiceOptions {
  perMinute: number;
  billing: BillingConfig;
  analytics: Analytics;
  /** USD of AI question routing per user per day; beyond it free questions are routed by keywords */
  aiDailyCap: { free: number; plus: number };
  /** M2: request budgets; by default derived from `perMinute` so test harnesses that raise it are not throttled */
  limits?: Partial<Limits>;
  /** H6: delete the sign-in identity too (Supabase Auth admin API); absent = only the game data goes */
  deleteAuthUser?: (userId: string) => Promise<void>;
  /** W32-S: revoke Sign in with Apple tokens on deletion (server/http/apple.ts); absent = not configured */
  revokeApple?: (authorizationCode: string) => Promise<void>;
  /** wave 11: daily cold case clock and calendar (tests); default Date.now and COLD_EPOCH */
  daily?: { now?: () => number; epoch?: string };
}

const DEFAULTS: ServiceOptions = {
  perMinute: PER_MINUTE,
  billing: { entitlementId: 'plus', allowDevPurchases: false },
  analytics: new NoopAnalytics(),
  aiDailyCap: { free: 0.05, plus: 0.25 },
};

export const effectivePlan = (p: ProfileRecord, now = Date.now()): 'free' | 'plus' => (p.plusUntil && p.plusUntil > now ? 'plus' : 'free');

/** A case as the service uses it: the published definition, its full hash and its edition (logic) hash. */
interface Published extends LockedCase {
  /** H1: sessions are pinned to this; text-only edits keep it */
  edition: string;
}

const noValidation = () => ({ ok: true, errors: [] as string[] });

export class GameService {
  private mutex = new KeyedMutex();
  private limiter = new MemoryRateLimiter();
  private profiles = new Map<string, { p: ProfileRecord | null; at: number }>();
  private published: Promise<Map<string, Published>> | null = null;
  /** older editions loaded from the store, by `${caseId}/${hash}` */
  private editions = new Map<string, Promise<Def | null>>();
  /** editions known to be in the store (saved once per instance) */
  private stored = new Set<string>();

  private opts: ServiceOptions;
  private limits: Limits;

  constructor(private store: Store, private ai: GatewayConfig, opts: Partial<ServiceOptions> = {}) {
    this.opts = { ...DEFAULTS, ...opts };
    const scale = Math.max(1, this.opts.perMinute / PER_MINUTE);
    this.limits = {
      actionsPerMinute: Math.round(240 * scale),
      readsPerMinute: Math.round(240 * scale),
      joinsPerMinute: Math.round(10 * scale),
      syncsPerMinute: Math.round(6 * scale),
      startsPerMinute: Math.round(20 * scale),
      writesPerMinute: Math.round(30 * scale),
      ...this.opts.limits,
    };
    this.cold = new ColdDesk({
      store,
      emit: (userId, event, props) => this.emit(userId, event, props),
      now: this.opts.daily?.now,
      epoch: this.opts.daily?.epoch,
    });
  }

  // ───────────────────────────── wave 11: the daily cold case (server/cold/; free for everyone)

  private cold: ColdDesk;

  private async coldCall<T>(fn: () => Promise<T>): Promise<T> {
    try {
      return await fn();
    } catch (e) {
      if (e instanceof ColdError) throw new ServiceError(e.message, e.code, e.reason);
      if (isRevConflict(e)) throw new ServiceError('The cold case file is busy. Try again.', 'conflict', 'busy');
      throw e;
    }
  }

  /** GET /v2/daily — reads only. */
  async daily(userId: string, hint?: Locale): Promise<DailyView> {
    return this.coldCall(async () => this.cold.view(userId, await this.localeFor(userId, hint)));
  }

  /** POST /v2/daily/start — opens today's file (starts the clock once; emits daily_open once). */
  async dailyStart(userId: string, hint?: Locale): Promise<DailyResponse> {
    return this.coldCall(async () => this.cold.start(userId, await this.localeFor(userId, hint)));
  }

  /** POST /v2/daily/answer — a pick or the second step, judged here. */
  async dailyAnswer(userId: string, body: AnswerBody, hint?: Locale): Promise<DailyResponse> {
    return this.coldCall(async () => this.cold.answer(userId, await this.localeFor(userId, hint), body));
  }

  /** Analytics respecting the player's opt-out. Never includes typed text. */
  private async emit(userId: string, event: string, props: Props = {}) {
    const p = await this.getProfile(userId);
    if (p?.analyticsOptOut) return;
    this.opts.analytics.track(userId, event, { plan: p ? effectivePlan(p) : 'free', ...props });
  }

  flushAnalytics() {
    return this.opts.analytics.flush();
  }

  // ───────────────────────────── profiles (H2: cached briefly; every write goes through saveProfile below)

  private async getProfile(userId: string): Promise<ProfileRecord | null> {
    const hit = this.profiles.get(userId);
    const now = Date.now();
    if (hit && now - hit.at < PROFILE_TTL_MS) return hit.p ? { ...hit.p } : null;
    const p = await this.store.getProfile(userId);
    if (this.profiles.size > 2000) {
      for (const [k, v] of this.profiles) if (now - v.at >= PROFILE_TTL_MS) this.profiles.delete(k);
    }
    this.profiles.set(userId, { p, at: now });
    return p ? { ...p } : null;
  }

  private async saveProfile(p: ProfileRecord) {
    this.profiles.delete(p.userId);
    await this.store.saveProfile(p);
    this.profiles.set(p.userId, { p: { ...p }, at: Date.now() });
  }

  // ───────────────────────────── cases and editions

  /**
   * C3: the published cases are validated by `npm run check` / CI (scripts/validate-cases.ts), never on the request
   * path — that cost ~2.3 s of CPU per cold Edge isolate. Here they are only hashed and frozen.
   */
  private cases(): Promise<Map<string, Published>> {
    this.published ??= (async () => {
      const reg = await loadRegistry(noValidation);
      const out = new Map<string, Published>();
      for (const [id, lc] of reg) out.set(id, { ...lc, edition: await logicHash(lc.def) });
      return out;
    })();
    return this.published;
  }

  private async locked(caseId: string): Promise<Published> {
    const c = (await this.cases()).get(caseId);
    if (!c) throw new ServiceError('Case not found.', 'not_found');
    return c;
  }

  /** H1: make sure the edition a new session is pinned to can be loaded again after the case changes. */
  private async rememberEdition(pc: Published) {
    const key = `${pc.def.id}/${pc.edition}`;
    if (this.stored.has(key)) return;
    try {
      if (!(await this.store.hasEdition(pc.def.id, pc.edition))) await this.store.putEdition(pc.def, pc.edition);
      this.stored.add(key);
    } catch (e) {
      // never block a start on this; the next start tries again
      console.warn('[editions] could not store', key, (e as Error).message);
    }
  }

  /** True when a session on this edition hash can run on the current definition. */
  private isCurrent(pc: Published, hash: string) {
    return hash === pc.edition || hash === pc.hash;
  }

  /** The definition a session runs on: the current one, or the stored edition it started on (H1). */
  private async defFor(caseId: string, hash: string, closedReadOnly: boolean): Promise<Def> {
    const pc = await this.locked(caseId);
    if (this.isCurrent(pc, hash)) return pc.def;
    const key = `${caseId}/${hash}`;
    let p = this.editions.get(key);
    if (!p) {
      p = this.store.getEdition(caseId, hash).catch(() => null);
      this.editions.set(key, p);
    }
    const old = await p;
    if (!old) this.editions.delete(key);
    if (old) return old;
    // a closed case stays readable (its result is stored); an open one may not continue on a changed truth
    if (closedReadOnly) return pc.def;
    throw new ServiceError('This investigation was opened on an earlier edition of the case file and can no longer continue.', 'conflict');
  }

  /** Whether an open session on this hash can still be continued (without loading the edition). */
  private async resumable(s: SessionSummary): Promise<boolean> {
    const pc = (await this.cases()).get(s.caseId);
    if (!pc) return false;
    return this.isCurrent(pc, s.caseHash) || this.stored.has(`${s.caseId}/${s.caseHash}`) || (await this.store.hasEdition(s.caseId, s.caseHash).catch(() => false));
  }

  private async ensureProfile(userId: string) {
    let p = await this.getProfile(userId);
    if (!p) {
      p = { userId, displayName: 'Investigator', plan: 'free', createdAt: Date.now() };
      await this.saveProfile(p);
    }
    return p;
  }

  // ───────────────────────────── concurrency (C4) and limits (M2)

  /**
   * Run a read-modify-write of one session. In-process it is serialised by the mutex; across instances the store's
   * rev check catches a lost race, and the whole step (load → apply → save) runs again on the fresh state.
   */
  private mutate<T>(sessionId: string, fn: () => Promise<T>): Promise<T> {
    return this.mutex.run(sessionId, async () => {
      for (let attempt = 0; ; attempt++) {
        try {
          return await fn();
        } catch (e) {
          if (!isRevConflict(e)) throw e;
          if (attempt >= SAVE_RETRIES) throw new ServiceError('The case file is busy. Try again.', 'conflict', 'busy');
          await new Promise((r) => setTimeout(r, 15 + Math.random() * 40 * (attempt + 1)));
        }
      }
    });
  }

  /** In-process budget (cheap; for the hot paths). */
  private localLimit(userId: string, bucket: 'actions' | 'reads', limit: number) {
    if (!this.limiter.hit(`${bucket}:${userId}`, limit, 60_000)) throw new ServiceError('Too many requests. Wait a moment.', 'rate_limited');
  }

  /** Budget shared across instances through the store (joins, syncs, starts, writes, questions). */
  async limit(userId: string, bucket: 'join' | 'sync' | 'start' | 'write' | 'ask', message = 'Too many requests. Wait a moment.') {
    const n = {
      join: this.limits.joinsPerMinute, sync: this.limits.syncsPerMinute, start: this.limits.startsPerMinute,
      write: this.limits.writesPerMinute, ask: this.opts.perMinute,
    }[bucket];
    if (!(await this.store.rateHit(`${bucket}:${userId}`, n, 60_000))) throw new ServiceError(message, 'rate_limited');
  }

  /** HTTP layer: budget for an incoming request by kind. */
  async admit(userId: string, kind: 'action' | 'read' | 'join' | 'sync' | 'start' | 'write') {
    if (kind === 'action') return this.localLimit(userId, 'actions', this.limits.actionsPerMinute);
    if (kind === 'read') return this.localLimit(userId, 'reads', this.limits.readsPerMinute);
    return this.limit(userId, kind);
  }

  async listCases(userId: string, hint?: Locale): Promise<CaseSummary[]> {
    const profile = await this.ensureProfile(userId);
    const locale = profile.locale ?? hint ?? 'en';
    const sessions = await this.store.listSummaries(userId);
    const reg = await this.cases();
    // an open session counts when it can still be continued: current edition, or its own edition is stored (H1)
    const open = new Set<string>();
    for (const s of sessions) if (s.status !== 'closed' && (await this.resumable(s))) open.add(s.id);
    return [...reg.values()].map(({ def }) => {
      // W33: a case without complete German is listed (and played) in English as a whole, marked for the UI
      const cl = caseLocale(def, locale);
      const L = (t: Parameters<typeof tx>[0]) => tx(t, cl);
      const latest = sessions
        .filter((s) => s.caseId === def.id && (s.status === 'closed' || open.has(s.id)))
        .sort((a, b) => b.updatedAt - a.updatedAt)[0];
      const best = sessions.filter((s) => s.caseId === def.id).map(starsOf).filter((n): n is number => n !== undefined);
      return {
        id: def.id, title: L(def.meta.title), caseNumber: def.meta.caseNumber, category: L(def.meta.category),
        difficulty: def.meta.difficulty, durationMinutes: def.meta.durationMinutes, tagline: L(def.meta.tagline),
        synopsis: L(def.meta.synopsis), setting: L(def.meta.setting), suspectCount: def.suspects.length,
        suspects: def.suspects.map((x) => ({ id: x.id, name: x.name, initials: x.initials })), tier: def.meta.tier,
        // W29-M (fair lapse rule): a Plus case opened while subscribed stays open to its player until it is closed
        locked: def.meta.tier === 'plus' && effectivePlan(profile) !== 'plus' && !sessions.some((s) => s.caseId === def.id && open.has(s.id)),
        ...(def.meta.tutorial ? { tutorial: true } : {}),
        ...(cl !== locale ? { englishOnly: true } : {}),
        crime: v2.legacyCrime(v2.crimeOf(def)), offence: v2.crimeOf(def),
        session: latest ? { id: latest.id, status: latest.status, score: latest.score, stars: starsOf(latest), updatedAt: latest.updatedAt } : undefined,
        ...(best.length ? { bestStars: Math.max(...best) } : {}),
      };
    });
  }

  private async newRoomCode(sessionId: string): Promise<string> {
    for (let attempt = 0; attempt < 20; attempt++) {
      const bytes = crypto.getRandomValues(new Uint8Array(6));
      const code = Array.from(bytes, (b) => ROOM_ALPHABET[b % ROOM_ALPHABET.length]).join('');
      if (await this.store.claimRoom(code, sessionId)) return code;
    }
    throw new ServiceError('Could not open a room. Try again.', 'server');
  }

  async startSession(userId: string, caseId: string, restart: boolean, mode: SessionMode = 'solo'): Promise<{ sessionId: string; roomCode?: string }> {
    const profile = await this.ensureProfile(userId);
    const pc = await this.locked(caseId);
    const { def } = pc;
    const entitled = def.meta.tier !== 'plus' || effectivePlan(profile) === 'plus';
    // W29-M (fair lapse rule): without Plus, an open Plus investigation can still be continued, never started anew
    if (!entitled && restart) throw new ServiceError('This case requires Detective Plus.', 'locked');
    if (!restart) {
      // reuse an open investigation of the same kind that can still be continued
      const existing = (await this.store.listSummaries(userId))
        .filter((s) => s.caseId === caseId && s.status === 'active' && s.mode === mode && s.userId === userId)
        .sort((a, b) => b.updatedAt - a.updatedAt);
      for (const s of existing) {
        if (!(await this.resumable(s))) continue;
        const rec = mode === 'coop' ? await this.store.getSession(s.id) : null;
        return { sessionId: s.id, roomCode: rec?.state.roomCode };
      }
      if (!entitled) throw new ServiceError('This case requires Detective Plus.', 'locked');
    }
    await this.rememberEdition(pc);
    const id = crypto.randomUUID();
    for (let attempt = 0; ; attempt++) {
      const now = Date.now();
      const state = newSessionState(def, pc.edition, now, { id: userId, name: profile.displayName }, mode);
      if (mode === 'coop') {
        state.roomCode = await this.newRoomCode(id);
        logActivity(state, userId, sys('act_open', 'en'), now, 'act_open', []);
      }
      const rec: SessionRecord = { id, userId, members: [userId], caseId, updatedAt: now, lastSeen: now, state };
      try {
        await this.store.saveSession(rec);
      } catch (e) {
        // two rooms drew the same code between check and insert (unique constraint): draw again
        if ((e as Error).message === 'room_taken' && attempt < 3) continue;
        throw e;
      }
      await this.store.linkMember(userId, id, 'host');
      await this.emit(userId, 'case_started', { case: caseId, mode, restart });
      return { sessionId: id, roomCode: state.roomCode };
    }
  }

  async joinRoom(userId: string, rawCode: string): Promise<{ sessionId: string }> {
    const code = rawCode.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    const sessionId = code.length === 6 ? await this.store.findRoom(code) : null;
    if (!sessionId) throw new ServiceError('No open room with that code.', 'not_found');
    const profile = await this.ensureProfile(userId);
    return this.mutate(sessionId, async () => {
      const rec = await this.store.getSession(sessionId);
      if (!rec) throw new ServiceError('No open room with that code.', 'not_found');
      const st = normaliseState(rec.state, rec.userId);
      rec.members ??= [rec.userId];
      if (rec.members.includes(userId)) return { sessionId };
      if (st.status !== 'active') throw new ServiceError('That investigation is already closed.', 'conflict', 'not_open');
      if (st.roomLocked) throw new ServiceError('The lead investigator has locked this room.', 'locked', 'locked');
      if (rec.members.length >= MAX_PLAYERS) throw new ServiceError(`This room is full (${MAX_PLAYERS} investigators).`, 'conflict', 'full');
      let def: Def;
      try {
        def = await this.defFor(rec.caseId, st.caseHash, false);
      } catch {
        throw new ServiceError('That room is on an earlier edition of the case file.', 'conflict', 'edition');
      }
      if (def.meta.tier === 'plus' && effectivePlan(profile) !== 'plus') throw new ServiceError('This case requires Detective Plus.', 'locked', 'plus');
      const now = Date.now();
      rec.members.push(userId);
      st.players[userId] = { name: profile.displayName, role: 'investigator', joinedAt: now };
      // wave 5: a bigger team means a smaller budget each (only while nobody has spent anything today)
      if (st.v2) refreshBudget(def, st);
      // the newcomer's clock is fixed now, at the share for the team as it is (the view never writes it: C4)
      if (teamOf(def, st)) clockOf(def, st, userId);
      logActivity(st, userId, sys('act_join', 'en'), now, 'act_join', []);
      st.version += 1;
      rec.updatedAt = now;
      await this.store.saveSession(rec);
      await this.store.linkMember(userId, sessionId, 'investigator');
      await this.emit(userId, 'room_joined', { case: rec.caseId, players: rec.members.length });
      return { sessionId };
    });
  }

  private async load(userId: string, sessionId: string, readOnly = false) {
    const rec = await this.store.getSession(sessionId);
    rec && (rec.members ??= [rec.userId]);
    if (!rec || !rec.members.includes(userId)) throw new ServiceError('Investigation not found.', 'not_found');
    const ownerName = (await this.getProfile(rec.userId))?.displayName;
    normaliseState(rec.state, rec.userId, ownerName);
    // seats follow the players' current names (profiles in parallel, cached per request window)
    const ids = Object.keys(rec.state.players);
    const names = await Promise.all(ids.map((id) => (id === rec.userId ? ownerName : this.getProfile(id).then((p) => p?.displayName))));
    ids.forEach((id, i) => { if (names[i]) rec.state.players[id].name = names[i]!; });
    // H1: the session runs on the edition it started on (a closed one stays readable on the current text)
    const def = await this.defFor(rec.caseId, rec.state.caseHash, readOnly && rec.state.status === 'closed');
    return { rec, def };
  }

  /** The definition of an already loaded session (its own edition). */
  private sessionDef(rec: SessionRecord) {
    return this.defFor(rec.caseId, rec.state.caseHash, true);
  }

  private async online(sessionId: string): Promise<string[]> {
    const seen = await this.store.presence(sessionId);
    const now = Date.now();
    return Object.entries(seen).filter(([, t]) => now - t < ONLINE_MS).map(([id]) => id);
  }

  /** Cheap heartbeat: marks the caller online and tells them whether the shared state changed. */
  async pulse(userId: string, sessionId: string): Promise<Pulse> {
    // H2: version, members and presence in one read; the state itself is never loaded here
    const info = await this.store.pulseInfo(sessionId);
    if (!info || !info.members.includes(userId)) throw new ServiceError('Investigation not found.', 'not_found');
    await this.store.touch(sessionId, userId);
    const now = Date.now();
    const online = Object.entries({ ...info.presence, [userId]: now }).filter(([, t]) => now - t < ONLINE_MS).map(([id]) => id);
    return { version: info.version, online, status: info.status };
  }

  // ───────────────────────────── room management (host)

  private async roomAction(userId: string, sessionId: string, fn: (rec: SessionRecord) => Promise<[SysKey, string[]]> | [SysKey, string[]]): Promise<{ ok: true }> {
    return this.mutate(sessionId, async () => {
      const { rec } = await this.load(userId, sessionId, true);
      if (rec.state.mode !== 'coop') throw new ServiceError('This is a solo investigation.', 'conflict');
      const [key, args] = await fn(rec);
      const now = Date.now();
      logActivity(rec.state, userId, sys(key, 'en', ...args), now, key, args);
      rec.state.version += 1;
      rec.updatedAt = now;
      await this.store.saveSession(rec);
      return { ok: true as const };
    });
  }

  lockRoom(userId: string, sessionId: string, locked: boolean) {
    return this.roomAction(userId, sessionId, (rec) => {
      if (rec.state.hostId !== userId) throw new ServiceError('Only the lead investigator can lock the room.', 'locked', 'not_host');
      rec.state.roomLocked = locked;
      return [locked ? 'act_lock' : 'act_unlock', []];
    });
  }

  removePlayer(userId: string, sessionId: string, targetId: string) {
    return this.roomAction(userId, sessionId, async (rec) => {
      if (rec.state.hostId !== userId) throw new ServiceError('Only the lead investigator can remove someone.', 'locked', 'not_host');
      if (targetId === userId) throw new ServiceError('You lead this room. Close the case instead.', 'conflict');
      if (!rec.members.includes(targetId)) throw new ServiceError('Not in this room.', 'not_found');
      const name = rec.state.players[targetId]?.name ?? 'An investigator';
      await this.memberGone(rec, targetId);
      rec.members = rec.members.filter((m) => m !== targetId);
      delete rec.state.players[targetId];
      await this.store.unlinkMember(targetId, sessionId);
      const def = await this.sessionDef(rec);
      if (rec.state.v2) refreshBudget(def, rec.state);
      await this.endDayIfAllDone(rec, def, userId, [userId], await this.localeFor(userId));
      return ['act_remove', [name]];
    });
  }

  /**
   * Wave 5: a member leaves or is removed — their private notes are read out, the interview they held closes, their
   * intent goes. Nothing they spent is refunded.
   */
  private async memberGone(rec: SessionRecord, userId: string) {
    const st = rec.state;
    if (!st.v2?.team) return;
    const def = await this.sessionDef(rec);
    const shared = team.memberLeaves(def, st, userId, Date.now());
    if (shared > 0) logActivity(st, userId, sys('act_share_left', 'en', String(shared)), Date.now(), 'act_share_left', [String(shared)]);
  }

  async leave(userId: string, sessionId: string): Promise<{ ok: true }> {
    await this.mutate(sessionId, async () => {
      const { rec, def } = await this.load(userId, sessionId, true);
      if (rec.state.hostId === userId) {
        // wave 5: the lead may leave a room with others in it; the longest-serving member takes over
        const next = Object.entries(rec.state.players).filter(([id]) => id !== userId).sort((a, b) => a[1].joinedAt - b[1].joinedAt)[0]?.[0];
        if (!next || rec.state.mode !== 'coop') throw new ServiceError('You lead this room. Close the case, or remove the others first.', 'conflict');
        team.handOver(rec.state, next);
        logActivity(rec.state, next, sys('act_handover', 'en'), Date.now(), 'act_handover', []);
      }
      await this.memberGone(rec, userId);
      rec.members = rec.members.filter((m) => m !== userId);
      delete rec.state.players[userId];
      if (rec.state.v2 && rec.state.mode === 'coop') refreshBudget(def, rec.state);
      logActivity(rec.state, userId, sys('act_left', 'en'), Date.now(), 'act_left', []);
      await this.endDayIfAllDone(rec, def, userId, [], await this.localeFor(userId));
      // the owner row follows the lead, so the session survives the old owner's account being deleted (H6)
      if (rec.userId === userId && rec.state.hostId !== userId) rec.userId = rec.state.hostId;
      rec.state.version += 1;
      rec.updatedAt = Date.now();
      await this.store.saveSession(rec);
      await this.store.unlinkMember(userId, sessionId);
    });
    return { ok: true };
  }

  // ───────────────────────────────────────────────────────────── investigation desk

  /** Content language: the profile setting wins, then the device (Accept-Language), then English. */
  async localeFor(userId: string, hint?: Locale): Promise<Locale> {
    const p = await this.getProfile(userId);
    return p?.locale ?? hint ?? 'en';
  }

  async setLocale(userId: string, locale: Locale | null) {
    const p = await this.ensureProfile(userId);
    p.locale = locale ?? undefined;
    await this.saveProfile(p);
    return this.profile(userId);
  }

  /**
   * Project the view for one member. The "seen" marker (what counts as new) lives in the presence row, not in the
   * session state (C4: a GET never writes the state); the state's own marker is only a fallback for old sessions.
   * Marks the viewer online with the new marker.
   */
  private async projectFor(def: Def, rec: SessionRecord, userId: string, locale: Locale, markSeen = true): Promise<InvestigationView> {
    if (!def.v2 || !rec.state.v2) throw new ServiceError('This case has no v2 investigation.', 'not_found');
    const rows = await this.store.presenceRows(rec.id);
    const now = Date.now();
    const v2s = rec.state.v2;
    v2s.seen[userId] = Math.max(v2s.seen[userId] ?? 0, rows[userId]?.seen ?? 0);
    const online = Object.entries({ ...Object.fromEntries(Object.entries(rows).map(([k, r]) => [k, r.at])), [userId]: now })
      .filter(([, t]) => now - t < ONLINE_MS).map(([id]) => id);
    const view = projectV2(def, rec.state, rec.id, userId, online, caseLocale(def, locale));
    if (markSeen) v2s.seen[userId] = v2s.seq;
    await this.store.touch(rec.id, userId, markSeen ? v2s.seq : undefined);
    return view;
  }

  /** GET: read-only (no lock, no state write). Only the presence row is touched. */
  async viewV2(userId: string, sessionId: string, hint?: Locale): Promise<InvestigationView> {
    const locale = await this.localeFor(userId, hint);
    const { rec, def } = await this.load(userId, sessionId, true);
    return this.projectFor(def, rec, userId, locale);
  }

  /**
   * Co-op: the day ends by itself once every playing member is done or out of time. Checked after every action, and
   * (wave 6) when someone leaves or is removed — a lead who leaves a team that is all done used to leave the day open
   * with nobody left who would act.
   */
  private async endDayIfAllDone(rec: SessionRecord, def: Def, userId: string, alsoOnline: string[], playerLocale: Locale) {
    const locale = caseLocale(def, playerLocale);
    if (rec.state.mode !== 'coop' || !rec.state.v2 || rec.state.v2.phase !== 'investigating') return undefined;
    const online = await this.online(rec.id);
    if (!everyoneDone(def, rec.state, [...online, ...alsoOnline].filter((id) => id in rec.state.players))) return undefined;
    const now = Date.now();
    const day = rec.state.v2.day;
    const host = rec.state.hostId;
    asPlayer(def, rec.state, host, () => v2.endDay({ def, st: rec.state, now, locale, actorId: host }));
    const viewer = rec.state.players[userId] ? userId : host;
    const report = projectV2(def, rec.state, rec.id, viewer, [], locale).reports.find((r) => r.day === day);
    logActivity(rec.state, host, sys('act_day_all', 'en', String(day)), now, 'act_day_all', [String(day)]);
    await this.emit(userId, 'day_ended', { case: rec.caseId, mode: 'coop', day, ended_day: day, auto: true, unused_minutes: report?.unusedMinutes ?? 0 });
    return report;
  }

  private async actV2(
    userId: string,
    sessionId: string,
    hint: Locale | undefined,
    fn: (ctx: V2Ctx, rec: SessionRecord, def: Def) => Promise<V2Event> | V2Event,
    opts: {
      /** co-op activity line: a sys key and args; args like "@loc:id" are named per viewer (see refText) */
      activity?: (e: V2Event, def: Def) => [SysKey, string[]] | null;
      track?: (e: V2Event, rec: SessionRecord) => [string, Props] | null;
    } = {},
  ): Promise<V2Response> {
    const locale = await this.localeFor(userId, hint);
    const tracked: { t?: [string, Props] } = {};
    const out = await this.mutate(sessionId, async () => {
      const { rec, def } = await this.load(userId, sessionId);
      if (!def.v2 || !rec.state.v2) throw new ServiceError('This case has no v2 investigation.', 'not_found');
      const now = Date.now();
      const ctx: V2Ctx = { def, st: rec.state, now, locale: caseLocale(def, locale), actorId: userId };
      let event: V2Event;
      try {
        // co-op (wave 5): the action runs on the actor's own clock and place
        event = await asPlayerAsync(def, rec.state, userId, () => v2.runAsync(ctx, () => fn(ctx, rec, def)));
      } catch (e) {
        if (e instanceof ActionError) throw new ServiceError(e.message, e.code, e.reason as ErrorReason | undefined);
        throw e;
      }
      rec.state.version += 1;
      // W22-M: which assist level this player acted under (the Detective commendation); the switch itself is not play
      if (event.ok && event.kind !== 'assist' && event.kind !== 'confession_seen') markAssistRun(rec.state.v2, userId);
      if (rec.state.mode === 'coop' && event.ok) {
        const a = opts.activity?.(event, def);
        if (a) logActivity(rec.state, userId, sys(a[0], 'en', ...a[1].map((x) => refText(def, x, 'en'))), now, a[0], a[1]);
        // the day ends by itself once every playing member is done or out of time
        if (event.kind !== 'end_day') event.dayEnded = await this.endDayIfAllDone(rec, def, userId, [userId], locale);
      }
      rec.updatedAt = now;
      rec.lastSeen = now;
      await this.store.saveSession(rec);
      const t = opts.track?.(event, rec);
      // analytics only once the save went through (a lost race re-runs the step and must not count twice)
      if (t) tracked.t = [t[0], { case: rec.caseId, mode: rec.state.mode, day: rec.state.v2.day, cost: event.cost, ...t[1] }];
      // the marker of what is "new" moves on the next GET (as before), not with the action's own view
      return { view: await this.projectFor(def, rec, userId, locale, false), event };
    });
    if (tracked.t) await this.emit(userId, tracked.t[0], tracked.t[1]);
    return out;
  }

  travel(userId: string, sessionId: string, locationId: string, hint?: Locale) {
    return this.actV2(userId, sessionId, hint, (ctx) => v2.travel(ctx, locationId), {
      activity: () => ['act_travel', [`@loc:${locationId}`]],
      track: () => ['location_travelled', { location: locationId }],
    });
  }

  inspectZone(userId: string, sessionId: string, zoneId: string, hint?: Locale) {
    return this.actV2(userId, sessionId, hint, (ctx) => v2.inspect(ctx, zoneId), {
      activity: (e) => (e.outcome === 'already' ? null : ['act_inspect', [`@zone:${zoneId}`]]),
      track: (e) => (e.outcome === 'already' ? null : ['zone_inspected', { zone: zoneId, new_facts: e.newFacts?.length ?? 0, new_evidence: e.newEvidence?.length ?? 0 }]),
    });
  }

  probe(userId: string, sessionId: string, locationId: string, tool: 'uv' | 'dust', x: number, y: number, hint?: Locale) {
    return this.actV2(userId, sessionId, hint, (ctx) => v2.probe(ctx, locationId, tool, x, y), {
      activity: (e) => (e.outcome === 'hit' ? ['act_inspect', [`@zone:${e.zoneId}`]] : null),
      track: (e) => ['scene_probed', { location: locationId, tool, hit: e.outcome === 'hit' }],
    });
  }

  inspectDetail(userId: string, sessionId: string, zoneId: string, detailId: string | undefined, tool: string | undefined, hint?: Locale, at?: { x: number; y: number }) {
    // wave 10 (W10-G, M1): by tap point or view id/token; the event names the real detail once found
    return this.actV2(userId, sessionId, hint, (ctx) => v2.detail(ctx, zoneId, detailId, tool, at), {
      activity: (e) => (e.outcome === 'already' || e.outcome === 'miss' ? null : ['act_detail', [`@detail:${zoneId}/${e.detailId}`]]),
      track: (e) => (e.outcome === 'already' || e.outcome === 'miss' ? null : ['detail_found', { zone: zoneId, detail: e.detailId ?? '', tool: tool ?? 'none' }]),
    });
  }

  /** Wave 10 (W10-G): Guided / Detective assist level for this player in this session (free). */
  setAssist(userId: string, sessionId: string, level: 'guided' | 'detective', hint?: Locale) {
    return this.actV2(userId, sessionId, hint, (ctx) => v2.setAssist(ctx, level));
  }

  /** Wave 17: the viewer has read the confession (free; a reopened case replays it until then). */
  confessionSeen(userId: string, sessionId: string, hint?: Locale) {
    return this.actV2(userId, sessionId, hint, (ctx) => v2.confessionSeen(ctx));
  }

  collectFact(userId: string, sessionId: string, evidenceId: string, key: string, hint?: Locale) {
    return this.actV2(userId, sessionId, hint, (ctx) => v2.collect(ctx, evidenceId, key), {
      activity: (e) => (e.newFacts?.length ? ['act_fact', []] : null),
      track: (e) => (e.newFacts?.length ? ['fact_collected', { source: 'document', evidence: evidenceId }] : null),
    });
  }

  labSubmit(userId: string, sessionId: string, analysisId: string, hint?: Locale) {
    return this.actV2(userId, sessionId, hint, (ctx) => v2.labSubmit(ctx, analysisId), {
      activity: () => ['act_lab', [`@analysis:${analysisId}`]],
      track: () => ['lab_submitted', { analysis: analysisId }],
    });
  }

  labCollect(userId: string, sessionId: string, analysisId: string | undefined, hint?: Locale) {
    return this.actV2(userId, sessionId, hint, (ctx) => v2.labCollect(ctx, analysisId), {
      activity: (e) => (Number(e.outcome) > 0 ? ['act_lab_collect', []] : null),
      track: (e) => (Number(e.outcome) > 0 ? ['lab_collected', { results: Number(e.outcome) }] : null),
    });
  }

  interviewStart(userId: string, sessionId: string, suspectId: string, hint?: Locale) {
    return this.actV2(userId, sessionId, hint, (ctx) => v2.interviewStart(ctx, suspectId), {
      activity: (e, def) => (e.outcome === 'already' ? null : ['act_interview', [nameOf(def, suspectId)]]),
      track: (e) => (e.outcome === 'already' ? null : ['interview_started', { suspect: suspectId }]),
    });
  }

  interviewLeave(userId: string, sessionId: string, suspectId: string, hint?: Locale) {
    return this.actV2(userId, sessionId, hint, (ctx) => v2.interviewLeave(ctx, suspectId));
  }

  openTopic(userId: string, sessionId: string, suspectId: string, topicId: string, hint?: Locale) {
    return this.actV2(userId, sessionId, hint, (ctx) => v2.openTopic(ctx, suspectId, topicId), {
      track: () => ['topic_opened', { suspect: suspectId, topic: topicId }],
    });
  }

  press(userId: string, sessionId: string, suspectId: string, claimId: string, hint?: Locale) {
    return this.actV2(userId, sessionId, hint, (ctx) => v2.press(ctx, suspectId, claimId), {
      track: (e) => ['claim_pressed', { suspect: suspectId, outcome: e.outcome }],
    });
  }

  present(userId: string, sessionId: string, suspectId: string, claimId: string, itemId: string, hint?: Locale) {
    return this.actV2(userId, sessionId, hint, (ctx) => v2.present(ctx, suspectId, claimId, itemId), {
      activity: (e, def) => (e.outcome === 'break' ? ['act_break', [nameOf(def, suspectId)]] : null),
      track: (e) => ['claim_presented', { suspect: suspectId, outcome: e.outcome, patience: e.patience }],
    });
  }

  /** Free-text question: counts towards the daily question allowance like v1 interrogation. */
  async ask(userId: string, sessionId: string, suspectId: string, message: string, hint?: Locale, tone?: AskTone) {
    const text = message.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, 400);
    if (!text) throw new ServiceError('Ask something.', 'bad_request', 'bad_fill');
    await this.limit(userId, 'ask', 'Slow down — give the suspect a moment.');
    // the session must exist and be ours before a question is spent or a model is called
    const { def } = await this.load(userId, sessionId);
    const suspect = def.suspects.find((s) => s.id === suspectId);
    if (!suspect) throw new ServiceError('Unknown suspect.', 'not_found');
    const profile = await this.ensureProfile(userId);
    const plan = effectivePlan(profile);
    const day = new Date().toISOString().slice(0, 10);
    // M2: check and take in one step (parallel asks can no longer slip past the allowance)
    if (!(await this.store.consumeQuestion(userId, day, DAILY_LIMIT[plan])).allowed) {
      await this.emit(userId, 'quota_reached', { limit: DAILY_LIMIT[plan] });
      throw new ServiceError(sys(plan === 'plus' ? 'quota_plus' : 'quota_free', await this.localeFor(userId, hint)), 'quota', 'quota');
    }
    try {
      const overBudget = (await this.store.costToday(userId, day)) >= this.opts.aiDailyCap[plan];
      const ai: GatewayConfig = overBudget ? { ...this.ai, provider: null } : this.ai;
      // M3: the model call runs before the session lock (it only needs the suspect); the result is applied — and every
      // rule re-checked by v2.ask — inside the lock, on the fresh state
      const logged: Promise<void>[] = [];
      const cls = await classifyQuestion(ai, suspect, text, (u) => { logged.push(this.store.logUsage(userId, sessionId, u).catch(() => undefined)); });
      await Promise.all(logged);
      return await this.actV2(userId, sessionId, hint, (ctx) => v2.ask(ctx, suspectId, text, cls, tone),
        { track: (e) => ['free_question', { suspect: suspectId, outcome: e.outcome, tone: e.tone ?? 'neutral' }] });
    } catch (e) {
      // a refused question (interview not open, refused today, …) gives the allowance back
      await this.store.incrementQuestions(userId, day, -1).catch(() => undefined);
      throw e;
    }
  }

  deduce(userId: string, sessionId: string, deductionId: string, filing: v2.DeductionFiling, hint?: Locale) {
    return this.actV2(userId, sessionId, hint, (ctx) => v2.deduce(ctx, deductionId, filing), {
      activity: (e) => (e.outcome === 'confirmed' ? ['act_deduce', []] : null),
      track: (e) => ['deduction_filed', { deduction: deductionId, correct: e.outcome === 'confirmed' }],
    });
  }

  wait(userId: string, sessionId: string, opts: { minutes?: number; until?: string }, hint?: Locale) {
    return this.actV2(userId, sessionId, hint, (ctx) => v2.wait(ctx, opts), {
      track: (e) => ['waited', { minutes: e.cost, until: opts.until === 'lab' ? 'lab' : opts.until ? 'suspect' : 'minutes' }],
    });
  }

  /** Wave 4: answer last night's fork (lead only in co-op). */
  nightChoice(userId: string, sessionId: string, optionId: string, hint?: Locale) {
    return this.actV2(userId, sessionId, hint, (ctx) => v2.nightChoice(ctx, optionId), {
      track: (e) => ['night_choice', { option: optionId, minutes: e.cost }],
    });
  }

  hintV2(userId: string, sessionId: string, hint?: Locale) {
    return this.actV2(userId, sessionId, hint, (ctx) => v2.hint(ctx), {
      activity: (e) => (e.ok ? ['act_hint', []] : null),
      track: (e) => (e.ok ? ['hint_used', { v2: true }] : null),
    });
  }

  endDay(userId: string, sessionId: string, hint?: Locale) {
    return this.actV2(userId, sessionId, hint, (ctx) => {
      const day = ctx.st.v2!.day;
      const e = v2.endDay(ctx);
      e.report = projectV2(ctx.def, ctx.st, sessionId, userId, [], ctx.locale).reports.find((r) => r.day === day);
      return e;
    }, {
      activity: (_e, _def) => ['act_day', [String(_e.report?.day ?? '')]],
      track: (e) => ['day_ended', { ended_day: e.report?.day, unused_minutes: e.report?.unusedMinutes, last: e.outcome === 'last_day' }],
    });
  }

  finaleStart(userId: string, sessionId: string, accusedId: string, hint?: Locale) {
    return this.actV2(userId, sessionId, hint, (ctx) => v2.finaleStart(ctx, accusedId), {
      activity: (_e, def) => ['act_finale', [nameOf(def, accusedId)]],
      track: (e, rec) => ['finale_started', { culprit_correct: rec.state.v2?.finale?.culprit, wrongful: e.outcome === 'wrongful' }],
    });
  }

  finaleAnswer(userId: string, sessionId: string, itemId: string, hint?: Locale) {
    return this.actV2(userId, sessionId, hint, (ctx) => v2.finaleAnswer(ctx, itemId), {
      track: (e, rec) => (e.result
        ? ['finale_finished', { outcome: e.result.outcome, stars: e.result.starCount, rounds_won: e.result.roundsWon, minutes_left: e.result.minutesLeft, players: rec.members.length }]
        : ['finale_round', { outcome: e.outcome }]),
    });
  }

  /** W37-A (A8): after a weak or wrongful close, reopen the file from the start of the last day played (once per run). */
  rewind(userId: string, sessionId: string, hint?: Locale) {
    return this.actV2(userId, sessionId, hint, (ctx) => v2.rewind(ctx), {
      track: (e) => ['case_rewound', { to_day: Number(e.outcome) }],
    });
  }

  // ───────────────────────────── co-op team (wave 5): all free, never with typed text in analytics

  intent(userId: string, sessionId: string, kind: IntentKind | null, target: string | undefined, hint?: Locale) {
    return this.actV2(userId, sessionId, hint, (ctx) => team.intent(ctx, kind, target), {
      activity: () => (kind && target ? [`act_intent_${kind}` as SysKey, [kind === 'go' ? `@loc:${target}` : kind === 'lab' ? `@analysis:${target}` : `@sus:${target}`]] : null),
      track: () => ['intent_marked', { kind: kind ?? 'clear' }],
    });
  }

  doneForToday(userId: string, sessionId: string, isDone: boolean, hint?: Locale) {
    return this.actV2(userId, sessionId, hint, (ctx) => team.done(ctx, isDone), {
      activity: () => (isDone ? ['act_done', []] : null),
      track: () => ['done_for_today', { done: isDone }],
    });
  }

  share(userId: string, sessionId: string, itemId: string | undefined, hint?: Locale) {
    return this.actV2(userId, sessionId, hint, (ctx) => team.share(ctx, itemId), {
      activity: (e) => {
        const first = e.newEvidence?.[0] ?? e.newFacts?.[0];
        return first ? ['act_share', [`@item:${first}`]] : null;
      },
      track: (e) => ['notes_shared', { facts: e.newFacts?.length ?? 0, evidence: e.newEvidence?.length ?? 0 }],
    });
  }

  draft(userId: string, sessionId: string, deductionId: string, input: team.DraftInput, hint?: Locale) {
    return this.actV2(userId, sessionId, hint, (ctx) => team.draft(ctx, deductionId, input), {
      activity: () => ['act_draft', [`@ded:${deductionId}`]],
      track: () => ['draft_saved', { deduction: deductionId }],
    });
  }

  clearDraft(userId: string, sessionId: string, deductionId: string, hint?: Locale) {
    return this.actV2(userId, sessionId, hint, (ctx) => team.clearDraft(ctx, deductionId));
  }

  suggest(userId: string, sessionId: string, deductionId: string, blankId: string, value: string, hint?: Locale) {
    return this.actV2(userId, sessionId, hint, (ctx) => team.suggest(ctx, deductionId, blankId, value), {
      activity: () => ['act_suggest', [`@ded:${deductionId}`]],
      track: () => ['draft_suggested', { deduction: deductionId }],
    });
  }

  finaleSuggest(userId: string, sessionId: string, itemId: string, hint?: Locale) {
    return this.actV2(userId, sessionId, hint, (ctx) => team.finaleSuggest(ctx, itemId), {
      activity: () => ['act_finale_suggest', [`@item:${itemId}`]],
      track: () => ['finale_suggested', {}],
    });
  }

  /** The lead hands over to another member. */
  handOver(userId: string, sessionId: string, playerId: string, hint?: Locale) {
    return this.actV2(userId, sessionId, hint, (ctx) => team.handOverTo(ctx, playerId), {
      track: () => ['lead_handed_over', { claimed: false }],
    }).then(async (r) => {
      await this.logAs(sessionId, playerId, 'act_handover');
      return r;
    });
  }

  /** A member takes the lead when the lead has been away (no pulse) for a while. */
  claimLead(userId: string, sessionId: string, hint?: Locale) {
    return this.actV2(userId, sessionId, hint, async (ctx, rec) => {
      if (rec.state.mode !== 'coop' || !teamOf(ctx.def, rec.state)) throw new ActionError(sys('not_member', ctx.locale), 'conflict', 'solo');
      if (rec.state.hostId === userId) return { kind: 'handover', ok: true, cost: 0, outcome: 'already' } as V2Event;
      const seen = (await this.store.presence(sessionId))[rec.state.hostId] ?? 0;
      if (Date.now() - seen < LEAD_AWAY_MS) throw new ActionError(sys('lead_online', ctx.locale), 'conflict', 'not_host');
      team.handOver(rec.state, userId);
      rec.state.v2!.seq += 1;
      return { kind: 'handover', ok: true, cost: 0, outcome: userId } as V2Event;
    }, {
      activity: (e) => (e.outcome === userId ? ['act_handover', []] : null),
      track: () => ['lead_handed_over', { claimed: true }],
    });
  }

  private async logAs(sessionId: string, actorId: string, key: SysKey) {
    await this.mutate(sessionId, async () => {
      const rec = await this.store.getSession(sessionId);
      if (!rec) return;
      logActivity(rec.state, actorId, sys(key, 'en'), Date.now(), key, []);
      rec.state.version += 1;
      await this.store.saveSession(rec);
    });
  }

  // ───────────────────────────── profile

  async profile(userId: string, hint?: Locale): Promise<Profile> {
    const p = await this.ensureProfile(userId);
    // H2: light rows only (no state per session)
    const sessions = await this.store.listSummaries(userId);
    const reg = await this.cases();
    const closed = sessions.filter((s) => s.status === 'closed' && s.score !== undefined);
    const correct = closed.filter((s) => s.culpritCorrect);
    const open = new Set<string>();
    for (const s of sessions) if (s.status !== 'closed' && (await this.resumable(s))) open.add(s.id);
    const bestByCase = new Map<string, number>();
    for (const s of sessions) {
      const n = starsOf(s);
      if (n !== undefined) bestByCase.set(s.caseId, Math.max(bestByCase.get(s.caseId) ?? 0, n));
    }
    const stars = [...bestByCase.values()].reduce((a, b) => a + b, 0);
    const rankIdx = RANK_STARS.reduce((idx, need, i) => (stars >= need ? i : idx), 0);
    const locale = p.locale ?? hint ?? 'en';
    const rankName = (i: number) => sys(`rank_${i}` as SysKey, locale);
    const day = new Date().toISOString().slice(0, 10);
    const scores = closed.map((s) => s.score!);
    return {
      userId,
      displayName: p.displayName,
      plan: effectivePlan(p),
      plusUntil: effectivePlan(p) === 'plus' ? p.plusUntil ?? undefined : undefined,
      analyticsOptOut: !!p.analyticsOptOut,
      locale: p.locale,
      billing: { storeVerification: !!this.opts.billing.revenueCatSecret, devPurchases: this.opts.billing.allowDevPurchases },
      rank: rankName(rankIdx),
      rankIndex: rankIdx,
      nextRank: RANK_STARS[rankIdx + 1] !== undefined ? { name: rankName(rankIdx + 1), needed: RANK_STARS[rankIdx + 1] - stars } : undefined,
      stars,
      onboarding: (() => {
        // W41-E (P1 #23): the onboarding gate from the server: done once the tutorial is closed or any other case begun
        const tutorialIds = new Set([...reg.values()].filter((x) => x.def.meta.tutorial).map((x) => x.def.id));
        const done = sessions.some((s) => (tutorialIds.has(s.caseId) ? s.status === 'closed' : true));
        const openTutorial = sessions.filter((s) => tutorialIds.has(s.caseId) && open.has(s.id)).sort((a, b) => b.updatedAt - a.updatedAt)[0];
        const tutorialCaseId = [...tutorialIds][0];
        return { done, ...(tutorialCaseId ? { tutorialCaseId } : {}), ...(!done && openTutorial ? { openTutorialSessionId: openTutorial.id } : {}) };
      })(),
      stats: {
        casesClosed: closed.length,
        correctAccusations: correct.length,
        averageScore: scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0,
        bestScore: scores.length ? Math.max(...scores) : 0,
        questionsAsked: sessions.reduce((n, s) => n + (s.asked?.[userId] ?? 0), 0),
      },
      usage: {
        questionsToday: await this.store.countQuestions(userId, day),
        dailyLimit: DAILY_LIMIT[effectivePlan(p)],
        aiPhrasingToday: !!this.ai.provider && (await this.store.costToday(userId, day)) < this.opts.aiDailyCap[effectivePlan(p)],
      },
      history: sessions
        // an open investigation that can no longer be continued (its edition is gone) is left out
        .filter((s) => s.status === 'closed' || !reg.get(s.caseId) || open.has(s.id))
        .sort((a, b) => b.updatedAt - a.updatedAt)
        .map((s) => ({
          sessionId: s.id, caseId: s.caseId, title: (() => { const d = reg.get(s.caseId)?.def; return d ? tx(d.meta.title, caseLocale(d, locale)) : s.caseId; })(), status: s.status,
          score: s.score, stars: starsOf(s), rating: s.rating, at: s.updatedAt,
        })),
      career: buildCareer({
        userId, locale, sessions,
        plays: await this.store.listDailyPlays(userId, 400),
        today: coldDay(this.opts.daily?.now?.() ?? Date.now()),
        cases: [...reg.values()].map((x) => x.def),
        title: (def) => tx(def.meta.title, caseLocale(def, locale)),
        ranks: RANK_STARS.map((n, i) => ({ name: rankName(i), stars: n })),
      }),
    };
  }

  // ───────────────────────────── billing

  private async setPlusUntil(userId: string, until: number | null) {
    const p = await this.ensureProfile(userId);
    const was = effectivePlan(p);
    p.plusUntil = until;
    p.plan = effectivePlan(p);
    await this.saveProfile(p);
    return { was, now: p.plan };
  }

  /** After a purchase or restore the app asks us to re-check. We ask the store, not the app. */
  async syncEntitlement(userId: string, opts: { devGrant?: boolean } = {}) {
    const b = this.opts.billing;
    if (b.revenueCatSecret) {
      let check;
      try {
        check = await fetchEntitlement(b, userId);
      } catch {
        throw new ServiceError('Could not reach the store to confirm your purchase. Try Restore in a moment.', 'server');
      }
      const r = await this.setPlusUntil(userId, check.active ? check.until : null);
      if (r.was !== r.now) await this.emit(userId, r.now === 'plus' ? 'purchase_verified' : 'plus_ended', { product: check.productId, via: 'sync' });
      return this.profile(userId);
    }
    if (b.allowDevPurchases && opts.devGrant) {
      const r = await this.setPlusUntil(userId, Date.now() + 30 * 24 * 3600_000);
      if (r.was !== r.now) await this.emit(userId, 'purchase_verified', { product: 'dev_test', via: 'dev' });
      return this.profile(userId);
    }
    // W29-M: a re-check without a grant (Restore, the SDK listener) in development reports the plan as it is
    if (b.allowDevPurchases) return this.profile(userId);
    throw new ServiceError('Purchases are not available in this build.', 'bad_request');
  }

  /** Development only: drop back to the free plan to test limits and the paywall again. */
  async devResetPlan(userId: string) {
    if (!this.opts.billing.allowDevPurchases) throw new ServiceError('Not available.', 'not_found');
    await this.setPlusUntil(userId, null);
    return this.profile(userId);
  }

  /**
   * RevenueCat to us. Returns false when the request is not authentic.
   *
   * H3: with the RevenueCat secret configured (production) the event is only a signal that "something changed for
   * these users": we ask RevenueCat for each subscriber's current entitlement and store that, so a late or retried
   * EXPIRATION can never undo a RENEWAL, refunds and transfers are handled, and grace periods count (RevenueCat's
   * expires_date already includes them). Throws when RevenueCat cannot be reached, so the webhook answers 5xx and
   * RevenueCat retries. Without the secret (development, tests) the event body is interpreted as before.
   */
  async handleRevenueCatWebhook(authorization: string | undefined, body: unknown): Promise<boolean> {
    const secret = this.opts.billing.webhookAuth;
    const strip = (v: string) => v.replace(/^Bearer\s+/i, '');
    if (!secret || !authorization || !safeEqual(strip(authorization), strip(secret))) return false;
    const b = this.opts.billing;
    if (b.revenueCatSecret) {
      const subject = webhookSubject(body);
      if (!subject) return true;
      for (const userId of subject.userIds) {
        const check = await fetchEntitlement(b, userId);
        const r = await this.setPlusUntil(userId, check.active ? check.until : null);
        await this.emit(userId, check.active ? 'subscription_event' : 'plus_ended', { type: subject.type, product: check.productId, changed: r.was !== r.now, via: 'webhook' });
      }
      return true;
    }
    // W29-M: production never trusts an event body; without the secret key the event waits (5xx → RevenueCat retries)
    if (b.refuseUnverifiedWebhooks) throw new ServiceError('Store verification is not configured.', 'server');
    const outcome = interpretWebhook(b, body);
    if (!outcome) return true;
    if (outcome.until === null && outcome.expiredAt !== undefined) {
      // an expiry about an older period than the one we know of (out-of-order delivery) changes nothing
      const p = await this.getProfile(outcome.userId);
      if (p?.plusUntil && p.plusUntil > outcome.expiredAt + 60_000) return true;
    }
    const r = await this.setPlusUntil(outcome.userId, outcome.until);
    await this.emit(outcome.userId, outcome.until === null ? 'plus_ended' : 'subscription_event', { type: outcome.type, product: outcome.productId, changed: r.was !== r.now });
    return true;
  }

  // ───────────────────────────── account deletion (H6)

  /**
   * Erase the player: their own sessions go; a shared room they are in carries on without them (the lead passes to
   * the longest-serving member, who also becomes the owner); profile, quotas, AI usage and presence go; analytics are
   * told to forget them; and, where configured, the sign-in identity is deleted too. Idempotent.
   */
  async deleteAccount(userId: string, opts: { appleAuthorizationCode?: string } = {}): Promise<{ ok: true }> {
    // W32-S: a file kept under an Apple ID — tell Apple to forget the app too (best effort: never blocks erasure)
    if (opts.appleAuthorizationCode && this.opts.revokeApple) {
      await this.opts.revokeApple(opts.appleAuthorizationCode).catch((e) => console.warn('[auth] apple revoke', (e as Error).message));
    }
    const sessions = await this.store.listSummaries(userId);
    for (const s of sessions) {
      const rec = await this.store.getSession(s.id).catch(() => null);
      if (!rec) continue;
      const others = (rec.members ?? [rec.userId]).filter((m) => m !== userId);
      if (rec.state.mode === 'coop' && others.length) {
        try {
          await this.leave(userId, s.id);
          continue;
        } catch {
          // a room we cannot leave cleanly (closed, or its edition is gone): hand the owner row on and drop our link
          await this.mutate(s.id, async () => {
            const cur = await this.store.getSession(s.id);
            if (!cur) return;
            cur.members = (cur.members ?? [cur.userId]).filter((m) => m !== userId);
            if (cur.userId === userId && cur.members.length) {
              cur.userId = cur.members.includes(cur.state.hostId) && cur.state.hostId !== userId ? cur.state.hostId : cur.members[0];
              cur.state.hostId = cur.userId;
            }
            delete cur.state.players?.[userId];
            cur.state.version += 1;
            await this.store.saveSession(cur);
          }).catch(() => undefined);
          await this.store.unlinkMember(userId, s.id).catch(() => undefined);
          continue;
        }
      }
      if (rec.userId === userId) await this.store.deleteSession(s.id);
      else await this.store.unlinkMember(userId, s.id).catch(() => undefined);
    }
    await this.opts.analytics.forget(userId);
    // W29-M: the store-side customer goes too (GDPR); an active subscription is not cancelled by this, and Restore
    // attaches it to the player's next identity. Best effort: a RevenueCat outage must not block the erasure.
    if (this.opts.billing.revenueCatSecret) await deleteSubscriber(this.opts.billing, userId).catch((e) => console.warn('[billing] delete subscriber', (e as Error).message));
    await this.store.deleteUserData(userId);
    this.profiles.delete(userId);
    if (this.opts.deleteAuthUser) await this.opts.deleteAuthUser(userId);
    return { ok: true };
  }

  // ───────────────────────────── W32-S: two files, one player

  /**
   * After a reinstall (or on a new phone) the game starts a new guest file; signing in with Apple / Google then opens
   * the file kept under that sign-in. If the guest file already holds work, the player chose (in the app) to bring it
   * along: this moves it into the kept file and erases the guest. Nothing is dropped silently:
   *  - every investigation the guest was in moves (solo and shared; its id is re-keyed in the record), except an
   *    open solo case whose case the kept file also has open — the kept file's run wins, and it is counted in `skipped`;
   *  - daily cold-case days the kept file has not played move; a day both played keeps the kept file's answer;
   *  - the name and language move only when the kept file has none of its own.
   * Then the guest is deleted like DELETE /me (auth user, analytics, store customer). Idempotent enough to retry.
   */
  async mergeAccount(intoId: string, fromId: string): Promise<{ moved: number; skipped: number; days: number }> {
    if (intoId === fromId) throw new ServiceError('That is the same file.', 'bad_request');
    const into = await this.ensureProfile(intoId);
    const from = await this.getProfile(fromId);
    const mine = await this.store.listSummaries(intoId);
    const openCases = new Set(mine.filter((s) => s.status !== 'closed').map((s) => s.caseId));
    let moved = 0;
    let skipped = 0;
    for (const s of await this.store.listSummaries(fromId)) {
      if (mine.some((m) => m.id === s.id)) continue; // both were in the same room: the guest's seat simply goes
      if (s.status !== 'closed' && s.mode === 'solo' && openCases.has(s.caseId)) { skipped += 1; continue; }
      const ok = await this.mutate(s.id, async () => {
        const rec = await this.store.getSession(s.id);
        if (!rec || !(rec.members ?? [rec.userId]).concat(rec.userId).includes(fromId)) return false;
        // the id appears as the owner, a member, the host, the player map's key and on every log line: re-key it all
        const rekeyed = JSON.parse(JSON.stringify({ userId: rec.userId, members: rec.members, state: rec.state }).split(JSON.stringify(fromId)).join(JSON.stringify(intoId))) as Pick<SessionRecord, 'userId' | 'members' | 'state'>;
        const next: SessionRecord = { ...rec, ...rekeyed, members: [...new Set(rekeyed.members ?? [rekeyed.userId])] };
        await this.store.saveSession(next);
        return true;
      }).catch((e) => { console.warn('[merge] session', s.id, (e as Error).message); return false; });
      if (!ok) { skipped += 1; continue; }
      await this.store.linkMember(intoId, s.id, s.userId === fromId ? 'host' : 'investigator').catch(() => undefined);
      await this.store.unlinkMember(fromId, s.id).catch(() => undefined);
      moved += 1;
      if (s.status !== 'closed' && s.mode === 'solo') openCases.add(s.caseId);
    }
    let days = 0;
    const played = new Set((await this.store.listDailyPlays(intoId, 400)).map((p) => p.day));
    for (const p of await this.store.listDailyPlays(fromId, 400)) {
      if (played.has(p.day)) continue;
      try {
        await this.store.saveDailyPlay({ ...p, userId: intoId, rev: 0 });
        days += 1;
      } catch (e) {
        if (!isRevConflict(e)) throw e; // the kept file played that day meanwhile: its answer stays
      }
    }
    if (from) {
      let changed = false;
      if (into.displayName === 'Investigator' && from.displayName && from.displayName !== 'Investigator') { into.displayName = from.displayName; changed = true; }
      if (!into.locale && from.locale) { into.locale = from.locale; changed = true; }
      if (changed) await this.saveProfile(into);
    }
    await this.emit(intoId, 'account_merged', { moved, skipped, days });
    // the guest's own rows are moved; what is left of it (profile, quotas, auth user, store customer) goes
    await this.deleteAccount(fromId);
    return { moved, skipped, days };
  }

  /**
   * W29-M (GDPR access / portability): everything kept under this id, as JSON. Solo investigations include their full
   * stored state (moves, transcripts with the typed questions); shared rooms only this player's summary, because the
   * rest of a room is other people's data.
   */
  async exportData(userId: string) {
    const p = await this.ensureProfile(userId);
    const summaries = await this.store.listSummaries(userId);
    const sessions = [];
    for (const s of summaries) {
      const rec = s.mode === 'solo' && s.userId === userId ? await this.store.getSession(s.id).catch(() => null) : null;
      sessions.push({ ...s, ...(rec ? { state: rec.state } : {}) });
    }
    const day = new Date().toISOString().slice(0, 10);
    return {
      exportedAt: new Date().toISOString(),
      userId,
      profile: { displayName: p.displayName, plan: effectivePlan(p), plusUntil: p.plusUntil ?? null, analyticsOptOut: !!p.analyticsOptOut, locale: p.locale ?? null, createdAt: p.createdAt },
      today: { questions: await this.store.countQuestions(userId, day) },
      sessions,
      dailyPlays: await this.store.listDailyPlays(userId, 400),
    };
  }

  async setAnalyticsOptOut(userId: string, optOut: boolean) {
    const p = await this.ensureProfile(userId);
    if (optOut && !p.analyticsOptOut) await this.emit(userId, 'analytics_opted_out');
    p.analyticsOptOut = optOut;
    await this.saveProfile(p);
    return this.profile(userId);
  }

  /** A short allow-list of events only the app can observe. */
  async clientEvent(userId: string, name: string, props: Record<string, unknown> = {}) {
    if (!CLIENT_EVENTS.has(name)) throw new ServiceError('Unknown event.', 'bad_request');
    const clean: Props = {};
    for (const [k, v] of Object.entries(props).slice(0, 8)) {
      if (!/^[a-z_]{1,32}$/.test(k)) continue;
      if (typeof v === 'number' || typeof v === 'boolean') clean[k] = v;
      else if (typeof v === 'string') clean[k] = v.slice(0, 48);
    }
    await this.emit(userId, name, clean);
    return { ok: true as const };
  }

  async rename(userId: string, displayName: string) {
    const p = await this.ensureProfile(userId);
    p.displayName = displayName.trim().slice(0, 40) || 'Investigator';
    await this.saveProfile(p);
    return this.profile(userId);
  }
}
