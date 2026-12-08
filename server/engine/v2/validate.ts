// SERVER-ONLY. v2 case validation: references, localisation, reachability (exhaustive simulation),
// solvability of every deduction and finale round, and an ideal-path replay under the real rules.
import type { CaseDefinition, PathStep, Requirement, Text } from '../types.ts';
import { newSessionState, type SessionState } from '../state.ts';
import { ActionError } from '../actions.ts';
import { germanCoverage, markedFacts, tx, variants } from '../i18n.ts';
import * as A from './actions.ts';
import { claimsOf, costsOf, deductionVisible, elapsedOf, indexOf, locationOpen, shapeCenter, totalBudget, zoneOpen } from './state.ts';
import { meets } from '../state.ts';
import { runTeamPath } from './teamsim.ts';
import { asPlayer, budgetFor } from './coop.ts';
import * as T from './team.ts';
import { breaksWith, lastTier, refutersOf } from './refute.ts';
import { COMPOSURE_STEPS } from '../interrogation.ts';

export interface V2Report {
  errors: string[];
  warnings: string[];
  stats: Record<string, number>;
}

/** The ideal path may use at most this share of the time budget. */
export const IDEAL_MAX_SHARE = 0.65;
/**
 * A full case (not the tutorial) must not be doable in full: the exhaustive player (every useful move once, every
 * night fork chased) needs at least this share of the budget (PLAN_V2 §3.1 aims at ~140 %). Wave 4.
 */
export const EXHAUSTIVE_MIN_SHARE = 1.25;
/** Wave 12: a deduction's `conclusion` (its chip label) stays a short sentence, in every language. */
export const CONCLUSION_MAX = 100;

// ───────────────────────────────────────────── localisation

/** Every player-facing content string, with a path for error messages. */
export function contentTexts(def: CaseDefinition): { path: string; value: Text }[] {
  const out: { path: string; value: Text }[] = [];
  const add = (path: string, v: Text | undefined) => { if (v !== undefined) out.push({ path, value: v }); };
  const addAll = (path: string, list: Text[] | undefined) => list?.forEach((v, i) => add(`${path}[${i}]`, v));
  const m = def.meta;
  add('meta.title', m.title); add('meta.category', m.category); add('meta.synopsis', m.synopsis); add('meta.tagline', m.tagline); add('meta.setting', m.setting);
  const b = def.briefing;
  add('briefing.issuedBy', b.issuedBy); add('briefing.date', b.date); add('briefing.location', b.location); add('briefing.victim.summary', b.victim.summary);
  addAll('briefing.incidentReport', b.incidentReport); addAll('briefing.preliminaryFindings', b.preliminaryFindings); addAll('briefing.objectives', b.objectives);
  addAll('truth.narrative', def.truth.narrative);
  def.truth.beats?.forEach((bt, i) => {
    add(`truth.beats[${i}].time`, bt.time); add(`truth.beats[${i}].text`, bt.text);
    bt.clues?.forEach((c, j) => add(`truth.beats[${i}].clues[${j}]`, c.label));
  });
  for (const p of def.people) { add(`person ${p.id}.role`, p.role); add(`person ${p.id}.description`, p.description); }
  for (const s of def.suspects) {
    const w = `suspect ${s.id}`;
    add(`${w}.occupation`, s.occupation); add(`${w}.relationship`, s.relationship); add(`${w}.publicProfile`, s.publicProfile);
    add(`${w}.claimedAlibi`, s.claimedAlibi); add(`${w}.opening`, s.opening);
    s.v2?.openingIf?.forEach((o, i) => add(`${w}.openingIf[${i}]`, o.line));
    addAll(`${w}.deflections`, s.deflections); addAll(`${w}.dismissals`, s.dismissals); addAll(`${w}.resists`, s.resists); addAll(`${w}.pushback`, s.pushback); addAll(`${w}.shutdownLines`, s.shutdownLines);
    for (const t of s.topics) {
      add(`${w}/${t.id}.label`, t.label);
      t.tiers.forEach((tier, i) => {
        add(`${w}/${t.id}#${i}.line`, tier.line);
        addAll(`${w}/${t.id}#${i}.variants`, tier.variants);
        for (const c of tier.claims ?? []) {
          add(`claim ${c.id}.text`, c.text);
          add(`claim ${c.id}.press.line`, c.press?.line);
          c.breaks?.forEach((br, j) => add(`claim ${c.id}.breaks[${j}].resist`, br.resist));
          add(`claim ${c.id}.caught`, c.caught);
          add(`claim ${c.id}.slip.line`, c.slip?.line);
        }
      });
    }
  }
  for (const l of def.locations) {
    add(`location ${l.id}.name`, l.name); add(`location ${l.id}.summary`, l.summary);
    l.plan.forEach((p, i) => { if (p.t === 'rect') add(`location ${l.id}.plan[${i}]`, p.label); if (p.t === 'text') add(`location ${l.id}.plan[${i}]`, p.text); });
    for (const h of l.hotspots) { add(`hotspot ${h.id}.label`, h.label); add(`hotspot ${h.id}.description`, h.description); add(`hotspot ${h.id}.lockedText`, h.lockedText); }
  }
  for (const e of def.evidence) {
    const w = `evidence ${e.id}`;
    add(`${w}.name`, e.name); add(`${w}.description`, e.description); add(`${w}.foundAt`, e.foundAt); addAll(`${w}.body`, e.body);
    e.timeline?.forEach((t, i) => add(`${w}.timeline[${i}]`, t.text));
  }
  for (const a of def.analyses) {
    add(`analysis ${a.id}.name`, a.name); add(`analysis ${a.id}.lockedReason`, a.lockedReason); addAll(`analysis ${a.id}.result`, a.result); add(`analysis ${a.id}.conclusion`, a.conclusion);
  }
  for (const s of def.statements) add(`statement ${s.id}`, s.text);
  for (const c of def.contradictions) add(`contradiction ${c.id}`, c.summary);
  for (const o of [...def.accusation.motives, ...def.accusation.methods, ...def.accusation.windows]) add(`accusation ${o.id}`, o.text);
  for (const h of def.hints) add(`hint ${h.id}`, h.text);
  const v2 = def.v2;
  if (v2) {
    for (const [sid, ws] of Object.entries(v2.clock.availability ?? {})) ws.forEach((w, i) => add(`availability ${sid}[${i}].note`, w.note));
    for (const f of v2.facts) add(`fact ${f.id}`, f.text);
    for (const sc of v2.scenes) for (const z of sc.zones) {
      add(`zone ${z.id}.label`, z.label); add(`zone ${z.id}.closeUp`, z.closeUp.text);
      for (const d of z.details) { add(`detail ${z.id}/${d.id}.label`, d.label); add(`detail ${z.id}/${d.id}.text`, d.text); }
    }
    for (const d of v2.deductions) {
      add(`deduction ${d.id}.title`, d.title); add(`deduction ${d.id}.prompt`, d.prompt); add(`deduction ${d.id}.confirmText`, d.confirmText); add(`deduction ${d.id}.conclusion`, d.conclusion);
      add(`deduction ${d.id}.notYet`, d.notYet);
      for (const bl of d.blanks ?? []) { add(`deduction ${d.id}.${bl.id}.label`, bl.label); bl.options?.forEach((o) => add(`deduction ${d.id}.${bl.id}.${o.id}`, o.text)); }
      for (const c of d.cards ?? []) add(`deduction ${d.id}.card ${c.id}`, c.text);
    }
    const f = v2.finale;
    add('finale.intro', f.intro); add('finale.confession', f.confession.line);
    for (const r of f.rounds) { add(`round ${r.id}.defence`, r.defence); add(`round ${r.id}.prompt`, r.prompt); add(`round ${r.id}.win`, r.win); add(`round ${r.id}.lose`, r.lose); add(`round ${r.id}.pair.half`, r.pair?.half); }
    if (f.counter) { add('finale.counter.defence', f.counter.defence); add('finale.counter.exhibit', f.counter.exhibit); add('finale.counter.win', f.counter.win); add('finale.counter.lose', f.counter.lose); }
    for (const [sid, x] of Object.entries(f.innocents)) { add(`innocent ${sid}.defence`, x.defence); add(`innocent ${sid}.collapse`, x.collapse); }
    for (const n of v2.nightEvents ?? []) {
      add(`night ${n.id}.title`, n.title); add(`night ${n.id}.text`, n.text); add(`night ${n.id}.choice.prompt`, n.choice?.prompt);
      for (const o of n.choice?.options ?? []) { add(`night ${n.id}/${o.id}.label`, o.label); add(`night ${n.id}/${o.id}.text`, o.text); }
    }
  }
  return out;
}

export function missingTranslations(def: CaseDefinition): string[] {
  return contentTexts(def)
    .filter(({ value }) => typeof value === 'string' || !value.en?.trim() || !value.tr?.trim())
    .map(({ path, value }) => `${path}: ${typeof value === 'string' || !value.tr?.trim() ? 'no tr' : 'no en'}`);
}

// ───────────────────────────────────────────── simulation helpers

