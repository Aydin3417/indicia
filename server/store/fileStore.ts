// SERVER-ONLY. Local development store: JSON files under .data/ (gitignored). Node only, one process.
// Honours the same optimistic-concurrency contract as the Supabase store: a save names the rev it read and fails with
// RevConflict when the file moved on (checked and written under a per-file lock, so it is atomic within the process).
import { promises as fs } from 'node:fs';
import path from 'node:path';
import {
  KeyedMutex, MemoryRateLimiter, RevConflict, summarize,
  type DailyPlay, type Presence, type ProfileRecord, type PulseInfo, type SessionRecord, type SessionSummary, type Store,
} from './store.ts';
import type { Usage } from '../ai/gateway.ts';
import type { CaseDefinition } from '../engine/types.ts';
import { freezeEdition } from './editions.ts';

const safe = (id: string) => id.replace(/[^a-zA-Z0-9_-]/g, '_');

export class FileStore implements Store {
  constructor(private root: string) {}

  /** per-file critical sections (read-modify-write never interleaves) */
  private locks = new KeyedMutex();
  private limiter = new MemoryRateLimiter();

  private async read<T>(file: string): Promise<T | null> {
    try {
      return JSON.parse(await fs.readFile(path.join(this.root, file), 'utf8')) as T;
    } catch {
      return null;
    }
  }

  private async write(file: string, data: unknown) {
    const full = path.join(this.root, file);
    await fs.mkdir(path.dirname(full), { recursive: true });
    // L3: a unique tmp name per write, so two writes of one file never share a tmp file
    const tmp = `${full}.${process.pid}.${Math.random().toString(36).slice(2, 10)}.tmp`;
    await fs.writeFile(tmp, JSON.stringify(data));
    // W30: on Windows a reader holding `full` open makes rename fail with EPERM/EBUSY for a moment; retry briefly
    for (let attempt = 0; ; attempt++) {
      try {
        await fs.rename(tmp, full);
        return;
      } catch (e) {
        const code = (e as NodeJS.ErrnoException).code;
        if (attempt >= 5 || (code !== 'EPERM' && code !== 'EBUSY' && code !== 'EACCES')) {
          await fs.rm(tmp, { force: true }).catch(() => undefined);
          throw e;
        }
        await new Promise((r) => setTimeout(r, 15 * (attempt + 1)));
      }
    }
  }

  private async remove(file: string) {
    await fs.rm(path.join(this.root, file), { force: true, recursive: true });
  }

  private update<T>(file: string, fn: (cur: T | null) => T | Promise<T>): Promise<T> {
    return this.locks.run(file, async () => {
      const next = await fn(await this.read<T>(file));
      await this.write(file, next);
      return next;
    });
  }

  async getSession(id: string) {
    const rec = await this.read<SessionRecord>(`sessions/${safe(id)}.json`);
    if (rec) rec.rev ??= 0;
    return rec;
  }

  async saveSession(rec: SessionRecord) {
    const file = `sessions/${safe(rec.id)}.json`;
    const expected = rec.rev ?? 0;
    await this.locks.run(file, async () => {
      const cur = await this.read<SessionRecord>(file);
      // a new record (expected 0) must not exist yet; legacy files without rev count as rev 0
      if (cur ? (cur.rev ?? 0) !== expected : expected !== 0) throw new RevConflict(rec.id, expected);
      await this.write(file, { ...rec, rev: expected + 1 });
    });
    rec.rev = expected + 1;
    await this.linkMember(rec.userId, rec.id);
  }

  async deleteSession(id: string) {
    const rec = await this.read<SessionRecord>(`sessions/${safe(id)}.json`);
    for (const m of new Set([...(rec?.members ?? []), ...(rec ? [rec.userId] : [])])) await this.unlinkMember(m, id);
    if (rec?.state.roomCode) await this.remove(`rooms/${safe(rec.state.roomCode)}.json`);
    await this.remove(`sessions/${safe(id)}.json`);
    this.seen.delete(id);
  }

  async findRoom(code: string) {
    return this.read<string>(`rooms/${safe(code)}.json`);
  }

  async claimRoom(code: string, sessionId: string) {
    const file = `rooms/${safe(code)}.json`;
    return this.locks.run(file, async () => {
      if (await this.read<string>(file)) return false;
      await this.write(file, sessionId);
      return true;
    });
  }

  async linkMember(userId: string, sessionId: string) {
    await this.update<string[]>(`users/${safe(userId)}/sessions.json`, (idx) => {
      const list = idx ?? [];
      return list.includes(sessionId) ? list : [...list, sessionId];
    });
  }

  async unlinkMember(userId: string, sessionId: string) {
    await this.update<string[]>(`users/${safe(userId)}/sessions.json`, (idx) => (idx ?? []).filter((x) => x !== sessionId));
  }

  // presence is ephemeral: memory is enough for the single-process dev server
  private seen = new Map<string, Record<string, Presence>>();

  async touch(sessionId: string, userId: string, seenSeq?: number) {
    const m = this.seen.get(sessionId) ?? {};
    const prev = m[userId];
    m[userId] = { at: Date.now(), seen: Math.max(prev?.seen ?? 0, seenSeq ?? 0) };
    this.seen.set(sessionId, m);
  }

