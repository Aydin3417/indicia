// W29-M: the client half of the money path, with a fake store and a fake API (no device, no RevenueCat).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buyPlan, restorePlan, watchEntitlement } from './flow';
import { classifyStoreError, failureKey } from './errors';
import type { Plan, PurchaseOutcome, Store } from './types';

type P = { plan: 'free' | 'plus' };
const PLAN: Plan = { id: 'indicia_plus_annual', title: 'Annual', price: '₺449,99', period: 'year' };
const noSleep = async () => {};

function fakeStore(purchase: PurchaseOutcome | Error, restore: PurchaseOutcome | Error = { ok: true }, kind: Store['kind'] = 'store') {
  const calls: string[] = [];
  return {
    calls,
    store: {
      kind,
      async purchase() { calls.push('purchase'); if (purchase instanceof Error) throw purchase; return purchase; },
      async restore() { calls.push('restore'); if (restore instanceof Error) throw restore; return restore; },
    },
  };
}

/** Answers each syncEntitlement call from the list (a value, or an error to throw). */
function fakeApi(answers: (P | Error)[]) {
  const grants: boolean[] = [];
  let i = 0;
  return {
    grants,
    api: {
      async syncEntitlement(devGrant = false) {
        grants.push(devGrant);
        const a = answers[Math.min(i++, answers.length - 1)]!;
        if (a instanceof Error) throw a;
        return a;
      },
      async me() { return { plan: 'free' as const }; },
    },
  };
}
const httpError = (status: number) => Object.assign(new Error(`http ${status}`), { status });
const free: P = { plan: 'free' };
const plus: P = { plan: 'plus' };

test('purchase success: the server is asked (never the app) and Plus comes back at once', async () => {
  const { store, calls } = fakeStore({ ok: true });
  const { api, grants } = fakeApi([plus]);
  const r = await buyPlan({ store, api, sleep: noSleep }, PLAN);
  assert.equal(r.kind, 'active');
  assert.deepEqual(calls, ['purchase']);
  assert.deepEqual(grants, [false], 'a real store never asks for a dev grant');
});

test('purchase success while RevenueCat lags: re-checked a few times, then active', async () => {
  const { store } = fakeStore({ ok: true });
  const { api, grants } = fakeApi([free, httpError(503), plus]);
  const waits: number[] = [];
  const r = await buyPlan({ store, api, sleep: async (ms) => { waits.push(ms); } }, PLAN);
  assert.equal(r.kind, 'active');
  assert.equal(grants.length, 3);
  assert.deepEqual(waits, [1500, 4000]);
});

test('purchase success but the server never confirms: unconfirmed (the page keeps watching), not an error', async () => {
  const { store } = fakeStore({ ok: true });
  const r = await buyPlan({ store, api: fakeApi([free]).api, sleep: noSleep }, PLAN);
  assert.equal(r.kind, 'unconfirmed');
  const offline = await buyPlan({ store, api: fakeApi([httpError(0)]).api, sleep: noSleep }, PLAN);
  assert.equal(offline.kind, 'unconfirmed');
});

test('a 429 from the sync budget stops the re-checks (the listener and webhook finish the job)', async () => {
  const { store } = fakeStore({ ok: true });
  const { api, grants } = fakeApi([free, httpError(429), plus]);
  const r = await buyPlan({ store, api, sleep: noSleep }, PLAN);
  assert.equal(r.kind, 'unconfirmed');
  assert.equal(grants.length, 2);
});

test('cancelled says nothing; Ask to Buy is pending (never an error); store failures are classified', async () => {
  const cancelled = await buyPlan({ store: fakeStore({ ok: false, failure: 'cancelled' }).store, api: fakeApi([free]).api }, PLAN);
  assert.equal(cancelled.kind, 'cancelled');
  const { api, grants } = fakeApi([free]);
  const pending = await buyPlan({ store: fakeStore({ ok: false, failure: 'pending' }).store, api }, PLAN);
  assert.equal(pending.kind, 'pending');
  assert.equal(grants.length, 0, 'nothing to confirm while the payment waits for approval');
  const net = await buyPlan({ store: fakeStore({ ok: false, failure: 'network' }).store, api: fakeApi([free]).api }, PLAN);
  assert.deepEqual(net, { kind: 'failed', failure: 'network' });
  const thrown = await buyPlan({ store: fakeStore(new Error('native crash')).store, api: fakeApi([free]).api }, PLAN);
  assert.deepEqual(thrown, { kind: 'failed', failure: 'unknown' });
});