function freshState(def: CaseDefinition, sim: boolean): SessionState {
  const st = newSessionState(def, 'sim', 0);
  if (sim) st.v2!.sim = true;
  return st;
}

const attempt = (fn: () => unknown): boolean => {
  try {
    fn();
    return true;
  } catch (e) {
    if (e instanceof ActionError) return false;
    throw e;
  }
};

/**
 * An exhaustive player with unlimited time: does everything once, presents every right item.
 * `team` (wave 5): a co-op team of that size instead — each scene is worked by a different investigator in turn
 * (so private sources land with different people), and whatever is held privately is read out when nothing else moves.
 */
export function exhaustive(
  def: CaseDefinition,
  team?: number,
  /** W37-C: take these roads at the night forks (fork id → option id) instead of chasing the costliest */
  opts?: { forks?: Record<string, string> },
): { st: SessionState; rounds: number; spent: number; unpaidPresses: string[] } {
  const unpaidPresses: string[] = [];
  const players = team ? Array.from({ length: team }, (_, i) => `p${i + 1}`) : [];
  const st = team ? newSessionState(def, 'sim', 0, { id: 'p1', name: 'P1' }, 'coop') : freshState(def, true);
  players.slice(1).forEach((id, i) => { st.players[id] = { name: id.toUpperCase(), role: 'investigator', joinedAt: i + 1 }; });
  if (team) st.v2!.sim = true;
  const s = st.v2!;
  const v2 = def.v2!;
  let now = 1;
  let actor = players[0];
  const ctx = (): A.Ctx => ({ def, st, now: now++, locale: 'en', ...(team ? { actorId: actor } : {}) });
  const asActor = (id: string | undefined, fn: () => void) => {
    if (!team || !id) return fn();
    const prev = actor;
    actor = id;
    try { asPlayer(def, st, id, fn); } finally { actor = prev; }
  };
  const req = (r: Requirement | undefined) => meets(r, st);
  const fingerprint = () => JSON.stringify([Object.keys(s.facts).length, Object.keys(st.evidence).length, s.zones.length, s.details.length,
    Object.values(s.deductions).filter((d) => d.confirmed).length, s.unlocked.length, Object.values(st.suspects).map((x) => x.tiers), s.lab.length,
    Object.values(s.claims).filter((c) => c.pressed || c.broken).length, forks.size]);
  let rounds = 0;
  const forks = new Set<string>();
  for (let changed = true; changed && rounds < 40; rounds++) {
    const before = fingerprint();
    // scenes
    v2.scenes.forEach((sc, si) => asActor(team ? players[(si + rounds) % team] : undefined, () => {
      if (!locationOpen(def, s, req, sc.locationId)) return;
      const todo = sc.zones.filter((z) => zoneOpen(s, req, z) && (!s.zones.includes(z.id) || z.details.some((d) => !s.details.includes(`${z.id}/${d.id}`))));
      if (!todo.length) return;
      if (s.location !== sc.locationId) attempt(() => A.travel(ctx(), sc.locationId));
      for (const z of todo) {
        if (!s.zones.includes(z.id)) {
          const reveal = z.reveal ?? 'visible';
          if (reveal === 'visible') attempt(() => A.inspect(ctx(), z.id));
          else { const [x, y] = shapeCenter(z.shape); attempt(() => A.probe(ctx(), sc.locationId, reveal, x, y)); }
        }
        if (s.zones.includes(z.id)) for (const d of z.details) attempt(() => A.detail(ctx(), z.id, d.id, d.tool));
      }
    }));
    // documents
    for (const e of def.evidence) {
      if (!(e.id in st.evidence)) continue;
      e.body?.forEach((line, i) => markedFacts(tx(line, 'en')).forEach((_f, n) => attempt(() => A.collect(ctx(), e.id, `${i}.${n}`))));
    }
    // lab (instant in simulation)
    for (const a of def.analyses) attempt(() => A.labSubmit(ctx(), a.id));
    attempt(() => A.labCollect(ctx()));
    // interviews
    for (const sus of def.suspects) {
      const ss = st.suspects[sus.id];
      const pending = () => sus.topics.some((t) => ((ss.tiers[t.id] ?? -1) < 0 && A.topicAvailable(ctx(), sus, t)) ||
        claimsOf(sus, t, ss.tiers[t.id] ?? -1).some((c) => ['yes', 'free'].includes(A.pressState(ctx(), sus.id, c.id)) ||(c.breaks ?? []).some((b) => !s.claims[c.id]?.broken && req(b.requires) && b.by.some((i) => A.owns(ctx(), i)))));
      if (!pending()) continue;
      attempt(() => A.interviewStart(ctx(), sus.id));
      for (let guard = 0; guard < 30; guard++) {
        let acted = false;
        for (const t of sus.topics) {
          if ((ss.tiers[t.id] ?? -1) < 0) { if (attempt(() => A.openTopic(ctx(), sus.id, t.id))) acted = true; continue; }
          for (const c of claimsOf(sus, t, ss.tiers[t.id])) {
            if (!s.claims[c.id]?.pressed && !s.claims[c.id]?.broken) {
              const ps = A.pressState(ctx(), sus.id, c.id);
              if (ps === 'yes' || ps === 'free') {
                const facts = Object.keys(s.facts).length;
                const evidence = Object.keys(st.evidence).length;
                const tier = ss.tiers[t.id];
                let ev: ReturnType<typeof A.press> | undefined;
                if (attempt(() => { ev = A.press(ctx(), sus.id, c.id); })) {
                  acted = true;
                  // every press that costs time must pay (PLAYTEST_V2 §7.2)
                  const paid = Object.keys(s.facts).length > facts || Object.keys(st.evidence).length > evidence || ss.tiers[t.id] > tier;
                  // W37-C: a slip may hand over a fact the player already holds (a second route): it pays in words
                  if (ev && ev.cost > 0 && !paid && !ev.slip) unpaidPresses.push(c.id);
                  if (ev && ev.cost === 0 && paid) unpaidPresses.push(`${c.id} (paid but was free)`);
                }
              }
            }
            if (s.claims[c.id]?.broken) continue;
            const br = (c.breaks ?? []).find((b) => req(b.requires) && b.by.some((i) => A.owns(ctx(), i)));
            const item = br?.by.find((i) => A.owns(ctx(), i));
            if (item && attempt(() => A.present(ctx(), sus.id, c.id, item))) { acted = true; break; }
          }
        }
        if (!acted) break;
      }
      attempt(() => A.interviewLeave(ctx(), sus.id));
    }
    // night forks: a thorough player chases each one (the option that costs the most morning minutes)
    for (const n of v2.nightEvents ?? []) {
      if (!n.choice || forks.has(n.id) || !req(n.requires)) continue;
      forks.add(n.id);
      const opt = n.choice.options.find((o) => o.id === opts?.forks?.[n.id]) ?? [...n.choice.options].sort((a, b) => (b.minutes ?? 0) - (a.minutes ?? 0))[0];
      A.applyForkOption(ctx(), n, opt);
    }
    // deductions
    for (const d of v2.deductions) {
      if (s.deductions[d.id]?.confirmed || !deductionVisible(s, req, d)) continue;
      if (d.kind === 'timeline') { attempt(() => A.deduce(ctx(), d.id, { order: d.order, outlier: d.outlier })); continue; }
      const fills: Record<string, string> = {};
      for (const b of d.blanks ?? []) {
        for (const v of b.accept) {
          const probeFill = { ...fills, [b.id]: v };
          // ownership is checked by deduce(); pick the first accepted value the player holds
          const holds = b.type === 'fact' ? v in s.facts : b.type === 'evidence' ? v in st.evidence : b.type === 'time' ? A.knownTimes(def, s).includes(v) : true;
          if (holds) { Object.assign(fills, probeFill); break; }
        }
      }
      if (Object.keys(fills).length === (d.blanks ?? []).length) attempt(() => A.deduce(ctx(), d.id, { fills }));
    }
    changed = fingerprint() !== before;
    // co-op: when nothing else moves, everyone reads out what they hold privately
    if (team && !changed) {
      for (const id of players) {
        const n = s.team?.notes[id];
        if (n && (Object.keys(n.facts).length || Object.keys(n.evidence).length)) asActor(id, () => { attempt(() => T.share(ctx())); });
      }
      changed = fingerprint() !== before;
    }
  }
  return { st, rounds, spent: s.spent, unpaidPresses };
}

/**
 * Rough real time a reading player needs per step, in seconds (PLAYTEST_V2 §6: ~200 wpm, 20–40 s per interview
 * turn or document). Used to check the newcomer's early win in real minutes, not only game minutes.
 */
export const REAL_SECONDS: Record<PathStep['do'], number> = {
  travel: 10, inspect: 40, detail: 20, collect: 25, lab: 15, labCollect: 20, interview: 25, leave: 5, topic: 40,
  press: 30, present: 40, deduce: 60, wrongDeduce: 60, wrongPresent: 40, endDay: 60, wait: 10, finale: 240, nightChoice: 30,
};
/** The briefing, read once before the first action. */
export const BRIEFING_SECONDS = 90;

