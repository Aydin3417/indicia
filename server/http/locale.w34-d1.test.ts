// W34-D1: Ash and Glaze, The Voicemail and Nothing Was Stolen are complete in German: a German reader gets them in
// German (view and catalogue), no "englishOnly" flag, and every claim anchor is a substring of its German line.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { ALL_CASES } from '../cases/index.ts';
import { FileStore } from '../store/fileStore.ts';
import { GameService } from '../service.ts';
import { createApp } from './app.ts';
import { caseContentLocales, caseLocale, germanCoverage, tx } from '../engine/i18n.ts';
import type { CaseSummary, InvestigationView } from '../../shared/api.ts';

const IDS = ['fennick-yard', 'skarnes-point', 'meteorite-gallery'];
const CASES = IDS.map((id) => ALL_CASES.find((d) => d.id === id)!);

test('the three W34-D1 cases exist and are complete in German', () => {
  for (const d of CASES) {
    assert.ok(d, 'case registered');
    const c = germanCoverage(d);
    assert.equal(c.de, c.total, `${d.id}: ${c.de}/${c.total} German`);
    assert.deepEqual(caseContentLocales(d), ['en', 'tr', 'de']);
    assert.equal(caseLocale(d, 'de'), 'de');
  }
});

test('German claim anchors sit inside their German line', () => {
  for (const d of CASES) {
    for (const s of d.suspects) {
      for (const t of s.topics) {
        for (const tier of t.tiers) {
          for (const c of tier.claims ?? []) {
            if (!c.anchor) continue;
            assert.ok(tx(tier.line, 'de').includes(tx(c.anchor, 'de')), `${d.id}/${s.id}/${c.id}: anchor not in the German line`);
          }
        }
      }
    }
  }
});

test('catalogue and view in German for the three cases, no englishOnly', async () => {
  const store = new FileStore(mkdtempSync(path.join(tmpdir(), 'indicia-w34d1-')));
  const s = new GameService(store, { provider: null, priceIn: 0, priceOut: 0 }, { perMinute: 1000 });
  const app = createApp(s, { allowDevAuth: true });
  const call = async <T>(method: string, url: string, body?: unknown) => {
    const r = await app.request(url, {
      method,
      headers: { authorization: 'Bearer dev.w34-d1-de', 'content-type': 'application/json', 'accept-language': 'de' },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    return { status: r.status, json: (await r.json()) as T };
  };
  // a Plus reader (written before the first call, so the service does not create a free profile first)
  await store.saveProfile({ userId: 'dev-w34-d1-de', displayName: 'Kommissar', plan: 'plus', plusUntil: Date.now() + 86_400_000, createdAt: Date.now() });
  const res = await call<CaseSummary[]>('GET', '/cases');
  assert.equal(res.status, 200, JSON.stringify(res.json));
  const list = res.json;
  for (const d of CASES) {
    const c = list.find((x) => x.id === d.id)!;
    assert.equal(c.englishOnly, undefined, d.id);
    assert.equal(c.title, tx(d.meta.title, 'de'));
    assert.notEqual(c.title, tx(d.meta.title, 'en'));
    const start = await call<{ sessionId: string }>('POST', '/sessions', { caseId: d.id });
    assert.equal(start.status, 200, d.id);
    const view = (await call<InvestigationView>('GET', `/sessions/${start.json.sessionId}/v2`)).json;
    assert.equal(view.locale, 'de', d.id);
    assert.equal(view.case.title, tx(d.meta.title, 'de'));
    assert.doesNotMatch(JSON.stringify(view), /undefined/);
  }
});
