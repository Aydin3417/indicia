// Wave 14: the fifth case, "Nothing Was Stolen" / "Hiçbir Şey Çalınmadı" (meteorite-gallery: a staged break-in, a
// forged meteorite counted twice, then a murder made to look like an accident). It plays end to end under the real
// rules, keeps two theories alive into day 2, never shows its truth, and every lie in it can be broken or is caught.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { meteorite } from '../cases/meteorite.ts';
import { voicemail } from '../cases/voicemail.ts';
import { firstWatch } from '../cases/first-watch.ts';
import { ALL_CASES } from '../cases/index.ts';
import type { CaseDefinition, PathStep } from './types.ts';
import { newSessionState } from './state.ts';
import { validateCase } from './validate.ts';
import * as A from './v2/actions.ts';
import { FINALE_DECOYS, projectV2 } from './v2/projection.ts';
import { budgetChecks, exhaustive, IDEAL_MAX_SHARE, runPath } from './v2/validate.ts';
import { claimsOf, proofNeeds, totalBudget } from './v2/state.ts';
import { markedFacts, tx } from './i18n.ts';

const def = meteorite;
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

const endOfDay1 = (x: PathStep) => x.do === 'endDay';
const finaleStep = path.find((x) => x.do === 'finale') as { do: 'finale'; accused: string; answers: string[] };

test('meteorite-gallery is registered after The Voicemail, valid, a murder and a Detective Plus case', () => {
  const ids = ALL_CASES.map((c) => c.id);
  assert.equal(ids.indexOf(def.id), ids.indexOf(voicemail.id) + 1, 'listed right after The Voicemail');
  const r = validateCase(def);
  assert.deepEqual(r.errors, []);
  assert.equal(def.meta.tier, 'plus');
  assert.equal(def.meta.crime, 'murder');
  assert.equal(def.meta.contentStatus, 'final');
  assert.match(def.meta.caseNumber, /^HCID \d{2}-\d{4}$/);
  assert.equal(def.v2!.clock.days, 2);
  assert.equal(def.suspects.length, 4);
  assert.equal(def.truth.killerId, 'simon');
  assert.ok(def.v2!.deductions.some((d) => d.kind === 'timeline'));
  assert.ok(def.v2!.deductions.every((d) => tx(d.conclusion, 'en') && tx(d.conclusion, 'tr')), 'every deduction has a short conclusion');
  assert.ok(def.v2!.finale.rounds.filter((r) => r.pair).length >= 2, 'two pair rounds');
  assert.ok(def.v2!.finale.rounds.every((r) => (r.decoys ?? []).length >= 2), 'decoys on every round');
  assert.equal(def.v2!.finale.counter?.afterRound, 'r-mt-opportunity');
  // the hook, natively in both languages
  assert.match(tx(def.meta.tagline, 'en'), /took nothing/);
  assert.match(tx(def.meta.tagline, 'tr'), /hiçbir şey almadı/);
  // art is keyed by suspect, evidence and zone ids: none may collide with another case
  const others = ALL_CASES.filter((c) => c !== def);
  const keys = (c: CaseDefinition) => new Set([...c.suspects.map((s) => s.id), ...c.evidence.map((e) => e.id), ...(c.v2?.scenes ?? []).flatMap((sc) => sc.zones.map((z) => z.id))]);
  const mine = keys(def);
  for (const o of others) for (const id of keys(o)) assert.ok(!mine.has(id), `art key ${id} is also used by ${o.id}`);
});

test('Nils Brekke returns from First Watch as a witness, not a suspect, with the same name', () => {
  const nils = firstWatch.suspects.find((s) => s.id === 'nils')!;
  const p = def.people.find((x) => x.id === 'p-nils')!;
  assert.equal(p.name, nils.name);
  assert.ok(!def.suspects.some((s) => s.id === 'nils' || s.name === nils.name), 'he is a witness here');
  // he speaks through his statement, his round book and the night fork; he still turns his book round
  const said = def.evidence.filter((e) => e.relatedPeople.includes('p-nils')).map((e) => e.id);
  for (const e of ['ev-mt-nils', 'ev-mt-roundlog', 'ev-mt-nils2']) assert.ok(said.includes(e), e);
  assert.match(JSON.stringify(def.evidence.find((e) => e.id === 'ev-mt-nils2')!.body), /turns his book round/);
});

