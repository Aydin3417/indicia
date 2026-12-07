// SERVER-ONLY. W22-M: the detective's career at Hallstedt CID.
//
// Everything here is derived, never stored (like cold-case streaks): the per-run facts ride in the session summary
// (`careerFacts`, written by `summarize` on every save), and the service record and commendations are rebuilt from
// the summaries and daily plays whenever the profile is read. So old saves keep working, an account deletion takes
// it all with it, and a commendation can never be granted by a client.
//
// Commendations are spoiler-free: names and descriptions never mention a suspect, a clue or an answer.
import type { CaseRecordView, Career, CommendationGroup, CommendationView, Locale, StarKey, VerdictOutcome } from '../shared/api.ts';
import type { SessionState } from './engine/state.ts';
import type { CaseDefinition } from './engine/types.ts';
import { clockLabel, hm, proofNeeds } from './engine/v2/state.ts';
import type { CaseV2 } from './engine/types.ts';
import type { DailyPlay, SessionSummary } from './store/store.ts';
import { streakWalk } from './cold/judge.ts';

/** What one closed run did (kept in the session summary). */
export interface SessionCareer {
  outcome: VerdictOutcome;
  flags: Record<StarKey, boolean>;
  /** the case day the verdict came on (1-based) */
  day: number;
  /** claims broken or caught in a lie */
  lies: number;
  /** deductions confirmed / wrong filings over the run */
  confirmed: number;
  wrong: number;
  hints: number;
  /** every confrontation round won at the first answer */
  firstTryAll: boolean;
  /** charges the prosecutor threw out */
  thrownOut: number;
  /** players who acted only in Detective assist for the whole run (absent on runs started before W22-M) */
  detective?: string[];
  /** W37-A (A7): the Reconstruction's clue beats held, and lies uncovered, out of the case's totals (absent before W37) */
  clues?: { found: number; total: number };
  liesOf?: { found: number; total: number };
}

/** The facts of a closed v2 run, or undefined while it is open. Pure; reads the state only. */
export function careerFacts(st: SessionState): SessionCareer | undefined {
  const s = st.v2;
  const f = s?.finale;
  if (!s || st.status !== 'closed' || !f || f.status !== 'done' || !f.outcome || !f.stars) return undefined;
  // W37-A (A8): a rewound run that closed worse than the close it replaced keeps the better one in the career
  const prior = s.rewound?.prior;
  if (prior?.career && priorWins(st)) return prior.career;
  const claims = Object.values(s.claims ?? {});
  const deds = Object.values(s.deductions ?? {});
  const confirmed = deds.filter((d) => d.confirmed).length;
  const detective = Object.entries(s.assistRun ?? {}).filter(([, l]) => l === 'detective').map(([id]) => id);
  return {
    outcome: f.outcome,
    flags: { truth: !!f.stars.truth, proof: !!f.stars.proof, clock: !!f.stars.clock },
    day: s.day,
    lies: claims.filter((c) => c.broken || c.caught).length,
    confirmed,
    wrong: Math.max(0, deds.reduce((n, d) => n + d.attempts, 0) - confirmed),
    hints: st.hintsUsed?.length ?? 0,
    firstTryAll: f.culprit && f.rounds.length > 0 && f.rounds.every((r) => r.firstTry),
    thrownOut: s.thrownOut?.length ?? 0,
    ...(s.assistRun ? { detective } : {}),
    ...(f.tally ? { clues: { ...f.tally.clues }, liesOf: { ...f.tally.lies } } : {}),
  };
}

const starCount = (x: { truth: boolean; proof: boolean; clock: boolean }) => Number(x.truth) + Number(x.proof) + Number(x.clock);

/**
 * W37-A (A8): after a rewind and a second close, whether the first close (`v2.rewound.prior`) was the better one (more
 * stars, then the stronger outcome). The career and the session summary keep the better; the verdict screen shows the
 * run as it ended.
 */
export function priorWins(st: SessionState): boolean {
  const f = st.v2?.finale;
  const p = st.v2?.rewound?.prior;
  if (!p || st.status !== 'closed' || !f?.stars || !f.outcome) return false;
  const a = starCount(p.stars);
  const b = starCount(f.stars);
  return a > b || (a === b && ORDER[p.outcome] > ORDER[f.outcome]);
}

