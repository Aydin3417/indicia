// SERVER-ONLY. Persistence boundary. File store for local development; Supabase store for production.
//
// Wave 10 (platform): sessions are written with optimistic concurrency. Every record carries `rev`; a save names the
// rev it was read at and fails with `RevConflict` when someone else wrote in between (the service re-runs the action on
// the fresh state). Lists read light summaries instead of whole states; pulses read only version + presence.
import type { SessionState } from '../engine/state.ts';
import type { CaseDefinition } from '../engine/types.ts';
import type { Usage } from '../ai/gateway.ts';
import { careerFacts, priorWins, type SessionCareer } from '../career.ts';

export interface SessionRecord {
  id: string;
  /** owner / host */
  userId: string;
  /** everyone with access, host included */
  members: string[];
  caseId: string;
  updatedAt: number;
  lastSeen: number;
  state: SessionState;
  /**
   * Optimistic-concurrency revision as read from the store. 0 / absent = not stored yet (a save creates it). After a
   * successful save the store sets it to the new revision.
   */
  rev?: number;
}

/** What lists (case catalogue, profile history, stats) need from a session — no state. */
export interface SessionSummary {
  id: string;
  userId: string;
  caseId: string;
  caseHash: string;
  status: SessionState['status'];
  mode: SessionState['mode'];
  updatedAt: number;
  /** v2 stars of a closed session */
  stars?: number;
  score?: number;
  rating?: string;
  culpritCorrect?: boolean;
  /** free questions asked in this session, per member */
  asked?: Record<string, number>;
  /** W22-M: what the closed run did (service record, commendations); absent while open and on pre-W22 rows */
  career?: SessionCareer;
}

export interface ProfileRecord {
  userId: string;
  displayName: string;
  /** legacy field; the effective plan is derived from plusUntil */
  plan: 'free' | 'plus';
  /** Plus access until this time (ms). Set only by verified store data or webhooks. */
  plusUntil?: number | null;
  analyticsOptOut?: boolean;
  /** v2: chosen content language; absent = follow the device */
  locale?: 'en' | 'tr' | 'de';
  createdAt: number;
}

/** Cheap heartbeat read: no state. */
export interface PulseInfo {
  version: number;
  status: SessionState['status'];
  members: string[];
  /** userId → last seen (ms) */
  presence: Record<string, number>;
}

/** Presence row of one member: last pulse and the highest activity seq they have been shown ("new" marks). */
export interface Presence {
  at: number;
  seen: number;
}

/**
 * Wave 11 (daily cold case): one player's play of one day's cold case. One row per (user, day), so a replay of the
 * same day can never count twice. Streaks are derived from these rows (server/cold/judge.ts), never stored.
 */
export interface DailyPlay {
  userId: string;
  /** Istanbul calendar day, YYYY-MM-DD */
  day: string;
  /** public number of that day's case */
  number: number;
  caseId: string;
  /** pick ids in order */
  picks: string[];
  /** the right item was picked */
  solved: boolean;
  /** out of attempts without the right item */
  failed: boolean;
  /** second step: the option chosen (absent = not answered yet) */
  proof?: string;
  startedAt: number;
  /** set when the play is closed (solved incl. the second step, or failed) */
  endedAt?: number;
  /** optimistic concurrency, as for sessions: 0 / absent = not stored yet */
  rev?: number;
}

/** A save lost the race: the stored rev is not the one this record was read at. */
export class RevConflict extends Error {
  constructor(public sessionId: string, public expected: number) {
    super(`session ${sessionId} changed since rev ${expected}`);
    this.name = 'RevConflict';
  }
}

export const isRevConflict = (e: unknown): e is RevConflict =>
  e instanceof RevConflict || (!!e && (e as { name?: unknown }).name === 'RevConflict');

