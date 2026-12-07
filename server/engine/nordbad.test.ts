// Wave 20: the sixth case, "First Snow" / "İlk Kar" (nordbad-pier: a winter bathing club, a drowning at the foot of
// the ladder on the night of the first snow). The second free case. It plays end to end under the real rules in both
// languages, keeps two theories alive into day 2, never shows its truth, and every lie in it can be broken or is caught.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { nordbad } from '../cases/nordbad.ts';
import { kessler } from '../cases/kessler.ts';
import { meteorite } from '../cases/meteorite.ts';
import { ALL_CASES } from '../cases/index.ts';
import type { CaseDefinition, PathStep } from './types.ts';
import { newSessionState } from './state.ts';
import { validateCase } from './validate.ts';
import * as A from './v2/actions.ts';
import { FINALE_DECOYS, projectV2 } from './v2/projection.ts';
import { budgetChecks, exhaustive, IDEAL_MAX_SHARE, runPath } from './v2/validate.ts';
import { claimsOf, proofNeeds, totalBudget } from './v2/state.ts';
import { markedFacts, tx } from './i18n.ts';
import { newCaseId, nextCase } from '../../src/state/catalog.ts';

const def = nordbad;
const path = def.v2!.idealPath;

/** Replay the ideal path up to (not including) the first step matching `stop`. */
function upTo(stop: (s: PathStep) => boolean, locale: 'en' | 'tr' = 'en') {
  const i = path.findIndex(stop);
  const r = runPath(def, path.slice(0, i < 0 ? path.length : i));
  assert.deepEqual(r.failures, []);
  let now = 80_000;
  const ctx = (): A.Ctx => ({ def, st: r.st, now: now++, locale });
  return { st: r.st, s: r.st.v2!, ctx };
}

/** The ideal path replayed step by step with the actions in one locale (runPath always speaks English). */
function playIn(locale: 'en' | 'tr') {
  const st = newSessionState(def, 'h', 0);
  let now = 1;
  const ctx = (): A.Ctx => ({ def, st, now: now++, locale });
  const keyOf = (evidence: string, fact: string) => {
    let key: string | undefined;
    def.evidence.find((e) => e.id === evidence)?.body?.forEach((line, li) => markedFacts(tx(line, 'en')).forEach((f, n) => { if (f === fact && !key) key = `${li}.${n}`; }));
    return key!;
  };
  const messages: string[] = [];
  for (const step of path) {
    switch (step.do) {
      case 'travel': A.travel(ctx(), step.to); break;
      case 'inspect': A.inspect(ctx(), step.zone); break;
      case 'detail': A.detail(ctx(), step.zone, step.detail); break;
      case 'collect': A.collect(ctx(), step.evidence, keyOf(step.evidence, step.fact)); break;
      case 'lab': A.labSubmit(ctx(), step.analysis); break;
      case 'labCollect': A.labCollect(ctx()); break;
      case 'interview': A.interviewStart(ctx(), step.suspect); break;
      case 'leave': A.interviewLeave(ctx(), step.suspect); break;
      case 'topic': A.openTopic(ctx(), step.suspect, step.topic); break;
      case 'present': assert.equal(A.present(ctx(), step.suspect, step.claim, step.item).outcome, 'break', `${locale}: ${step.claim}`); break;
      case 'deduce': assert.equal(A.deduce(ctx(), step.deduction, { fills: step.fills, order: step.order, outlier: step.outlier }).outcome, 'confirmed', `${locale}: ${step.deduction}`); break;
      case 'endDay': A.endDay(ctx()); break;
      case 'nightChoice': A.nightChoice(ctx(), step.option); break;
      case 'wait': A.wait(ctx(), { minutes: step.minutes, until: step.until }); break;
      case 'finale': {
        A.finaleStart(ctx(), step.accused);
        for (const a of step.answers) if (st.v2!.finale?.status === 'running') { const e = A.finaleAnswer(ctx(), a); if (e.message) messages.push(e.message); }
        break;
      }
      default: throw new Error(`step ${step.do} not in the ideal path`);
    }
  }
  return { st, messages };
}

