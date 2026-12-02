// W22: the board model on a small hand-made view (the full cases are replayed in server/engine/board.test.ts).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { InvestigationView } from '../../../shared/api';
import { buildBoard, cardCamera, clampPan, fitCamera, hitCard, minScale, navHref, PAN_SLACK, READ_MIN_SCALE, timeOrder } from './model.ts';

const at = { day: 1, minute: 10, label: '09:10' };
function view(level: 'guided' | 'detective'): InvestigationView {
  return {
    sessionId: 's', assistLevel: level,
    case: { id: 'c', title: 'T', caseNumber: '1', tagline: '', difficulty: 'easy', setting: '' },
    briefing: { victim: { id: 'v', name: 'Vic Tim', role: 'victim', description: '', summary: '' } },
    map: { current: 'p1', currentName: 'P1', places: [{ id: 'p1', name: 'Pier', summary: '', here: true, travelCost: 0, hasScene: true, zonesLeft: 0 }] },
    scenes: [{ locationId: 'p1', name: 'Pier', plan: [], probeTools: [], zones: [{ id: 'z1', label: 'Bench', shape: { kind: 'rect', x: 0, y: 0, w: 1, h: 1 }, reveal: 'visible', inspected: true }] }],
    people: [{ id: 'w1', name: 'Wit Ness', role: 'witness', description: '' }, { id: 'w2', name: 'Never Named', role: 'x', description: '' }],
    suspects: [{
      id: 'a', name: 'Ann A', initials: 'AA', portraitTone: '#333', composure: 'composed', occupation: '', relationship: '',
      topics: [{ id: 't', label: '', state: 'open', tier: 0, claims: [{ id: 'cl1', text: 'I was home.', status: 'broken', pressed: false, canPress: false, press: 'done', pressCost: 0 }] }],
      log: [{ seq: 1, at, from: 'player', text: '', action: 'present', claimId: 'cl1', itemId: 'f1', outcome: 'break' }],
      interview: { open: false },
    }],
    notebook: {
      facts: [
        { id: 'f1', text: 'Ann was seen at the pier at 23:10.', time: '23:10', about: ['a'], source: { type: 'scene', ref: 'z1/d1', label: 'Bench' }, found: at, isNew: false },
        { id: 'f2', text: 'The phone rang at 00:40.', time: '00:40', about: ['w1'], source: { type: 'night', label: 'Night' }, found: at, isNew: true },
      ],
      evidence: [{ id: 'e1', code: 'E-1', name: 'Glove', kind: 'object', description: '', foundAt: 'Pier', reliability: '', locationId: 'p1', relatedPeople: [{ id: 'a', name: 'Ann A' }], found: at, isNew: false, analyses: [] }],
    },
    deductions: [
      { id: 'd1', kind: 'fill', title: 'Where was Ann?', prompt: '', status: 'confirmed', attempts: 1, isNew: false, conclusion: 'Ann was on the pier.', blanks: [{ id: 'b', type: 'fact', filled: 'f1' }, { id: 'c', type: 'evidence', filled: 'e1' }] },
      { id: 'd2', kind: 'fill', title: 'Who called?', prompt: '', status: 'open', attempts: 0, isNew: true, blanks: [{ id: 'b', type: 'person' }] },
    ],
  } as unknown as InvestigationView;
}

test('Detective: only the player’s own strings (deduction support, a lie caught)', () => {
  const b = buildBoard(view('detective'));
  assert.ok(b.links.length > 0);
  assert.ok(b.links.every((l) => !l.auto && (l.kind === 'support' || l.kind === 'refutes')));
  assert.ok(b.links.some((l) => l.from === 'deduction:d1' && l.to === 'fact:f1'));
  assert.ok(b.links.some((l) => l.from === 'contradiction:cl1' && l.to === 'fact:f1'));
  // nothing strung from an open question
  assert.ok(!b.links.some((l) => l.from === 'deduction:d2' || l.to === 'deduction:d2'));
});

