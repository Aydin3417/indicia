import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hqHeading, keepTogether, libraryOrder, newCaseId, nextCase, paywallHero } from './catalog.ts';

const cases = [
  { id: 'kessler', tier: 'free' },
  { id: 'first-watch', tier: 'free', tutorial: true },
  { id: 'fennick-yard', tier: 'plus' },
  { id: 'skarnes-point', tier: 'plus' },
  { id: 'meteorite-gallery', tier: 'plus' },
] as never[];
const covers = new Set(['kessler', 'first-watch', 'fennick-yard', 'skarnes-point']);
const has = (id: string) => covers.has(id);

test('paywall: the newest Plus case that has a cover, not the oldest', () => {
  assert.equal(paywallHero(cases, has, undefined, 'fennick-yard'), 'skarnes-point');
  assert.equal(paywallHero(cases, (id) => id !== 'skarnes-point' && has(id), undefined, 'x'), 'fennick-yard');
  assert.equal(paywallHero(cases, has, 'fennick-yard'), 'fennick-yard'); // the case the player tapped wins
  assert.equal(paywallHero(cases, has, 'meteorite-gallery', 'fb'), 'skarnes-point'); // no cover: not the hero
  assert.equal(paywallHero(null, has, undefined, 'fb'), 'fb');
});

test('"new" badge: the newest non-tutorial case until it is opened', () => {
  assert.equal(newCaseId(cases), 'meteorite-gallery');
  const opened = (cases as { id: string }[]).map((c) => (c.id === 'meteorite-gallery' ? { ...c, session: { id: 's', status: 'active' } } : c)) as never[];
  assert.equal(newCaseId(opened), undefined);
});

test('HQ heading: a default name gives way to the rank', () => {
  assert.deepEqual(hqHeading('Investigator', ['Investigator', 'Komiser'], 'Komiser', 'Başkomiser'), { title: 'Başkomiser', rankLine: false });
  assert.deepEqual(hqHeading('Komiser', ['Investigator', 'Komiser'], 'Komiser', 'Komiser Yardımcısı'), { title: 'Komiser Yardımcısı', rankLine: false });
  assert.deepEqual(hqHeading('Ayla', ['Investigator', 'Komiser'], 'Komiser', 'Başkomiser'), { title: 'Ayla', rankLine: true });
});

test('library: the case with the new badge leads; the rest keep catalogue order (V8)', () => {
  const ids = (xs: { id: string }[]) => xs.map((c) => c.id);
  assert.deepEqual(ids(libraryOrder(cases as { id: string; tier: 'free' | 'plus' }[])), ['meteorite-gallery', 'kessler', 'first-watch', 'fennick-yard', 'skarnes-point']);
  const opened = (cases as { id: string }[]).map((c) => (c.id === 'meteorite-gallery' ? { ...c, session: { status: 'active' } } : c)) as never[];
  assert.deepEqual(ids(libraryOrder<{ id: string; tier: 'plus' }>(opened)), ['kessler', 'first-watch', 'fennick-yard', 'skarnes-point', 'meteorite-gallery']);
  assert.deepEqual(libraryOrder([]), []);
});

test('paywall list: a title never breaks inside itself (V8)', () => {
  assert.equal(keepTogether('Kül ve Sır'), 'Kül ve Sır');
  assert.ok(!/ /.test(keepTogether('Hiçbir Şey Çalınmadı')));
});

// ── W17: the next case (verdict "what next" and HQ "on your desk")
type E = { id: string; tier: 'free' | 'plus'; tutorial?: boolean; locked?: boolean; bestStars?: number; session?: { id: string; status: 'active' | 'closed'; stars?: number; updatedAt?: number } };
const catalogue = (plus: boolean, played: Record<string, Partial<E>> = {}): never[] =>
  ([
    { id: 'kessler', tier: 'free' },
    { id: 'first-watch', tier: 'free', tutorial: true },
    { id: 'fennick-yard', tier: 'plus' },
    { id: 'skarnes-point', tier: 'plus' },
    { id: 'meteorite-gallery', tier: 'plus' },
  ] as E[]).map((c) => ({ ...c, locked: c.tier === 'plus' && !plus, ...played[c.id] })) as never[];