const endOfDay1 = (x: PathStep) => x.do === 'endDay';
const finaleStep = path.find((x) => x.do === 'finale') as { do: 'finale'; accused: string; answers: string[] };

test('nordbad-pier is registered right after the tutorial, valid, a murder and a free case', () => {
  const ids = ALL_CASES.map((c) => c.id);
  // W37-C (C7): the free path climbs, so the gentlest full case comes straight after the tutorial
  assert.equal(ids.indexOf(def.id), ids.indexOf('first-watch') + 1);
  assert.ok(ids.indexOf(def.id) < ids.indexOf(kessler.id) && ids.indexOf(def.id) < ids.indexOf(meteorite.id));
  const r = validateCase(def);
  assert.deepEqual(r.errors, []);
  assert.equal(def.meta.tier, 'free');
  assert.equal(def.meta.crime, 'murder');
  assert.equal(def.meta.contentStatus, 'final');
  assert.match(def.meta.caseNumber, /^HCID \d{2}-\d{4}$/);
  assert.deepEqual(def.meta.durationMinutes, [30, 50]);
  assert.equal(def.v2!.clock.days, 2);
  assert.equal(def.suspects.length, 3);
  assert.equal(def.truth.killerId, 'viggo');
  assert.ok(def.v2!.deductions.some((d) => d.kind === 'timeline'));
  assert.ok(def.v2!.deductions.every((d) => tx(d.conclusion, 'en') && tx(d.conclusion, 'tr')), 'every deduction has a short conclusion');
  assert.ok(def.v2!.finale.rounds.filter((r) => r.pair).length >= 2, 'two pair rounds');
  assert.ok(def.v2!.finale.rounds.every((r) => (r.decoys ?? []).length >= 2), 'decoys on every round');
  assert.equal(def.v2!.finale.counter?.afterRound, 'r-nb-opportunity');
  assert.ok(def.analyses.length >= 4 && def.v2!.nightEvents!.some((n) => n.choice), 'lab jobs and a night fork');
  // every time in the case is "HH:MM"
  for (const f of def.v2!.facts) if (f.time) assert.match(f.time, /^\d{2}:\d{2}$/, f.id);
  for (const s of def.statements) if (s.time) assert.match(s.time, /^\d{2}:\d{2}$/, s.id);
  // the hook, natively in both languages
  assert.match(tx(def.meta.tagline, 'en'), /first snow/);
  assert.match(tx(def.meta.tagline, 'tr'), /İlk kar/);
  // art is keyed by suspect, evidence and zone ids: none may collide with another case
  const others = ALL_CASES.filter((c) => c !== def);
  const keys = (c: CaseDefinition) => new Set([...c.suspects.map((s) => s.id), ...c.evidence.map((e) => e.id), ...(c.v2?.scenes ?? []).flatMap((sc) => sc.zones.map((z) => z.id))]);
  const mine = keys(def);
  for (const o of others) for (const id of keys(o)) assert.ok(!mine.has(id), `art key ${id} is also used by ${o.id}`);
});

test('a free player goes from the tutorial to First Snow, then Kessler; a Plus player still gets Plus first', () => {
  const cat = ALL_CASES.map((c) => ({ id: c.id, tier: c.meta.tier ?? 'free', tutorial: !!c.meta.tutorial } as { id: string; tier: 'free' | 'plus'; tutorial?: boolean; session?: { id: string; status: 'active' | 'closed' } }));
  const closed = (ids: string[]) => cat.map((c) => (ids.includes(c.id) ? { ...c, session: { id: `s-${c.id}`, status: 'closed' as const } } : c)) as never[];
  const tutorial = ALL_CASES.find((c) => c.meta.tutorial)!.id;
  // W37-C (C7): after the tutorial, this case first (catalogue order: the gentler bridge), then Kessler
  assert.deepEqual(nextCase(closed([tutorial]), { plus: false, after: tutorial }), { kind: 'case', id: def.id });
  assert.deepEqual(nextCase(closed([tutorial, def.id]), { plus: false, after: def.id }), { kind: 'case', id: kessler.id });
  // only when both free cases are done does the paywall teaser come
  assert.equal(nextCase(closed([tutorial, kessler.id, def.id]), { plus: false, after: def.id })?.kind, 'teaser');
  // wave 22: the "new" badge and a Plus player's first offer moved to the newest Plus case (Night Passage)
  const newestPlus = [...ALL_CASES].reverse().find((c) => c.meta.tier === 'plus')!.id;
  assert.equal(newCaseId(cat as never[]), ALL_CASES[ALL_CASES.length - 1].id);
  // a Plus player is still offered the newest Plus case before the free ones
  assert.deepEqual(nextCase(closed([tutorial]), { plus: true, after: tutorial }), { kind: 'case', id: newestPlus });
});

