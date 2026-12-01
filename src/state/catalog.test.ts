import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hqHeading, newCaseId, paywallHero } from './catalog.ts';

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