/** Record which assist level a player acted under (called after every accepted action except the assist switch). */
export function markAssistRun(s: NonNullable<SessionState['v2']>, playerId: string): void {
  const level = s.assist?.[playerId] ?? 'guided';
  const run = (s.assistRun ??= {});
  if (level === 'guided') run[playerId] = 'guided';
  else run[playerId] ??= 'detective';
}

// ───────────────────────────────────────────────────────────── commendations

type L = { en: string; tr: string; de?: string };
interface Def {
  id: string;
  group: CommendationGroup;
  name: L;
  desc: L;
}

const STR = {
  sealedName: { en: 'Sealed commendation', tr: 'Mühürlü nişan', de: 'Versiegelte Belobigung' },
  sealedDesc: { en: '{case}: the file holds one more honour for a detective who leaves nothing on the table.', tr: '{case}: dosyada, masada hiçbir şey bırakmayan bir komiser için bir nişan daha var.', de: '{case}: Die Akte hält noch eine Ehrung bereit – für alle, die nichts auf dem Tisch liegen lassen.' },
  secretName: { en: 'Clean File: {case}', tr: 'Temiz Dosya: {case}', de: 'Saubere Akte: {case}' },
  secretDesc: { en: 'A confession and all three stars, without a hint or a single wrong filing.', tr: 'İtiraf ve üç yıldızın üçü; tek ipucu, tek yanlış tespit olmadan.', de: 'Ein Geständnis und alle drei Sterne, ohne Hinweis und ohne eine einzige falsche Schlussfolgerung.' },
} satisfies Record<string, L>;