test('Ilse Varga returns from Kessler as a witness, with the same name and her habit of writing times down', () => {
  const varga = kessler.people.find((p) => p.id === 'p-varga')!;
  const p = def.people.find((x) => x.id === 'p-varga')!;
  assert.equal(p.name, varga.name);
  assert.ok(!def.suspects.some((s) => s.name === varga.name), 'a witness here');
  const said = def.evidence.filter((e) => e.relatedPeople.includes('p-varga')).map((e) => e.id);
  for (const e of ['ev-nb-ilse', 'ev-nb-ilse2']) assert.ok(said.includes(e), e);
  assert.match(JSON.stringify(def.evidence.find((e) => e.id === 'ev-nb-ilse2')!.body), /list/);
});

test('the ideal run: a confession with three stars, inside the budget, and doing everything does not fit', () => {
  const r = runPath(def, path);
  assert.deepEqual(r.failures, []);
  const f = r.st.v2!.finale!;
  assert.equal(f.accusedId, 'viggo');
  assert.equal(f.outcome, 'confession');
  assert.deepEqual(f.stars, { truth: true, proof: true, clock: true });
  assert.ok('s-nb-viggo-confession' in r.st.statements);
  const budget = totalBudget(def.v2!);
  assert.ok(r.spent >= budget * 0.5 && r.spent <= budget * (IDEAL_MAX_SHARE - 0.03), `ideal ${r.spent}/${budget}`);
  const confirmed = Object.values(r.st.v2!.deductions).filter((d) => d.confirmed).length;
  assert.ok(confirmed >= proofNeeds(def.v2!).deductions);
  assert.ok(!r.st.v2!.deductions['d-nb-van']?.confirmed, 'the perfect run still skips the side question');
  const ex = exhaustive(def);
  assert.ok(ex.spent >= budget * 1.25, `exhaustive ${ex.spent}/${budget}`);
  assert.equal(Object.values(ex.st.v2!.deductions).filter((d) => d.confirmed).length, def.v2!.deductions.length);
  const bc = budgetChecks(def);
  assert.deepEqual(bc.emptyDays, []);
  assert.ok(bc.perDay[1] >= 0.25 * (bc.perDay[0] + bc.perDay[1]), JSON.stringify(bc.perDay));
  assert.deepEqual(bc.singleRouteGates, []);
});

test('the ideal run in English and in Turkish: the same three-star confession, told in each language', () => {
  for (const locale of ['en', 'tr'] as const) {
    const { st, messages } = playIn(locale);
    const f = st.v2!.finale!;
    assert.equal(f.outcome, 'confession', locale);
    assert.deepEqual(f.stars, { truth: true, proof: true, clock: true }, locale);
    // the confession reaches the player in the locale they play in, never in the other one
    const view = projectV2(def, st, 'x', undefined, [], locale).finale!;
    const said = JSON.stringify(view) + messages.join('\n');
    const head = (l: 'en' | 'tr') => tx(def.v2!.finale.confession.line, l).slice(0, 40);
    assert.ok(said.includes(head(locale)), `${locale}: the confession is told in ${locale}`);
    assert.ok(!said.includes(head(locale === 'en' ? 'tr' : 'en')), `${locale}: not in the other language`);
  }
});

