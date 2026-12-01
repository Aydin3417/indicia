// Wave 17 (stream L): the confession is never lost. A reopened case replays it until the viewer has read it
// (FinaleView.confessionSeen, POST /v2/finale/seen), per player, idempotent, refused before there is a confession.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { kessler } from '../cases/kessler.ts';
import type { V2Response } from '../../shared/api.ts';
import * as A from './v2/actions.ts';
import { ActionError } from './actions.ts';
import { projectV2 } from './v2/projection.ts';
import { runPath } from './v2/validate.ts';
import { newSessionState } from './state.ts';
import { GameService } from '../service.ts';
import { FileStore } from '../store/fileStore.ts';
import { createApp } from '../http/app.ts';

test('confession seen: false after the confession, true once read, per player, idempotent', () => {
  const r = runPath(kessler, kessler.v2!.idealPath);
  assert.deepEqual(r.failures, []);
  const st = r.st;
  assert.equal(st.v2!.finale?.outcome, 'confession');
  const host = st.hostId;
  const view = () => projectV2(kessler, st, 's1', host, [], 'en');
  assert.ok(view().finale?.confession, 'the confession text is in the view');
  assert.equal(view().finale?.confessionSeen, false, 'not read yet: a reopened case replays it');

  const e = A.confessionSeen({ def: kessler, st, now: 1, locale: 'en', actorId: host });
  assert.equal(e.kind, 'confession_seen');
  assert.equal(e.outcome, 'seen');
  assert.equal(e.cost, 0);
  assert.equal(view().finale?.confessionSeen, true);
  assert.equal(A.confessionSeen({ def: kessler, st, now: 2, locale: 'en', actorId: host }).outcome, 'already');
  assert.deepEqual(st.v2!.finale?.confessionSeen, [host]);
  // another viewer of the same case (co-op teammate) still gets it
  assert.equal(projectV2(kessler, st, 's1', 'someone-else', [], 'en').finale?.confessionSeen, false);
});

test('confession seen: refused while the case is open and on a verdict with no confession; absent from the view there', () => {
  const st = newSessionState(kessler, 'h', 0);
  assert.throws(() => A.confessionSeen({ def: kessler, st, now: 1, locale: 'en', actorId: 'h' }), (e: unknown) => e instanceof ActionError && e.reason === 'phase');
  // a wrongful charge closes the case without a confession
  const w = newSessionState(kessler, 'h', 0);
  w.v2!.deductions['d-not-fall'] = { confirmed: true, attempts: 1, day: 1 };
  A.finaleStart({ def: kessler, st: w, now: 1, locale: 'en' }, 'jonas'); // thrown out
  A.finaleStart({ def: kessler, st: w, now: 2, locale: 'en' }, 'miriam'); // second wrong charge: closed, wrongful
  assert.equal(w.v2!.phase, 'closed');
  assert.equal(projectV2(kessler, w, 's2', 'h', [], 'en').finale?.confessionSeen, undefined);
  assert.throws(() => A.confessionSeen({ def: kessler, st: w, now: 3, locale: 'en', actorId: 'h' }), (e: unknown) => e instanceof ActionError && e.reason === 'phase');
});

test('HTTP: POST /v2/finale/seen answers 409 while the case is open, then marks a closed confession as read', async () => {
  const store = new FileStore(mkdtempSync(path.join(tmpdir(), 'indicia-w17-')));
  const service = new GameService(store, { provider: null, priceIn: 0, priceOut: 0 }, { perMinute: 1000 });
  const app = createApp(service, { allowDevAuth: true });
  const call = async (method: string, url: string, body?: unknown) => {
    const res = await app.request(url, { method, headers: { authorization: 'Bearer dev.player-0000017', 'content-type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body) });
    return { status: res.status, json: (await res.json()) as V2Response & { sessionId: string; reason?: string } };
  };
  const start = await call('POST', '/sessions', { caseId: kessler.id });
  assert.equal(start.status, 200, JSON.stringify(start.json));
  const seen = await call('POST', `/sessions/${start.json.sessionId}/v2/finale/seen`);
  assert.equal(seen.status, 409, JSON.stringify(seen.json));
  assert.equal(seen.json.reason, 'phase');

  // the same session, closed on a confession (the ideal run's state grafted in): unread → read
  const rec = (await store.getSession(start.json.sessionId))!;
  const run = runPath(kessler, kessler.v2!.idealPath);
  rec.state.v2 = run.st.v2;
  rec.state.statements = run.st.statements;
  rec.state.status = 'closed';
  await store.saveSession(rec);
  const before = await call('GET', `/sessions/${start.json.sessionId}/v2`);
  assert.equal((before.json as unknown as { finale?: { confessionSeen?: boolean } }).finale?.confessionSeen, false);
  const ok = await call('POST', `/sessions/${start.json.sessionId}/v2/finale/seen`);
  assert.equal(ok.status, 200, JSON.stringify(ok.json));
  assert.equal(ok.json.event.kind, 'confession_seen');
  assert.equal(ok.json.view.finale?.confessionSeen, true);
  const again = await call('GET', `/sessions/${start.json.sessionId}/v2`);
  assert.equal((again.json as unknown as { finale?: { confessionSeen?: boolean } }).finale?.confessionSeen, true);
});
