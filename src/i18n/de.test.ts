// W33-L: German UI dictionary and locale helpers.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { en } from './en.ts';
import { de } from './de.ts';
import { intlTag, isPluralOne, localeFromTag } from './plural.ts';
import { fmtMinutes } from './duration.ts';

test('device tags map to the app language', () => {
  assert.equal(localeFromTag('de-DE'), 'de');
  assert.equal(localeFromTag('de-CH'), 'de');
  assert.equal(localeFromTag('tr-TR'), 'tr');
  assert.equal(localeFromTag('fr-FR'), 'en');
  assert.equal(localeFromTag(undefined), 'en');
});

test('German formatting: 24-hour clock, day-first dates, ß upper-cases to SS', () => {
  const at = new Date(Date.UTC(2026, 2, 14, 22, 30));
  assert.equal(at.toLocaleTimeString(intlTag('de'), { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' }), '22:30');
  assert.equal(at.toLocaleDateString(intlTag('de'), { timeZone: 'UTC' }), '14.3.2026');
  assert.equal('Straße'.toLocaleUpperCase(intlTag('de')), 'STRASSE');
  assert.equal(isPluralOne('de', 1), true);
  assert.equal(isPluralOne('de', 2), false);
});

test('the German shell dictionary has every English key with the same placeholders', () => {
  const ph = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(',');
  for (const k of Object.keys(en) as (keyof typeof en)[]) {
    assert.ok(de[k], `missing ${k}`);
    assert.equal(ph(de[k]), ph(en[k]), k);
  }
});

test('durations in German', () => {
  const t = (key: string, vars?: Record<string, string | number>) =>
    (de as Record<string, string>)[key].replace(/\{(\w+)\}/g, (_m, k: string) => String(vars?.[k]));
  assert.match(fmtMinutes(t, 90), /1 Std\. 30 Min\./);
});

test('quotation marks follow the content language; inner quotes nest', async () => {
  const { quoted, nestQuotes } = await import('./plural.ts');
  assert.equal(quoted('Ich war zu Hause.', 'de'), '„Ich war zu Hause.“');
  assert.equal(quoted('I was home.', 'en'), '“I was home.”');
  assert.equal(quoted(nestQuotes('Er sagte: „Geh.“', 'de'), 'de'), '„Er sagte: ‚Geh.‘“');
  assert.equal(quoted(nestQuotes('He said, “Go.”', 'en'), 'en'), '“He said, ‘Go.’”');
});