test('two theories survive day 1: the mother in the car park and the man on the 2009 rota', () => {
  const { st, s } = upTo(endOfDay1);
  // day 1 made it a murder before the snow, found the boy at the ladder and caught the mother in the car park
  for (const d of ['d-nb-blow', 'd-nb-time', 'd-nb-elias', 'd-nb-car']) assert.ok(s.deductions[d]?.confirmed, d);
  // …but nothing yet says someone stayed, that nobody came along the pier, who never arrived, or why
  for (const d of ['d-nb-fire', 'd-nb-nobody', 'd-nb-morning', 'd-nb-why', 'd-nb-henny', 'd-nb-van']) assert.ok(!s.deductions[d]?.confirmed, d);
  for (const f of ['f-nb-pier-none', 'f-nb-stove-fed', 'f-nb-one-line', 'f-nb-van-snow', 'f-nb-clean-pier', 'f-nb-sparks-2345', 'f-nb-letter-truth']) assert.ok(!(f in s.facts), f);
  // both theories have their evidence on the desk: her lie, her hour in the dark and her grief; his name on the 2009
  // rota, but a signature at 22:05 and a story of coming back at 06:15
  for (const f of ['f-nb-car-2308', 'f-nb-elias-2009', 'f-nb-rota-2009', 'f-nb-viggo-signout', 'f-nb-viggo-said-0615', 'f-nb-sauna-80']) assert.ok(f in s.facts, f);
  assert.equal(st.suspects.henny.tiers['t-night'], 1, 'the mother admits the car park');
  assert.equal(st.suspects.viggo.tiers['t-night'] ?? -1, -1, 'the sauna master has not been questioned');
  // the lock company's log comes with the night, not before
  assert.ok(s.lab.some((j) => j.analysisId === 'a-nb-pier' && !j.collected));
  assert.ok(!('ev-nb-pierlog' in st.evidence));
});

test('the red herring: the mother alone looks guilty, and the pier gate clears her for nothing but the truth', () => {
  const { s, ctx } = upTo((x) => x.do === 'deduce' && x.deduction === 'd-nb-henny');
  // a wrong theory is refused by the notebook: she is not the one who stayed
  let wrong = 'refused';
  try { wrong = A.deduce(ctx(), 'd-nb-morning', { fills: { who: 'henny', pier: 'f-nb-pier-none', hot: 'f-nb-sauna-80', where: 'o-night' } }).outcome ?? 'none'; } catch { /* not open yet */ }
  assert.notEqual(wrong, 'confirmed');
  // her clearing needs the lock company's log: car out at 23:08, the ladder gate at 23:09, no code after
  assert.equal(A.deduce(ctx(), 'd-nb-henny', { fills: { out: '23:08', gate: '23:09', pier: 'f-nb-pier-none', who: 'henny' } }).outcome, 'confirmed');
  assert.ok(s.deductions['d-nb-henny']?.confirmed);
  // accusing her is thrown out first, and ends in a wrongful charge the second time
  for (const [first, second] of [['henny', 'marit'], ['marit', 'henny']]) {
    const st = newSessionState(def, 'h', 0);
    let now = 1;
    const c = (): A.Ctx => ({ def, st, now: now++, locale: 'tr' });
    for (let d = 0; d < def.v2!.clock.days; d++) A.endDay(c());
    assert.equal(A.finaleStart(c(), first).outcome, 'thrown_out');
    const e = A.finaleStart(c(), second);
    assert.equal(e.outcome, 'wrongful');
    assert.ok(e.message && e.message.length > 40, 'the collapse is told');
    assert.equal(st.result!.culpritCorrect, false);
  }
});