export interface PathRun {
  st: SessionState;
  failures: { step: number; what: string; message: string }[];
  spent: number;
  elapsed: number;
  events: { step: PathStep; cost: number; day: number; minute: number; confirmed: number }[];
}

export interface NewcomerRun {
  run: PathRun;
  /** first confirmation: game minute of day 1 (undefined: none on day 1) and estimated real minutes */
  firstWin?: { day: number; minute: number; realMinutes: number; step: number };
  day1Confirmed: number;
  realMinutesDay1: number;
}

/** Replay the newcomer path and measure the early win (game minutes and estimated real minutes). */
export function runNewcomer(def: CaseDefinition): NewcomerRun | undefined {
  const nc = def.v2?.newcomerPath;
  if (!nc) return undefined;
  const run = runPath(def, nc.steps);
  let real = BRIEFING_SECONDS;
  let realDay1 = 0;
  let firstWin: NewcomerRun['firstWin'];
  run.events.forEach((e, i) => {
    real += REAL_SECONDS[e.step.do] ?? 20;
    if (e.day === 1 && e.step.do !== 'endDay') realDay1 = real;
    if (!firstWin && e.confirmed > 0) firstWin = { day: e.day, minute: e.minute, realMinutes: Math.round((real / 60) * 10) / 10, step: i };
  });
  const day1Confirmed = Object.values(run.st.v2!.deductions).filter((d) => d.confirmed && d.day === 1).length;
  return { run, firstWin, day1Confirmed, realMinutesDay1: Math.round((realDay1 / 60) * 10) / 10 };
}

/** Replay an authored path under the real rules (time limits, availability, lab delays and slots). */
export function runPath(def: CaseDefinition, steps: PathStep[]): PathRun {
  const st = freshState(def, false);
  const s = st.v2!;
  let now = 1;
  const ctx = (): A.Ctx => ({ def, st, now: now++, locale: 'en' });
  const failures: PathRun['failures'] = [];
  const events: PathRun['events'] = [];
  steps.forEach((step, i) => {
    const before = s.spent;
    try {
      switch (step.do) {
        case 'travel': A.travel(ctx(), step.to); break;
        case 'inspect': {
          const hit = indexOf(def).zones.get(step.zone);
          const reveal = hit?.zone.reveal ?? 'visible';
          if (hit && reveal !== 'visible') {
            const [x, y] = shapeCenter(hit.zone.shape);
            const e = A.probe(ctx(), hit.locationId, reveal, x, y);
            if (e.outcome !== 'hit') throw new ActionError('probe missed');
          } else A.inspect(ctx(), step.zone);
          break;
        }
        case 'detail': {
          const d = indexOf(def).zones.get(step.zone)?.zone.details.find((x) => x.id === step.detail);
          A.detail(ctx(), step.zone, step.detail, d?.tool);
          break;
        }
        case 'collect': {
          const e = def.evidence.find((x) => x.id === step.evidence);
          let key: string | undefined;
          e?.body?.forEach((line, li) => markedFacts(tx(line, 'en')).forEach((f, n) => { if (f === step.fact && !key) key = `${li}.${n}`; }));
          if (!key) throw new ActionError(`fact ${step.fact} is not marked in ${step.evidence}`);
          const ev = A.collect(ctx(), step.evidence, key);
          if (!ev.newFacts?.length && ev.outcome !== 'already') throw new ActionError('nothing collected');
          break;
        }
        case 'lab': A.labSubmit(ctx(), step.analysis); break;
        case 'labCollect': A.labCollect(ctx()); break;
        case 'interview': A.interviewStart(ctx(), step.suspect); break;
        case 'leave': A.interviewLeave(ctx(), step.suspect); break;
        case 'topic': A.openTopic(ctx(), step.suspect, step.topic); break;
        case 'press': A.press(ctx(), step.suspect, step.claim); break;
        case 'present': {
          const e = A.present(ctx(), step.suspect, step.claim, step.item);
          if (e.outcome !== 'break') throw new ActionError(`present did not break the claim (${e.outcome})`);
          break;
        }
        case 'deduce': {
          const e = A.deduce(ctx(), step.deduction, { fills: step.fills, order: step.order, outlier: step.outlier });
          if (e.outcome !== 'confirmed') throw new ActionError('deduction was not confirmed');
          break;
        }
        case 'endDay': A.endDay(ctx()); break;
        case 'wait': A.wait(ctx(), { minutes: step.minutes, until: step.until }); break;
        case 'nightChoice': A.nightChoice(ctx(), step.option); break;
        case 'wrongDeduce': {
          const e = A.deduce(ctx(), step.deduction, { fills: step.fills, order: step.order, outlier: step.outlier });
          if (e.outcome !== 'wrong') throw new ActionError('the deliberate mistake was confirmed');
          break;
        }
        case 'wrongPresent': {
          const e = A.present(ctx(), step.suspect, step.claim, step.item);
          if (e.outcome !== 'wrong') throw new ActionError(`the deliberate wrong present gave "${e.outcome}"`);
          break;
        }
        case 'finale': {
          A.finaleStart(ctx(), step.accused);
          for (const a of step.answers) if (s.finale?.status === 'running') A.finaleAnswer(ctx(), a);
          break;
        }
      }
    } catch (e) {
      if (!(e instanceof ActionError)) throw e;
      failures.push({ step: i, what: JSON.stringify(step), message: e.message });
    }
    events.push({ step, cost: s.spent - before, day: s.day, minute: s.minute, confirmed: Object.values(s.deductions).filter((d) => d.confirmed).length });
  });
  return { st, failures, spent: s.spent, elapsed: elapsedOf(def.v2!, s), events };
}

// ───────────────────────────────────────────── day 3 and single-route gates (wave 10, gameplay review §9)

export interface BudgetChecks {
  /** ideal-path minutes of investigation per day (index 0 = day 1; the finale is not investigation) */
  perDay: number[];
  /** days of the clock on which the ideal path spends no minute of real investigation */
  emptyDays: number[];
  /**
   * Items the ideal path needs (a fact it files, presents or answers with, a fact or statement some requirement asks
   * for) whose every source is one suspect's interview while that suspect is only available in set windows — miss
   * the window and the chain behind it moves (or collapses) into the last day.
   */
  singleRouteGates: { item: string; suspect: string; windows: number; neededBy: string }[];
}

export function budgetChecks(def: CaseDefinition): BudgetChecks {
  const v2 = def.v2!;
  const ideal = runPath(def, v2.idealPath);
  const perDay = Array.from({ length: v2.clock.days }, () => 0);
  for (const e of ideal.events) if (e.step.do !== 'finale' && e.day <= v2.clock.days) perDay[e.day - 1] += e.cost;
  const emptyDays = perDay.flatMap((m, i) => (m === 0 ? [i + 1] : []));

  // where each fact / statement can come from
  const sources = new Map<string, Set<string>>();
  const src = (id: string, from: string) => { const set = sources.get(id) ?? new Set<string>(); set.add(from); sources.set(id, set); };
  for (const f of def.briefing.startingFacts ?? []) src(f, 'start');
  for (const sc of v2.scenes) for (const z of sc.zones) {
    z.facts?.forEach((f) => src(f, `scene:${z.id}`));
    for (const d of z.details) d.facts?.forEach((f) => src(f, `scene:${z.id}`));
  }
  for (const e of def.evidence) e.body?.forEach((line) => markedFacts(tx(line, 'en')).forEach((f) => src(f, `document:${e.id}`)));
  for (const a of def.analyses) a.v2?.facts?.forEach((f) => src(f, `lab:${a.id}`));
  for (const d of v2.deductions) for (const e of d.effects ?? []) if (e.type === 'grant') e.facts?.forEach((f) => src(f, `deduction:${d.id}`));
  for (const n of v2.nightEvents ?? []) {
    n.grants?.facts?.forEach((f) => src(f, `night:${n.id}`));
    for (const o of n.choice?.options ?? []) o.grants?.facts?.forEach((f) => src(f, `night:${n.id}`));
  }
  // a fact that puts a statement on record is another route to it (wherever the fact itself comes from)
  for (const fd of v2.facts) fd.records?.forEach((x) => src(x, `fact:${fd.id}`));
  for (const s of def.suspects) for (const t of s.topics) t.tiers.forEach((tier, i) => {
    tier.statements?.forEach((x) => src(x, `suspect:${s.id}`));
    for (const c of claimsOf(s, t, i)) { c.facts?.forEach((f) => src(f, `suspect:${s.id}`)); c.press?.facts?.forEach((f) => src(f, `suspect:${s.id}`)); }
  });

  // what the ideal path needs
  const needed = new Map<string, string>();
  const need = (id: string, by: string) => { if (!needed.has(id)) needed.set(id, by); };
  const reqNeeds = (r: Requirement | undefined, by: string) => { r?.facts?.forEach((f) => need(f, by)); r?.statements?.forEach((x) => need(x, by)); };
  for (const step of v2.idealPath) {
    if (step.do === 'present') need(step.item, `present ${step.claim}`);
    if (step.do === 'deduce') Object.values(step.fills ?? {}).forEach((x) => need(x, `deduction ${step.deduction}`));
    if (step.do === 'finale') step.answers.forEach((x) => need(x, 'finale'));
    if (step.do === 'deduce') reqNeeds(indexOf(def).deductions.get(step.deduction)?.requires, `deduction ${step.deduction}`);
  }
  for (const s of def.suspects) for (const t of s.topics) {
    reqNeeds(t.v2?.requires, `topic ${s.id}/${t.id}`);
    t.tiers.forEach((tier) => { tier.requires?.known?.facts?.forEach((f) => need(f, `topic ${s.id}/${t.id}`)); tier.requires?.known?.statements?.forEach((x) => need(x, `topic ${s.id}/${t.id}`)); });
  }

  const singleRouteGates: BudgetChecks['singleRouteGates'] = [];
  for (const [id, by] of needed) {
    const from = [...(sources.get(id) ?? [])];
    if (from.length !== 1 || !from[0].startsWith('suspect:')) continue;
    const suspect = from[0].slice('suspect:'.length);
    const windows = v2.clock.availability?.[suspect];
    if (!windows) continue;
    singleRouteGates.push({ item: id, suspect, windows: windows.length, neededBy: by });
  }
  return { perDay, emptyDays, singleRouteGates };
}

