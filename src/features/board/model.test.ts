// W22: the board model on a small hand-made view (the full cases are replayed in server/engine/board.test.ts).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { InvestigationView } from '../../../shared/api';
import { buildBoard, hitCard, timeOrder } from './model.ts';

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
