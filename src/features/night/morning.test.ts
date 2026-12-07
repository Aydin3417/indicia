import { test } from 'node:test';
import assert from 'node:assert/strict';
import { morningAfter } from './morning.ts';

const fork = (over: Record<string, unknown> = {}) => ({
  id: 'n1', title: 'Clara’s car', text: '', prompt: 'Seize it tonight?', defaultOption: 'morning', pending: false, chosen: 'tonight',
  options: [
    { id: 'tonight', label: 'Go yourself tonight', text: 'You take the car at midnight.', minutes: 60 },
    { id: 'morning', label: 'Leave it to the morning team', text: 'The lab has it by noon.', minutes: 0, lab: { analysisId: 'a', name: 'Car', minutes: 240 } },
  ],
  newFacts: ['f-car'], newEvidence: [],
  ...over,
});

const view = (over: Record<string, unknown> = {}, f: Record<string, unknown> | null = {}) => ({
  phase: 'investigating',
  clock: { day: 2 },
  briefing: { victim: { id: 'kessler' } },
  chips: { people: [{ type: 'person', id: 'clara', label: 'Clara Brandt' }, { type: 'person', id: 'jonas', label: 'Jonas Feld' }, { type: 'person', id: 'kessler', label: 'Paul Kessler' }] },
  notebook: {
    facts: [{ id: 'f-car', text: 'Clara’s car was seized at midnight; she knows.', about: ['clara', 'kessler'] }],
    evidence: [{ id: 'e-mud', code: 'E-9', name: 'Mud sample', relatedPeople: [{ id: 'jonas', name: 'Jonas Feld' }] }],
  },
  reports: [{ day: 1, ...(f ? { fork: fork(f) } : {}) }],
  ...over,
}) as never;

test('morning after a chased fork: what it gave and whom it touched (never the victim)', () => {
  const m = morningAfter(view());
  assert.ok(m);
  assert.equal(m.label, 'Go yourself tonight');
  assert.deepEqual(m.facts.map((x) => x.id), ['f-car']);
  assert.deepEqual(m.people, [{ id: 'clara', name: 'Clara Brandt' }]);
});

test('evidence grants link their related people too', () => {
  const m = morningAfter(view({}, { newFacts: [], newEvidence: ['e-mud'] }));
  assert.deepEqual(m?.evidence, [{ id: 'e-mud', label: 'E-9 Mud sample' }]);
  assert.deepEqual(m?.people.map((p) => p.id), ['jonas']);
});

test('no card: the morning team was chosen, still pending, nothing granted, not the morning after, or the day is over', () => {
  assert.equal(morningAfter(view({}, { chosen: 'morning' })), null);
  assert.equal(morningAfter(view({}, { pending: true, chosen: undefined })), null);
  assert.equal(morningAfter(view({}, { newFacts: [] })), null);
  assert.equal(morningAfter(view({ clock: { day: 3 } })), null);
  assert.equal(morningAfter(view({ phase: 'awaiting_finale' })), null);
  assert.equal(morningAfter(view({}, null)), null);
});
