import { test } from 'node:test';
import assert from 'node:assert/strict';
import { curveOrder, hqHeading, keepTogether, libraryOrder, newCaseId, nextCase, paywallHero, returningPlayer } from './catalog.ts';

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

test('library: playable first (tutorial, the new case, then gentlest), locked after (V8, W41)', () => {
  const ids = (xs: { id: string }[]) => xs.map((c) => c.id);
  assert.deepEqual(ids(libraryOrder(cases as { id: string; tier: 'free' | 'plus' }[])), ['first-watch', 'meteorite-gallery', 'kessler', 'fennick-yard', 'skarnes-point']);
  const opened = (cases as { id: string }[]).map((c) => (c.id === 'meteorite-gallery' ? { ...c, session: { status: 'active' } } : c)) as never[];
  assert.deepEqual(ids(libraryOrder<{ id: string; tier: 'plus' }>(opened)), ['first-watch', 'kessler', 'fennick-yard', 'skarnes-point', 'meteorite-gallery']);
  assert.deepEqual(libraryOrder([]), []);
  // W41 (P1#23): a free player's list no longer opens on a locked Advanced case; difficulty orders each group
  const free = [
    { id: 'first-watch', tier: 'free', tutorial: true, difficulty: 'beginner', durationMinutes: [15, 20] },
    { id: 'kessler', tier: 'free', difficulty: 'advanced', durationMinutes: [60, 90] },
    { id: 'nordbad', tier: 'free', difficulty: 'intermediate', durationMinutes: [40, 60] },
    { id: 'fennick', tier: 'plus', locked: true, difficulty: 'intermediate', durationMinutes: [40, 60] },
    { id: 'kaigata', tier: 'plus', locked: true, difficulty: 'advanced', durationMinutes: [60, 90] },
  ] as never[];
  assert.deepEqual(ids(libraryOrder(free)), ['first-watch', 'nordbad', 'kessler', 'kaigata', 'fennick']);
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

// ── W37-D6: the difficulty curve (audit K-1)
const real = (plus: boolean, played: Record<string, Partial<E>> = {}): never[] =>
  ([
    { id: 'kessler', tier: 'free', difficulty: 'intermediate', durationMinutes: [60, 100] },
    { id: 'first-watch', tier: 'free', tutorial: true, difficulty: 'beginner', durationMinutes: [8, 15] },
    { id: 'fennick', tier: 'plus', difficulty: 'intermediate', durationMinutes: [50, 80] },
    { id: 'voicemail', tier: 'plus', difficulty: 'advanced', durationMinutes: [45, 70] },
    { id: 'meteorite', tier: 'plus', difficulty: 'advanced', durationMinutes: [50, 80] },
    { id: 'nordbad', tier: 'free', difficulty: 'intermediate', durationMinutes: [30, 50] },
    { id: 'skarvoy', tier: 'plus', difficulty: 'expert', durationMinutes: [60, 90] },
    { id: 'reperbanen', tier: 'plus', difficulty: 'advanced', durationMinutes: [45, 70] },
    { id: 'kaigata', tier: 'plus', difficulty: 'advanced', durationMinutes: [45, 70] },
  ] as (E & { difficulty: string; durationMinutes: [number, number] })[]).map((c) => ({ ...c, locked: c.tier === 'plus' && !plus, ...played[c.id] })) as never[];

test('curve: after the tutorial a free player gets Nordbad (the gentler bridge), then Kessler', () => {
  assert.deepEqual(nextCase(real(false, { 'first-watch': closed() }), { plus: false, after: 'first-watch' }), { kind: 'case', id: 'nordbad' });
  assert.deepEqual(nextCase(real(false, { 'first-watch': closed(), nordbad: closed() }), { plus: false, after: 'nordbad' }), { kind: 'case', id: 'kessler' });
});

test('curve: a Plus player after the tutorial is offered an intermediate case, not the newest advanced one', () => {
  const pick = nextCase(real(true, { 'first-watch': closed() }), { plus: true, after: 'first-watch' });
  assert.equal(pick?.kind, 'case');
  const diff = (real(true) as { id: string; difficulty: string }[]).find((c) => c.id === (pick as { id: string }).id)?.difficulty;
  assert.equal(diff, 'intermediate');
  // and on HQ with a fresh catalogue
  assert.deepEqual(nextCase(real(true, { 'first-watch': closed() }), { plus: true }), pick);
});

test('curve: after three closed real cases today’s rule returns (Plus: the newest Plus case)', () => {
  const three = real(true, { 'first-watch': closed(), nordbad: closed(), kessler: closed(), fennick: closed() });
  assert.deepEqual(nextCase(three, { plus: true }), { kind: 'case', id: 'kaigata' });
  // two closed: still on the curve (the gentlest left is an advanced case, the shortest of them, catalogue order on a tie)
  const two = real(true, { 'first-watch': closed(), nordbad: closed(), kessler: closed() });
  assert.deepEqual(nextCase(two, { plus: true }), { kind: 'case', id: 'fennick' });
});

test('curve: never offers a locked case, and an open investigation still comes first', () => {
  assert.deepEqual(nextCase(real(false, { 'first-watch': closed(), nordbad: closed(), kessler: closed() }), { plus: false }), { kind: 'teaser', id: 'kaigata' });
  assert.deepEqual(nextCase(real(true, { 'first-watch': closed(), kaigata: active(4) }), { plus: true }), { kind: 'resume', id: 'kaigata' });
});

test('curve order: difficulty, then length, then the order given; unknown difficulty last', () => {
  const xs = [{ id: 'a', tier: 'free' }, { id: 'b', tier: 'free', difficulty: 'advanced' }, { id: 'c', tier: 'free', difficulty: 'intermediate', durationMinutes: [60, 90] }, { id: 'd', tier: 'free', difficulty: 'intermediate', durationMinutes: [30, 40] }] as never[];
  assert.deepEqual(curveOrder(xs).map((x: { id: string }) => x.id), ['d', 'c', 'b', 'a']);
});

// ── W41 (P2#22): a stale tutorial and a Plus player's next case
test('next case: an open tutorial never outranks a real case once the player has moved on', () => {
  const c = real(true, { 'first-watch': active(9), meteorite: closed(3) });
  const pick = nextCase(c, { plus: true, after: 'meteorite' });
  assert.notEqual((pick as { id: string }).id, 'first-watch');
  assert.notEqual(pick?.kind, 'resume');
  // a player who has only the tutorial open is still sent back to it
  assert.deepEqual(nextCase(real(false, { 'first-watch': active(3) }), { plus: false }), { kind: 'resume', id: 'first-watch' });
});

test('next case: a Plus player after a Plus case gets the newest unplayed Plus case, not a free one', () => {
  const c = real(true, { 'first-watch': closed(), reperbanen: closed(2) });
  assert.deepEqual(nextCase(c, { plus: true, after: 'reperbanen' }), { kind: 'case', id: 'kaigata' });
  assert.deepEqual(nextCase(c, { plus: true }), { kind: 'case', id: 'kaigata' });
});

test('returning player: a server file with a real case or a closed tutorial skips the title (W41)', () => {
  assert.equal(returningPlayer(real(false) as never[]), false);
  assert.equal(returningPlayer(real(false, { 'first-watch': active(1) }) as never[]), false);
  assert.equal(returningPlayer(real(false, { 'first-watch': closed() }) as never[]), true);
  assert.equal(returningPlayer(real(false, { nordbad: active(1) }) as never[]), true);
});