  async presence(sessionId: string) {
    return Object.fromEntries(Object.entries(this.seen.get(sessionId) ?? {}).map(([k, v]) => [k, v.at]));
  }

  async presenceRows(sessionId: string) {
    return { ...(this.seen.get(sessionId) ?? {}) };
  }

  async pulseInfo(sessionId: string): Promise<PulseInfo | null> {
    const rec = await this.getSession(sessionId);
    if (!rec) return null;
    return { version: rec.state.version ?? 1, status: rec.state.status, members: rec.members ?? [rec.userId], presence: await this.presence(sessionId) };
  }

  async listSessions(userId: string) {
    const idx = (await this.read<string[]>(`users/${safe(userId)}/sessions.json`)) ?? [];
    const out: SessionRecord[] = [];
    for (const id of idx) {
      const s = await this.getSession(id);
      if (s) out.push(s);
    }
    return out;
  }

  async listSummaries(userId: string): Promise<SessionSummary[]> {
    return (await this.listSessions(userId)).map(summarize);
  }

  getProfile(userId: string) {
    return this.read<ProfileRecord>(`users/${safe(userId)}/profile.json`);
  }

  saveProfile(p: ProfileRecord) {
    return this.locks.run(`users/${safe(p.userId)}/profile.json`, () => this.write(`users/${safe(p.userId)}/profile.json`, p));
  }

  async deleteUserData(userId: string) {
    await this.remove(`users/${safe(userId)}`);
    for (const m of this.seen.values()) delete m[userId];
  }

  async logUsage(userId: string, sessionId: string | null, u: Usage) {
    const line = JSON.stringify({ at: new Date().toISOString(), userId, sessionId, ...u }) + '\n';
    await fs.mkdir(path.join(this.root, 'users', safe(userId)), { recursive: true });
    await fs.appendFile(path.join(this.root, 'ai_usage.log'), line);
    if (u.costUsd > 0) {
      const day = new Date().toISOString().slice(0, 10);
      await this.update<number>(`users/${safe(userId)}/cost-${day}.json`, (cur) => (cur ?? 0) + u.costUsd);
    }
  }

  async costToday(userId: string, day: string) {
    return (await this.read<number>(`users/${safe(userId)}/cost-${day}.json`)) ?? 0;
  }

  async countQuestions(userId: string, day: string) {
    return (await this.read<number>(`users/${safe(userId)}/q-${day}.json`)) ?? 0;
  }

  incrementQuestions(userId: string, day: string, by = 1) {
    return this.update<number>(`users/${safe(userId)}/q-${day}.json`, (cur) => Math.max(0, (cur ?? 0) + by));
  }

  async consumeQuestion(userId: string, day: string, limit: number) {
    let allowed = false;
    const count = await this.update<number>(`users/${safe(userId)}/q-${day}.json`, (cur) => {
      const n = cur ?? 0;
      allowed = n < limit;
      return allowed ? n + 1 : n;
    });
    return { allowed, count };
  }

  async rateHit(key: string, limit: number, windowMs: number) {
    return this.limiter.hit(key, limit, windowMs);
  }

  async getEdition(caseId: string, hash: string) {
    const def = await this.read<CaseDefinition>(`editions/${safe(caseId)}/${safe(hash)}.json`);
    return def ? freezeEdition(def) : null;
  }

  async hasEdition(caseId: string, hash: string) {
    try {
      await fs.access(path.join(this.root, `editions/${safe(caseId)}/${safe(hash)}.json`));
      return true;
    } catch {
      return false;
    }
  }

  // ── wave 11: daily cold case. users/<id>/daily/<day>.json — inside the player's folder, so deleteUserData erases it.

  async getDailyPlay(userId: string, day: string) {
    const p = await this.read<DailyPlay>(`users/${safe(userId)}/daily/${safe(day)}.json`);
    if (p) p.rev ??= 0;
    return p;
  }

  async saveDailyPlay(play: DailyPlay) {
    const file = `users/${safe(play.userId)}/daily/${safe(play.day)}.json`;
    const expected = play.rev ?? 0;
    await this.locks.run(file, async () => {
      const cur = await this.read<DailyPlay>(file);
      if (cur ? (cur.rev ?? 0) !== expected : expected !== 0) throw new RevConflict(`daily:${play.userId}:${play.day}`, expected);
      await this.write(file, { ...play, rev: expected + 1 });
    });
    play.rev = expected + 1;
  }

  async listDailyPlays(userId: string, limit: number) {
    let names: string[];
    try {
      names = await fs.readdir(path.join(this.root, 'users', safe(userId), 'daily'));
    } catch {
      return [];
    }
    const days = names.filter((n) => /^\d{4}-\d{2}-\d{2}\.json$/.test(n)).map((n) => n.slice(0, 10)).sort().reverse().slice(0, Math.max(0, limit));
    const out: DailyPlay[] = [];
    for (const d of days) {
      const p = await this.getDailyPlay(userId, d);
      if (p) out.push(p);
    }
    return out;
  }

  async putEdition(def: CaseDefinition, hash: string) {
    const file = `editions/${safe(def.id)}/${safe(hash)}.json`;
    await this.locks.run(file, async () => {
      if (!(await this.hasEdition(def.id, hash))) await this.write(file, def);
    });
  }
}