test('the ideal run: a confession with three stars, comfortably inside the budget, and doing everything does not fit', () => {
  const r = runPath(def, path);
  assert.deepEqual(r.failures, []);
  const f = r.st.v2!.finale!;
  assert.equal(f.accusedId, 'simon');
  assert.equal(f.outcome, 'confession');
  assert.deepEqual(f.stars, { truth: true, proof: true, clock: true });
  assert.ok('s-mt-simon-confession' in r.st.statements);
  const budget = totalBudget(def.v2!);
  assert.ok(r.spent >= budget * 0.55 && r.spent <= budget * (IDEAL_MAX_SHARE - 0.03), `ideal ${r.spent}/${budget}`);
  const confirmed = Object.values(r.st.v2!.deductions).filter((d) => d.confirmed).length;
  assert.ok(confirmed >= proofNeeds(def.v2!).deductions);
  assert.ok(!r.st.v2!.deductions['d-mt-card']?.confirmed, 'the perfect run still skips the side question');
  const ex = exhaustive(def);
  assert.ok(ex.spent >= budget * 1.25, `exhaustive ${ex.spent}/${budget}`);
  assert.equal(Object.values(ex.st.v2!.deductions).filter((d) => d.confirmed).length, def.v2!.deductions.length);
  // day 2 carries real work, and no gate hangs on one suspect's hours
  const bc = budgetChecks(def);
  assert.deepEqual(bc.emptyDays, []);
  assert.ok(bc.perDay[1] >= 0.25 * (bc.perDay[0] + bc.perDay[1]), JSON.stringify(bc.perDay));
  assert.deepEqual(bc.singleRouteGates, []);
});

test('two theories survive day 1: the dealer at the bay and the colleague who laid out the drawer', () => {
  const { st, s } = upTo(endOfDay1);
  // day 1 made it a murder, found the fake, the staged break-in, and put the dealer's van at the bay
  for (const d of ['d-mt-purge', 'd-mt-time', 'd-mt-twice', 'd-mt-staged', 'd-mt-van']) assert.ok(s.deductions[d]?.confirmed, d);
  // …but nothing yet says who came in at the bay, who ordered the fake, or why
  for (const d of ['d-mt-inside', 'd-mt-forger', 'd-mt-motive', 'd-mt-konrad']) assert.ok(!s.deductions[d]?.confirmed, d);
  for (const f of ['f-mt-wifi-2131', 'f-mt-job-simon', 'f-mt-man-2133', 'f-mt-nils-foot', 'f-mt-simon-number']) assert.ok(!(f in s.facts), f);
  // both theories have their evidence on the desk: the van and the dealer's lie; the initials on drawer 9 and a card
  // that left the building at 18:05
  for (const f of ['f-mt-van-2135', 'f-mt-call-wiik', 'f-mt-tray9-se', 'f-mt-call-2124']) assert.ok(f in s.facts, f);
  assert.equal(st.suspects.konrad.tiers['t-night'], 1, 'the dealer admits the van, not the etch');
  assert.equal(st.suspects.simon.tiers['t-night'] ?? -1, -1, 'the deputy has not been questioned');
  // the warrant comes with the night, not before
  assert.ok('ev-mt-warrantreq' in st.evidence);
  assert.ok(!('ev-mt-warrant' in st.evidence));
});