test('the central clue: the man who came at 06:15 left no code at the gate and no print in the snow', () => {
  // the claim is on record from the first officer's note before anyone questions him
  const note = def.evidence.find((e) => e.id === 'ev-nb-incident')!.body!;
  assert.ok(note.some((l) => tx(l, 'en').includes('{{?f-nb-viggo-said-0615|')), 'a plain phrase, not underlined');
  assert.ok(def.v2!.facts.find((f) => f.id === 'f-nb-viggo-said-0615')!.records?.includes('s-nb-viggo-0615'));
  // the gate log is plain too, and the "morning sauna" question waits for the clean snow
  const log = def.evidence.find((e) => e.id === 'ev-nb-pierlog')!.body!;
  assert.ok(log.some((l) => markedFacts(tx(l, 'en')).includes('f-nb-pier-none')));
  const d = def.v2!.deductions.find((x) => x.id === 'd-nb-morning')!;
  assert.deepEqual(d.requires?.deductions, ['d-nb-nobody']);
  for (const l of ['en', 'tr'] as const) assert.doesNotMatch(tx(d.prompt, l), /Viggo|all night|bütün gece|never|hiç/i, 'the prompt never prints the conclusion');
});

test('the counter-move: he lays down the trampled-pier note; a photo before the ambulance rebuts it', () => {
  let g = upTo((x) => x.do === 'finale');
  A.finaleStart(g.ctx(), 'viggo');
  assert.equal(A.finaleAnswer(g.ctx(), 'd-nb-morning').outcome, 'won');
  assert.equal(A.finaleAnswer(g.ctx(), 'f-nb-one-line').outcome, 'counter_won');
  g = upTo((x) => x.do === 'finale');
  A.finaleStart(g.ctx(), 'viggo');
  A.finaleAnswer(g.ctx(), 'd-nb-morning');
  assert.equal(A.finaleAnswer(g.ctx(), 'f-nb-car-2308').outcome, 'retry');
  assert.equal(A.finaleAnswer(g.ctx(), 'f-nb-car-2308').outcome, 'counter_lost');
  const rs = g.st.v2!.finale!.rounds[0];
  assert.equal(rs.result, 'lost');
  assert.equal(rs.overturned, true);
  // the two-piece rounds: the conclusion alone is half; another conclusion is not the second piece
  assert.equal(A.finaleAnswer(g.ctx(), 'd-nb-blow').outcome, 'half');
  assert.equal(A.finaleAnswer(g.ctx(), 'd-nb-time').outcome, 'retry');
  assert.equal(A.finaleAnswer(g.ctx(), 'f-nb-hook-wiped').outcome, 'won');
});

test('finale shelf: the answer sits among same-kind decoys, and the ideal answers win every round', () => {
  const g = upTo((x) => x.do === 'finale');
  A.finaleStart(g.ctx(), finaleStep.accused);
  const rounds = def.v2!.finale.rounds;
  for (const answer of finaleStep.answers) {
    const f = g.st.v2!.finale!;
    const r = rounds[f.index];
    if (r && f.counter?.status !== 'current') {
      const shelf = projectV2(def, g.st, 'sess', 'h').finale!.rounds[f.index].suggested;
      if (shelf.length) {
        const right = (id: string) => r.accept.includes(id) || !!r.pair?.accept.includes(id);
        assert.ok(shelf.some(right), `${r.id}: the answer is on the shelf`);
        assert.ok(shelf.length >= 2 && shelf.length <= 2 + FINALE_DECOYS, `${r.id}: ${shelf.length}`);
      }
    }
    if (g.st.v2!.finale!.status === 'running') A.finaleAnswer(g.ctx(), answer);
  }
  assert.equal(g.st.v2!.finale!.outcome, 'confession');
});

test('being right is never punished: every lie in the case can be broken or is caught for the confrontation', () => {
  for (const s of def.suspects) for (const t of s.topics) t.tiers.forEach((tier, i) => {
    const lie = tier.stance === 'lie' || (tier.statements ?? []).some((x) => def.statements.find((y) => y.id === x)?.truthful === false);
    if (!lie) return;
    const last = i === t.tiers.length - 1;
    if (last) for (const c of claimsOf(s, t, i).filter((x) => x.refutedBy?.length || x.breaks?.length)) assert.ok(c.caught && c.refutedBy?.length, `${c.id}: a lie kept for the finale has a caught line`);
    else assert.ok(claimsOf(s, t, i).some((c) => c.breaks?.length), `${s.id}/${t.id}#${i} cannot be broken`);
  });
  // a second route: the sauna master's morning story is also on record through the first officer's note
  const rec = def.v2!.facts.filter((f) => f.records?.length).flatMap((f) => f.records!);
  assert.ok(rec.includes('s-nb-viggo-0615'));
});

