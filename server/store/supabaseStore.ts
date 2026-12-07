// SERVER-ONLY. Production store over Supabase PostgREST using the service-role key.
// Runs inside the Edge Function (Deno) — the key never reaches a client.
// Schema: supabase/migrations/0001…0004. Saves go through the `save_session` RPC (one transaction, compare-and-swap on
// session_state.rev); a lost race throws RevConflict and the service re-runs the action on the fresh state.
// NOTE: unit-tested against a mocked PostgREST (server/store/supabaseStore.test.ts); not yet run against a live project.
import {
  MemoryRateLimiter, RevConflict, summarize,
  type DailyPlay, type Presence, type ProfileRecord, type PulseInfo, type SessionRecord, type SessionSummary, type Store,
} from './store.ts';
import type { Usage } from '../ai/gateway.ts';
import type { CaseDefinition } from '../engine/types.ts';
import { freezeEdition } from './editions.ts';

const enc = encodeURIComponent;

type SummaryRow = {
  id: string; owner_id: string; case_id: string; case_hash: string; status: SessionRecord['state']['status'];
  mode: 'solo' | 'coop'; updated_at: string; summary: Partial<SessionSummary> | null;
};
const SUMMARY_COLS = 'id,owner_id,case_id,case_hash,status,mode,updated_at,summary';

const one = <T>(v: T | T[] | null | undefined): T | undefined => (Array.isArray(v) ? v[0] : v ?? undefined);

type DailyRow = {
  user_id: string; day: string; number: number; case_id: string; picks: string[] | null; solved: boolean; failed: boolean;
  proof: string | null; started_at: string; ended_at: string | null; rev: number;
};
const DAILY_COLS = 'user_id,day,number,case_id,picks,solved,failed,proof,started_at,ended_at,rev';
const fromDailyRow = (r: DailyRow): DailyPlay => ({
  userId: r.user_id, day: r.day, number: r.number, caseId: r.case_id, picks: r.picks ?? [], solved: !!r.solved, failed: !!r.failed,
  ...(r.proof ? { proof: r.proof } : {}), startedAt: Date.parse(r.started_at),
  ...(r.ended_at ? { endedAt: Date.parse(r.ended_at) } : {}), rev: r.rev ?? 0,
});
const toDailyRow = (p: DailyPlay, rev: number): DailyRow => ({
  user_id: p.userId, day: p.day, number: p.number, case_id: p.caseId, picks: p.picks, solved: p.solved, failed: p.failed,
  proof: p.proof ?? null, started_at: new Date(p.startedAt).toISOString(), ended_at: p.endedAt ? new Date(p.endedAt).toISOString() : null, rev,
});

export class SupabaseStore implements Store {
  /** fallback when the rate_hit RPC is unreachable: never block play on the limiter itself */
  private localLimiter = new MemoryRateLimiter();

  constructor(private url: string, private serviceKey: string, private fetchImpl: typeof fetch = (...a) => fetch(...a)) {}