// ───────────────────────────────────────────── the validator

export function validateV2(def: CaseDefinition): V2Report {
  const errors: string[] = [];
  const warnings: string[] = [];
  const v2 = def.v2!;
  const ix = indexOf(def);
  const factIds = new Set(v2.facts.map((f) => f.id));
  const evIds = new Set(def.evidence.map((e) => e.id));
  const dedIds = new Set(v2.deductions.map((d) => d.id));
  const people = new Set([...def.suspects.map((s) => s.id), ...def.people.map((p) => p.id)]);
  const locIds = new Set(def.locations.map((l) => l.id));
  const stIds = new Set(def.statements.map((s) => s.id));

  const dup = (label: string, ids: string[]) => {
    const seen = new Set<string>();
    for (const id of ids) { if (seen.has(id)) errors.push(`Duplicate ${label} id: ${id}`); seen.add(id); }
  };
  dup('fact', v2.facts.map((f) => f.id));
  dup('zone', v2.scenes.flatMap((sc) => sc.zones.map((z) => z.id)));
  dup('deduction', v2.deductions.map((d) => d.id));
  dup('claim', def.suspects.flatMap((s) => s.topics.flatMap((t) => t.tiers.flatMap((_x, i) => claimsOf(s, t, i).map((c) => c.id)))));
  dup('finale round', v2.finale.rounds.map((r) => r.id));

  const fact = (id: string, where: string) => { if (!factIds.has(id)) errors.push(`${where}: unknown fact "${id}"`); };
  const ev = (id: string, where: string) => { if (!evIds.has(id)) errors.push(`${where}: unknown evidence "${id}"`); };
  const item = (id: string, where: string, allowDeduction = false) => {
    if (!factIds.has(id) && !evIds.has(id) && !(allowDeduction && dedIds.has(id))) errors.push(`${where}: "${id}" is not a fact${allowDeduction ? ', evidence or deduction' : ' or evidence'}`);
  };
  const reqRefs = (r: Requirement | undefined, where: string) => {
    r?.facts?.forEach((f) => fact(f, where));
    r?.deductions?.forEach((d) => { if (!dedIds.has(d)) errors.push(`${where}: unknown deduction "${d}"`); });
    r?.evidence?.forEach((e) => ev(e, where));
    r?.statements?.forEach((x) => { if (!stIds.has(x)) errors.push(`${where}: unknown statement "${x}"`); });
  };

  // clock
  const c = v2.clock;
  if (c.days < 1 || c.minutesPerDay < 60) errors.push('clock: needs at least one day of at least 60 minutes');
  if (!/^\d{2}:\d{2}$/.test(c.dayStart)) errors.push('clock.dayStart must be "HH:MM"');
  if (c.startLocationId !== null && !locIds.has(c.startLocationId)) errors.push(`clock.startLocationId: unknown location ${c.startLocationId}`);
  for (const [sid, ws] of Object.entries(c.availability ?? {})) {
    if (!def.suspects.some((s) => s.id === sid)) errors.push(`clock.availability: unknown suspect ${sid}`);
    for (const w of ws) if (w.day < 1 || w.day > c.days || (w.from ?? 0) >= (w.to ?? c.minutesPerDay)) errors.push(`clock.availability.${sid}: bad window on day ${w.day}`);
  }
  for (const [k, v] of Object.entries(costsOf(v2))) if (!(v >= 0)) errors.push(`clock.costs.${k} must be ≥ 0`);
  def.briefing.startingFacts?.forEach((f) => fact(f, 'briefing.startingFacts'));
  for (const fd of v2.facts) fd.records?.forEach((x) => { if (!stIds.has(x)) errors.push(`fact ${fd.id}: records unknown statement "${x}"`); });

  // documents
  for (const e of def.evidence) e.body?.forEach((line, i) => {
    const ls = typeof line === 'string' ? [['en', line] as const] : (['en', 'tr', 'de'] as const).flatMap((k) => (line[k] ? [[k, line[k]!] as const] : []));
    ls.forEach(([, v]) => markedFacts(v).forEach((f) => fact(f, `evidence ${e.id} line ${i}`)));
    const odd = ls.find(([, v]) => JSON.stringify(markedFacts(v)) !== JSON.stringify(markedFacts(ls[0][1])));
    if (odd) {
      errors.push(`evidence ${e.id} line ${i}: ${ls[0][0]} and ${odd[0]} mark different facts (same facts, same order required)`);
    }
  });

  // labs
  for (const a of def.analyses) {
    if (!a.v2) { warnings.push(`analysis ${a.id} has no v2 duration (default 180 min)`); continue; }
    if (a.v2.minutes < 120 || a.v2.minutes > 360) errors.push(`analysis ${a.id}: lab delay ${a.v2.minutes} min is outside 120–360`);
    a.v2.facts?.forEach((f) => fact(f, `analysis ${a.id}`));
  }

  // suspects, topics, claims
  for (const s of def.suspects) {
    const p = s.v2?.patience ?? 4;
    if (p < 3 || p > 5) warnings.push(`suspect ${s.id}: patience ${p} is outside 3–5`);
    for (const t of s.topics) {
      t.v2?.chips?.forEach((ch) => { if (!people.has(ch) && !factIds.has(ch) && !evIds.has(ch)) errors.push(`topic ${s.id}/${t.id}: unknown chip "${ch}"`); });
      reqRefs(t.v2?.requires, `topic ${s.id}/${t.id}`);
      t.tiers.forEach((_tier, i) => {
        for (const cl of claimsOf(s, t, i)) {
          const w = `claim ${cl.id}`;
          cl.facts?.forEach((f) => fact(f, w));
          cl.refutedBy?.forEach((x) => item(x, `${w}.refutedBy`, true));
          if (cl.press) {
            cl.press.facts?.forEach((f) => fact(f, `${w}.press`));
            cl.press.evidence?.forEach((e) => ev(e, `${w}.press`));
            reqRefs(cl.press.requires, `${w}.press`);
            if (cl.press.toTier !== undefined && (!t.tiers[cl.press.toTier] || cl.press.toTier <= i)) errors.push(`${w}.press.toTier ${cl.press.toTier} is not a later tier`);
          }
          cl.breaks?.forEach((b, j) => {
            if (!b.by.length) errors.push(`${w}.breaks[${j}] has no items`);
            // wave 10: a confirmed deduction can be presented, so it can break a claim
            b.by.forEach((x) => item(x, `${w}.breaks[${j}]`, true));
            reqRefs(b.requires, `${w}.breaks[${j}]`);
            const to = b.toTier ?? i + 1;
            if (!t.tiers[to] || to <= i) errors.push(`${w}.breaks[${j}] leads to missing tier ${to}`);
          });
        }
      });
    }
  }

  // scenes
  for (const sc of v2.scenes) {
    if (!locIds.has(sc.locationId)) errors.push(`scene: unknown location ${sc.locationId}`);
    for (const z of sc.zones) {
      const w = `zone ${z.id}`;
      const pts = z.shape.kind === 'poly' ? z.shape.points : z.shape.kind === 'rect' ? [[z.shape.x, z.shape.y], [z.shape.x + z.shape.w, z.shape.y + z.shape.h]] : [[z.shape.x, z.shape.y]];
      if (pts.some(([x, y]) => x < 0 || x > 1 || y < 0 || y > 1)) errors.push(`${w}: shape outside the 0..1 canvas`);
      if (z.hotspotId && !def.locations.find((l) => l.id === sc.locationId)?.hotspots.some((h) => h.id === z.hotspotId)) errors.push(`${w}: hotspot ${z.hotspotId} is not in ${sc.locationId}`);
      z.facts?.forEach((f) => fact(f, w));
      z.evidence?.forEach((e) => ev(e, w));
      reqRefs(z.requires, w);
      dup(`detail in ${z.id}`, z.details.map((d) => d.id));
      for (const d of z.details) {
        if (d.x < 0 || d.x > 1 || d.y < 0 || d.y > 1) errors.push(`${w}/${d.id}: outside the close-up card`);
        d.facts?.forEach((f) => fact(f, `${w}/${d.id}`));
        d.evidence?.forEach((e) => ev(e, `${w}/${d.id}`));
        if (!d.facts?.length && !d.evidence?.length) warnings.push(`${w}/${d.id} yields nothing`);
      }
    }
  }

  // deductions
  for (const d of v2.deductions) {
    const w = `deduction ${d.id}`;
    reqRefs(d.requires, w);
    // wave 12 (PLAYTEST_V6): the chip label — a short conclusion in both languages, not the stamp's narration
    const concl = d.conclusion as Text | undefined;
    if (!concl || typeof concl === 'string' || !concl.en?.trim() || !concl.tr?.trim()) errors.push(`${w}: needs a short conclusion in EN and TR (the chip label)`);
    else {
      for (const [lang, text] of [['en', concl.en], ['tr', concl.tr], ...(concl.de ? [['de', concl.de] as const] : [])] as const) {
        if (text.length > CONCLUSION_MAX) errors.push(`${w}: conclusion (${lang}) is ${text.length} characters; keep it under ${CONCLUSION_MAX}`);
        if (/[{}]/.test(text)) errors.push(`${w}: conclusion (${lang}) has a blank token`);
      }
      if (variants(d.confirmText).some((c) => variants(concl).includes(c))) errors.push(`${w}: conclusion repeats confirmText`);
    }
    if (d.kind === 'fill') {
      if (!d.blanks?.length) errors.push(`${w}: no blanks`);
      for (const b of d.blanks ?? []) {
        if (!variants(d.prompt).every((p) => p.includes(`{${b.id}}`))) errors.push(`${w}: prompt lacks {${b.id}} in some language`);
        if (!b.accept.length) errors.push(`${w}.${b.id}: no accepted fill`);
        for (const a of b.accept) {
          const ok = b.type === 'fact' ? factIds.has(a) : b.type === 'evidence' ? evIds.has(a) : b.type === 'person' ? people.has(a)
            : b.type === 'place' ? locIds.has(a) : b.type === 'time' ? /^\d{2}:\d{2}$/.test(a) && v2.facts.some((f) => f.time === a)
            : !!b.options?.some((o) => o.id === a);
          if (!ok) errors.push(`${w}.${b.id}: accepted fill "${a}" is not a valid ${b.type}`);
        }
      }
    } else {
      const cards = new Set((d.cards ?? []).map((x) => x.id));
      if (cards.size < 3) errors.push(`${w}: a timeline needs at least three cards`);
      const order = d.order ?? [];
      if (order.some((x) => !cards.has(x)) || new Set(order).size !== order.length) errors.push(`${w}: order references unknown or repeated cards`);
      if (d.outlier !== undefined && (!cards.has(d.outlier) || order.includes(d.outlier))) errors.push(`${w}: outlier must be a card outside the order`);
      if (order.length + (d.outlier !== undefined ? 1 : 0) !== cards.size) errors.push(`${w}: every card must be in the order or be the outlier`);
    }
    for (const e of d.effects ?? []) {
      if (e.type === 'grant') { e.facts?.forEach((f) => fact(f, w)); e.evidence?.forEach((x) => ev(x, w)); continue; }
      const [kind, a, b] = e.target.split(':');
      const ok = kind === 'analysis' ? def.analyses.some((x) => x.id === a) : kind === 'location' ? locIds.has(a) : kind === 'zone' ? ix.zones.has(a)
        : kind === 'deduction' ? dedIds.has(a) : kind === 'topic' ? !!def.suspects.find((s) => s.id === a)?.topics.some((t) => t.id === b) : false;
      if (!ok) errors.push(`${w}: unlock target "${e.target}" does not exist`);
    }
  }
  // every locked thing must be unlockable
  const unlocks = new Set([
    ...v2.deductions.flatMap((d) => (d.effects ?? []).flatMap((e) => (e.type === 'unlock' ? [e.target] : []))),
    ...(v2.nightEvents ?? []).flatMap((n) => n.unlock ?? []),
    // a fork option unlocks directly, or starts its (otherwise locked) lab job itself
    ...(v2.nightEvents ?? []).flatMap((n) => (n.choice?.options ?? []).flatMap((o) => [...(o.unlock ?? []), ...(o.lab ? [`analysis:${o.lab}`] : [])])),
  ]);
  const lockedKeys = [
    ...def.analyses.filter((a) => a.v2?.locked).map((a) => `analysis:${a.id}`),
    ...def.locations.filter((l) => l.v2?.locked).map((l) => `location:${l.id}`),
    ...v2.scenes.flatMap((sc) => sc.zones.filter((z) => z.locked).map((z) => `zone:${z.id}`)),
    ...v2.deductions.filter((d) => d.locked).map((d) => `deduction:${d.id}`),
    ...def.suspects.flatMap((s) => s.topics.filter((t) => t.v2?.locked).map((t) => `topic:${s.id}:${t.id}`)),
  ];
  for (const k of lockedKeys) if (!unlocks.has(k)) errors.push(`${k} is locked and nothing unlocks it`);

  // night events
  for (const n of v2.nightEvents ?? []) {
    if (n.afterDay < 1 || n.afterDay >= c.days) errors.push(`night ${n.id}: afterDay must be between 1 and ${c.days - 1}`);
    n.grants?.facts?.forEach((f) => fact(f, `night ${n.id}`));
    n.grants?.evidence?.forEach((e) => ev(e, `night ${n.id}`));
    reqRefs(n.requires, `night ${n.id}`);
    if (n.choice) {
      if (n.choice.options.length < 2) errors.push(`night ${n.id}: a fork needs at least two options`);
      if (n.grants || n.unlock) errors.push(`night ${n.id}: a fork gives through its options, not grants/unlock`);
      // the first option settles the fork when the player acts without answering: it must not cost minutes
      if ((n.choice.options[0]?.minutes ?? 0) > 0) errors.push(`night ${n.id}: the first (default) option must cost no minutes`);
      dup(`option in ${n.id}`, n.choice.options.map((o) => o.id));
      for (const o of n.choice.options) {
        const w = `night ${n.id}/${o.id}`;
        o.grants?.facts?.forEach((f) => fact(f, w));
        o.grants?.evidence?.forEach((e) => ev(e, w));
        if (o.lab && !def.analyses.some((a) => a.id === o.lab)) errors.push(`${w}: unknown lab analysis ${o.lab}`);
        if ((o.minutes ?? 0) < 0 || (o.minutes ?? 0) > c.minutesPerDay / 2) errors.push(`${w}: minutes must be 0..${c.minutesPerDay / 2}`);
        // every option must give something: a fork between "something" and "nothing" is not a choice
        if (!o.grants?.facts?.length && !o.grants?.evidence?.length && !o.unlock?.length && !o.lab) errors.push(`${w}: the option gives nothing`);
      }
    }
  }

  errors.push(...dynamicsErrors(def));

  // finale
  const f = v2.finale;
  if (f.rounds.length < 4 || f.rounds.length > 5) errors.push(`finale: ${f.rounds.length} rounds (4–5 required)`);
  for (const r of f.rounds) {
    if (!r.accept.length) errors.push(`round ${r.id}: no accepted answer`);
    r.accept.forEach((a) => item(a, `round ${r.id}`, true));
    r.assist?.forEach((d) => { if (!dedIds.has(d)) errors.push(`round ${r.id}: unknown assist deduction ${d}`); });
    r.refutes?.forEach((x) => { if (!def.statements.some((st) => st.id === x && !st.truthful)) errors.push(`round ${r.id}: refutes "${x}", which is not a lie statement`); });
    if (r.pair) {
      if (!r.pair.accept.length) errors.push(`round ${r.id}: pair has no accepted piece`);
      r.pair.accept.forEach((a) => item(a, `round ${r.id}.pair`, true));
      if (r.pair.accept.some((a) => r.accept.includes(a))) errors.push(`round ${r.id}: a piece cannot be in both accept and pair.accept`);
    }
    r.decoys?.forEach((a) => { item(a, `round ${r.id}.decoys`, true); if (r.accept.includes(a) || r.pair?.accept.includes(a)) errors.push(`round ${r.id}: decoy "${a}" is an accepted answer`); });
  }
  // wave 10 (gameplay review §2): a full case's confrontation asks for at least one pair and has one counter-move
  if (f.counter) {
    if (!f.rounds.some((r) => r.id === f.counter!.afterRound)) errors.push(`finale.counter: unknown round ${f.counter.afterRound}`);
    if (!f.counter.accept.length) errors.push('finale.counter: no accepted rebuttal');
    f.counter.accept.forEach((a) => item(a, 'finale.counter', true));
  }
  if (!def.meta.tutorial) {
    if (!f.rounds.some((r) => r.pair)) errors.push('finale: a full case needs at least one round that asks for two pieces (pair)');
    if (!f.counter) errors.push('finale: a full case needs one counter-move by the accused (finale.counter)');
  }
  for (const s of def.suspects) {
    if (s.id === def.truth.killerId && f.innocents[s.id]) errors.push('finale.innocents lists the killer');
    if (s.id !== def.truth.killerId && !f.innocents[s.id]) errors.push(`finale.innocents: no collapse for ${s.id}`);
  }
  if (f.confession.statementId && !stIds.has(f.confession.statementId)) errors.push('finale.confession: unknown statement');

  // co-op (wave 5): private sources must exist, and must be places / items a player reaches by playing
  const priv = v2.coop?.private;
  for (const l of priv?.locations ?? []) {
    if (!locIds.has(l)) errors.push(`coop.private: unknown location ${l}`);
    else if (l === c.startLocationId) errors.push(`coop.private: ${l} is where everyone starts; it cannot be private`);
    else if (!v2.scenes.some((sc) => sc.locationId === l)) warnings.push(`coop.private: ${l} has no scene, so nothing is ever private there`);
  }
  for (const e of priv?.evidence ?? []) {
    ev(e, 'coop.private');
    if (def.briefing.startingEvidence.includes(e)) errors.push(`coop.private: ${e} is held from the start; it cannot be private`);
  }
  for (const [n, share] of Object.entries(v2.coop?.share ?? {})) if (!(share! > 0 && share! <= 1)) errors.push(`coop.share[${n}] must be in (0, 1]`);

  // localisation
  const missing = missingTranslations(def);
  if (def.meta.contentStatus === 'draft') {
    if (missing.length) warnings.push(`draft: ${missing.length} content strings lack Turkish (allowed in draft only)`);
  } else {
    for (const m of missing.slice(0, 40)) errors.push(`i18n ${m}`);
    if (missing.length > 40) errors.push(`i18n: …and ${missing.length - 40} more strings lack en or tr`);
  }
  // W33: German is all or nothing per case (a partly German case is served in English as a whole)
  const de = germanCoverage(def);
  if (de.de > 0 && de.de < de.total) warnings.push(`i18n: German is partial (${de.de}/${de.total}); the case is served in English to German readers until it is complete`);

  if (errors.length) return { errors, warnings, stats: {} };

  // ── reachability: exhaustive player with unlimited time
  const ex = exhaustive(def);
  const xs = ex.st.v2!;
  // W37-C: a world fact that only a night fork's other road grants is reached by choosing that road (the exhaustive
  // player always chases), so it is checked by the fork rules instead
  const forkOnly = forkOnlyFacts(def);
  for (const fd of v2.facts) if (!(fd.id in xs.facts) && !forkOnly.has(fd.id)) errors.push(`fact ${fd.id} has no reachable source`);
  // W37-C: a slip sits on a claim the player can hear
  for (const [id, ref] of ix.claims) {
    if (!ref.claim.slip) continue;
    const cur = ex.st.suspects[ref.suspect.id].tiers[ref.topic.id] ?? -1;
    if (cur < ref.tier) errors.push(`claim ${id}: its slip sits on a claim that is never heard`);
  }
  for (const d of v2.deductions) if (!xs.deductions[d.id]?.confirmed) errors.push(`deduction ${d.id} is unsolvable (prerequisites or accepted fills unreachable)`);
  const reach = (a: string) => a in xs.facts || a in ex.st.evidence || !!xs.deductions[a]?.confirmed;
  for (const r of f.rounds) {
    if (!r.accept.some(reach)) errors.push(`round ${r.id}: no accepted answer is reachable`);
    if (r.pair && !r.pair.accept.some(reach)) errors.push(`round ${r.id}: no second piece (pair) is reachable`);
  }
  if (f.counter && !f.counter.accept.some(reach)) errors.push('finale.counter: no rebuttal is reachable');
  // wave 10 (gameplay review §3): being right is never punished. An item the case itself says disproves a claim (a
  // contradiction or a finale round refuting the tier's statement, or the claim's `refutedBy`) that the player can
  // hold must break the claim — on this claim or a sibling of its tier — unless the lie is kept for later: the topic's
  // last tier, or an authored `caught` line (the engine then answers it free, without losing patience).
  let caughtOnly = 0;
  for (const [id, ref] of ix.claims) {
    const items = [...refutersOf(def, id)].filter((i) => reach(i) && !breaksWith(ref, i));
    const siblings = claimsOf(ref.suspect, ref.topic, ref.tier).filter((c) => c.id !== id);
    const open = items.filter((i) => !siblings.some((c) => (c.breaks ?? []).some((b) => b.by.includes(i))));
    if (!open.length) continue;
    if (lastTier(ref) || ref.claim.caught) { caughtOnly++; continue; }
    errors.push(`claim ${id}: ${open.map((i) => `"${i}"`).join(', ')} disprove${open.length === 1 ? 's' : ''} it, but nothing breaks it and it has no "caught" line — being right must not be punished (add a breaks route, or a caught line if the lie is kept for later)`);
  }
  for (const sc of v2.scenes) for (const z of sc.zones) if (!xs.zones.includes(z.id)) warnings.push(`zone ${z.id} is unreachable`);
  for (const e of def.evidence) if (!(e.id in ex.st.evidence)) (e.role === 'decisive' ? errors : warnings).push(`evidence ${e.id} (${e.role}) is unreachable`);
  // a fork's lab job is the other road to what the chase gives: the exhaustive player chases, so it never runs it
  const forkLabs = new Set((v2.nightEvents ?? []).flatMap((n) => (n.choice?.options ?? []).flatMap((o) => (o.lab ? [o.lab] : []))));
  for (const a of def.analyses) if (!(a.id in ex.st.analyses) && !forkLabs.has(a.id)) warnings.push(`analysis ${a.id} is never run`);
  for (const [id, ref] of ix.claims) {
    const cur = ex.st.suspects[ref.suspect.id].tiers[ref.topic.id] ?? -1;
    if (cur < ref.tier && ref.topic.id !== 't-confession') warnings.push(`claim ${id} is never heard`);
  }

  // ── the ideal path under the real rules
  const budget = totalBudget(v2);
  const ideal = runPath(def, v2.idealPath);
  for (const fl of ideal.failures.slice(0, 10)) errors.push(`idealPath step ${fl.step} ${fl.what}: ${fl.message}`);
  const fin = ideal.st.v2!.finale;
  if (!fin || fin.status !== 'done') errors.push('idealPath does not finish the finale');
  else if (!fin.culprit) errors.push('idealPath accuses the wrong person');
  else if (fin.outcome !== 'confession') errors.push(`idealPath ends in "${fin.outcome}", not a confession: the finale chain is not reachable in time`);
  // W31-D: the confession puts its statement on the record (the debrief and the board read it from there)
  else if (f.confession.statementId && !(f.confession.statementId in ideal.st.statements)) errors.push(`finale.confession: ${f.confession.statementId} is not on the record after the ideal path's confession`);
  if (ideal.spent > budget * IDEAL_MAX_SHARE) errors.push(`idealPath uses ${ideal.spent} of ${budget} minutes (${Math.round((ideal.spent / budget) * 100)}% > ${IDEAL_MAX_SHARE * 100}%)`);
  if (def.meta.tutorial) {
    // the tutorial may stay easy
    if (ex.spent < budget) warnings.push(`doing everything takes only ${ex.spent} of ${budget} minutes: time is not scarce (tutorial: allowed)`);
  } else if (ex.spent < budget * EXHAUSTIVE_MIN_SHARE) {
    errors.push(`doing everything takes only ${ex.spent} of ${budget} minutes (${Math.round((ex.spent / budget) * 100)}% < ${EXHAUSTIVE_MIN_SHARE * 100}%): the clock forces no choices`);
  }
  for (const c of ex.unpaidPresses) errors.push(`claim ${c}: a press that costs time must yield a fact, evidence or a new tier (or be free)`);

  // ── co-op (wave 5): any team composition can still solve the case. Teams of 2 and 3 replay the ideal path split
  // between them (unlimited time), with each rotation of who takes the first trip, so a private source lands with a
  // different investigator each time; private notes are read out when a step needs them.
  const coopStats: Record<string, number> = {};
  for (const k of [2, 3]) {
    for (let offset = 0; offset < k; offset++) {
      const run = runTeamPath(def, v2.idealPath, k, { mode: 'split', sim: true, offset });
      const tag = `co-op ${k} players (first trip: P${offset + 1})`;
      for (const fl of run.failures.slice(0, 5)) errors.push(`${tag}: idealPath step ${fl.step} ${fl.what}: ${fl.message}`);
      const tf = run.st.v2!.finale;
      if (!tf || tf.status !== 'done' || tf.outcome !== 'confession') errors.push(`${tag}: the ideal path does not end in a confession (${tf?.outcome ?? 'no finale'})`);
      for (const fd of v2.facts) {
        if (ideal.st.v2!.facts[fd.id] && !(fd.id in run.st.v2!.facts)) errors.push(`${tag}: fact ${fd.id} never reaches the team's notebook`);
      }
      coopStats[`coopReadOuts${k}p`] = Math.max(coopStats[`coopReadOuts${k}p`] ?? 0, run.readOuts);
    }
    // everything a solo player can reach, a team reaches too (private notes read out)
    const tx2 = exhaustive(def, k);
    const tag = `co-op ${k} players (exhaustive)`;
    for (const fd of v2.facts) if (fd.id in xs.facts && !(fd.id in tx2.st.v2!.facts)) errors.push(`${tag}: fact ${fd.id} is reachable alone but not as a team`);
    for (const d of v2.deductions) if (xs.deductions[d.id]?.confirmed && !tx2.st.v2!.deductions[d.id]?.confirmed) errors.push(`${tag}: deduction ${d.id} is solvable alone but not as a team`);
    for (const e of def.evidence) if (e.id in ex.st.evidence && !(e.id in tx2.st.evidence)) errors.push(`${tag}: evidence ${e.id} is reachable alone but not as a team`);
    const t2 = tx2.st.v2!.team;
    if (t2 && Object.values(t2.notes).some((n) => Object.keys(n.facts).length || Object.keys(n.evidence).length)) errors.push(`${tag}: private notes left unread`);
    coopStats[`coopBudget${k}p`] = budgetFor(v2, k);
  }

  // ── the newcomer: an early, guaranteed win (PLAYTEST_V2 §7.1)
  const nc = v2.newcomerPath;
  const nr = runNewcomer(def);
  if (nc && nr) {
    for (const fl of nr.run.failures.slice(0, 10)) errors.push(`newcomerPath step ${fl.step} ${fl.what}: ${fl.message}`);
    if (!nr.firstWin || nr.firstWin.day !== 1 || nr.firstWin.minute > nc.firstWinBy) {
      errors.push(`newcomerPath: no deduction confirmed within ${nc.firstWinBy} game minutes of day 1`);
    } else if (nr.firstWin.realMinutes > nc.firstWinRealMinutes) {
      errors.push(`newcomerPath: first confirmation only after ~${nr.firstWin.realMinutes} real minutes (> ${nc.firstWinRealMinutes})`);
    }
    if (nr.day1Confirmed < nc.minConfirmedDay1) errors.push(`newcomerPath: ${nr.day1Confirmed} deductions confirmed on day 1 (needs ${nc.minConfirmedDay1})`);
  }

  return {
    errors,
    warnings,
    stats: {
      facts: v2.facts.length,
      zones: v2.scenes.reduce((n, sc) => n + sc.zones.length, 0),
      claims: ix.claims.size,
      deductions: v2.deductions.length,
      budgetMinutes: budget,
      idealSpent: ideal.spent,
      idealElapsed: ideal.elapsed,
      exhaustiveSpent: ex.spent,
      missingTr: missing.length,
      caughtOnlyClaims: caughtOnly,
      ...coopStats,
      ...(nr?.firstWin ? { newcomerFirstWinMinute: nr.firstWin.minute, newcomerFirstWinReal: nr.firstWin.realMinutes, newcomerDay1Confirmed: nr.day1Confirmed } : {}),
    },
  };
}

