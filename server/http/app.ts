// SERVER-ONLY. HTTP API. The same app runs on Node (dev) and Deno (Supabase Edge Function).
import { Hono, type Context } from 'hono';
import { cors } from 'hono/cors';
import { z } from 'zod';
import { GameService, ServiceError, isServiceError } from '../service.ts';
import { localeFromHeader } from '../engine/i18n.ts';
import type { Locale } from '../engine/types.ts';
import { authenticate, identifyToken, type AuthConfig, type Identity } from './auth.ts';
import type { AccountInfo, SignInProvider } from '../../shared/api.ts';

export type { AuthConfig } from './auth.ts';

type Env = { Variables: { userId: string; identity: Identity; locale: Locale | undefined } };

/** M2: which budget a request draws from (per user, per minute). */
function requestKind(method: string, path: string): 'action' | 'read' | 'join' | 'sync' | 'start' | 'write' {
  if (method === 'GET') return 'read';
  if (/\/rooms\/join$/.test(path)) return 'join';
  if (/\/me\/entitlement\/sync$/.test(path)) return 'sync';
  if (method === 'POST' && /\/sessions$/.test(path)) return 'start';
  if (/\/sessions\//.test(path)) return 'action';
  // wave 11: cold-case picks are cheap in-process actions (the store's per-play rev check guards the rest)
  if (/\/v2\/daily\//.test(path)) return 'action';
  return 'write';
}

/** M8: let the runtime finish background work after the response (Edge: waitUntil; Node: fire and forget). */
function inBackground(c: Context, p: Promise<unknown>) {
  const safe = p.catch(() => undefined);
  try {
    c.executionCtx.waitUntil(safe);
    return;
  } catch {
    // no execution context (Node, Deno.serve without one)
  }
  const edge = (globalThis as { EdgeRuntime?: { waitUntil?: (p: Promise<unknown>) => void } }).EdgeRuntime;
  if (edge?.waitUntil) edge.waitUntil(safe);
}

const id = z.string().min(1).max(80).regex(/^[a-zA-Z0-9_-]+$/);

const schemas = {
  start: z.object({ caseId: id, restart: z.boolean().optional(), mode: z.enum(['solo', 'coop']).optional() }),
  join: z.object({ code: z.string().min(4).max(12) }),
  lock: z.object({ locked: z.boolean() }),
  remove: z.object({ userId: z.string().min(1).max(80) }),
  rename: z.object({ displayName: z.string().min(1).max(40) }),
  // W32-S: the guest file to fold into the caller's kept file (its own access token proves it is the caller's)
  merge: z.object({ from: z.string().min(8).max(4096) }),
  // W32-S: optional on DELETE /me: a fresh Sign in with Apple authorization code, so Apple's tokens are revoked too
  erase: z.object({ appleAuthorizationCode: z.string().min(8).max(2048).optional() }),
  sync: z.object({ devGrant: z.boolean().optional() }),
  privacy: z.object({ analyticsOptOut: z.boolean() }),
  event: z.object({ name: z.string().min(1).max(40), props: z.record(z.string(), z.unknown()).optional() }),
  // ── v2
  locale: z.object({ locale: z.enum(['en', 'tr', 'de']).nullable() }),
  travel: z.object({ locationId: id }),
  inspect: z.object({ zoneId: id }),
  probe: z.object({ locationId: id, tool: z.enum(['uv', 'dust']), x: z.number().min(0).max(1), y: z.number().min(0).max(1) }),
  // wave 10 (W10-G, M1): a detail is found by a tap point (x, y) — or, in Guided play, by the view's id/token
  detail: z.object({
    zoneId: id, detailId: id.optional(), tool: z.enum(['torch', 'uv', 'dust', 'camera']).optional(),
    x: z.number().min(0).max(1).optional(), y: z.number().min(0).max(1).optional(),
  }).refine((b) => b.detailId !== undefined || (b.x !== undefined && b.y !== undefined), 'detailId or x and y'),
  // wave 10 (W10-G): "<line>" taps a whole line of a document
  collect: z.object({ evidenceId: id, key: z.string().regex(/^\d{1,3}(\.\d{1,3})?$/) }),
  assist: z.object({ level: z.enum(['guided', 'detective']) }),
  labSubmit: z.object({ analysisId: id }),
  labCollect: z.object({ analysisId: id.optional() }),
  suspect: z.object({ suspectId: id }),
  topic: z.object({ suspectId: id, topicId: id }),
  press: z.object({ suspectId: id, claimId: z.string().min(1).max(120).regex(/^[a-zA-Z0-9_.-]+$/) }),
  present: z.object({ suspectId: id, claimId: z.string().min(1).max(120).regex(/^[a-zA-Z0-9_.-]+$/), itemId: id }),
  ask: z.object({ suspectId: id, text: z.string().min(1).max(600), tone: z.enum(['neutral', 'firm', 'gentle']).optional() }),
  deduce: z.object({
    deductionId: id,
    fills: z.record(id, z.string().min(1).max(80)).optional(),
    order: z.array(id).max(30).optional(),
    outlier: id.optional(),
  }),
  finaleStart: z.object({ accusedId: id }),
  finaleAnswer: z.object({ itemId: id }),
  wait: z.object({ minutes: z.number().int().min(1).max(480).optional(), until: id.optional() }).refine((b) => (b.minutes === undefined) !== (b.until === undefined), 'minutes or until'),
  nightChoice: z.object({ optionId: id }),
  // ── wave 5: co-op team (no free text anywhere)
  intent: z.object({ kind: z.enum(['go', 'interview', 'lab']).nullable(), target: id.optional() }),
  done: z.object({ done: z.boolean() }),
  share: z.object({ itemId: id.optional() }),
  draft: z.object({
    deductionId: id,
    fills: z.record(id, z.string().max(80).regex(/^[a-zA-Z0-9_:.-]*$/)).optional(),
    order: z.array(id).max(30).optional(),
    outlier: z.string().max(80).regex(/^[a-zA-Z0-9_-]*$/).optional(),
  }),
  deduction: z.object({ deductionId: id }),
  suggest: z.object({ deductionId: id, blankId: id, value: z.string().min(1).max(80).regex(/^[a-zA-Z0-9_:.-]+$/) }),
  finaleSuggest: z.object({ itemId: id }),
  handover: z.object({ playerId: z.string().min(1).max(80) }),
  // ── wave 11: daily cold case. `day` is the day the client was shown; exactly one of pickId / proofId.
  dailyAnswer: z.object({
    day: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    pickId: z.string().regex(/^[dr]\d{1,2}$/).optional(),
    proofId: z.string().regex(/^[a-c]$/).optional(),
  }).refine((b) => (b.pickId === undefined) !== (b.proofId === undefined), 'pickId or proofId'),
};


const STATUS: Record<ServiceError['code'], 400 | 401 | 402 | 403 | 404 | 409 | 429 | 500> = {
  bad_request: 400, unauthorized: 401, quota: 402, locked: 403, not_found: 404, conflict: 409, rate_limited: 429, server: 500,
};

export function createApp(service: GameService, auth: AuthConfig, basePath = '') {
  const app = new Hono<Env>().basePath(basePath);
  app.use('*', cors({ origin: '*', allowHeaders: ['authorization', 'content-type', 'accept-language'], allowMethods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'] }));

  app.onError((err, c) => {
    if (isServiceError(err)) return c.json({ error: err.message, code: err.code, ...(err.reason ? { reason: err.reason } : {}) }, STATUS[err.code] ?? 500);
    if (err instanceof z.ZodError) return c.json({ error: 'Invalid request.', code: 'bad_request' }, 400);
    console.error('[api]', err);
    return c.json({ error: 'Something went wrong on our side.', code: 'server' }, 500);
  });

  app.notFound((c) => c.json({ error: 'Not found.', code: 'not_found' }, 404));

  app.get('/health', (c) => c.json({ ok: true }));

  // analytics are batched per request and sent after it, without holding the response (M8)
  app.use('*', async (c, next) => {
    await next();
    inBackground(c, service.flushAnalytics());
  });

  // RevenueCat authenticates with its own shared secret, not a player session. A 5xx makes RevenueCat retry later.
  app.post('/webhooks/revenuecat', async (c) => {
    const ok = await service.handleRevenueCatWebhook(c.req.header('authorization'), await c.req.json().catch(() => null));
    return ok ? c.json({ ok: true }) : c.json({ error: 'Unauthorized', code: 'unauthorized' }, 401);
  });

  app.use('*', async (c, next) => {
    if (c.req.method === 'OPTIONS' || c.req.path.endsWith('/health') || c.req.path.includes('/webhooks/')) return next();
    const identity = await authenticate(c.req.header('authorization'), auth);
    if (!identity) return c.json({ error: 'Sign in to continue.', code: 'unauthorized' }, 401);
    const userId = identity.userId;
    c.set('userId', userId);
    c.set('identity', identity);
    c.set('locale', localeFromHeader(c.req.header('accept-language')));
    await service.admit(userId, requestKind(c.req.method, c.req.path));
    return next();
  });

  const body = async <T extends z.ZodTypeAny>(c: Context, schema: T): Promise<z.infer<T>> => schema.parse(await c.req.json().catch(() => ({})));
  const uid = (c: Context<Env>) => c.get('userId');

  app.get('/cases', async (c) => c.json(await service.listCases(uid(c), c.get('locale'))));
  app.put('/me/locale', async (c) => c.json(await service.setLocale(uid(c), (await body(c, schemas.locale)).locale)));
  // W32-S: the profile says how the file is kept (guest, or under Apple / Google), read from the caller's token
  const account = (c: Context<Env>): AccountInfo => {
    const i = c.get('identity');
    return { anonymous: i.anonymous, providers: i.providers.filter((p): p is SignInProvider => p === 'apple' || p === 'google') };
  };
  app.get('/me', async (c) => c.json({ ...(await service.profile(uid(c), c.get('locale'))), account: account(c) }));
  // W32-S: fold a guest file (this device's, before signing in) into the caller's kept file, then erase the guest.
  // Only a guest file can be folded in: a kept file is never erased by someone holding one of its tokens.
  app.post('/me/merge', async (c) => {
    const from = await identifyToken((await body(c, schemas.merge)).from, auth);
    if (!from) return c.json({ error: 'That file could not be confirmed. Sign in again.', code: 'unauthorized' }, 401);
    if (!from.anonymous) return c.json({ error: 'Only a guest file can be brought along.', code: 'bad_request' }, 400);
    if (from.userId === uid(c)) return c.json({ error: 'That is the same file.', code: 'bad_request' }, 400);
    const r = await service.mergeAccount(uid(c), from.userId);
    return c.json({ ...r, profile: { ...(await service.profile(uid(c), c.get('locale'))), account: account(c) } });
  });
  app.put('/me', async (c) => c.json(await service.rename(uid(c), (await body(c, schemas.rename)).displayName)));
  // H6: erase the account (sessions, profile, quotas, analytics identity, sign-in identity where configured)
  // W32-S: a linked Apple / Google identity goes with the auth user; an Apple authorization code also revokes Apple's tokens
  app.delete('/me', async (c) => c.json(await service.deleteAccount(uid(c), await body(c, schemas.erase))));
  // W29-M: a copy of everything kept under this id (GDPR access / portability)
  app.get('/me/export', async (c) => c.json(await service.exportData(uid(c))));
  app.post('/me/entitlement/sync', async (c) => c.json(await service.syncEntitlement(uid(c), await body(c, schemas.sync))));
  app.post('/me/entitlement/dev-reset', async (c) => c.json(await service.devResetPlan(uid(c))));
  app.put('/me/privacy', async (c) => c.json(await service.setAnalyticsOptOut(uid(c), (await body(c, schemas.privacy)).analyticsOptOut)));
  app.post('/events', async (c) => {
    const b = await body(c, schemas.event);
    return c.json(await service.clientEvent(uid(c), b.name, b.props ?? {}));
  });

  app.post('/sessions', async (c) => {
    const b = await body(c, schemas.start);
    return c.json(await service.startSession(uid(c), b.caseId, !!b.restart, b.mode ?? 'solo'));
  });
  app.post('/rooms/join', async (c) => c.json(await service.joinRoom(uid(c), (await body(c, schemas.join)).code)));
  app.get('/sessions/:id/pulse', async (c) => c.json(await service.pulse(uid(c), id.parse(c.req.param('id')))));
  app.post('/sessions/:id/room/lock', async (c) => c.json(await service.lockRoom(uid(c), id.parse(c.req.param('id')), (await body(c, schemas.lock)).locked)));
  app.post('/sessions/:id/room/remove', async (c) => c.json(await service.removePlayer(uid(c), id.parse(c.req.param('id')), (await body(c, schemas.remove)).userId)));
  app.post('/sessions/:id/leave', async (c) => c.json(await service.leave(uid(c), id.parse(c.req.param('id')))));
  // ───────────────────────────── investigation desk (docs/CONTRACT_V2.md)
  const sid = (c: Context<Env>) => id.parse(c.req.param('id'));
  const loc = (c: Context<Env>) => c.get('locale');
  app.get('/sessions/:id/v2', async (c) => c.json(await service.viewV2(uid(c), sid(c), loc(c))));
  app.post('/sessions/:id/v2/travel', async (c) => c.json(await service.travel(uid(c), sid(c), (await body(c, schemas.travel)).locationId, loc(c))));
  app.post('/sessions/:id/v2/inspect', async (c) => c.json(await service.inspectZone(uid(c), sid(c), (await body(c, schemas.inspect)).zoneId, loc(c))));
  app.post('/sessions/:id/v2/probe', async (c) => {
    const b = await body(c, schemas.probe);
    return c.json(await service.probe(uid(c), sid(c), b.locationId, b.tool, b.x, b.y, loc(c)));
  });
  app.post('/sessions/:id/v2/detail', async (c) => {
    const b = await body(c, schemas.detail);
    return c.json(await service.inspectDetail(uid(c), sid(c), b.zoneId, b.detailId, b.tool, loc(c), b.x !== undefined && b.y !== undefined ? { x: b.x, y: b.y } : undefined));
  });
  app.post('/sessions/:id/v2/collect', async (c) => {
    const b = await body(c, schemas.collect);
    return c.json(await service.collectFact(uid(c), sid(c), b.evidenceId, b.key, loc(c)));
  });
  app.post('/sessions/:id/v2/lab', async (c) => c.json(await service.labSubmit(uid(c), sid(c), (await body(c, schemas.labSubmit)).analysisId, loc(c))));
  app.post('/sessions/:id/v2/lab/collect', async (c) => c.json(await service.labCollect(uid(c), sid(c), (await body(c, schemas.labCollect)).analysisId, loc(c))));
  app.post('/sessions/:id/v2/interview', async (c) => c.json(await service.interviewStart(uid(c), sid(c), (await body(c, schemas.suspect)).suspectId, loc(c))));
  app.post('/sessions/:id/v2/interview/leave', async (c) => c.json(await service.interviewLeave(uid(c), sid(c), (await body(c, schemas.suspect)).suspectId, loc(c))));
  app.post('/sessions/:id/v2/topic', async (c) => {
    const b = await body(c, schemas.topic);
    return c.json(await service.openTopic(uid(c), sid(c), b.suspectId, b.topicId, loc(c)));
  });
  app.post('/sessions/:id/v2/press', async (c) => {
    const b = await body(c, schemas.press);
    return c.json(await service.press(uid(c), sid(c), b.suspectId, b.claimId, loc(c)));
  });
  app.post('/sessions/:id/v2/present', async (c) => {
    const b = await body(c, schemas.present);
    return c.json(await service.present(uid(c), sid(c), b.suspectId, b.claimId, b.itemId, loc(c)));
  });
  app.post('/sessions/:id/v2/ask', async (c) => {
    const b = await body(c, schemas.ask);
    return c.json(await service.ask(uid(c), sid(c), b.suspectId, b.text, loc(c), b.tone));
  });
  app.post('/sessions/:id/v2/deduce', async (c) => {
    const b = await body(c, schemas.deduce);
    return c.json(await service.deduce(uid(c), sid(c), b.deductionId, { fills: b.fills, order: b.order, outlier: b.outlier }, loc(c)));
  });
  app.post('/sessions/:id/v2/wait', async (c) => c.json(await service.wait(uid(c), sid(c), await body(c, schemas.wait), loc(c))));
  app.post('/sessions/:id/v2/night-choice', async (c) => c.json(await service.nightChoice(uid(c), sid(c), (await body(c, schemas.nightChoice)).optionId, loc(c))));
  app.post('/sessions/:id/v2/hint',async (c) => c.json(await service.hintV2(uid(c), sid(c), loc(c))));
  app.post('/sessions/:id/v2/end-day', async (c) => c.json(await service.endDay(uid(c), sid(c), loc(c))));
  app.post('/sessions/:id/v2/assist', async (c) => c.json(await service.setAssist(uid(c), sid(c), (await body(c, schemas.assist)).level, loc(c))));
  app.post('/sessions/:id/v2/finale', async (c) => c.json(await service.finaleStart(uid(c), sid(c), (await body(c, schemas.finaleStart)).accusedId, loc(c))));
  app.post('/sessions/:id/v2/finale/seen', async (c) => c.json(await service.confessionSeen(uid(c), sid(c), loc(c))));
  app.post('/sessions/:id/v2/rewind', async (c) => c.json(await service.rewind(uid(c), sid(c), loc(c))));
  app.post('/sessions/:id/v2/finale/answer', async (c) => c.json(await service.finaleAnswer(uid(c), sid(c), (await body(c, schemas.finaleAnswer)).itemId, loc(c))));
  // ── wave 5: co-op team (CONTRACT_V2 §14)
  app.post('/sessions/:id/v2/intent', async (c) => {
    const b = await body(c, schemas.intent);
    return c.json(await service.intent(uid(c), sid(c), b.kind, b.target, loc(c)));
  });
  app.post('/sessions/:id/v2/done', async (c) => c.json(await service.doneForToday(uid(c), sid(c), (await body(c, schemas.done)).done, loc(c))));
  app.post('/sessions/:id/v2/share', async (c) => c.json(await service.share(uid(c), sid(c), (await body(c, schemas.share)).itemId, loc(c))));
  app.post('/sessions/:id/v2/draft', async (c) => {
    const b = await body(c, schemas.draft);
    return c.json(await service.draft(uid(c), sid(c), b.deductionId, { fills: b.fills, order: b.order, outlier: b.outlier }, loc(c)));
  });
  app.post('/sessions/:id/v2/draft/clear', async (c) => c.json(await service.clearDraft(uid(c), sid(c), (await body(c, schemas.deduction)).deductionId, loc(c))));
  app.post('/sessions/:id/v2/draft/suggest', async (c) => {
    const b = await body(c, schemas.suggest);
    return c.json(await service.suggest(uid(c), sid(c), b.deductionId, b.blankId, b.value, loc(c)));
  });
  app.post('/sessions/:id/v2/finale/suggest', async (c) => c.json(await service.finaleSuggest(uid(c), sid(c), (await body(c, schemas.finaleSuggest)).itemId, loc(c))));
  app.post('/sessions/:id/v2/handover', async (c) => c.json(await service.handOver(uid(c), sid(c), (await body(c, schemas.handover)).playerId, loc(c))));
  app.post('/sessions/:id/v2/claim-lead', async (c) => c.json(await service.claimLead(uid(c), sid(c), loc(c))));

  // ── wave 11: the daily cold case (shared/api.ts DailyView; docs/handoff/W11-D.md). Free for everyone.
  app.get('/v2/daily', async (c) => c.json(await service.daily(uid(c), loc(c))));
  app.post('/v2/daily/start', async (c) => c.json(await service.dailyStart(uid(c), loc(c))));
  app.post('/v2/daily/answer', async (c) => c.json(await service.dailyAnswer(uid(c), await body(c, schemas.dailyAnswer), loc(c))));

  return app;
}