/** The ladder of commendations, in the order the dossier shows them. */
export const COMMENDATIONS: Def[] = [
  { id: 'first_close', group: 'case', name: { en: 'Signed and Filed', tr: 'İmzalandı, Dosyalandı', de: 'Unterschrieben und abgelegt' }, desc: { en: 'Close your first case with the right name.', tr: 'İlk dosyanı doğru isimle kapat.', de: 'Schließen Sie Ihren ersten Fall mit dem richtigen Namen.' } },
  { id: 'confession', group: 'case', name: { en: 'It All Came Out', tr: 'Her Şey Döküldü', de: 'Alles kam heraus' }, desc: { en: 'Get a full confession across the table.', tr: 'Masanın karşısından tam bir itiraf al.', de: 'Holen Sie sich ein volles Geständnis über den Tisch.' } },
  { id: 'three_stars', group: 'case', name: { en: 'Three Stars on the Jacket', tr: 'Kapakta Üç Yıldız', de: 'Drei Sterne auf dem Deckel' }, desc: { en: 'Earn Truth, Proof and Clock on one case.', tr: 'Tek dosyada Gerçek, Kanıt ve Saat yıldızlarını al.', de: 'Holen Sie Wahrheit, Beweis und Uhr in einem Fall.' } },
  { id: 'day_one', group: 'skill', name: { en: 'Before the Ink Dried', tr: 'Mürekkep Kurumadan', de: 'Bevor die Tinte trocken war' }, desc: { en: 'Close a case with a confession on its first day.', tr: 'Bir dosyayı ilk gününde itirafla kapat.', de: 'Schließen Sie einen Fall am ersten Tag mit einem Geständnis.' } },
  { id: 'detective_clean', group: 'skill', name: { en: 'By Your Own Lamp', tr: 'Kendi Lambanla', de: 'Beim eigenen Lampenlicht' }, desc: { en: 'Name the right person in Detective mode, start to finish, without a hint.', tr: 'Baştan sona Dedektif modunda, tek ipucu almadan doğru kişiyi göster.', de: 'Nennen Sie im Kommissar-Modus von Anfang bis Ende ohne Hinweis die richtige Person.' } },
  { id: 'five_lies', group: 'skill', name: { en: 'Five Lies on the Record', tr: 'Tutanakta Beş Yalan', de: 'Fünf Lügen im Protokoll' }, desc: { en: 'Catch five lies in one case.', tr: 'Tek dosyada beş yalan yakala.', de: 'Ertappen Sie in einem Fall fünf Lügen.' } },
  { id: 'clean_filings', group: 'skill', name: { en: 'Not One Wrong Filing', tr: 'Tek Yanlış Tespit Yok', de: 'Keine einzige Fehlablage' }, desc: { en: 'Confirm three or more deductions in a case without a wrong filing.', tr: 'Bir dosyada tek yanlış yapmadan en az üç tespit onaylat.', de: 'Bestätigen Sie in einem Fall drei oder mehr Schlussfolgerungen ohne Fehlablage.' } },
  { id: 'first_try_finale', group: 'skill', name: { en: 'No Second Question', tr: 'İkinci Soruya Gerek Yok', de: 'Keine zweite Frage' }, desc: { en: 'Win every round of a confrontation at the first answer.', tr: 'Bir yüzleşmenin her turunu ilk cevapta kazan.', de: 'Gewinnen Sie jede Runde einer Gegenüberstellung mit der ersten Antwort.' } },
  { id: 'comeback', group: 'skill', name: { en: 'Second Wind', tr: 'İkinci Nefes', de: 'Zweiter Atem' }, desc: { en: 'Get a confession after the prosecutor threw a charge out.', tr: 'Savcı bir suçlamayı geri çevirdikten sonra itiraf al.', de: 'Holen Sie ein Geständnis, nachdem die Staatsanwaltschaft eine Anklage abgewiesen hat.' } },
  { id: 'quiet', group: 'skill', name: { en: 'Few Words Needed', tr: 'Az Söz Yeter', de: 'Wenige Worte genügen' }, desc: { en: 'Get a confession without asking a single free question.', tr: 'Tek serbest soru sormadan itiraf al.', de: 'Holen Sie ein Geständnis, ohne eine einzige freie Frage zu stellen.' } },
  { id: 'partners', group: 'skill', name: { en: 'Partners', tr: 'Ortaklar', de: 'Partner' }, desc: { en: 'Close a case with the right name in a shared investigation.', tr: 'Ortak bir soruşturmada dosyayı doğru isimle kapat.', de: 'Schließen Sie einen Fall in einer gemeinsamen Ermittlung mit dem richtigen Namen.' } },
  { id: 'improved', group: 'skill', name: { en: 'Reopened, Rewritten', tr: 'Yeniden Açıldı', de: 'Neu aufgerollt' }, desc: { en: 'Reopen a closed case and beat your best stars on it.', tr: 'Kapanmış bir dosyayı yeniden aç ve en iyi yıldızını geç.', de: 'Rollen Sie einen geschlossenen Fall neu auf und übertreffen Sie Ihre besten Sterne darin.' } },
  { id: 'lies_25', group: 'career', name: { en: "Liar's Ledger", tr: 'Yalancılar Defteri', de: 'Das Lügenbuch' }, desc: { en: 'Put 25 lies on record over your career.', tr: 'Kariyerin boyunca 25 yalanı tutanağa geçir.', de: 'Bringen Sie im Lauf Ihrer Laufbahn 25 Lügen zu Protokoll.' } },
  { id: 'deductions_25', group: 'career', name: { en: 'Paper Trail', tr: 'Kâğıt İzi', de: 'Papierspur' }, desc: { en: 'Have 25 deductions confirmed over your career.', tr: 'Kariyerin boyunca 25 tespit onaylat.', de: 'Lassen Sie im Lauf Ihrer Laufbahn 25 Schlussfolgerungen bestätigen.' } },
  { id: 'cabinet', group: 'career', name: { en: 'The Whole Cabinet', tr: 'Bütün Dolap', de: 'Der ganze Aktenschrank' }, desc: { en: 'Close every case on file with the right name.', tr: 'Arşivdeki her dosyayı doğru isimle kapat.', de: 'Schließen Sie jeden Fall im Archiv mit dem richtigen Namen.' } },
  { id: 'cold_first', group: 'cold', name: { en: 'Cold Hands', tr: 'Soğuk Eller', de: 'Kalte Hände' }, desc: { en: 'Solve your first daily cold case.', tr: 'İlk günlük soğuk dosyanı çöz.', de: 'Lösen Sie Ihren ersten Altfall des Tages.' } },
  { id: 'cold_sharp', group: 'cold', name: { en: 'First Look', tr: 'İlk Bakışta', de: 'Auf den ersten Blick' }, desc: { en: 'Solve a cold case with your first pick.', tr: 'Bir soğuk dosyayı ilk seçiminle çöz.', de: 'Lösen Sie einen Altfall mit der ersten Wahl.' } },
  { id: 'cold_week', group: 'cold', name: { en: 'Perfect Cold-Case Week', tr: 'Kusursuz Soğuk Hafta', de: 'Die perfekte Altfall-Woche' }, desc: { en: 'Seven days in a row, each cold case solved with the first pick.', tr: 'Yedi gün üst üste, her soğuk dosya ilk seçimde çözüldü.', de: 'Sieben Tage in Folge, jeder Altfall mit der ersten Wahl gelöst.' } },
  { id: 'cold_14', group: 'cold', name: { en: 'Night Shift Regular', tr: 'Gece Vardiyası', de: 'Stammgast der Nachtschicht' }, desc: { en: 'Keep a cold-case streak for 14 days.', tr: 'Soğuk dosya serini 14 gün sürdür.', de: 'Halten Sie eine Altfall-Serie 14 Tage lang.' } },
];