export interface Store {
  getSession(id: string): Promise<SessionRecord | null>;
  /**
   * Create (rec.rev 0/absent) or update (rec.rev = the rev it was read at) a session, all tables in one transaction.
   * Throws RevConflict when the stored rev differs. On success rec.rev is the new rev.
   */
  saveSession(rec: SessionRecord): Promise<void>;
  /** Remove a session and everything hanging off it (account deletion). */
  deleteSession(id: string): Promise<void>;
  /** sessions this user owns or is a member of (whole states — prefer listSummaries) */
  listSessions(userId: string): Promise<SessionRecord[]>;
  /** light rows for the lists: no state */
  listSummaries(userId: string): Promise<SessionSummary[]>;
  /** room code → session id */
  findRoom(code: string): Promise<string | null>;
  claimRoom(code: string, sessionId: string): Promise<boolean>;
  /** record that a user can reach this session from their history */
  linkMember(userId: string, sessionId: string, role: 'host' | 'investigator'): Promise<void>;
  unlinkMember(userId: string, sessionId: string): Promise<void>;
  /** mark a member online; `seen` = highest activity seq they were shown (kept outside the session state) */
  touch(sessionId: string, userId: string, seen?: number): Promise<void>;
  /** userId → last seen (ms) */
  presence(sessionId: string): Promise<Record<string, number>>;
  /** userId → { last seen, seen seq } */
  presenceRows(sessionId: string): Promise<Record<string, Presence>>;
  /** version, status, members and presence in one read */
  pulseInfo(sessionId: string): Promise<PulseInfo | null>;
  getProfile(userId: string): Promise<ProfileRecord | null>;
  saveProfile(p: ProfileRecord): Promise<void>;
  /** Erase everything stored about a user that is not a session (profile, quotas, AI usage, presence links). */
  deleteUserData(userId: string): Promise<void>;
  logUsage(userId: string, sessionId: string | null, u: Usage): Promise<void>;
  /** AI spend for this user today (UTC), USD */
  costToday(userId: string, day: string): Promise<number>;
  /** interrogation questions asked today (UTC) */
  countQuestions(userId: string, day: string): Promise<number>;
  /** add `by` (default 1, may be -1 to give one back) and return the new count */
  incrementQuestions(userId: string, day: string, by?: number): Promise<number>;
  /** Atomically take one question if fewer than `limit` were asked today. */
  consumeQuestion(userId: string, day: string, limit: number): Promise<{ allowed: boolean; count: number }>;
  /** Count one hit in a fixed window; false = over the limit. Shared across instances where the store allows. */
  rateHit(key: string, limit: number, windowMs: number): Promise<boolean>;
  /** A published case edition (by edition hash), for sessions opened before a content change. */
  getEdition(caseId: string, hash: string): Promise<CaseDefinition | null>;
  /** Store an edition if it is not there yet (also makes sure the case row exists). */
  putEdition(def: CaseDefinition, hash: string): Promise<void>;
  hasEdition(caseId: string, hash: string): Promise<boolean>;
  // ── wave 11: daily cold case (removed with the rest of a player's data by deleteUserData)
  getDailyPlay(userId: string, day: string): Promise<DailyPlay | null>;
  /** Create (rev 0/absent) or update (rev = the rev it was read at); RevConflict when the stored rev differs. */
  saveDailyPlay(play: DailyPlay): Promise<void>;
  /** this player's plays, newest day first */
  listDailyPlays(userId: string, limit: number): Promise<DailyPlay[]>;
}

/** Light row of a session (both stores derive it the same way). */
export function summarize(rec: SessionRecord): SessionSummary {
  const st = rec.state;
  // W37-A (A8): a rewound run keeps the better of its two closes in the summary (and so in the career)
  const prior = priorWins(st) ? st.v2!.rewound!.prior : undefined;
  const stars = prior ? prior.stars : st.v2?.finale?.stars;
  const result = prior?.result ?? st.result;
  const asked: Record<string, number> = {};
  for (const e of st.v2?.log ?? []) {
    if (e.from === 'player' && e.action === 'ask') {
      const who = e.actorId ?? rec.userId;
      asked[who] = (asked[who] ?? 0) + 1;
    }
  }
  return {
    id: rec.id,
    userId: rec.userId,
    caseId: rec.caseId,
    caseHash: st.caseHash,
    status: st.status,
    mode: st.mode ?? 'solo',
    updatedAt: rec.updatedAt,
    ...(st.status === 'closed' && stars ? { stars: Number(stars.truth) + Number(stars.proof) + Number(stars.clock) } : {}),
    ...(result ? { score: result.score, rating: result.rating, culpritCorrect: result.culpritCorrect } : {}),
    ...(Object.keys(asked).length ? { asked } : {}),
    ...((() => { const c = careerFacts(st); return c ? { career: c } : {}; })()),
  };
}

/** Serialises async work per key (one action at a time per session, within one instance). */
export class KeyedMutex {
  private tails = new Map<string, Promise<unknown>>();
  run<T>(key: string, fn: () => Promise<T>): Promise<T> {
    const prev = this.tails.get(key) ?? Promise.resolve();
    const next = prev.then(fn, fn);
    const tail = next.catch(() => undefined);
    this.tails.set(key, tail);
    // forget the key once nothing is queued behind this job (L2: no leak on a long-running host)
    void tail.then(() => { if (this.tails.get(key) === tail) this.tails.delete(key); });
    return next;
  }
  get size() {
    return this.tails.size;
  }
}

/** In-memory fixed-window counter (per instance). Pruned as it goes. */
export class MemoryRateLimiter {
  private windows = new Map<string, { start: number; n: number }>();
  private lastPrune = 0;
  hit(key: string, limit: number, windowMs: number, now = Date.now()): boolean {
    if (now - this.lastPrune > 60_000) {
      for (const [k, w] of this.windows) if (now - w.start > 10 * 60_000) this.windows.delete(k);
      this.lastPrune = now;
    }
    const w = this.windows.get(key);
    if (!w || now - w.start >= windowMs) {
      this.windows.set(key, { start: now, n: 1 });
      return true;
    }
    w.n += 1;
    return w.n <= limit;
  }
  get size() {
    return this.windows.size;
  }
}
