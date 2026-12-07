// W33-L: German as the third language. The fallback contract: a case without complete German is served to a German
// reader in English as a whole (catalogue, desk, actions), marked `englishOnly`, never a crash and never a mix of
// German and English lines; the free cases and the daily cold case are German.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { GameService } from '../service.ts';
import { FileStore } from '../store/fileStore.ts';
import { createApp } from './app.ts';
import { ALL_CASES } from '../cases/index.ts';
import { COLD_CASES } from '../cold/cases/index.ts';
import { caseContentLocales, caseLocale, germanCoverage, isLocale, localeFromHeader, sys, SYS_KEYS, tx, durationText } from '../engine/i18n.ts';
import { S_DE } from '../engine/i18n.de.ts';
import type { CaseSummary, DailyView, InvestigationView, V2Response } from '../../shared/api.ts';

const FREE = ALL_CASES.filter((d) => d.meta.tier === 'free');
const PLUS = ALL_CASES.filter((d) => d.meta.tier === 'plus');
// W34: Plus cases translated in full. Every case listed here must be complete in German; every Plus case not
// listed must still fall back to English as a whole.
const GERMAN_PLUS = new Set(['skarvoy-station', 'reperbanen-post', 'kaigata-radio']);
const PLUS_DE = PLUS.filter((d) => GERMAN_PLUS.has(d.id));
const PLUS_EN = PLUS.filter((d) => !GERMAN_PLUS.has(d.id));
const GERMAN = [...FREE, ...PLUS_DE];