const closed = (stars = 3) => ({ session: { id: 's', status: 'closed' as const, stars }, bestStars: stars });
const active = (at: number) => ({ session: { id: 's', status: 'active' as const, updatedAt: at } });

test('next case: a brand-new player gets the tutorial', () => {
  assert.deepEqual(nextCase(catalogue(false), { plus: false }), { kind: 'case', id: 'first-watch' });
  assert.deepEqual(nextCase(catalogue(true), { plus: true }), { kind: 'case', id: 'first-watch' });
});

test('next case: a Plus player who just closed case 5 is offered an unplayed Plus case, not free Kessler (PLAYTEST_V8)', () => {
  const c = catalogue(true, { 'first-watch': closed(), 'meteorite-gallery': closed(3) });
  assert.deepEqual(nextCase(c, { plus: true, after: 'meteorite-gallery' }), { kind: 'case', id: 'skarnes-point' });
  // the just-closed case may still read "active" in a stale catalogue: never suggested
  const stale = catalogue(true, { 'first-watch': closed(), 'meteorite-gallery': active(9) });
  assert.deepEqual(nextCase(stale, { plus: true, after: 'meteorite-gallery' }), { kind: 'case', id: 'skarnes-point' });
  // HQ (no `after`): the same pick once the catalogue is fresh
  assert.deepEqual(nextCase(c, { plus: true }), { kind: 'case', id: 'skarnes-point' });
  // every Plus case played: then the free one
  const plusDone = catalogue(true, { 'first-watch': closed(), 'fennick-yard': closed(), 'skarnes-point': closed(), 'meteorite-gallery': closed() });
  assert.deepEqual(nextCase(plusDone, { plus: true }), { kind: 'case', id: 'kessler' });
});

test('next case: a free player gets the next free case, then a Plus teaser (newest), never a locked case as "case"', () => {
  assert.deepEqual(nextCase(catalogue(false, { 'first-watch': closed() }), { plus: false, after: 'first-watch' }), { kind: 'case', id: 'kessler' });
  const freeDone = catalogue(false, { 'first-watch': closed(), kessler: closed(2) });
  assert.deepEqual(nextCase(freeDone, { plus: false, after: 'kessler' }), { kind: 'teaser', id: 'meteorite-gallery' });
  // `locked` is the server's word on ownership; `plus` only matters for old entries without it
  const promo = (catalogue(false, { 'first-watch': closed(), kessler: closed() }) as E[]).map((x) => (x.id === 'fennick-yard' ? { ...x, locked: false } : x)) as never[];
  assert.deepEqual(nextCase(promo, { plus: false }), { kind: 'case', id: 'fennick-yard' });
});

test('next case: an open investigation comes first (most recently touched); the tutorial never after a closed case', () => {
  const c = catalogue(true, { kessler: active(5), 'fennick-yard': active(8) });
  assert.deepEqual(nextCase(c, { plus: true }), { kind: 'resume', id: 'fennick-yard' });
  assert.deepEqual(nextCase(c, { plus: true, after: 'fennick-yard' }), { kind: 'resume', id: 'kessler' });
  // a player who skipped the tutorial and closed Kessler is not sent back to the tutorial
  assert.deepEqual(nextCase(catalogue(false, { kessler: closed() }), { plus: false, after: 'kessler' }), { kind: 'teaser', id: 'meteorite-gallery' });
});

test('next case: nothing new left → the cold case if open, else the weakest case to replay, else nothing', () => {
  const done = (s: number) => catalogue(true, { kessler: closed(s), 'first-watch': closed(1), 'fennick-yard': closed(3), 'skarnes-point': closed(3), 'meteorite-gallery': closed(3) });
  assert.deepEqual(nextCase(done(2), { plus: true, coldOpen: true }), { kind: 'cold' });
  assert.deepEqual(nextCase(done(2), { plus: true }), { kind: 'replay', id: 'kessler' }); // the tutorial is not a replay
  assert.equal(nextCase(done(3), { plus: true }), null);
  assert.equal(nextCase(null, { plus: true }), null);
});