test('the night after day 1: the readings overnight, or the pier at dawn with Ilse; both roads lead on', () => {
  // the ideal path signs for the readings: they are ready by 11:00, the lock company's log is on the desk at 09:00
  const lab = upTo((x) => x.do === 'labCollect' && path.indexOf(x) > path.findIndex(endOfDay1));
  A.labCollect(lab.ctx());
  assert.ok('ev-nb-pierlog' in lab.st.evidence, 'the lock company answered overnight');
  assert.ok(lab.s.lab.some((j) => j.analysisId === 'a-nb-sauna'), 'the treasurer exports the readings from the morning');
  // walking the pier with Ilse instead: an hour, and her second statement is the clean snow
  const walk = upTo((x) => x.do === 'nightChoice');
  const e = A.nightChoice(walk.ctx(), 'fk-nb-walk');
  assert.equal(e.cost, 120);
  assert.ok('ev-nb-ilse2' in walk.st.evidence);
  const body = def.evidence.find((x) => x.id === 'ev-nb-ilse2')!.body!;
  const li = body.findIndex((l) => markedFacts(tx(l, 'en')).includes('f-nb-clean-pier'));
  A.collect(walk.ctx(), 'ev-nb-ilse2', `${li}.0`);
  assert.ok('f-nb-clean-pier' in walk.s.facts);
  // without the readings, the swimmer's sparks keep the fire question open, and that unlocks the readings too
  assert.ok(def.v2!.deductions.find((d) => d.id === 'd-nb-fire')!.blanks!.find((b) => b.id === 'proof')!.accept.includes('f-nb-sparks-2345'));
  assert.ok(def.v2!.deductions.find((d) => d.id === 'd-nb-fire')!.effects!.some((x) => x.type === 'unlock' && x.target === 'analysis:a-nb-sauna'));
});

test('the duel on day 2: the sauna master breaks on the morning he never had, and his last story is caught for free', () => {
  const { st, s, ctx } = upTo((x) => x.do === 'present' && x.suspect === 'viggo' && x.claim === 'c-nb-viggo-home');
  const p = s.interviews.viggo.patience;
  assert.equal(A.present(ctx(), 'viggo', 'c-nb-viggo-home', 'f-nb-car-2308').outcome, 'wrong');
  assert.equal(s.interviews.viggo.patience, p - 1);
  assert.equal(A.present(ctx(), 'viggo', 'c-nb-viggo-home', 'd-nb-morning').outcome, 'break');
  assert.equal(st.suspects.viggo.tiers['t-night'], 1);
  const before = s.minute;
  const c = A.present(ctx(), 'viggo', 'c-nb-viggo-slept', 'f-nb-stove-fed');
  assert.equal(c.outcome, 'caught');
  assert.equal(c.cost, 0);
  assert.equal(s.minute, before);
});

test('playtest V10: a sharp player who sees the 80° sauna on day 1 is not punished for it', () => {
  // the end of day 1: Ilse's statement (80° at ten to seven) is on the desk; the morning story has not been broken yet
  const { s, ctx } = upTo(endOfDay1);
  A.interviewStart(ctx(), 'viggo');
  A.openTopic(ctx(), 'viggo', 't-morning');
  const p = s.interviews.viggo.patience;
  const before = s.minute;
  const c = A.present(ctx(), 'viggo', 'c-nb-viggo-0615', 'f-nb-sauna-80');
  assert.equal(c.outcome, 'caught');
  assert.equal(c.cost, 0);
  assert.equal(s.minute, before);
  assert.equal(s.interviews.viggo.patience, p);
});