// ───────────────────────────────────────────── W37-C: slips, night consequences, difficulty bands

const STAGES = ['composed', 'uneasy', 'strained', 'breaking'] as const;
type Stage = (typeof STAGES)[number];
const stageOf = (stress: number): number => COMPOSURE_STEPS.filter((x) => stress >= x).length;

/** Every place a fact can come from (slips listed as `slip:<claim>`), for the "second route" rule. */
export function factSources(def: CaseDefinition): Map<string, Set<string>> {
  const v2 = def.v2!;
  const sources = new Map<string, Set<string>>();
  const src = (id: string, from: string) => { const set = sources.get(id) ?? new Set<string>(); set.add(from); sources.set(id, set); };
  for (const f of def.briefing.startingFacts ?? []) src(f, 'start');
  for (const sc of v2.scenes) for (const z of sc.zones) {
    z.facts?.forEach((f) => src(f, `scene:${z.id}`));
    for (const d of z.details) d.facts?.forEach((f) => src(f, `scene:${z.id}/${d.id}`));
  }
  for (const e of def.evidence) e.body?.forEach((line) => markedFacts(tx(line, 'en')).forEach((f) => src(f, `document:${e.id}`)));
  for (const a of def.analyses) a.v2?.facts?.forEach((f) => src(f, `lab:${a.id}`));
  for (const d of v2.deductions) for (const e of d.effects ?? []) if (e.type === 'grant') e.facts?.forEach((f) => src(f, `deduction:${d.id}`));
  for (const n of v2.nightEvents ?? []) {
    n.grants?.facts?.forEach((f) => src(f, `night:${n.id}`));
    for (const o of n.choice?.options ?? []) o.grants?.facts?.forEach((f) => src(f, `fork:${n.id}/${o.id}`));
  }
  for (const s of def.suspects) for (const t of s.topics) t.tiers.forEach((_tier, i) => {
    for (const c of claimsOf(s, t, i)) {
      c.facts?.forEach((f) => src(f, `claim:${c.id}`));
      c.press?.facts?.forEach((f) => src(f, `press:${c.id}`));
      c.slip?.facts?.forEach((f) => src(f, `slip:${c.id}`));
    }
  });
  return sources;
}

