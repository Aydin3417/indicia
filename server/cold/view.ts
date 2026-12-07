// SERVER-ONLY. The projection of a cold case for the client: one language, and no truth until it is earned.
//   unopened / open → the case without answer, explanation or the second step's options (they would hint).
//   proving         → + the item found and the second step's question and options.
//   solved / failed → + the answer, the right option, the explanation and the share line.
import type { DailyDocKind, DailyPlayView, DailyStreak, DailyView, DailyWeekDay, Locale } from '../../shared/api.ts';
import type { DailyPlay } from '../store/store.ts';
import { MAX_ATTEMPTS, isClosed, misses, playSeconds, shareText } from './judge.ts';
import type { Bi, ColdCase } from './types.ts';
import { shiftDay } from './calendar.ts';

const tx = (b: Bi, locale: Locale) => (locale === 'tr' ? b.tr || b.en : locale === 'de' ? b.de || b.en : b.en);

const KIND_LABEL: Record<DailyDocKind, Bi> = {
  log: { en: 'Log', tr: 'Kayıt defteri' },
  receipt: { en: 'Receipt', tr: 'Fiş' },
  statement: { en: 'Statement', tr: 'İfade' },
  timetable: { en: 'Timetable', tr: 'Tarife' },
  letter: { en: 'Letter', tr: 'Mektup' },
  report: { en: 'Report', tr: 'Rapor' },
  ticket: { en: 'Ticket', tr: 'Bilet' },
  notice: { en: 'Notice', tr: 'Duyuru' },
};

export function playView(p: DailyPlay | null, c: ColdCase, streak: DailyStreak, locale: Locale): DailyPlayView {
  if (!p) return { status: 'unopened', picks: [], attemptsLeft: MAX_ATTEMPTS };
  const closed = isClosed(p, c);
  const status = p.failed ? 'failed' : p.solved ? (closed ? 'solved' : 'proving') : 'open';
  const out: DailyPlayView = {
    status,
    picks: p.picks.map((id) => ({ id, ok: id === c.answer })),
    attemptsLeft: p.solved ? 0 : Math.max(0, MAX_ATTEMPTS - misses(p, c)),
  };
  if (p.solved || p.failed) {
    out.answerId = c.answer;
    if (c.proof) {
      out.proof = {
        question: tx(c.proof.question, locale),
        options: c.proof.options.map((o) => ({ id: o.id, text: tx(o.text, locale) })),
        ...(p.proof !== undefined ? { chosen: p.proof } : {}),
        ...(closed ? { correct: c.proof.answer } : {}),
      };
    }
  }
  if (closed) {
    out.explanation = tx(c.explanation, locale);
    out.seconds = playSeconds(p);
    out.share = shareText(p, c, streak.current, locale);
  }
  return out;
}

export function caseView(c: ColdCase, locale: Locale): DailyView['case'] {
  return {
    title: tx(c.title, locale),
    premise: tx(c.premise, locale),
    document: {
      kind: c.document.kind,
      kindLabel: tx(KIND_LABEL[c.document.kind], locale),
      title: tx(c.document.title, locale),
      lines: c.document.lines.map((l) => ({ id: l.id, text: tx(l.text, locale) })),
    },
    suspect: { name: c.suspect.name, role: tx(c.suspect.role, locale), claim: tx(c.suspect.claim, locale) },
    records: c.records.map((r) => ({ id: r.id, label: tx(r.label, locale), text: tx(r.text, locale) })),
    hasProof: !!c.proof,
  };
}

export function historyView(plays: DailyPlay[], limit = 7): DailyView['history'] {
  return plays.slice(0, limit).map((p) => ({
    day: p.day, number: p.number, status: p.solved ? 'solved' : p.failed ? 'failed' : 'open', attempts: p.picks.length,
  }));
}

/** W25-D: the seven days ending today, oldest first. Days before the player's first case are `before`, not missed. */
export function weekView(plays: DailyPlay[], today: string, covered: string[], numberOf: (day: string) => number): DailyWeekDay[] {
  const byDay = new Map(plays.map((p) => [p.day, p]));
  const off = new Set(covered);
  const first = plays.reduce<string | undefined>((m, p) => (m === undefined || p.day < m ? p.day : m), undefined);
  return Array.from({ length: 7 }, (_, i) => {
    const day = shiftDay(today, i - 6);
    const p = byDay.get(day);
    const status: DailyWeekDay['status'] = p?.solved ? 'solved' : p?.failed ? 'failed' : p ? (day === today ? 'open' : 'missed') : day === today ? 'today' : first === undefined || day < first ? 'before' : 'missed';
    return { day, number: p?.number ?? numberOf(day), status, ...(off.has(day) ? { covered: true } : {}) };
  });
}

/** W25-D: tomorrow's file — its title and the kind of paper, nothing a player could solve from. */
export function tomorrowView(number: number, c: ColdCase, locale: Locale): DailyView['tomorrow'] {
  return { number, title: tx(c.title, locale), kindLabel: tx(KIND_LABEL[c.document.kind], locale) };
}