function rig() {
  const store = new FileStore(mkdtempSync(path.join(tmpdir(), 'indicia-w33-')));
  const s = new GameService(store, { provider: null, priceIn: 0, priceOut: 0 }, { perMinute: 1000 });
  const app = createApp(s, { allowDevAuth: true });
  const call = async <T>(user: string, method: string, url: string, body?: unknown, lang = 'de') => {
    const r = await app.request(url, {
      method,
      headers: { authorization: `Bearer dev.${user}`, 'content-type': 'application/json', 'accept-language': lang },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    return { status: r.status, json: (await r.json()) as T };
  };
  const plus = (user: string) => store.saveProfile({ userId: `dev-${user}`, displayName: 'Kommissar', plan: 'plus', plusUntil: Date.now() + 86_400_000, createdAt: Date.now() });
  return { call, plus };
}

test('locale basics: header, guard, content fallback, durations', () => {
  assert.equal(localeFromHeader('de-AT,de;q=0.9,en;q=0.5'), 'de');
  assert.equal(localeFromHeader('fr-FR, de;q=0.4'), 'de');
  assert.equal(isLocale('de'), true);
  assert.equal(tx({ en: 'Back', tr: 'Geri', de: 'Zurück' }, 'de'), 'Zurück');
  assert.equal(tx({ en: 'Back', tr: 'Geri' }, 'de'), 'Back');
  assert.equal(durationText(105, 'de'), '1 Stunde 45 Minuten');
  assert.equal(durationText(120, 'de'), '2 Stunden');
});

test('every system string has German with the same {n} placeholders', () => {
  const ph = (s: string) => [...s.matchAll(/\{(\d+)\}/g)].map((m) => m[1]).sort().join(',');
  for (const [k, v] of Object.entries(SYS_KEYS)) {
    const en = (v as { en: string }).en;
    assert.ok(S_DE[k], `no German for ${k}`);
    assert.equal(ph(S_DE[k]), ph(en), `placeholders of ${k}`);
    assert.doesNotMatch(S_DE[k], /\bDetective\b(?! Plus)|Komiser/, k);
  }
  assert.equal(sys('day_title', 'de', 3), 'Tag 3');
});

test('the free cases and the translated Plus cases are complete in German; the other Plus cases fall back to English', () => {
  assert.equal(FREE.length, 3);
  assert.equal(PLUS_DE.length, GERMAN_PLUS.size, 'every listed German Plus case exists');
  for (const d of GERMAN) {
    const c = germanCoverage(d);
    assert.equal(c.de, c.total, `${d.id}: ${c.de}/${c.total} German`);
    assert.deepEqual(caseContentLocales(d), ['en', 'tr', 'de']);
    assert.equal(caseLocale(d, 'de'), 'de');
  }
  for (const d of PLUS_EN) {
    assert.equal(caseLocale(d, 'de'), 'en', d.id);
    assert.equal(caseLocale(d, 'tr'), 'tr', d.id);
  }
  // a partly German case is English as a whole, not a mix
  const partial = { ...PLUS[0], meta: { ...PLUS[0].meta, title: { en: 'X', tr: 'Y', de: 'Z' } } };
  assert.equal(caseLocale(partial, 'de'), 'en');
});

test('every daily cold case is German', () => {
  for (const c of COLD_CASES) {
    const cov = germanCoverage(c);
    assert.equal(cov.de, cov.total, `${c.id}: ${cov.de}/${cov.total}`);
  }
});

test('catalogue in German: German cases German, the rest English and marked englishOnly', async () => {
  const { call } = rig();
  const list = (await call<CaseSummary[]>('w33-de-list', 'GET', '/cases')).json;
  assert.equal(list.length, ALL_CASES.length);
  for (const c of list) {
    const def = ALL_CASES.find((d) => d.id === c.id)!;
    if (GERMAN.includes(def)) {
      assert.equal(c.englishOnly, undefined, c.id);
      assert.equal(c.title, tx(def.meta.title, 'de'));
      assert.notEqual(c.title, tx(def.meta.title, 'en'), `${c.id}: German title differs from English`);
    } else {
      assert.equal(c.englishOnly, true, c.id);
      assert.equal(c.title, tx(def.meta.title, 'en'));
      assert.equal(c.synopsis, tx(def.meta.synopsis, 'en'));
    }
  }
  // English and Turkish readers never see the flag
  for (const lang of ['en', 'tr']) {
    const l = (await call<CaseSummary[]>(`w33-list-${lang}`, 'GET', '/cases', undefined, lang)).json;
    assert.ok(l.every((c) => c.englishOnly === undefined), lang);
  }
});

test('a Plus case without German is playable by a German reader: English view, English action results, no crash', async (t) => {
  const { call, plus } = rig();
  const def = PLUS_EN[0];
  if (!def) return t.skip('every Plus case is German now');
  await plus('w33-de-plus');
  const start = await call<{ sessionId: string }>('w33-de-plus', 'POST', '/sessions', { caseId: def.id });
  assert.equal(start.status, 200);
  const view = (await call<InvestigationView>('w33-de-plus', 'GET', `/sessions/${start.json.sessionId}/v2`)).json;
  assert.equal(view.locale, 'en');
  assert.equal(view.case.title, tx(def.meta.title, 'en'));
  const json = JSON.stringify(view);
  assert.doesNotMatch(json, /undefined/);
  // an action round-trips in the same (English) content language
  const step = def.v2!.idealPath.find((s) => s.do === 'travel') as { do: 'travel'; to: string } | undefined;
  if (step) {
    const r = await call<V2Response>('w33-de-plus', 'POST', `/sessions/${start.json.sessionId}/v2/travel`, { locationId: step.to });
    assert.equal(r.status, 200, JSON.stringify(r.json));
    assert.equal(r.json.view.locale, 'en');
  }
});

test('a translated Plus case in German: German view and German action results', async () => {
  const { call, plus } = rig();
  for (const def of PLUS_DE) {
    await plus('w34-de-plus');
    const start = await call<{ sessionId: string }>('w34-de-plus', 'POST', '/sessions', { caseId: def.id });
    assert.equal(start.status, 200, def.id);
    const view = (await call<InvestigationView>('w34-de-plus', 'GET', `/sessions/${start.json.sessionId}/v2`)).json;
    assert.equal(view.locale, 'de', def.id);
    assert.equal(view.case.title, tx(def.meta.title, 'de'), def.id);
    assert.doesNotMatch(JSON.stringify(view), /undefined/, def.id);
    const step = def.v2!.idealPath.find((s) => s.do === 'travel') as { do: 'travel'; to: string } | undefined;
    if (step) {
      const r = await call<V2Response>('w34-de-plus', 'POST', `/sessions/${start.json.sessionId}/v2/travel`, { locationId: step.to });
      assert.equal(r.status, 200, JSON.stringify(r.json));
      assert.equal(r.json.view.locale, 'de', def.id);
    }
  }
});

test('a free case in German: German view, German briefing', async () => {
  const { call } = rig();
  const def = FREE.find((d) => !d.meta.tutorial)!;
  const start = await call<{ sessionId: string }>('w33-de-free', 'POST', '/sessions', { caseId: def.id });
  const view = (await call<InvestigationView>('w33-de-free', 'GET', `/sessions/${start.json.sessionId}/v2`)).json;
  assert.equal(view.locale, 'de');
  assert.equal(view.case.title, tx(def.meta.title, 'de'));
});

test('daily cold case in German', async () => {
  const { call } = rig();
  const v = (await call<DailyView>('w33-de-daily', 'GET', '/v2/daily')).json;
  const c = COLD_CASES[(v.number - 1) % COLD_CASES.length];
  assert.equal(JSON.stringify(v).includes(c.title.de!), true);
});

test('the profile accepts German as a choice', async () => {
  const { call } = rig();
  const r = await call('w33-de-me', 'PUT', '/me/locale', { locale: 'de' });
  assert.equal(r.status, 200);
  const me = (await call<{ locale?: string }>('w33-de-me', 'GET', '/me', undefined, 'en')).json;
  assert.equal(me.locale, 'de');
});