test('the confession: one image of the act, the personal truth, the loss — and no lawyer', () => {
  for (const l of ['en', 'tr'] as const) {
    const line = tx(def.v2!.finale.confession.line, l);
    assert.doesNotMatch(line, /lawyer|solicitor|avukat/i);
    assert.match(line, l === 'en' ? /The hook was in my hand/ : /Kanca elimdeydi/);
    assert.match(line, l === 'en' ? /covered for me/ : /beni koruyan/);
    assert.ok(line.split(/\s+/).length <= 80, 'short enough for the screen');
  }
});

test('the view never contains the truth: not at the start, not at the end of day 1, not in the finale', () => {
  const secrets = [
    'killerId', 'truthful', '"accept"', '"breaks"', '"press":{', '"outlier"', '"order"', 'idealPath', 'innocents', 'actualWhereabouts',
    'narrative', 'motiveId', '"assist"', 'toTier', 'covered for me', 'beni koruyan', 'f-nb-soot-gloves', 'f-nb-clean-pier',
  ];
  const check = (json: string, extra: string[] = []) => { for (const x of [...secrets, ...extra]) assert.ok(!json.includes(x), `view leaks ${x}`); };
  const st = newSessionState(def, 'h', 0);
  check(JSON.stringify(projectV2(def, st, 'x')), ['Viggo was', 'drinking in the sauna', '"k1","k2"']);
  check(JSON.stringify(projectV2(def, st, 'x', undefined, [], 'tr')), ['Viggo vardı', 'saunada içmişti']);
  const mid = upTo(endOfDay1);
  check(JSON.stringify(projectV2(def, mid.st, 'x')), ['drinking in the sauna']);
  const pre = upTo((x) => x.do === 'finale');
  A.finaleStart(pre.ctx(), 'viggo');
  const fv = projectV2(def, pre.st, 'x');
  assert.equal(fv.finale!.rounds[1].defence, '');
  check(JSON.stringify(fv));
});

test('Turkish: register and glossary (narrator sen, Komiser with a comma), and no stock line borrowed from another case', () => {
  const banned = ['svap', 'Bayan ', 'izin belgesi', 'Müfettiş', 'müfettiş', 'Dedektif', 'korkarım', 'Korkarım', 'kastet', 'dair en ufak', 'hakkını aldı',
    'yokluğunu hissed', 'Olta', 'kaçırdım', 'bir virgül', 'stops writing', 'glass that isn', 'Close. Not close enough', 'I know how it looks', 'You’re guessing', 'aracı', 'hamam'];
  const json = JSON.stringify(def);
  for (const b of banned) assert.ok(!json.includes(b), `banned: ${b}`);
  const trOnly = JSON.stringify(def, (_k, v) => (v && typeof v === 'object' && typeof v.en === 'string' && typeof v.tr === 'string' ? v.tr : v));
  assert.ok(!trOnly.includes('Detective'), 'banned in Turkish: Detective');
  const enOnly = JSON.stringify(def, (_k, v) => (v && typeof v === 'object' && typeof v.en === 'string' && typeof v.tr === 'string' ? v.en : v));
  assert.ok(!enOnly.includes('Komiser'), 'English says Detective, not Komiser');
  // a vocative "Komiser" in a sentence is set off by commas
  for (const m of trOnly.matchAll(/[^\s"(]+ Komiser[^,.?!’;:]/g)) assert.fail(`Komiser without a comma: ${m[0]}`);
  const tr = JSON.stringify(def.suspects.map((s) => s.topics.map((t) => t.tiers.map((x) => tx(x.line, 'tr')))));
  for (const m of tr.matchAll(/\(([^)]*)\)/g)) assert.doesNotMatch(m[1], /\bsize\b|\bsizin\b|sorunuz|defteriniz/i, m[1]);
  // dismissals and resists are private to each character, in both languages, across the whole game
  const stock = (c: CaseDefinition) => c.suspects.flatMap((s) => [...s.dismissals, ...(s.resists ?? []), ...s.deflections, ...s.pushback].flatMap((x) => [tx(x, 'en'), tx(x, 'tr')]));
  const mine = new Set(stock(def));
  for (const o of ALL_CASES.filter((c) => c !== def)) for (const line of stock(o)) assert.ok(!mine.has(line), `shared stock line: ${line}`);
});
