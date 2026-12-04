// W28-X: the consistency tour. Captures every screen of the game at 375×812 @2x in EN and TR so the parallel W27
// packages can be compared side by side. Same harness as scripts/store/capture.ts (in-process API on a throw-away
// data dir, Metro web, headless muted Chromium over CDP), but no spoiler guard: these are for the team, not the store.
//
//   npx tsx scripts/w28/tour.ts --tag=before|after [--only=a,b] [--lang=en|tr] [--metro-ready]
//
// Output: docs/screens/w28/X/<tag>/<shot>-<lang>.png
import { spawn, type ChildProcess } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { serve } from '@hono/node-server';
import { GameService } from '../../server/service.ts';
import { FileStore } from '../../server/store/fileStore.ts';
import { createApp } from '../../server/http/app.ts';
import { ALL_CASES } from '../../server/cases/index.ts';
import { markedFacts, tx } from '../../server/engine/i18n.ts';
import { indexOf, shapeCenter } from '../../server/engine/v2/state.ts';
import type { CaseDefinition, Locale, PathStep } from '../../server/engine/types.ts';
import { Browser, wait } from '../store/cdp.ts';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const API_PORT = Number(process.env.TOUR_API_PORT ?? 8610);
const WEB_PORT = Number(process.env.TOUR_WEB_PORT ?? 8611);
const CDP_PORT = Number(process.env.TOUR_CDP_PORT ?? 8612);
const WEB = `http://localhost:${WEB_PORT}`;
const args = new Map(process.argv.slice(2).map((a) => { const [k, v] = a.replace(/^--/, '').split('='); return [k, v ?? '1'] as const; }));
const TAG = args.get('tag') ?? 'after';

const dataDir = mkdtempSync(path.join(tmpdir(), 'indicia-tour-data-'));
const store = new FileStore(dataDir);
const service = new GameService(store, { provider: null, priceIn: 0, priceOut: 0 }, { perMinute: 10_000 });
const app = createApp(service, { allowDevAuth: true });
const caseById = (id: string) => ALL_CASES.find((c) => c.id === id)!;