/** Facts granted only by night-fork options (the exhaustive player chases one road, so it never sees the other's). */
export function forkOnlyFacts(def: CaseDefinition): Set<string> {
  const out = new Set<string>();
  for (const [id, from] of factSources(def)) if ([...from].every((x) => x.startsWith('fork:'))) out.add(id);
  return out;
}

/** The highest composure stage a suspect can reach through breaks that leave the claim at `topicId` tier `tier` heard. */
export function reachableStage(def: CaseDefinition, suspectId: string, topicId: string, tier: number): Stage {
  const s = def.suspects.find((x) => x.id === suspectId)!;
  let breaks = 0;
  for (const t of s.topics) {
    if (t.id === 't-confession') continue;
    t.tiers.forEach((_x, i) => {
      if (t.id === topicId && i >= tier) return;
      for (const c of claimsOf(s, t, i)) if (c.breaks?.length) breaks++;
    });
  }
  // every break moves the suspect at least one stage (v2/actions.ts reachTier)
  return STAGES[Math.min(STAGES.length - 1, stageOf(s.baseline.stress) + breaks)];
}

/**
 * W37-C (C4, C5): slips, conditional openings and the night's consequences.
 *  - A slip names existing facts/evidence; its fact always has another source (a slip is a second route, never the
 *    only one); its stage is reachable through that suspect's breaks while the claim is still heard; a full case has
 *    one slip on the culprit (strained or breaking) and one on an innocent (uneasy or strained).
 *  - An opening references what exists, moves patience by at most 2 and is never empty.
 *  - Each option of a fork grants a world fact of its own (the options differ in more than minutes and lab), and the
 *    road that costs the morning changes the world: one of its own facts is read by an opening or a topic.
 */
