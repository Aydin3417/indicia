// PLAYTEST_V7 regressions (docs/PLAYTEST_V7.md).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { GameService } from '../service.ts';
import { FileStore } from '../store/fileStore.ts';

test('the case list says when each open session last changed, so HQ can resume the most recent one', async () => {
  const s = new GameService(new FileStore(mkdtempSync(path.join(tmpdir(), 'indicia-pt7-'))), { provider: null, priceIn: 0, priceOut: 0 }, { perMinute: 1000 });
  const U = 'dev-pt7-0001';
  const tutorial = await s.startSession(U, 'first-watch', false);
  await new Promise((ok) => setTimeout(ok, 5));
  const kessler = await s.startSession(U, 'kessler-workshop', false);
  const list = await s.listCases(U, 'en');
  const fw = list.find((c) => c.id === 'first-watch')!.session!;
  const kw = list.find((c) => c.id === 'kessler-workshop')!.session!;
  assert.equal(fw.id, tutorial.sessionId);
  assert.equal(kw.id, kessler.sessionId);
  assert.equal(typeof fw.updatedAt, 'number');
  assert.equal(typeof kw.updatedAt, 'number');
  assert.ok(kw.updatedAt! > fw.updatedAt!, 'the case started last is the most recent');
});
