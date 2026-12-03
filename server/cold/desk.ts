// SERVER-ONLY. The daily cold case desk: today's case, the player's play, judging and streaks, over the Store.
// GameService owns one and maps ColdError to its own ServiceError (server/service.ts). A read never writes: the play
// row is created by POST /v2/daily/start (or by the first answer), never by GET /v2/daily.
import type { DailyResponse, DailyView, Locale } from '../../shared/api.ts';
import { KeyedMutex, isRevConflict, type DailyPlay, type Store } from '../store/store.ts';
import { COLD_EPOCH, caseIndex, coldDay, coldNumber, msToNextDay, shiftDay } from './calendar.ts';
import { COLD_CASES } from './cases/index.ts';
import { JudgeError, MAX_ATTEMPTS, applyPick, applyProof, isClosed, misses, newPlay, playSeconds, streakOf, type Outcome } from './judge.ts';
import { caseView, historyView, playView, tomorrowView, weekView } from './view.ts';
import type { ColdCase } from './types.ts';

/** How many past plays are read for the streak (a year and a bit). */
const HISTORY_LIMIT = 400;
const SAVE_RETRIES = 4;

export class ColdError extends Error {
  constructor(message: string, public code: 'bad_request' | 'conflict', public reason?: 'already' | 'phase') {
    super(message);
    this.name = 'ColdError';
  }
}

export interface ColdDeps {
  store: Store;
  /** analytics through the service (respects the opt-out) */
  emit: (userId: string, event: string, props: Record<string, string | number | boolean>) => Promise<void>;
  now?: () => number;
  epoch?: string;
  cases?: readonly ColdCase[];
}

export interface AnswerBody {
  day: string;
  pickId?: string;
  proofId?: string;
}

export class ColdDesk {
  private mutex = new KeyedMutex();
  private now: () => number;
  private epoch: string;
  private cases: readonly ColdCase[];

  constructor(private deps: ColdDeps) {
    this.now = deps.now ?? Date.now;
    this.epoch = deps.epoch ?? COLD_EPOCH;
    this.cases = deps.cases ?? COLD_CASES;
  }

  /** The case on the desk for a calendar day. */
  caseFor(day: string): { number: number; case: ColdCase } {
    const number = coldNumber(day, this.epoch);
    return { number, case: this.cases[caseIndex(number, this.cases.length)] };
  }

  /** The case a stored play was opened on (it keeps its case even if the rotation changes later). */
  private caseOf(play: DailyPlay): ColdCase {
    return this.cases.find((c) => c.id === play.caseId) ?? this.caseFor(play.day).case;
  }

  private async build(userId: string, day: string, play: DailyPlay | null, locale: Locale, now: number): Promise<DailyView> {
    const plays = await this.deps.store.listDailyPlays(userId, HISTORY_LIMIT);
    // the play just written may not be in the list yet on a lagging replica: put it in
    const merged = play ? [play, ...plays.filter((p) => p.day !== play.day)].sort((a, b) => (a.day < b.day ? 1 : -1)) : plays;
    const today = coldDay(now);
    const streak = streakOf(merged, today);
    const { number, case: c } = play ? { number: play.number, case: this.caseOf(play) } : this.caseFor(day);
    const next = this.caseFor(shiftDay(today, 1));
    return {
      day,
      number,
      maxAttempts: MAX_ATTEMPTS,
      msToNext: msToNextDay(now),
      case: caseView(c, locale),
      play: playView(play, c, streak, locale),
      streak,
      history: historyView(merged),
      week: weekView(merged, today, streak.covered, (d) => coldNumber(d, this.epoch)),
      tomorrow: tomorrowView(next.number, next.case, locale),
    };
  }

  /** GET /v2/daily — today's case and this player's play. Reads only. */
  async view(userId: string, locale: Locale): Promise<DailyView> {
    const now = this.now();
    const day = coldDay(now);
    const play = await this.deps.store.getDailyPlay(userId, day);
    return this.build(userId, day, play, locale, now);
  }