test('Guided adds the notebook’s links as pale auto thread; layout does not move between levels', () => {
  const g = buildBoard(view('guided'));
  const d = buildBoard(view('detective'));
  assert.ok(g.links.some((l) => l.auto && l.kind === 'about'));
  assert.deepEqual(g.cards.map((c) => [c.id, c.x, c.y]), d.cards.map((c) => [c.id, c.x, c.y]));
});

test('only named people get a card; places, items and facts land under where they came from', () => {
  const b = buildBoard(view('guided'));
  assert.ok(b.cards.some((c) => c.id === 'person:w1'));
  assert.ok(!b.cards.some((c) => c.id === 'person:w2'), 'a person nothing names stays off the board');
  const place = b.cards.find((c) => c.id === 'place:p1')!;
  const glove = b.cards.find((c) => c.id === 'evidence:e1')!;
  assert.equal(glove.x, place.x);
  assert.ok(glove.y > place.y);
  assert.equal(b.cards.find((c) => c.id === 'fact:f1')!.x, place.x);
  // the night fact has no place: it goes to the loose papers
  assert.ok(b.sections.some((s) => s.key === 'files'));
  assert.equal(hitCard(b, glove.x + 4, glove.y + 4)?.id, glove.id);
});

test('the timeline reads a night in order (23:10 before 00:40)', () => {
  const b = buildBoard(view('guided'));
  assert.deepEqual(b.timeline.slots.map((s) => s.time), ['23:10', '00:40']);
  assert.ok(timeOrder('01:10') > timeOrder('23:50'));
  assert.ok(timeOrder('21:40') < timeOrder('23:00'));
});

test('W23: an item, and a fact read off a document, route to that item in the notebook', () => {
  const v = view('guided');
  v.notebook.facts.push({ id: 'f3', text: 'The glove is wet.', about: [], source: { type: 'document', ref: 'e1', label: 'Glove' }, found: at, isNew: false } as never);
  const b = buildBoard(v);
  assert.deepEqual(b.cards.find((c) => c.id === 'evidence:e1')!.nav, { to: 'notebook', evidenceId: 'e1' });
  assert.deepEqual(b.cards.find((c) => c.id === 'fact:f3')!.nav, { to: 'notebook', evidenceId: 'e1' });
  // a night fact has no document to open: the notebook itself
  assert.deepEqual(b.cards.find((c) => c.id === 'fact:f2')!.nav, { to: 'notebook' });
});

test('W24: every board route deep-links — the question, the close-up, the person', () => {
  const v = view('guided');
  v.notebook.facts.push(
    { id: 'f4', text: 'Ann lied about the time.', about: ['a'], source: { type: 'deduction', ref: 'd1', label: 'Where was Ann?' }, found: at, isNew: false } as never,
    { id: 'f5', text: 'Wit saw a car.', about: ['w1'], source: { type: 'claim', ref: 'cl1', label: 'Ann' }, found: at, isNew: false } as never,
  );
  const b = buildBoard(v);
  const nav = (id: string) => b.cards.find((c) => c.id === id)!.nav;
  // a deduction card (proven or open) opens that question; a fact deduced from one opens it too
  assert.deepEqual(nav('deduction:d1'), { to: 'deductions', deductionId: 'd1' });
  assert.deepEqual(nav('deduction:d2'), { to: 'deductions', deductionId: 'd2' });
  assert.deepEqual(nav('fact:f4'), { to: 'deductions', deductionId: 'd1' });
  // a scene fact opens the close-up of the spot it came from (z1 was examined)
  assert.deepEqual(nav('fact:f1'), { to: 'scene', locationId: 'p1', zoneId: 'z1' });
  // a named person opens People on that person; a suspect, their interview or their card in People
  assert.deepEqual(nav('person:w1'), { to: 'people', personId: 'w1' });
  assert.deepEqual(nav('suspect:a'), { to: 'person', suspectId: 'a' });
  assert.deepEqual(nav('contradiction:cl1'), { to: 'person', suspectId: 'a' });

  assert.deepEqual(navHref(v, nav('deduction:d1')), { href: '/desk/s/deductions?open=d1', push: false });
  assert.deepEqual(navHref(v, nav('fact:f1')), { href: '/desk/s/scene/p1?zone=z1', push: true });
  assert.deepEqual(navHref(v, nav('person:w1')), { href: '/desk/s/people?focus=w1', push: false });
  assert.deepEqual(navHref(v, nav('suspect:a')), { href: '/desk/s/people?focus=a', push: false });
  assert.deepEqual(navHref(v, { to: 'notebook', evidenceId: 'e 1' }), { href: '/desk/s/notebook?open=e%201', push: false });
  assert.deepEqual(navHref(v, { to: 'deductions' }), { href: '/desk/s/deductions', push: false });
  // an open interview is resumed (never started: that would cost time)
  (v.suspects[0].interview as { open: boolean }).open = true;
  assert.deepEqual(navHref(v, { to: 'person', suspectId: 'a' }), { href: '/desk/s/interview/a', push: true });
});