  private async rest<T>(pathAndQuery: string, init: RequestInit & { prefer?: string } = {}): Promise<T> {
    const { prefer, ...rest } = init;
    const res = await this.fetchImpl(`${this.url}/rest/v1/${pathAndQuery}`, {
      ...rest,
      headers: {
        apikey: this.serviceKey,
        authorization: `Bearer ${this.serviceKey}`,
        'content-type': 'application/json',
        // H2: never echo whole rows back unless asked for
        prefer: prefer ?? 'return=minimal',
        ...(rest.headers ?? {}),
      },
      signal: rest.signal ?? AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`supabase ${res.status}: ${await res.text()}`);
    const text = await res.text();
    return (text ? JSON.parse(text) : null) as T;
  }

  private rpc<T>(name: string, args: Record<string, unknown>): Promise<T> {
    return this.rest<T>(`rpc/${name}`, { method: 'POST', body: JSON.stringify(args) });
  }

  async getSession(id: string): Promise<SessionRecord | null> {
    type Row = {
      id: string; owner_id: string; case_id: string; updated_at: string; last_seen: number;
      session_state: { state: SessionRecord['state']; rev: number } | { state: SessionRecord['state']; rev: number }[] | null;
      session_players: { user_id: string }[] | null;
    };
    // one request: session, state and members
    const rows = await this.rest<Row[]>(
      `game_sessions?id=eq.${enc(id)}&select=id,owner_id,case_id,updated_at,last_seen,session_state(state,rev),session_players(user_id)`,
    );
    const r = rows?.[0];
    if (!r) return null;
    const ss = one(r.session_state);
    if (!ss?.state) return null;
    const members = [...new Set([r.owner_id, ...(r.session_players ?? []).map((m) => m.user_id)])];
    return {
      id: r.id, userId: r.owner_id, members, caseId: r.case_id, updatedAt: Date.parse(r.updated_at), lastSeen: Number(r.last_seen ?? 0),
      state: ss.state, rev: ss.rev ?? 0,
    };
  }

  async saveSession(rec: SessionRecord): Promise<void> {
    const expected = rec.rev ?? 0;
    const st = rec.state;
    const rev = await this.rpc<number>('save_session', {
      p_id: rec.id, p_expected_rev: expected, p_owner: rec.userId, p_case_id: rec.caseId, p_case_version: st.caseVersion,
      p_case_hash: st.caseHash, p_status: st.status, p_mode: st.mode ?? 'solo', p_room_code: st.roomCode ?? null,
      p_last_seen: rec.lastSeen ?? 0, p_finished_at: st.closedAt ? new Date(st.closedAt).toISOString() : null,
      p_state: st, p_version: st.version ?? 1, p_summary: summarize(rec), p_result: st.result ?? null,
    });
    if (rev === -2) throw new Error('room_taken');
    if (typeof rev !== 'number' || rev < 0) throw new RevConflict(rec.id, expected);
    rec.rev = rev;
  }

  async deleteSession(id: string): Promise<void> {
    // session_state, session_players and case_results cascade
    await this.rest(`game_sessions?id=eq.${enc(id)}`, { method: 'DELETE' });
  }

  async listSessions(userId: string): Promise<SessionRecord[]> {
    const ids = (await this.listSummaries(userId)).map((s) => s.id);
    const out: SessionRecord[] = [];
    for (const id of ids) {
      const s = await this.getSession(id);
      if (s) out.push(s);
    }
    return out;
  }

  /** H2: two requests in total, no state. Owned and joined, newest first (L4). */
  async listSummaries(userId: string): Promise<SessionSummary[]> {
    const u = enc(userId);
    const [owned, joined] = await Promise.all([
      this.rest<SummaryRow[]>(`game_sessions?owner_id=eq.${u}&select=${SUMMARY_COLS}&order=updated_at.desc&limit=200`),
      this.rest<{ game_sessions: SummaryRow | SummaryRow[] | null }[]>(
        `session_players?user_id=eq.${u}&select=game_sessions(${SUMMARY_COLS})&order=joined_at.desc&limit=200`,
      ),
    ]);
    const rows = new Map<string, SummaryRow>();
    for (const r of owned ?? []) rows.set(r.id, r);
    for (const j of joined ?? []) {
      const r = one(j.game_sessions);
      if (r && !rows.has(r.id)) rows.set(r.id, r);
    }
    return [...rows.values()]
      .map((r): SessionSummary => ({
        ...(r.summary ?? {}),
        id: r.id, userId: r.owner_id, caseId: r.case_id, caseHash: r.case_hash, status: r.status, mode: r.mode ?? 'solo',
        updatedAt: Date.parse(r.updated_at),
      }))
      .sort((a, b) => b.updatedAt - a.updatedAt);
  }

  async findRoom(code: string): Promise<string | null> {
    const rows = await this.rest<{ id: string }[]>(`game_sessions?room_code=eq.${enc(code)}&select=id`);
    return rows?.[0]?.id ?? null;
  }

  async claimRoom(code: string): Promise<boolean> {
    // uniqueness is enforced by the room_code unique constraint when the session is saved (save_session → -2)
    return !(await this.findRoom(code));
  }

  async linkMember(userId: string, sessionId: string, role: 'host' | 'investigator'): Promise<void> {
    await this.rest('session_players?on_conflict=session_id,user_id', {
      method: 'POST', prefer: 'return=minimal,resolution=ignore-duplicates',
      body: JSON.stringify({ session_id: sessionId, user_id: userId, role }),
    });
  }

  async unlinkMember(userId: string, sessionId: string): Promise<void> {
    await this.rest(`session_players?session_id=eq.${enc(sessionId)}&user_id=eq.${enc(userId)}`, { method: 'DELETE' });
  }

  async touch(sessionId: string, userId: string, seen?: number): Promise<void> {
    await this.rest(`session_players?session_id=eq.${enc(sessionId)}&user_id=eq.${enc(userId)}`, {
      method: 'PATCH',
      body: JSON.stringify({ last_seen: new Date().toISOString(), ...(seen !== undefined ? { seen_seq: seen } : {}) }),
    });
  }

  async presenceRows(sessionId: string): Promise<Record<string, Presence>> {
    const rows = await this.rest<{ user_id: string; last_seen: string; seen_seq: number | null }[]>(
      `session_players?session_id=eq.${enc(sessionId)}&select=user_id,last_seen,seen_seq`,
    );
    return Object.fromEntries((rows ?? []).map((r) => [r.user_id, { at: Date.parse(r.last_seen), seen: r.seen_seq ?? 0 }]));
  }

  async presence(sessionId: string): Promise<Record<string, number>> {
    return Object.fromEntries(Object.entries(await this.presenceRows(sessionId)).map(([k, v]) => [k, v.at]));
  }

  /** H2: the 2.5 s heartbeat reads version + members + presence in one request, never the state. */
  async pulseInfo(sessionId: string): Promise<PulseInfo | null> {
    type Row = {
      owner_id: string; status: PulseInfo['status'];
      session_state: { version: number } | { version: number }[] | null;
      session_players: { user_id: string; last_seen: string }[] | null;
    };
    const rows = await this.rest<Row[]>(
      `game_sessions?id=eq.${enc(sessionId)}&select=owner_id,status,session_state(version),session_players(user_id,last_seen)`,
    );
    const r = rows?.[0];
    if (!r) return null;
    const players = r.session_players ?? [];
    return {
      version: one(r.session_state)?.version ?? 1,
      status: r.status,
      members: [...new Set([r.owner_id, ...players.map((p) => p.user_id)])],
      presence: Object.fromEntries(players.map((p) => [p.user_id, Date.parse(p.last_seen)])),
    };
  }

  async getProfile(userId: string): Promise<ProfileRecord | null> {
    const rows = await this.rest<{ user_id: string; display_name: string; plan: 'free' | 'plus'; plus_until: string | null; analytics_opt_out: boolean; locale: 'en' | 'tr' | 'de' | null; created_at: string }[]>(
      `user_profiles?user_id=eq.${enc(userId)}&select=user_id,display_name,plan,plus_until,analytics_opt_out,locale,created_at`,
    );
    const r = rows?.[0];
    return r ? {
      userId: r.user_id, displayName: r.display_name, plan: r.plan, createdAt: Date.parse(r.created_at),
      plusUntil: r.plus_until ? Date.parse(r.plus_until) : null, analyticsOptOut: r.analytics_opt_out,
      locale: r.locale ?? undefined,
    } : null;
  }

  async saveProfile(p: ProfileRecord): Promise<void> {
    await this.rest('user_profiles?on_conflict=user_id', {
      method: 'POST', prefer: 'return=minimal,resolution=merge-duplicates',
      body: JSON.stringify({
        user_id: p.userId, display_name: p.displayName, plan: p.plan,
        plus_until: p.plusUntil ? new Date(Math.min(p.plusUntil, 253402300799000)).toISOString() : null,
        analytics_opt_out: !!p.analyticsOptOut, locale: p.locale ?? null, updated_at: new Date().toISOString(),
      }),
    });
  }

  async deleteUserData(userId: string): Promise<void> {
    await this.rpc('delete_player', { p_user: userId });
  }

  async logUsage(userId: string, sessionId: string | null, u: Usage): Promise<void> {
    await this.rest('ai_usage_logs', {
      method: 'POST',
      body: JSON.stringify({
        user_id: userId, session_id: sessionId, provider: u.provider, model: u.model, purpose: u.purpose,
        input_tokens: u.inputTokens, output_tokens: u.outputTokens, cost_usd: u.costUsd, latency_ms: u.latencyMs, ok: u.ok,
      }),
    });
  }

  async costToday(userId: string, day: string): Promise<number> {
    const n = await this.rpc<number>('user_ai_cost', { p_user: userId, p_day: day });
    return typeof n === 'number' ? n : Number(n ?? 0);
  }

  async countQuestions(userId: string, day: string): Promise<number> {
    const rows = await this.rest<{ questions: number }[]>(`usage_quotas?user_id=eq.${enc(userId)}&day=eq.${day}&select=questions`);
    return rows?.[0]?.questions ?? 0;
  }

  async incrementQuestions(userId: string, day: string, by = 1): Promise<number> {
    const n = await this.rpc<number>('adjust_questions', { p_user: userId, p_day: day, p_by: by });
    return typeof n === 'number' ? n : 0;
  }

  async consumeQuestion(userId: string, day: string, limit: number): Promise<{ allowed: boolean; count: number }> {
    const r = await this.rpc<{ allowed: boolean; count: number }>('consume_question', { p_user: userId, p_day: day, p_limit: limit });
    return { allowed: !!r?.allowed, count: Number(r?.count ?? 0) };
  }

  async rateHit(key: string, limit: number, windowMs: number): Promise<boolean> {
    try {
      return (await this.rpc<boolean>('rate_hit', { p_key: key, p_limit: limit, p_window_ms: windowMs })) !== false;
    } catch {
      return this.localLimiter.hit(key, limit, windowMs);
    }
  }

  async getEdition(caseId: string, hash: string): Promise<CaseDefinition | null> {
    const rows = await this.rest<{ definition: CaseDefinition }[]>(
      `case_versions?case_id=eq.${enc(caseId)}&content_hash=eq.${enc(hash)}&select=definition`,
    );
    const def = rows?.[0]?.definition;
    return def ? freezeEdition(def) : null;
  }

  async hasEdition(caseId: string, hash: string): Promise<boolean> {
    const rows = await this.rest<{ content_hash: string }[]>(`case_versions?case_id=eq.${enc(caseId)}&content_hash=eq.${enc(hash)}&select=content_hash`);
    return !!rows?.length;
  }

  // ── wave 11: daily cold case (table daily_plays, migration 0005). Compare-and-swap on rev without an RPC: a create
  // inserts with ignore-duplicates and must get its row back; an update patches `where rev = expected` and must get
  // its row back. An empty answer means someone else got there first.

  async getDailyPlay(userId: string, day: string): Promise<DailyPlay | null> {
    const rows = await this.rest<DailyRow[]>(`daily_plays?user_id=eq.${enc(userId)}&day=eq.${enc(day)}&select=${DAILY_COLS}`);
    return rows?.[0] ? fromDailyRow(rows[0]) : null;
  }

  async saveDailyPlay(play: DailyPlay): Promise<void> {
    const expected = play.rev ?? 0;
    const row = toDailyRow(play, expected + 1);
    let back: { rev: number }[] | null;
    if (expected === 0) {
      back = await this.rest<{ rev: number }[]>('daily_plays?on_conflict=user_id,day&select=rev', {
        method: 'POST', prefer: 'return=representation,resolution=ignore-duplicates', body: JSON.stringify(row),
      });
    } else {
      back = await this.rest<{ rev: number }[]>(
        `daily_plays?user_id=eq.${enc(play.userId)}&day=eq.${enc(play.day)}&rev=eq.${expected}&select=rev`,
        { method: 'PATCH', prefer: 'return=representation', body: JSON.stringify(row) },
      );
    }
    if (!back?.length) throw new RevConflict(`daily:${play.userId}:${play.day}`, expected);
    play.rev = expected + 1;
  }

  async listDailyPlays(userId: string, limit: number): Promise<DailyPlay[]> {
    const n = Math.max(1, Math.min(1000, Math.floor(limit)));
    const rows = await this.rest<DailyRow[]>(`daily_plays?user_id=eq.${enc(userId)}&select=${DAILY_COLS}&order=day.desc&limit=${n}`);
    return (rows ?? []).map(fromDailyRow);
  }

  /** C2: the case row (the sessions' foreign key) and the edition (H1), both idempotent. */
  async putEdition(def: CaseDefinition, hash: string): Promise<void> {
    await this.rest('cases?on_conflict=id', {
      method: 'POST', prefer: 'return=minimal,resolution=merge-duplicates',
      body: JSON.stringify(caseRow(def)),
    });
    await this.rest('case_versions?on_conflict=case_id,content_hash', {
      method: 'POST', prefer: 'return=minimal,resolution=ignore-duplicates',
      body: JSON.stringify({ case_id: def.id, version: def.version, content_hash: hash, definition: def, locked_at: new Date().toISOString() }),
    });
  }
}

const en = (t: unknown): string | null => (typeof t === 'string' ? t : t && typeof t === 'object' && 'en' in t ? String((t as { en: string }).en) : null);

/** The public catalogue row of a case (no truth). */
export function caseRow(def: CaseDefinition) {
  return {
    id: def.id, title: en(def.meta.title), case_number: def.meta.caseNumber, category: en(def.meta.category),
    difficulty: def.meta.difficulty, tier: def.meta.tier, published: true, current_version: def.version,
    updated_at: new Date().toISOString(),
  };
}