test('the central clue: one catalogue number in two photographs from two different days, both unmarked', () => {
  const body = def.evidence.find((e) => e.id === 'ev-mt-photolog')!.body!;
  const lineOf = (f: string) => body.findIndex((l) => markedFacts(tx(l, 'en')).includes(f));
  const wed = lineOf('f-mt-edge-wed');
  const thu = lineOf('f-mt-edge-thu');
  assert.ok(wed >= 0 && thu >= 0 && wed !== thu);
  for (const l of ['en', 'tr'] as const) {
    assert.match(tx(body[wed], l), /390/);
    assert.match(tx(body[thu], l), /390/);
    // plain phrases: the player has to notice them; nothing on the page is underlined
    assert.ok(tx(body[wed], l).includes('{{?f-mt-edge-wed|'));
    assert.ok(tx(body[thu], l).includes('{{?f-mt-edge-thu|'));
  }
  assert.match(tx(body[wed], 'en'), /Wed/);
  assert.match(tx(body[thu], 'en'), /Thu/);
  // the question opens on Thursday's photograph, but says "not yet" until the other half is found
  const st = newSessionState(def, 'h', 0);
  let now = 1;
  const ctx = (): A.Ctx => ({ def, st, now: now++, locale: 'en' });
  st.v2!.location = 'loc-mt-office';
  A.inspect(ctx(), 'z-mt-pc');
  A.collect(ctx(), 'ev-mt-photolog', `${thu}.0`);
  const d = projectV2(def, st, 'x').deductions.find((x) => x.id === 'd-mt-twice')!;
  assert.equal(d.status, 'open');
  assert.match(d.notYet ?? '', /Not yet/);
  // the prompt never prints the conclusion
  for (const l of ['en', 'tr'] as const) assert.doesNotMatch(tx(def.v2!.deductions.find((x) => x.id === 'd-mt-twice')!.prompt, l), /390|twice|iki kez|fake|sahte/i);
});

test('the counter-move also takes Konrad’s own statement about the man at the bay (PLAYTEST_V8)', () => {
  // the player hears it on day 1 (pressing "I never got out of the van"); it shows the bay has no card reader in the way
  const g = upTo((x) => x.do === 'finale');
  assert.ok('f-mt-wiik-saw' in g.s.facts, 'the ideal path holds the statement');
  A.finaleStart(g.ctx(), 'simon');
  A.finaleAnswer(g.ctx(), 'd-mt-inside');
  assert.equal(A.finaleAnswer(g.ctx(), 'f-mt-wiik-saw').outcome, 'counter_won');
});