export function dynamicsErrors(def: CaseDefinition): string[] {
  const v2 = def.v2!;
  const errors: string[] = [];
  const factIds = new Set(v2.facts.map((f) => f.id));
  const evIds = new Set(def.evidence.map((e) => e.id));
  const sources = factSources(def);
  const killer = def.truth.killerId;
  const slips: { suspect: string; at: Stage }[] = [];
  for (const s of def.suspects) for (const t of s.topics) t.tiers.forEach((_x, i) => {
    for (const c of claimsOf(s, t, i)) {
      const sl = c.slip;
      if (!sl) continue;
      const w = `claim ${c.id}.slip`;
      slips.push({ suspect: s.id, at: sl.at });
      if (!(['uneasy', 'strained', 'breaking'] as string[]).includes(sl.at)) errors.push(`${w}: "at" must be uneasy, strained or breaking`);
      if (t.id === 't-confession') errors.push(`${w}: a slip cannot sit on the confession`);
      if ((sl.facts?.length ?? 0) > 1) errors.push(`${w}: at most one fact`);
      for (const f of sl.facts ?? []) {
        if (!factIds.has(f)) errors.push(`${w}: unknown fact "${f}"`);
        else if (![...(sources.get(f) ?? [])].some((x) => !x.startsWith('slip:'))) errors.push(`${w}: fact ${f} has no other source (a slip is a second route, never the only one)`);
      }
      for (const e of sl.evidence ?? []) if (!evIds.has(e)) errors.push(`${w}: unknown evidence "${e}"`);
      if (variants(sl.line).some((x) => !x.trim())) errors.push(`${w}: empty line`);
      const best = reachableStage(def, s.id, t.id, i);
      if (STAGES.indexOf(sl.at) > STAGES.indexOf(best)) errors.push(`${w}: needs "${sl.at}", but ${s.id}'s breaks only reach "${best}" while the claim is heard`);
    }
  });
  if (!def.meta.tutorial) {
    if (!slips.some((x) => x.suspect === killer && (x.at === 'strained' || x.at === 'breaking'))) errors.push(`slips: a full case needs a slip on the culprit (${killer}) at strained or breaking`);
    if (!slips.some((x) => x.suspect !== killer && (x.at === 'uneasy' || x.at === 'strained'))) errors.push('slips: a full case needs a slip on an innocent at uneasy or strained');
  }
  const reqRefs = (r: Requirement, w: string) => {
    r.facts?.forEach((f) => { if (!factIds.has(f)) errors.push(`${w}: unknown fact "${f}"`); });
    r.evidence?.forEach((e) => { if (!evIds.has(e)) errors.push(`${w}: unknown evidence "${e}"`); });
    r.deductions?.forEach((d) => { if (!v2.deductions.some((x) => x.id === d)) errors.push(`${w}: unknown deduction "${d}"`); });
    r.statements?.forEach((x) => { if (!def.statements.some((st) => st.id === x)) errors.push(`${w}: unknown statement "${x}"`); });
  };
  const readers = new Set<string>();
  for (const s of def.suspects) {
    s.v2?.openingIf?.forEach((o, i) => {
      const w = `suspect ${s.id}.openingIf[${i}]`;
      reqRefs(o.requires, w);
      const r = o.requires;
      if (![r.facts, r.evidence, r.deductions, r.statements, r.analyses, r.contradictions].some((x) => x?.length)) errors.push(`${w}: requires nothing (that is the opening)`);
      if (o.patience !== undefined && (!Number.isInteger(o.patience) || Math.abs(o.patience) > 2)) errors.push(`${w}: patience delta must be an integer in -2..2`);
      if (variants(o.line).some((x) => !x.trim())) errors.push(`${w}: empty line`);
      r.facts?.forEach((f) => readers.add(f));
    });
    for (const t of s.topics) {
      t.v2?.chips?.forEach((x) => readers.add(x));
      t.v2?.requires?.facts?.forEach((x) => readers.add(x));
      t.tiers.forEach((tier) => tier.requires?.known?.facts?.forEach((x) => readers.add(x)));
    }
  }
  for (const n of v2.nightEvents ?? []) {
    if (!n.choice) continue;
    const opts = n.choice.options;
    const gives = (o: (typeof opts)[number]) => new Set([...(o.grants?.facts ?? []), ...(o.grants?.evidence ?? []), ...(o.unlock ?? [])]);
    for (const o of opts) {
      const w = `night ${n.id}/${o.id}`;
      const own = (o.grants?.facts ?? []).filter((f) => !opts.some((x) => x !== o && x.grants?.facts?.includes(f)));
      if (!own.length) errors.push(`${w}: every option grants a world fact of its own (what this road changed)`);
      for (const x of opts) {
        if (x === o) continue;
        const a = gives(o);
        const b = gives(x);
        if (a.size === b.size && [...a].every((y) => b.has(y))) errors.push(`${w}: gives the same as ${x.id}; a fork must differ in more than minutes and lab`);
      }
      if ((o.minutes ?? 0) > 0 && !own.some((f) => readers.has(f))) errors.push(`${w}: the road that costs the morning changes nothing in the world (no opening or topic reads its facts)`);
    }
  }
  return errors;
}