  /** Read-modify-write of one play: serialised per player in-process, re-run on a lost race across instances. */
  private mutate<T>(userId: string, day: string, fn: () => Promise<T>): Promise<T> {
    return this.mutex.run(`daily:${userId}:${day}`, async () => {
      for (let attempt = 0; ; attempt++) {
        try {
          return await fn();
        } catch (e) {
          if (!isRevConflict(e) || attempt >= SAVE_RETRIES) throw e;
          await new Promise((r) => setTimeout(r, 10 + Math.random() * 30 * (attempt + 1)));
        }
      }
    });
  }

  /** POST /v2/daily/start — the player opened today's file: start the clock (idempotent). */
  async start(userId: string, locale: Locale): Promise<DailyResponse> {
    const now = this.now();
    const day = coldDay(now);
    let created = false;
    const play = await this.mutate(userId, day, async () => {
      const cur = await this.deps.store.getDailyPlay(userId, day);
      if (cur) return cur;
      const { number, case: c } = this.caseFor(day);
      const p = newPlay(userId, day, number, c.id, now);
      await this.deps.store.saveDailyPlay(p);
      created = true;
      return p;
    });
    if (created) await this.deps.emit(userId, 'daily_open', { number: play.number, case: play.caseId });
    return { view: await this.build(userId, day, play, locale, now), event: { kind: 'started' } };
  }

  /**
   * POST /v2/daily/answer — a pick (`pickId`) or the second step (`proofId`). `day` is the day the client was shown:
   * today, or yesterday when that play was opened and is still going (a case started at 23:58 can be finished).
   */
  async answer(userId: string, locale: Locale, body: AnswerBody): Promise<DailyResponse> {
    if ((body.pickId === undefined) === (body.proofId === undefined)) throw new ColdError('Send a pick or an answer.', 'bad_request');
    const now = this.now();
    const today = coldDay(now);
    const day = body.day;
    if (day !== today && day !== shiftDay(today, -1)) throw new ColdError('That cold case is closed. Today’s is waiting.', 'conflict', 'phase');

    let outcome = 'wrong' as Outcome;
    const play = await this.mutate(userId, day, async () => {
      let p = await this.deps.store.getDailyPlay(userId, day);
      if (!p) {
        if (day !== today) throw new ColdError('That cold case is closed. Today’s is waiting.', 'conflict', 'phase');
        const { number, case: c } = this.caseFor(day);
        p = newPlay(userId, day, number, c.id, now);
      }
      const c = this.caseOf(p);
      if (day !== today && isClosed(p, c)) throw new ColdError('That cold case is closed. Today’s is waiting.', 'conflict', 'phase');
      try {
        outcome = body.pickId !== undefined ? applyPick(p, c, body.pickId, now) : applyProof(p, c, body.proofId!, now);
      } catch (e) {
        if (e instanceof JudgeError) {
          throw e.why === 'already' ? new ColdError(e.message, 'conflict', 'already') : new ColdError(e.message, 'bad_request', e.why === 'order' ? 'phase' : undefined);
        }
        throw e;
      }
      await this.deps.store.saveDailyPlay(p);
      return p;
    });

    const view = await this.build(userId, day, play, locale, now);
    const c = this.caseOf(play);
    if (isClosed(play, c) && (outcome === 'right' || outcome === 'proved' || outcome === 'disproved')) {
      await this.deps.emit(userId, 'daily_solved', {
        number: play.number, case: play.caseId, attempts: play.picks.length, misses: misses(play, c),
        proved: !!c.proof && play.proof === c.proof.answer, seconds: playSeconds(play) ?? 0, streak: view.streak.current,
      });
    } else if (outcome === 'failed') {
      await this.deps.emit(userId, 'daily_failed', { number: play.number, case: play.caseId, seconds: playSeconds(play) ?? 0 });
    }
    return { view, event: { kind: outcome } };
  }
}