test('W24: a scene fact from a spot not yet examined opens the scene, not a close-up that would cost time', () => {
  const v = view('guided');
  v.scenes[0].zones[0].inspected = false;
  const b = buildBoard(v);
  assert.deepEqual(b.cards.find((c) => c.id === 'fact:f1')!.nav, { to: 'scene', locationId: 'p1' });
});

test('W24: whole board fits both ways, centred; pinch can reach it', () => {
  // a tall board on a phone: height decides
  const f = fitCamera(375, 600, 1536, 4800);
  assert.ok(f.s * 4800 <= 600 - 24 + 1e-6 && f.s * 1536 <= 375);
  assert.ok(Math.abs(f.y - (600 - 4800 * f.s) / 2) < 1e-9);
  assert.ok(Math.abs(f.x - (375 - 1536 * f.s) / 2) < 1e-9);
  assert.ok(f.x > 0, 'centred across');
  // a wide board on a wide window: width decides
  const w = fitCamera(1200, 900, 3000, 1000);
  assert.ok(Math.abs(w.s * 3000 - (1200 - 24)) < 1e-6);
  // never blown up past 1:1
  assert.equal(fitCamera(1200, 900, 300, 200).s, 1);
  // the pinch floor is the whole board when it is big, the reading floor when it is small
  assert.equal(minScale(375, 600, 1536, 4800), f.s);
  assert.equal(minScale(1200, 900, 300, 200), READ_MIN_SCALE);
});

test('W24: a fitted (smaller-than-window) board can sit centred; a big one stops at its edges', () => {
  // content smaller than the view: the centred offset is allowed
  assert.equal(clampPan(140, 375, 100), 140);
  assert.equal(clampPan(900, 375, 100), 375 - 100 + PAN_SLACK);
  // content larger: the old behaviour (drag until the far edge is in view, plus slack)
  assert.equal(clampPan(200, 375, 1000), PAN_SLACK);
  assert.equal(clampPan(-5000, 375, 1000), 375 - 1000 - PAN_SLACK);
});

test('W24: following a string brings the card to the middle at a readable zoom', () => {
  const card = { x: 1000, y: 2000, w: 160, h: 92 };
  const cam = cardCamera(card, 375, 700, 0.3);
  assert.equal(cam.s, 0.75);
  assert.ok(Math.abs(cam.x + (card.x + card.w / 2) * cam.s - 375 / 2) < 1e-9);
  assert.ok(cam.y + (card.y + card.h / 2) * cam.s < 700 / 2, 'a little above the middle (the sheet sits low)');
  assert.equal(cardCamera(card, 375, 700, 1.4).s, 1.4, 'a closer zoom is kept');
});