/**
 * W37-C (C7): the difficulty curve's target bands for the ideal path's share of the budget. A report, not a gate:
 * a case keeps its own design until a balance pass moves it.
 */
export const DIFFICULTY_BANDS: Partial<Record<CaseDefinition['meta']['difficulty'], { max?: number; min?: number }>> = {
  intermediate: { max: 0.6 },
  advanced: { max: 0.63 },
  expert: { min: 0.6 },
};

export function difficultyBand(def: CaseDefinition): { difficulty: string; share: number; band?: { max?: number; min?: number }; inBand: boolean } {
  const v2 = def.v2!;
  const share = runPath(def, v2.idealPath).spent / totalBudget(v2);
  const band = DIFFICULTY_BANDS[def.meta.difficulty];
  const inBand = !band || ((band.max === undefined || share <= band.max) && (band.min === undefined || share >= band.min));
  return { difficulty: def.meta.difficulty, share, band, inBand };
}

// ───────────────────────────────────────────── W41-D: near misses (P1 #2)
// A fact the player holds that plausibly answers a deduction blank or a finale round, but is not accepted, reads as
// "the game rejected the right answer". This report ranks, per fact blank and per round, the unaccepted facts,
// evidence and conclusions closest in wording to what IS accepted (and to the round's own prompt and defence), and
// those about the accused that share the accepted items' hour. It is a review aid, not a gate: a listed item is either
// widened into `accept`, made a deliberate `decoys` entry, or recorded as reviewed (scripts/near-miss-reviewed.json).

const STOP = new Set(('the a an and or of to in on at by for from with into onto that this these those was were is are be been ' +
  'his her their its he she they him them it who what when where which not no nor but so than then there here has have had ' +
  'did does do just only also all any each one two three before after over under about out up off down still never ever ' +
  'show shows said says say told tell than very more most same own other again night morning evening').split(' '));
const stem = (w: string) => w.replace(/(ings|ing|edly|ed|es|s|ly)$/, '');
function tokens(t: string | undefined): Set<string> {
  const out = new Set<string>();
  for (const w of (t ?? '').toLowerCase().replace(/[’']/g, '').split(/[^a-z0-9:]+/)) {
    if (w.length < 4 && !/^\d{2}:\d{2}$/.test(w)) continue;
    if (STOP.has(w)) continue;
    out.add(stem(w));
  }
  return out;
}


export interface NearMiss { slot: string; item: string; score: number; text: string; reviewed?: string }

const enOf = (t: Text | undefined): string | undefined => (t === undefined ? undefined : typeof t === 'string' ? t : t.en);
export function nearMisses(def: CaseDefinition, reviewed: Record<string, string> = {}, top = 3, min = 0.34): NearMiss[] {
  const v2 = def.v2;
  if (!v2) return [];
  const facts = new Map(v2.facts.map((f) => [f.id, f] as const));
  const ev = new Map(def.evidence.map((e) => [e.id, e] as const));
  const ded = new Map(v2.deductions.map((d) => [d.id, d] as const));
  const textOf = (id: string): string | undefined => enOf(facts.get(id)?.text) ?? (ev.get(id) ? `${enOf(ev.get(id)!.name)}. ${enOf(ev.get(id)!.description)}` : undefined) ?? enOf(ded.get(id)?.conclusion);
  const timeOf = (id: string) => facts.get(id)?.time;
  const aboutOf = (id: string) => facts.get(id)?.about ?? ev.get(id)?.relatedPeople ?? [];
  const out: NearMiss[] = [];
  const rank = (slot: string, accept: string[], extra: string[], pool: string[], accused?: string) => {
    const want = new Set<string>();
    for (const a of accept) for (const t of tokens(textOf(a))) want.add(t);
    const ask = new Set<string>();
    for (const e of extra) for (const t of tokens(e)) ask.add(t);
    const hours = new Set(accept.map((a) => timeOf(a)?.slice(0, 2)).filter(Boolean));
    const scored = pool.filter((id) => !accept.includes(id)).map((id) => {
      const tk = tokens(textOf(id));
      if (!tk.size) return { id, score: 0 };
      let hit = 0;
      for (const t of tk) if (want.has(t)) hit += 1; else if (ask.has(t)) hit += 0.6;
      let score = hit / Math.sqrt(tk.size * Math.max(1, Math.min(want.size + ask.size, 12)));
      if (accused && aboutOf(id).includes(accused)) score += 0.08;
      if (hours.size && hours.has(timeOf(id)?.slice(0, 2))) score += 0.12;
      return { id, score };
    }).filter((x) => x.score >= min).sort((a, b) => b.score - a.score).slice(0, top);
    for (const x of scored) {
      const key = `${def.id}/${slot}/${x.id}`;
      out.push({ slot, item: x.id, score: Math.round(x.score * 100) / 100, text: textOf(x.id) ?? '', reviewed: reviewed[key] });
    }
  };
  const factIds = v2.facts.map((f) => f.id);
  for (const d of v2.deductions) {
    for (const b of d.blanks ?? []) {
      if (b.type !== 'fact' && b.type !== 'evidence') continue;
      const pool = b.type === 'fact' ? factIds : def.evidence.map((e) => e.id);
      rank(`${d.id}.${b.id}`, b.accept, [(enOf(d.prompt) ?? '').replace(/\{[^}]+\}/g, ' '), enOf(b.label) ?? ''], pool);
    }
  }
  const fin = v2.finale;
  if (fin) {
    const pool = [...factIds, ...def.evidence.map((e) => e.id), ...v2.deductions.map((d) => d.id)];
    for (const r of fin.rounds) {
      rank(r.id, [...r.accept, ...(r.decoys ?? [])].filter((x) => r.accept.includes(x)), [enOf(r.prompt) ?? '', enOf(r.defence) ?? ''], pool.filter((p) => !(r.decoys ?? []).includes(p) && !(r.pair?.accept ?? []).includes(p)), def.truth.killerId);
      if (r.pair) rank(`${r.id}.pair`, r.pair.accept, [enOf(r.prompt) ?? '', enOf(r.defence) ?? '', enOf(r.pair.half) ?? ''], pool.filter((p) => !(r.decoys ?? []).includes(p) && !r.accept.includes(p)), def.truth.killerId);
    }
  }
  return out;
}
