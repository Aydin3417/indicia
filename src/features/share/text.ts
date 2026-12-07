// Wave 19, stream S: every word a share card or share message prints. Pure (no React, no storage), so node:test
// can run it over every case (server/engine/share-spoiler.test.ts).
//
// Spoiler rule, enforced by the input types: the builders never receive a suspect's name, the accused, the culprit,
// the verdict title/detail (those name people), the answer line or the explanation. Only the case's public title and
// file number, counts, stars, days, the rank and the link go in.
import type { Locale, OffenceKind } from '../../../shared/api';
import { strings } from './strings';

type Vars = Record<string, string | number>;
export type ShareT = (key: string, vars?: Vars) => string;

/** A translator over share.* only, with the app's `_one` plural rule ({n} === 1). */
export function shareT(locale: Locale): ShareT {
  const table = strings[locale] as Record<string, string>;
  const fallback = strings.en as Record<string, string>;
  return (key, vars) => {
    const one = vars && vars.n === 1 ? `${key}_one` : undefined;
    const raw = (one && (table[one] ?? fallback[one])) || table[key] || fallback[key] || key;
    return raw.replace(/\{(\w+)\}/g, (m, k: string) => (vars && vars[k] !== undefined ? String(vars[k]) : m));
  };
}

/** What a card prints for the link: no scheme ("indicia.example/daily"). The text share keeps the full URL. */
export const printable = (url: string) => url.replace(/^https?:\/\//, '');

const upper = (s: string, locale: Locale) => s.toLocaleUpperCase(locale === 'tr' ? 'tr-TR' : locale === 'de' ? 'de-DE' : 'en-GB');

/** "9 h 40 min" / "9 sa 40 dk" — game minutes spent on the case. */
export function clockSpent(minutes: number, locale: Locale): string {
  const m = Math.max(0, Math.round(minutes));
  const h = Math.floor(m / 60);
  const r = m % 60;
  const [H, M] = locale === 'tr' ? ['sa', 'dk'] : locale === 'de' ? ['Std.', 'Min.'] : ['h', 'min'];
  if (h === 0) return `${r} ${M}`;
  return r ? `${h} ${H} ${r} ${M}` : `${h} ${H}`;
}

/** "2 min" / "2 dk": whole minutes, at least 1 (same rule as the server's daily line). */
export function minutesShort(seconds: number, locale: Locale): string {
  const m = Math.max(1, Math.round(seconds / 60));
  const n = m > 99 ? '99+' : String(m);
  return locale === 'tr' ? `${n} dk` : locale === 'de' ? `${n} Min.` : `${n} min`;
}

// ─────────────────────────────────────────────────────────── verdict

export type VerdictOutcome = 'confession' | 'charged' | 'weak' | 'wrongful';

export interface VerdictShareInput {
  locale: Locale;
  caseId: string;
  /** the case's public title (catalogue) */
  title: string;
  /** "HCID 13-0314" */
  caseNumber: string;
  offence: OffenceKind;
  outcome: VerdictOutcome;
  culpritCorrect: boolean;
  stars: { truth: boolean; proof: boolean; clock: boolean };
  /** the day the case was closed on, and the case's days */
  day: number;
  days: number;
  /** game minutes spent */
  elapsed: number;
  /** the player's rank name, when the profile could be read */
  rank?: string;
  /** the full link a friend opens */
  link: string;
}

export interface VerdictCard {
  kind: 'verdict';
  locale: Locale;
  caseId: string;
  brand: string;
  eyebrow: string;
  fileNo: string;
  title: string;
  line: string;
  starsOn: [boolean, boolean, boolean];
  starCount: number;
  starsLabel: string;
  stats: { k: string; v: string }[];
  invite: string;
  link: string;
  noSpoilers: string;
}

const starCountOf = (s: VerdictShareInput['stars']) => Number(s.truth) + Number(s.proof) + Number(s.clock);

/** "Named the killer on day 2" — no name, no answer. */
export function verdictLine(i: VerdictShareInput): string {
  const t = shareT(i.locale);
  const who = t(`share.who.${i.offence}`);
  const outcome: VerdictOutcome = i.culpritCorrect ? (i.outcome === 'wrongful' ? 'charged' : i.outcome) : 'wrongful';
  return t(`share.line.${outcome}`, { d: i.day, who });
}

/** "★★☆" */
export const starGlyphs = (s: VerdictShareInput['stars']) => [s.truth, s.proof, s.clock].map((on) => (on ? '★' : '☆')).join('');

export function verdictCard(i: VerdictShareInput): VerdictCard {
  const t = shareT(i.locale);
  const n = starCountOf(i.stars);
  const stats = [
    { k: t('share.card.days'), v: `${i.day}/${i.days}` },
    { k: t('share.card.clock'), v: clockSpent(i.elapsed, i.locale) },
  ];
  if (i.rank) stats.push({ k: t('share.card.rank'), v: i.rank });
  return {
    kind: 'verdict',
    locale: i.locale,
    caseId: i.caseId,
    brand: 'INDICIA',
    eyebrow: upper(t('share.card.closed'), i.locale),
    fileNo: i.caseNumber,
    title: i.title,
    line: verdictLine(i),
    starsOn: [i.stars.truth, i.stars.proof, i.stars.clock],
    starCount: n,
    starsLabel: t('share.card.stars', { n }),
    stats,
    invite: t(i.culpritCorrect ? 'share.card.invite' : 'share.card.inviteWrong'),
    link: printable(i.link),
    noSpoilers: t('share.card.noSpoilers'),
  };
}

/** The chat-app version: three lines, the link last. */
export function verdictText(i: VerdictShareInput): string {
  const t = shareT(i.locale);
  return t('share.textVerdict', {
    title: i.title,
    line: verdictLine(i),
    stars: `${starGlyphs(i.stars)} ${starCountOf(i.stars)}/3`,
    invite: t(i.culpritCorrect ? 'share.card.invite' : 'share.card.inviteWrong'),
    link: i.link,
  });
}

// ─────────────────────────────────────────────────────────── daily cold case

export interface DailyShareInput {
  locale: Locale;
  /** public number: "Indicia #41" */
  number: number;
  solved: boolean;
  /** each pick in order: true = the right one */
  picks: boolean[];
  maxAttempts: number;
  /** the second step: undefined when the case has none (or it was not reached) */
  proof?: boolean;
  seconds?: number;
  streak: number;
  link: string;
}

export type DailyCell = 'hit' | 'miss' | 'empty' | 'fail';

export interface DailyCard {
  kind: 'daily';
  locale: Locale;
  brand: string;
  eyebrow: string;
  number: string;
  status: string;
  solved: boolean;
  cells: DailyCell[];
  proof?: boolean;
  stats: { k: string; v: string }[];
  streak: number;
  invite: string;
  inviteSub: string;
  link: string;
}

/** The tries as cells: wrong picks, then the right one, then unused slots; a failed day ends on a red cell. */
export function dailyCells(i: Pick<DailyShareInput, 'picks' | 'maxAttempts' | 'solved'>): DailyCell[] {
  const cells: DailyCell[] = i.picks.map((ok) => (ok ? 'hit' : 'miss'));
  if (!i.solved && cells.length) cells[cells.length - 1] = 'fail';
  while (cells.length < i.maxAttempts) cells.push('empty');
  return cells;
}

export function dailyCard(i: DailyShareInput): DailyCard {
  const t = shareT(i.locale);
  const stats: { k: string; v: string }[] = [
    { k: t('share.daily.tries'), v: `${i.picks.length}/${i.maxAttempts}` },
  ];
  if (i.seconds !== undefined) stats.push({ k: t('share.daily.time'), v: minutesShort(i.seconds, i.locale) });
  if (i.streak > 0 && i.solved) stats.push({ k: t('share.daily.streak'), v: t('share.daily.streakDays', { n: i.streak }) });
  return {
    kind: 'daily',
    locale: i.locale,
    brand: 'INDICIA',
    eyebrow: upper(t('share.daily.eyebrow'), i.locale),
    number: `#${i.number}`,
    status: upper(t(i.solved ? 'share.daily.solved' : 'share.daily.failed'), i.locale),
    solved: i.solved,
    cells: dailyCells(i),
    proof: i.proof,
    stats,
    streak: i.solved ? i.streak : 0,
    invite: t('share.daily.invite'),
    inviteSub: t('share.daily.inviteSub'),
    link: printable(i.link),
  };
}

/** The server's one-liner (`Indicia #41 🔎🟩⭐ · 2 dk · 🔥5`) plus the link, for chat apps. */
export function dailyText(serverLine: string, link: string): string {
  return `${serverLine}\n${link}`;
}

/** Every string a card prints (for tests and for the accessibility label). */
export function cardStrings(card: VerdictCard | DailyCard): string[] {
  const base = [card.brand, card.eyebrow, card.invite, card.link, ...card.stats.flatMap((s) => [s.k, s.v])];
  if (card.kind === 'verdict') return [...base, card.fileNo, card.title, card.line, card.starsLabel, card.noSpoilers];
  return [...base, card.number, card.status, card.inviteSub];
}