test('development (test store): the purchase asks the dev server for a grant', async () => {
  const { store } = fakeStore({ ok: true }, { ok: true }, 'test');
  const { api, grants } = fakeApi([plus]);
  assert.equal((await buyPlan({ store, api, sleep: noSleep }, PLAN)).kind, 'active');
  assert.deepEqual(grants, [true]);
  // a production server refuses the grant (400): "not on sale here", never "payment received"
  const refused = await buyPlan({ store, api: fakeApi([httpError(400)]).api, sleep: noSleep }, PLAN);
  assert.deepEqual(refused, { kind: 'failed', failure: 'unavailable' });
});

test('restore: with a purchase → restored; without → "none" (an answer, not an error); failures stay failures', async () => {
  const yes = await restorePlan({ store: fakeStore({ ok: true }).store, api: fakeApi([plus]).api });
  assert.equal(yes.kind, 'restored');
  const { api, grants } = fakeApi([free]);
  const none = await restorePlan({ store: fakeStore({ ok: true }).store, api });
  assert.equal(none.kind, 'none');
  assert.deepEqual(grants, [false], 'restore never asks for a grant');
  const net = await restorePlan({ store: fakeStore({ ok: true }, { ok: false, failure: 'network' }).store, api: fakeApi([free]).api });
  assert.deepEqual(net, { kind: 'failed', failure: 'network' });
  const server = await restorePlan({ store: fakeStore({ ok: true }).store, api: fakeApi([new Error('Could not reach the store')]).api });
  assert.equal(server.kind, 'failed');
  assert.equal((server as { message?: string }).message, 'Could not reach the store');
});

test('watchEntitlement: finds Plus when it arrives, survives offline steps, stops when cancelled', async () => {
  const answers: (P | Error)[] = [new Error('offline'), free, plus];
  let i = 0;
  const api = { async me() { const a = answers[i++]!; if (a instanceof Error) throw a; return a; } };
  let got: P | null = null;
  await new Promise<void>((done) => {
    watchEntitlement(api, (p) => { got = p; done(); }, { delays: [1, 1, 1, 1], sleep: noSleep });
  });
  assert.deepEqual(got, plus);

  let calls = 0;
  const stop = watchEntitlement({ async me() { calls++; return plus; } }, () => assert.fail('stopped'), { delays: [5], sleep: (ms) => new Promise((r) => setTimeout(r, ms)) });
  stop();
  await new Promise((r) => setTimeout(r, 20));
  assert.equal(calls, 0);
});

test('RevenueCat error codes map to what the paywall says', () => {
  assert.equal(classifyStoreError({ code: '1' }), 'cancelled');
  assert.equal(classifyStoreError({ userCancelled: true, code: '0' }), 'cancelled');
  assert.equal(classifyStoreError({ code: '20' }), 'pending');
  assert.equal(classifyStoreError({ code: '10' }), 'network');
  assert.equal(classifyStoreError({ code: '35' }), 'network');
  assert.equal(classifyStoreError({ code: '3' }), 'not_allowed');
  assert.equal(classifyStoreError({ code: '6' }), 'already_owned');
  assert.equal(classifyStoreError({ code: '7' }), 'already_owned');
  assert.equal(classifyStoreError({ code: '23' }), 'unavailable');
  assert.equal(classifyStoreError(new Error('x')), 'unknown');
  assert.equal(classifyStoreError(undefined), 'unknown');
  assert.equal(failureKey('cancelled'), null);
  assert.equal(failureKey('pending'), 'purchases.fail.pending');
});