/** Thresholds of the counted ones. */
const COUNT = { lies_25: 25, deductions_25: 25, cold_week: 7, cold_14: 14 } as const;

const ORDER: Record<VerdictOutcome, number> = { wrongful: 0, weak: 1, charged: 2, confession: 3 };
const fill = (s: string, vars: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k: string) => vars[k] ?? '');

export interface CareerInput {
  userId: string;
  locale: Locale;
  /** every session row the player can see (open ones too) */
  sessions: SessionSummary[];
  /** the player's daily cold-case plays (newest first is fine) */
  plays: DailyPlay[];
  /** today's cold-case day (streaks) */
  today: string;
  /** published cases, catalogue order */
  cases: CaseDefinition[];
  /** localised title of a case */
  title: (def: CaseDefinition) => string;
  /** the rank ladder (localised), passed through */
  ranks?: { name: string; stars: number }[];
}

/** The service record: per-case trophies, career totals and commendations. */
export function buildCareer(inp: CareerInput): Career {
  const { userId, locale } = inp;
  const say = (l: L) => l[locale] ?? l.en;
  const closed = inp.sessions.filter((s) => s.status === 'closed').sort((a, b) => a.updatedAt - b.updatedAt);
  const right = (s: SessionSummary) => s.culpritCorrect === true || (!!s.career && s.career.outcome !== 'wrongful');

  // ── per-case records (only cases the player has closed at least once)
  const records: CaseRecordView[] = [];
  for (const def of inp.cases) {
    const runs = closed.filter((s) => s.caseId === def.id);
    if (!runs.length) continue;
    const best = runs.reduce((b, s) => ((s.stars ?? 0) >= (b.stars ?? 0) ? s : b), runs[0]);
    const outcomes = runs.map((s) => s.career?.outcome).filter((o): o is VerdictOutcome => !!o);
    const days = runs.filter((s) => s.career && right(s)).map((s) => s.career!.day);
    const lies = runs.map((s) => s.career?.lies).filter((n): n is number => n !== undefined);
    // W23 (PLAYTEST_V11): a run left open by a restart, then outlived by a closed run of the same case, is not
    // "open" for the replay card ("Resume" sent the player back into the abandoned run of a case already closed)
    const lastClose = Math.max(...runs.map((s) => s.updatedAt));
    const open = inp.sessions.filter((s) => s.caseId === def.id && s.status !== 'closed' && s.userId === userId && s.updatedAt > lastClose)
      .sort((a, b) => b.updatedAt - a.updatedAt)[0];
    const v2 = def.v2;
    const needs = v2 ? proofNeeds(v2) : { firstTry: 0, deductions: 0 };
    records.push({
      caseId: def.id,
      title: inp.title(def),
      closed: runs.length,
      bestStars: best.stars ?? 0,
      ...(best.career ? { flags: best.career.flags } : {}),
      ...(outcomes.length ? { outcome: outcomes.reduce((a, b) => (ORDER[b] > ORDER[a] ? b : a)) } : {}),
      ...(days.length ? { fewestDays: Math.min(...days) } : {}),
      days: v2?.clock.days ?? 1,
      ...(lies.length ? { lies: Math.max(...lies) } : {}),
      // W37-A (A7): the replay goals ("Clues x/y · Lies x/y") of the best run, when it was closed after W37
      ...(best.career?.clues ? { clues: best.career.clues } : {}),
      ...(best.career?.liesOf ? { liesOf: best.career.liesOf } : {}),
      ...(runs.some((s) => right(s) && s.career?.detective?.includes(userId)) ? { detective: true } : {}),
      sessionId: best.id,
      at: best.updatedAt,
      ...(open ? { openSessionId: open.id } : {}),
      needs: {
        rounds: v2?.finale.rounds.length ?? 0,
        firstTry: needs.firstTry,
        deductions: needs.deductions,
        deductionsTotal: v2?.deductions.length ?? 0,
        clockMinutes: v2 ? Math.ceil(v2.clock.days * v2.clock.minutesPerDay * (v2.finale.stars?.clockRemaining ?? 0.25)) : 0,
        // W23: the same deadline the desk shows ("at the prosecutor by day 3, 13:07"), easier to aim for than minutes
        ...(v2 ? { clockBy: clockDeadline(v2) } : {}),
      },
    });
  }

  // ── commendations
  const earned = new Map<string, { at?: number; sessionId?: string; caseId?: string }>();
  const progress = new Map<string, { n: number; of: number }>();
  const firstRun = (id: string, test: (c: SessionCareer, s: SessionSummary, i: number) => boolean) => {
    for (let i = 0; i < closed.length; i++) {
      const s = closed[i];
      if (s.career && test(s.career, s, i)) {
        earned.set(id, { at: s.updatedAt, sessionId: s.id, caseId: s.caseId });
        return;
      }
    }
  };
  // first_close also counts pre-W22 rows (culpritCorrect is on every summary)
  const firstRight = closed.find(right);
  if (firstRight) earned.set('first_close', { at: firstRight.updatedAt, sessionId: firstRight.id, caseId: firstRight.caseId });
  firstRun('confession', (c) => c.outcome === 'confession');
  const firstThree = closed.find((s) => (s.stars ?? 0) >= 3);
  if (firstThree) earned.set('three_stars', { at: firstThree.updatedAt, sessionId: firstThree.id, caseId: firstThree.caseId });
  firstRun('day_one', (c) => c.outcome === 'confession' && c.day === 1);
  firstRun('detective_clean', (c) => c.outcome !== 'wrongful' && c.hints === 0 && !!c.detective?.includes(userId));
  firstRun('five_lies', (c) => c.lies >= 5);
  firstRun('clean_filings', (c) => c.confirmed >= 3 && c.wrong === 0);
  firstRun('first_try_finale', (c) => c.firstTryAll);
  firstRun('comeback', (c) => c.outcome === 'confession' && c.thrownOut > 0);
  firstRun('quiet', (c, s) => c.outcome === 'confession' && !Object.values(s.asked ?? {}).some((n) => n > 0));
  firstRun('partners', (c, s) => c.outcome !== 'wrongful' && s.mode === 'coop');
  firstRun('improved', (_c, s, i) => {
    const before = closed.slice(0, i).filter((p) => p.caseId === s.caseId);
    return before.length > 0 && (s.stars ?? 0) > Math.max(...before.map((p) => p.stars ?? 0));
  });
  // counted over the career: the run that crossed the line earns it
  const counted = (id: keyof typeof COUNT, of: (c: SessionCareer) => number) => {
    let n = 0;
    for (const s of closed) {
      if (!s.career) continue;
      const was = n;
      n += of(s.career);
      if (was < COUNT[id] && n >= COUNT[id]) earned.set(id, { at: s.updatedAt, sessionId: s.id, caseId: s.caseId });
    }
    progress.set(id, { n: Math.min(n, COUNT[id]), of: COUNT[id] });
    return n;
  };
  const liesTotal = counted('lies_25', (c) => c.lies);
  const dedTotal = counted('deductions_25', (c) => c.confirmed);
  {
    const ids = inp.cases.filter((d) => !d.meta.tutorial).map((d) => d.id);
    const done = new Set<string>();
    for (const s of closed) {
      if (!right(s) || !ids.includes(s.caseId) || done.has(s.caseId)) continue;
      done.add(s.caseId);
      if (done.size === ids.length) earned.set('cabinet', { at: s.updatedAt, sessionId: s.id, caseId: s.caseId });
    }
    progress.set('cabinet', { n: done.size, of: ids.length });
  }
  // cold cases
  const plays = [...inp.plays].sort((a, b) => a.day.localeCompare(b.day));
  const solved = plays.filter((p) => p.solved);
  if (solved[0]) earned.set('cold_first', { at: solved[0].endedAt ?? solved[0].startedAt });
  const sharp = solved.filter((p) => p.picks.length === 1);
  if (sharp[0]) earned.set('cold_sharp', { at: sharp[0].endedAt ?? sharp[0].startedAt });
  {
    let run = 0;
    let best = 0;
    let prev: string | undefined;
    for (const p of sharp) {
      run = prev && dayAfter(prev) === p.day ? run + 1 : 1;
      prev = p.day;
      best = Math.max(best, run);
      if (run === COUNT.cold_week && !earned.has('cold_week')) earned.set('cold_week', { at: p.endedAt ?? p.startedAt });
    }
    progress.set('cold_week', { n: Math.min(best, COUNT.cold_week), of: COUNT.cold_week });
  }
  // W25-D: the same walk as the daily streak (days off included), so the commendation and the streak never disagree
  const streak = streakWalk(inp.plays, inp.today);
  {
    const day14 = streak.reached[COUNT.cold_14 - 1];
    const p = day14 ? plays.find((x) => x.day === day14) : undefined;
    if (p) earned.set('cold_14', { at: p.endedAt ?? p.startedAt });
    progress.set('cold_14', { n: Math.min(streak.best, COUNT.cold_14), of: COUNT.cold_14 });
  }

  const list: CommendationView[] = COMMENDATIONS.map((d) => {
    const e = earned.get(d.id);
    const p = progress.get(d.id);
    return {
      id: d.id, name: say(d.name), desc: say(d.desc), group: d.group, earned: !!e,
      ...(e?.at !== undefined ? { at: e.at } : {}), ...(e?.sessionId ? { sessionId: e.sessionId } : {}), ...(e?.caseId ? { caseId: e.caseId } : {}),
      ...(p && !e ? { progress: p } : {}),
    };
  });
  // per-case secrets: one per published case, sealed until earned
  for (const def of inp.cases) {
    const id = `secret:${def.id}`;
    const vars = { case: inp.title(def) };
    const hit = closed.find((s) => s.caseId === def.id && s.career && s.career.outcome === 'confession'
      && s.career.flags.truth && s.career.flags.proof && s.career.flags.clock && s.career.hints === 0 && s.career.wrong === 0);
    list.push(hit
      ? { id, group: 'secret', earned: true, name: fill(say(STR.secretName), vars), desc: say(STR.secretDesc), at: hit.updatedAt, sessionId: hit.id, caseId: def.id }
      : { id, group: 'secret', earned: false, sealed: true, name: say(STR.sealedName), desc: fill(say(STR.sealedDesc), vars), caseId: def.id });
  }

  return {
    totals: {
      casesClosed: closed.filter((s) => s.score !== undefined || s.career).length,
      confessions: closed.filter((s) => s.career?.outcome === 'confession').length,
      liesCaught: liesTotal,
      deductionsConfirmed: dedTotal,
      coldSolved: streak.solvedTotal,
      coldBestStreak: streak.best,
      commendations: list.filter((c) => c.earned).length,
      commendationsTotal: list.length,
    },
    cases: records,
    commendations: list,
    ranks: inp.ranks ?? [],
  };
}

/** The Clock star's deadline for a solo run, as the desk shows it: the latest day and time to reach the prosecutor. */
export function clockDeadline(v2: CaseV2): { day: number; time: string } {
  const perDay = v2.clock.minutesPerDay;
  const total = v2.clock.days * perDay;
  const latest = total - Math.ceil(total * (v2.finale.stars?.clockRemaining ?? 0.25));
  const day = Math.min(v2.clock.days, Math.floor(latest / perDay) + 1);
  return { day, time: clockLabel(hm(v2.clock.dayStart) + latest - (day - 1) * perDay) };
}

function dayAfter(day: string): string {
  const d = new Date(`${day}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}
