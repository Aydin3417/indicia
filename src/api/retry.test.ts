// W19-R: the request loop under a bad network — offline, slow, 5xx, proxy pages, expired tokens.
import test from 'node:test';
import assert from 'node:assert/strict';
import { ApiFailure, sendWithRetry, type ResponseLike, type RetryOptions } from './retry';

const SERVER = 'HQ is not answering properly.';
const NET = 'Cannot reach headquarters.';

const reply = (status: number, body: unknown): ResponseLike => ({
  status, ok: status >= 200 && status < 300,
  json: async () => (typeof body === 'string' ? JSON.parse(body) : body),
});
const offline = () => { throw new ApiFailure(NET, 'network', 0); };

function harness(steps: Array<ResponseLike | (() => never)>, over: Partial<RetryOptions> = {}) {
  const calls: boolean[] = [];
  const waits: number[] = [];
  const opts: RetryOptions = {
    send: async (force) => {
      calls.push(force);
      const s = steps[Math.min(calls.length - 1, steps.length - 1)]!;
      return typeof s === 'function' ? s() : s;
    },
    retry: true,
    retries: 2,
    backoff: (a) => 100 * (a + 1),
    sleep: async (ms) => { waits.push(ms); },
    serverMessage: () => SERVER,
    ...over,
  };
  return { opts, calls, waits };
}

test('a GET survives two dropped connections and returns the third answer', async () => {
  const h = harness([offline, offline, reply(200, { ok: 1 })]);
  assert.deepEqual(await sendWithRetry(h.opts), { ok: 1 });
  assert.equal(h.calls.length, 3);
  assert.deepEqual(h.waits, [100, 200]);
});

test('offline for good: gives up after the retries with the network sentence (no infinite spinner)', async () => {
  const h = harness([offline]);
  await assert.rejects(sendWithRetry(h.opts), (e: unknown) => e instanceof ApiFailure && e.code === 'network' && e.message === NET);
  assert.equal(h.calls.length, 3);
});

test('a POST is never repeated on a network failure (it may have landed)', async () => {
  const h = harness([offline, reply(200, {})], { retry: false });
  await assert.rejects(sendWithRetry(h.opts), (e: unknown) => e instanceof ApiFailure && e.code === 'network');
  assert.equal(h.calls.length, 1);
});

test('502/503/504 are retried for idempotent requests, not for POSTs', async () => {
  const get = harness([reply(503, '<html>'), reply(200, [1])]);
  assert.deepEqual(await sendWithRetry(get.opts), [1]);
  const post = harness([reply(503, '<html>'), reply(200, [1])], { retry: false });
  await assert.rejects(sendWithRetry(post.opts), (e: unknown) => e instanceof ApiFailure && e.status === 503 && e.message === SERVER);
  assert.equal(post.calls.length, 1);
});

test('a 500 with no game error, or a proxy page, reads as the localised server sentence, never "HTTP 500"', async () => {
  for (const body of ['<html>Bad gateway</html>', { error: 'Something went wrong on our side.', code: 'server' }, '']) {
    const h = harness([reply(500, body)]);
    await assert.rejects(sendWithRetry(h.opts), (e: unknown) => e instanceof ApiFailure && e.message === SERVER && e.code === 'server' && e.status === 500);
  }
});

test('a game refusal keeps the server sentence, code and reason', async () => {
  const h = harness([reply(409, { error: 'The day is over.', code: 'conflict', reason: 'no_time' })]);
  await assert.rejects(sendWithRetry(h.opts), (e: unknown) =>
    e instanceof ApiFailure && e.message === 'The day is over.' && e.code === 'conflict' && e.reason === 'no_time' && e.status === 409);
  assert.equal(h.calls.length, 1);
});

test('a 401 refreshes the token once and repeats; a second 401 is final', async () => {
  const ok = harness([reply(401, {}), reply(200, { me: 1 })], { retry: false });
  assert.deepEqual(await sendWithRetry(ok.opts), { me: 1 });
  assert.deepEqual(ok.calls, [false, true]);
  const bad = harness([reply(401, { error: 'Sign in again.', code: 'unauthorized' })], { retry: false });
  await assert.rejects(sendWithRetry(bad.opts), (e: unknown) => e instanceof ApiFailure && e.code === 'unauthorized');
  assert.equal(bad.calls.length, 2);
});

test('a 200 whose body is not JSON (captive portal) is an error, not undefined data', async () => {
  const h = harness([reply(200, '<html>Hotel wifi login</html>')]);
  await assert.rejects(sendWithRetry(h.opts), (e: unknown) => e instanceof ApiFailure && e.message === SERVER);
});
