import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hqHeading, keepTogether, libraryOrder, newCaseId, paywallHero } from './catalog.ts';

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