test('the counter-move: he lays down the staff-door log; the bay rebuts it, a wrong rebuttal twice overturns the round', () => {
  let g = upTo((x) => x.do === 'finale');
  A.finaleStart(g.ctx(), 'simon');
  assert.equal(A.finaleAnswer(g.ctx(), 'd-mt-inside').outcome, 'won');
  assert.equal(A.finaleAnswer(g.ctx(), 'f-mt-someone-bay').outcome, 'counter_won');
  g = upTo((x) => x.do === 'finale');
  A.finaleStart(g.ctx(), 'simon');
  A.finaleAnswer(g.ctx(), 'd-mt-inside');
  assert.equal(A.finaleAnswer(g.ctx(), 'f-mt-nosignificance').outcome, 'retry');
  assert.equal(A.finaleAnswer(g.ctx(), 'f-mt-nosignificance').outcome, 'counter_lost');
  const rs = g.st.v2!.finale!.rounds[0];
  assert.equal(rs.result, 'lost');
  assert.equal(rs.overturned, true);
  // the two-piece rounds: the conclusion alone is half; another conclusion is not the second piece
  assert.equal(A.finaleAnswer(g.ctx(), 'd-mt-purge').outcome, 'half');
  assert.equal(A.finaleAnswer(g.ctx(), 'd-mt-time').outcome, 'retry');
  assert.equal(A.finaleAnswer(g.ctx(), 'f-mt-scuffs').outcome, 'won');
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

test('a wrong accusation: the first name is thrown out, the second ends it; every innocent has an alibi', () => {
  for (const [first, second] of [['konrad', 'nora'], ['nora', 'astrid'], ['astrid', 'konrad']]) {
    const st = newSessionState(def, 'h', 0);
    let now = 1;
    const ctx = (): A.Ctx => ({ def, st, now: now++, locale: 'tr' });
    for (let d = 0; d < def.v2!.clock.days; d++) A.endDay(ctx());
    assert.equal(A.finaleStart(ctx(), first).outcome, 'thrown_out');
    const e = A.finaleStart(ctx(), second);
    assert.equal(e.outcome, 'wrongful');
    assert.ok(e.message && e.message.length > 40, 'the collapse is told');
    assert.equal(st.result!.culpritCorrect, false);
  }
});

test('being right is never punished: every lie in the case can be broken or is caught for the confrontation', () => {
  for (const s of def.suspects) for (const t of s.topics) t.tiers.forEach((tier, i) => {
    const lie = tier.stance === 'lie' || (tier.statements ?? []).some((x) => def.statements.find((y) => y.id === x)?.truthful === false);
    if (!lie) return;
    for (const c of claimsOf(s, t, i)) {
      const last = i === t.tiers.length - 1;
      if (last) assert.ok(c.caught && c.refutedBy?.length, `${c.id}: a lie kept for the finale has a caught line`);
    }
    if (i < t.tiers.length - 1) assert.ok(claimsOf(s, t, i).some((c) => c.breaks?.length), `${s.id}/${t.id}#${i} cannot be broken`);
  });
  // a second route: the deputy's home story is also on record through the first officer's note
  const rec = def.v2!.facts.filter((f) => f.records?.length).flatMap((f) => f.records!);
  assert.ok(rec.includes('s-mt-simon-home'));
});

test('the night after day 1: the warrant arrives, and the fork chosen either way leads to the network log', () => {
  // the ideal path signs for the network log: it is ready by 11:00, the warrant is on the desk at 09:00
  const lab = upTo((x) => x.do === 'labCollect' && path.indexOf(x) > path.findIndex(endOfDay1));
  assert.ok('ev-mt-warrant' in lab.st.evidence, 'the judge signed overnight');
  assert.ok(lab.s.lab.some((j) => j.analysisId === 'a-mt-wifi'), 'IT pulls the log from the morning');
  // walking the round with Nils instead: an hour, and his second statement clears the dealer, which unlocks the log
  const walk = upTo((x) => x.do === 'nightChoice');
  const e = A.nightChoice(walk.ctx(), 'fk-mt-walk');
  assert.equal(e.cost, 60);
  assert.ok('ev-mt-nils2' in walk.st.evidence);
  const body = def.evidence.find((x) => x.id === 'ev-mt-nils2')!.body!;
  const li = body.findIndex((l) => markedFacts(tx(l, 'en')).includes('f-mt-nils-foot'));
  A.collect(walk.ctx(), 'ev-mt-nils2', `${li}.0`);
  const d = A.deduce(walk.ctx(), 'd-mt-konrad', { fills: { time: '21:35', proof: 'f-mt-nils-foot', who: 'konrad' } });
  assert.equal(d.outcome, 'confirmed');
  assert.equal(A.labSubmit(walk.ctx(), 'a-mt-wifi').ok, true);
});

test('the duel on day 2: the deputy breaks on his own phone, and his last story is caught for free', () => {
  const { st, s, ctx } = upTo((x) => x.do === 'topic' && x.suspect === 'simon' && x.topic === 't-night');
  A.openTopic(ctx(), 'simon', 't-night');
  const p = s.interviews.simon.patience;
  assert.equal(A.present(ctx(), 'simon', 'c-mt-simon-home', 'f-mt-astrid-out').outcome, 'wrong');
  assert.equal(s.interviews.simon.patience, p - 1);
  assert.equal(A.present(ctx(), 'simon', 'c-mt-simon-home', 'f-mt-wifi-2131').outcome, 'break');
  assert.equal(st.suspects.simon.tiers['t-night'], 1);
  const before = s.minute;
  const c = A.present(ctx(), 'simon', 'c-mt-simon-bay', 'f-mt-scuffs');
  assert.equal(c.outcome, 'caught');
  assert.equal(c.cost, 0);
  assert.equal(s.minute, before);
});

test('the confession: one image of the act, the personal truth, the loss — and no lawyer', () => {
  for (const l of ['en', 'tr'] as const) {
    const line = tx(def.v2!.finale.confession.line, l);
    assert.doesNotMatch(line, /lawyer|solicitor|avukat/i);
    assert.match(line, l === 'en' ? /my lie/ : /yalanımdı/);
    assert.match(line, l === 'en' ? /leaned on it/ : /sırtımı dayadım/);
    assert.ok(line.split(/\s+/).length <= 80, 'short enough for the screen');
  }
});

test('the view never contains the truth: not at the start, not at the end of day 1, not in the finale', () => {
  const secrets = [
    'killerId', 'truthful', '"accept"', '"breaks"', '"press":{', '"outlier"', '"order"', 'idealPath', 'innocents', 'actualWhereabouts',
    'narrative', 'motiveId', '"assist"', 'toTier', 'was my lie', 'benim yalanımdı', 'f-mt-ink', 'f-mt-man-2133',
  ];
  const check = (json: string, extra: string[] = []) => { for (const x of [...secrets, ...extra]) assert.ok(!json.includes(x), `view leaks ${x}`); };
  const st = newSessionState(def, 'h', 0);
  check(JSON.stringify(projectV2(def, st, 'x')), ['SEKDAHL', 'old style', '"k1","k2"']);
  check(JSON.stringify(projectV2(def, st, 'x', undefined, [], 'tr')), ['SEKDAHL', 'eski usul']);
  const mid = upTo(endOfDay1);
  check(JSON.stringify(projectV2(def, mid.st, 'x')), ['SEKDAHL']);
  const pre = upTo((x) => x.do === 'finale');
  A.finaleStart(pre.ctx(), 'simon');
  const fv = projectV2(def, pre.st, 'x');
  assert.equal(fv.finale!.rounds[1].defence, '');
  check(JSON.stringify(fv));
});

test('Turkish: register and glossary (narrator sen, no banned shapes), and no stock line borrowed from another case', () => {
  const banned = ['svap', 'Bayan ', 'izin belgesi', 'Müfettiş', 'müfettiş', 'Dedektif', 'korkarım', 'Korkarım', 'kastet', 'dair en ufak', 'hakkını aldı',
    'yokluğunu hissed', 'Olta', 'kaçırdım', 'bir virgül', 'stops writing', 'glass that isn', 'Close. Not close enough', 'I know how it looks', 'You’re guessing', 'aracı'];
  const json = JSON.stringify(def);
  for (const b of banned) assert.ok(!json.includes(b), `banned: ${b}`);
  // W17: English addresses the player as "Detective" (one EN title across the game); Turkish keeps "Komiser"
  const trOnly = JSON.stringify(def, (_k, v) => (v && typeof v === 'object' && typeof v.en === 'string' && typeof v.tr === 'string' ? v.tr : v));
  assert.ok(!trOnly.includes('Detective'), 'banned in Turkish: Detective');
  const enOnly = JSON.stringify(def, (_k, v) => (v && typeof v === 'object' && typeof v.en === 'string' && typeof v.tr === 'string' ? v.en : v));
  assert.ok(!enOnly.includes('Komiser'), 'English says Detective, not Komiser');
  const tr = JSON.stringify(def.suspects.map((s) => s.topics.map((t) => t.tiers.map((x) => tx(x.line, 'tr')))));
  for (const m of tr.matchAll(/\(([^)]*)\)/g)) assert.doesNotMatch(m[1], /\bsize\b|\bsizin\b|sorunuz|defteriniz/i, m[1]);
  // dismissals and resists are private to each character, in both languages, across the whole game
  const stock = (c: CaseDefinition) => c.suspects.flatMap((s) => [...s.dismissals, ...(s.resists ?? []), ...s.deflections, ...s.pushback].flatMap((x) => [tx(x, 'en'), tx(x, 'tr')]));
  const mine = new Set(stock(def));
  for (const o of ALL_CASES.filter((c) => c !== def)) for (const line of stock(o)) assert.ok(!mine.has(line), `shared stock line: ${line}`);
});