async function call<T = any>(user: string, method: string, url: string, locale: Locale, body?: unknown): Promise<T> {
  const res = await app.request(url, {
    method,
    headers: { authorization: `Bearer dev.${user}`, 'content-type': 'application/json', 'accept-language': locale },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const json = await res.json();
  if (res.status !== 200) throw new Error(`${method} ${url} → ${res.status} ${JSON.stringify(json)}`);
  return json as T;
}

function requests(def: CaseDefinition, step: PathStep): { url: string; body: unknown }[] {
  switch (step.do) {
    case 'travel': return [{ url: 'travel', body: { locationId: step.to } }];
    case 'inspect': {
      const hit = indexOf(def).zones.get(step.zone)!;
      if ((hit.zone.reveal ?? 'visible') === 'visible') return [{ url: 'inspect', body: { zoneId: step.zone } }];
      const [x, y] = shapeCenter(hit.zone.shape);
      return [{ url: 'probe', body: { locationId: hit.locationId, tool: hit.zone.reveal, x, y } }];
    }
    case 'detail': {
      const d = indexOf(def).zones.get(step.zone)!.zone.details.find((x) => x.id === step.detail)!;
      return [{ url: 'detail', body: { zoneId: step.zone, detailId: step.detail, tool: d.tool } }];
    }
    case 'collect': {
      const e = def.evidence.find((x) => x.id === step.evidence)!;
      let key = '';
      e.body!.forEach((line, i) => markedFacts(tx(line, 'en')).forEach((f, n) => { if (f === step.fact && !key) key = `${i}.${n}`; }));
      return [{ url: 'collect', body: { evidenceId: step.evidence, key } }];
    }
    case 'lab': return [{ url: 'lab', body: { analysisId: step.analysis } }];
    case 'labCollect': return [{ url: 'lab/collect', body: {} }];
    case 'interview': return [{ url: 'interview', body: { suspectId: step.suspect } }];
    case 'leave': return [{ url: 'interview/leave', body: { suspectId: step.suspect } }];
    case 'topic': return [{ url: 'topic', body: { suspectId: step.suspect, topicId: step.topic } }];
    case 'press': return [{ url: 'press', body: { suspectId: step.suspect, claimId: step.claim } }];
    case 'present': return [{ url: 'present', body: { suspectId: step.suspect, claimId: step.claim, itemId: step.item } }];
    case 'deduce':
    case 'wrongDeduce': return [{ url: 'deduce', body: { deductionId: step.deduction, fills: step.fills, order: step.order, outlier: step.outlier } }];
    case 'wrongPresent': return [{ url: 'present', body: { suspectId: step.suspect, claimId: step.claim, itemId: step.item } }];
    case 'wait': return [{ url: 'wait', body: step.until ? { until: step.until } : { minutes: step.minutes } }];
    case 'nightChoice': return [{ url: 'night-choice', body: { optionId: step.option } }];
    case 'endDay': return [{ url: 'end-day', body: {} }];
    case 'finale': return [{ url: 'finale', body: { accusedId: step.accused } }, ...step.answers.map((a) => ({ url: 'finale/answer', body: { itemId: a } }))];
  }
}

async function play(user: string, locale: Locale, caseId: string, upto?: number, mode?: 'coop'): Promise<string> {
  const def = caseById(caseId);
  const { sessionId } = await call<{ sessionId: string }>(user, 'POST', '/sessions', locale, { caseId, ...(mode ? { mode } : {}) });
  const steps = def.v2!.idealPath.slice(0, upto ?? def.v2!.idealPath.length);
  for (const step of steps) for (const r of requests(def, step)) await call(user, 'POST', `/sessions/${sessionId}/v2/${r.url}`, locale, r.body);
  return sessionId;
}

function stepIndex(caseId: string, pred: (s: PathStep) => boolean, nth = 0): number {
  const p = caseById(caseId).v2!.idealPath;
  let seen = 0;
  for (let i = 0; i < p.length; i++) if (pred(p[i]) && seen++ === nth) return i;
  throw new Error(`no such step in ${caseId}`);
}

const COACHED = ['scene', 'notebook', 'talk', 'present', 'deduction'];
let seq = 0;
const newUser = (tag: string, locale: Locale) => `tour-${locale}-${tag}-${(++seq).toString().padStart(3, '0')}-${Date.now().toString(36)}`.slice(0, 64);

async function seed(b: Browser, user: string | null, locale: Locale, sessions: string[] = [], extra: Record<string, unknown> = {}) {
  await b.seed({
    ...(user ? { 'indicia.token.v1': `dev.${user}` } : {}),
    'indicia.locale.v1': locale,
    'indicia.prefs.v1': JSON.stringify({ onboarded: true, haptics: false, idleAssist: false, briefed: sessions, coached: COACHED, dailyReminder: false, reminderAsked: true, ...extra }),
    'indicia.session.v1': JSON.stringify({ drafts: {}, introRead: sessions }),
    'indicia.sound.v1': JSON.stringify({ sfx: false, ambience: false }),
  });
}

async function player(tag: string, locale: Locale, plus = true) {
  const user = newUser(tag, locale);
  if (plus) await store.saveProfile({ userId: `dev-${user}`, displayName: locale === 'tr' ? 'Komiser' : 'Detective', plan: 'plus', plusUntil: Date.now() + 30 * 86_400_000, locale, createdAt: Date.now() - 20 * 86_400_000 });
  return user;
}

async function dismissNotes(b: Browser, locale: Locale) {
  for (let i = 0; i < 3; i++) {
    const p = await b.locate(locale === 'tr' ? 'Anladım' : 'Got it', { exact: true });
    if (!p) return;
    await b.clickAt(p.x, p.y);
    await wait(500);
  }
}

/** scroll the biggest scroller on the page by `dy` CSS px */
async function scroll(b: Browser, dy: number) {
  await b.eval(`(() => { let best = null, area = 0;
    for (const e of document.querySelectorAll('div')) { const st = getComputedStyle(e);
      if (!/(auto|scroll)/.test(st.overflowY) || e.scrollHeight <= e.clientHeight + 4) continue;
      const r = e.getBoundingClientRect(); const a = r.width * r.height; if (a > area) { area = a; best = e; } }
    if (best) best.scrollTop += ${dy}; })()`);
  await wait(900);
}

type Ctx = { b: Browser; locale: Locale; snap: (name: string) => Promise<void> };
type Shot = { name: string; run: (c: Ctx) => Promise<void> };
const K = 'kessler-workshop';
const FW = 'first-watch';
const tr = (l: Locale, en: string, t: string) => (l === 'tr' ? t : en);

// one mid-case session per locale, reused by the desk shots
const mid = new Map<Locale, { user: string; sid: string }>();
async function midCase(locale: Locale) {
  if (!mid.has(locale)) {
    const user = await player('mid', locale);
    const sid = await play(user, locale, K, stepIndex(K, (s) => s.do === 'endDay'));
    await call(user, 'POST', `/sessions/${sid}/v2/lab/collect`, locale, {}).catch(() => undefined);
    mid.set(locale, { user, sid });
  }
  return mid.get(locale)!;
}
async function openDesk(c: Ctx, route: string, settle = 5000) {
  const { user, sid } = await midCase(c.locale);
  await seed(c.b, user, c.locale, [sid]);
  await c.b.goto(`${WEB}/desk/${sid}${route}`, settle);
  await dismissNotes(c.b, c.locale);
  return { user, sid };
}

const SHOTS: Shot[] = [
  { name: 'title', run: async ({ b, locale, snap }) => { await seed(b, null, locale, [], { onboarded: false }); await b.goto(`${WEB}/`, 4000); await snap('title'); } },
  { name: 'onboarding', run: async ({ b, locale, snap }) => { await seed(b, null, locale, [], { onboarded: false }); await b.goto(`${WEB}/onboarding`, 4000); await snap('onboarding'); } },
  {
    name: 'hq-new',
    run: async ({ b, locale, snap }) => {
      const user = await player('new', locale, false);
      await seed(b, user, locale);
      await b.goto(`${WEB}/hq`, 5000); await snap('hq-new');
      await scroll(b, 700); await snap('hq-new-2');
      await scroll(b, 700); await snap('hq-new-3');
      await b.goto(`${WEB}/hq/dossier`, 4500); await snap('dossier-empty');
      await scroll(b, 700); await snap('dossier-empty-2');
      await b.goto(`${WEB}/hq/cases`, 4500); await snap('cases');
      await scroll(b, 700); await snap('cases-2');
      await scroll(b, 700); await snap('cases-3');
      await b.goto(`${WEB}/case/${K}`, 4500); await snap('case-detail');
      await scroll(b, 700); await snap('case-detail-2');
      await b.goto(`${WEB}/premium`, 4500); await snap('premium');
      await b.goto(`${WEB}/settings`, 3500); await snap('settings');
      await scroll(b, 700); await snap('settings-2');
      await b.goto(`${WEB}/credits`, 3500); await snap('credits');
      await scroll(b, 700); await snap('credits-2');
      await b.goto(`${WEB}/daily`, 4500); await snap('daily');
      await scroll(b, 700); await snap('daily-2');
    },
  },
  {
    name: 'career',
    run: async ({ b, locale, snap }) => {
      const user = await player('career', locale);
      const sids = [await play(user, locale, FW), await play(user, locale, K)];
      await seed(b, user, locale, sids);
      await b.goto(`${WEB}/hq`, 5000); await snap('hq-vet');
      await scroll(b, 700); await snap('hq-vet-2');
      await b.goto(`${WEB}/hq/dossier`, 5000); await snap('dossier');
      for (let i = 2; i <= 5; i++) { await scroll(b, 700); await snap(`dossier-${i}`); }
    },
  },
  {
    name: 'desk',
    run: async (c) => {
      const { b, snap } = c;
      await openDesk(c, ''); await snap('desk'); await scroll(b, 700); await snap('desk-2');
      await openDesk(c, '/notebook'); await snap('notebook'); await scroll(b, 700); await snap('notebook-2');
      for (const tab of [tr(c.locale, 'Evidence', 'Kanıt'), tr(c.locale, 'People', 'Kişiler'), tr(c.locale, 'Documents', 'Belgeler')]) {
        await openDesk(c, '/notebook');
        try { await b.click(tab); await wait(900); await snap(`notebook-${tab.toLowerCase().replace(/[^a-z]/g, '')}`); } catch { /* tab name differs */ }
      }
      await openDesk(c, '/people'); await snap('people'); await scroll(b, 700); await snap('people-2');
      await openDesk(c, '/deductions'); await snap('deductions'); await scroll(b, 700); await snap('deductions-2');
      await openDesk(c, '/board', 6000); await snap('board');
      await openDesk(c, '/day-end'); await snap('day-end'); await scroll(b, 700); await snap('day-end-2');
      const v = await call<any>(mid.get(c.locale)!.user, 'GET', `/sessions/${mid.get(c.locale)!.sid}/v2`, c.locale);
      const sus = v.suspects?.[0]?.id;
      if (sus) { await openDesk(c, `/interview/${sus}`); await snap('interview'); await scroll(b, 700); await snap('interview-2'); }
      const loc = v.scenes?.[0]?.id ?? v.locations?.[0]?.id;
      if (loc) { await openDesk(c, `/scene/${loc}`, 6500); await snap('scene'); }
    },
  },
  {
    name: 'briefing',
    run: async ({ b, locale, snap }) => {
      const user = await player('brief', locale);
      const { sessionId } = await call<{ sessionId: string }>(user, 'POST', '/sessions', locale, { caseId: K });
      await seed(b, user, locale, []);
      await b.goto(`${WEB}/desk/${sessionId}/briefing`, 5000); await snap('briefing');
      await scroll(b, 700); await snap('briefing-2');
    },
  },
  {
    name: 'report',
    run: async ({ b, locale, snap }) => {
      const user = await player('rep', locale);
      const sid = await play(user, locale, K, stepIndex(K, (s) => s.do === 'endDay') + 1);
      await seed(b, user, locale, [sid]);
      await b.goto(`${WEB}/desk/${sid}/report`, 5000); await snap('report');
      await scroll(b, 700); await snap('report-2');
    },
  },
  {
    name: 'finale',
    run: async ({ b, locale, snap }) => {
      const user = await player('fin', locale);
      const sid = await play(user, locale, K, stepIndex(K, (s) => s.do === 'finale'));
      await seed(b, user, locale, [sid]);
      await b.goto(`${WEB}/desk/${sid}/finale`, 6000);
      await dismissNotes(b, locale);
      await snap('finale-intro');
      await b.click(tr(locale, 'Choose the accused', 'Sanığı seç'), { exact: true });
      await wait(1500); await snap('finale-choose');
      const v = await call<any>(user, 'GET', `/sessions/${sid}/v2`, locale);
      const wrong = v.accusable?.[0]?.name;
      if (wrong) {
        await b.click(wrong, { scroll: true }); await wait(1500); await snap('finale-confirm');
        await scroll(b, 600); await snap('finale-confirm-2');
      }
      // the verdict and debrief of a closed case
      const u2 = await player('ver', locale);
      const s2 = await play(u2, locale, K);
      await seed(b, u2, locale, [s2]);
      await b.goto(`${WEB}/desk/${s2}/finale`, 6000); await snap('verdict');
      await scroll(b, 700); await snap('verdict-2');
    },
  },
  {
    name: 'coop',
    run: async ({ b, locale, snap }) => {
      const host = await player('host', locale);
      const guest = await player('guest', locale);
      const { sessionId } = await call<any>(host, 'POST', '/sessions', locale, { caseId: K, mode: 'coop' });
      const v = await call<any>(host, 'GET', `/sessions/${sessionId}/v2`, locale);
      const code = v.room?.code;
      await seed(b, host, locale, [sessionId]);
      await b.goto(`${WEB}/desk/${sessionId}/room`, 5000); await snap('coop-room');
      if (code) {
        await call(guest, 'POST', '/rooms/join', locale, { code });
        const def = caseById(K);
        for (const step of def.v2!.idealPath.slice(0, 6)) for (const r of requests(def, step)) await call(host, 'POST', `/sessions/${sessionId}/v2/${r.url}`, locale, r.body).catch(() => undefined);
        await b.goto(`${WEB}/desk/${sessionId}`, 5000);
        await dismissNotes(b, locale);
        await snap('coop-desk');
        await scroll(b, 700); await snap('coop-desk-2');
        await scroll(b, 700); await snap('coop-desk-3');
      }
    },
  },
];

function startMetro(): ChildProcess {
  const tmp = mkdtempSync(path.join(tmpdir(), 'indicia-tour-metro-'));
  const env = { ...process.env, EXPO_PUBLIC_API_URL: `http://localhost:${API_PORT}`, TMPDIR: tmp, TEMP: tmp, TMP: tmp, CI: '1', BROWSER: 'none' };
  return spawn(process.execPath, [path.join(ROOT, 'node_modules/expo/bin/cli'), 'start', ROOT, '--web', '--port', String(WEB_PORT), '--clear'], { cwd: ROOT, env, stdio: 'ignore' });
}

async function main() {
  const only = args.get('only')?.split(',');
  const langs: Locale[] = args.get('lang') ? [args.get('lang') as Locale] : ['en', 'tr'];
  const server = serve({ fetch: app.fetch, port: API_PORT, hostname: '127.0.0.1' });
  const metro = args.has('metro-ready') ? null : startMetro();
  const b = new Browser();
  try {
    for (let i = 0; ; i++) {
      try { const r = await fetch(WEB); if (r.ok) break; } catch { /* starting */ }
      if (i > 600) throw new Error('Metro did not come up');
      await wait(1000);
    }
    await b.launch(CDP_PORT);
    await b.phone(375, 812, 2);
    await seed(b, newUser('warm', 'en'), 'en');
    await b.goto(`${WEB}/hq`, 1000, 900_000);
    await b.waitFor('document.querySelectorAll("[role=button]").length > 2', 300_000).catch(() => undefined);
    for (const locale of langs) {
      const dir = path.join(ROOT, 'docs/screens/w28/X', TAG);
      mkdirSync(dir, { recursive: true });
      const snap = async (name: string) => { await b.screenshot(path.join(dir, `${name}-${locale}.png`)); console.log(`    · ${name}-${locale}`); };
      for (const shot of SHOTS) {
        if (only && !only.includes(shot.name)) continue;
        try { await shot.run({ b, locale, snap }); console.log(`  ✓ ${locale}/${shot.name}`); } catch (e) { console.log(`  ✗ ${locale}/${shot.name}: ${(e as Error).message}`); }
        await b.up(0, 0).catch(() => undefined);
      }
    }
  } finally {
    await b.close();
    (server as unknown as { closeAllConnections?: () => void }).closeAllConnections?.();
    server.close();
    if (metro?.pid) {
      if (process.platform === 'win32') spawn('taskkill', ['/pid', String(metro.pid), '/T', '/F'], { stdio: 'ignore' });
      else metro.kill();
      await wait(1500);
    }
    rmSync(dataDir, { recursive: true, force: true });
  }
}

main().then(() => process.exit(0), (e) => { console.error(e); process.exit(1); });
