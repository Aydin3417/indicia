// W31-D: before/after shots of the debrief ("what really happened"), the prosecutor's proof line and the co-op room's
// lead badge. Same harness as scripts/w30/g.ts (in-process API on a throw-away data dir, Metro web, headless muted
// Chromium over CDP), on W31-D's ports (98xx).
//
//   npx tsx scripts/w31/d.ts --tag=before|after [--only=debrief,proof,room] [--lang=en|tr] [--cases=a,b] [--metro-ready]
//
// Output: docs/screens/w31/d/<tag>/<shot>-<lang>.png (scripts/w31/sheet.py turns them into JPG sheets)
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
const API_PORT = 9810;
const WEB_PORT = 9811;
const CDP_PORT = 9812;
const WEB = `http://localhost:${WEB_PORT}`;
const args = new Map(process.argv.slice(2).map((a) => { const [k, v] = a.replace(/^--/, '').split('='); return [k, v ?? '1'] as const; }));
const TAG = args.get('tag') ?? 'after';
const CASES = args.get('cases')?.split(',') ?? ['kessler-workshop', 'reperbanen-post', 'first-watch'];

const dataDir = mkdtempSync(path.join(tmpdir(), 'indicia-w31d-data-'));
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

/** Plays the ideal path up to `upto` (all of it by default). */
async function play(user: string, locale: Locale, caseId: string, upto?: number): Promise<string> {
  const { sessionId } = await call<{ sessionId: string }>(user, 'POST', '/sessions', locale, { caseId });
  const def = caseById(caseId);
  for (const step of def.v2!.idealPath.slice(0, upto ?? def.v2!.idealPath.length)) {
    for (const r of requests(def, step)) await call(user, 'POST', `/sessions/${sessionId}/v2/${r.url}`, locale, r.body);
  }
  return sessionId;
}

const ALL_COACHED = ['scene', 'notebook', 'talk', 'present', 'deduction', 'clockStar'];
let seq = 0;
const newUser = (tag: string, locale: Locale) => `w31d-${locale}-${tag}-${(++seq).toString().padStart(3, '0')}-${Date.now().toString(36)}`.slice(0, 64);

async function seed(b: Browser, user: string | null, locale: Locale, sessions: string[] = [], extra: Record<string, unknown> = {}) {
  await b.seed({
    ...(user ? { 'indicia.token.v1': `dev.${user}` } : {}),
    'indicia.locale.v1': locale,
    'indicia.prefs.v1': JSON.stringify({ onboarded: true, haptics: false, idleAssist: false, briefed: sessions, coached: ALL_COACHED, dailyReminder: false, reminderAsked: true, ...extra }),
    'indicia.session.v1': JSON.stringify({ drafts: {}, introRead: sessions }),
    'indicia.sound.v1': JSON.stringify({ sfx: false, ambience: false }),
  });
}
async function player(tag: string, locale: Locale, name?: string) {
  const user = newUser(tag, locale);
  await store.saveProfile({ userId: `dev-${user}`, displayName: name ?? (locale === 'tr' ? 'Komiser' : 'Detective'), plan: 'plus', plusUntil: Date.now() + 30 * 86_400_000, locale, createdAt: Date.now() - 20 * 86_400_000 });
  return user;
}
async function scroll(b: Browser, dy: number) {
  await b.eval(`(() => { let best = null, area = 0;
    for (const e of document.querySelectorAll('div')) { const st = getComputedStyle(e);
      if (!/(auto|scroll)/.test(st.overflowY) || e.scrollHeight <= e.clientHeight + 4) continue;
      const r = e.getBoundingClientRect(); const a = r.width * r.height; if (a > area) { area = a; best = e; } }
    if (best) best.scrollTop += ${dy}; })()`);
  await wait(900);
}
const tr = (l: Locale, en: string, t: string) => (l === 'tr' ? t : en);
const short: Record<string, string> = { 'kessler-workshop': 'kessler', 'reperbanen-post': 'reperbanen', 'first-watch': 'firstwatch', 'nordbad-pier': 'nordbad', 'skarvoy-station': 'skarvoy', 'fennick-yard': 'fennick', 'skarnes-point': 'voicemail', 'meteorite-gallery': 'meteorite' };

type Ctx = { b: Browser; locale: Locale; snap: (name: string) => Promise<void>; log: (s: string) => void };
type Shot = { name: string; run: (c: Ctx) => Promise<void> };

const SHOTS: Shot[] = [
  {
    name: 'debrief',
    async run({ b, locale, snap, log }) {
      for (const caseId of CASES) {
        const tag = short[caseId] ?? caseId;
        const user = await player(tag, locale);
        const sid = await play(user, locale, caseId);
        await seed(b, user, locale, [sid]);
        await b.goto(`${WEB}/desk/${sid}/finale`, 7000);
        await b.click(tr(locale, 'The verdict', 'Karar'), { exact: true }).catch(() => log('no verdict button'));
        await wait(7000);
        await b.click(tr(locale, 'What really happened', 'Gerçekte ne oldu'), { exact: true }).catch(() => log('no debrief button'));
        await wait(2500);
        await snap(`${tag}-1`);
        if (TAG === 'before') {
          for (let j = 2; j <= 4; j++) { await scroll(b, 700); await snap(`${tag}-${j}`); }
          continue;
        }
        // tap through: the second and third beats, then the rest one by one, then the motive
        const next = tr(locale, 'Next', 'Devam');
        for (let i = 0; i < 2; i++) { await b.click(next, { exact: true }).catch(() => log('no next')); await wait(1300); }
        await snap(`${tag}-2`);
        for (let i = 0; i < 12; i++) {
          const n = await b.locate(next, { exact: true });
          if (!n) break;
          await b.clickAt(n.x, n.y); await wait(900);
        }
        await snap(`${tag}-3`);
        await b.click(tr(locale, 'Why', 'Neden'), { exact: true }).catch(() => log('no why'));
        await wait(2600);
        await snap(`${tag}-4`);
        await scroll(b, 700); await snap(`${tag}-5`);
        log(`${caseId}: ${await b.eval<string>(`document.querySelector('[data-testid="recon-tally"]')?.innerText ?? '-'`)}`);
      }
    },
  },
  {
    name: 'proof',
    async run({ b, locale, snap }) {
      // the prosecutor's door with days left: Kessler, the ideal path up to the charge
      const caseId = 'kessler-workshop';
      const user = await player('proof', locale);
      const p = caseById(caseId).v2!.idealPath;
      const sid = await play(user, locale, caseId, p.findIndex((s) => s.do === 'finale'));
      await seed(b, user, locale, [sid]);
      await b.goto(`${WEB}/desk/${sid}/finale`, 7000);
      await scroll(b, 400);
      await snap('proof');
    },
  },
  {
    name: 'room',
    async run({ b, locale, snap }) {
      // a co-op room with a long second name: the lead's badge must keep to one line at 375 pt
      const host = await player('host', locale, locale === 'tr' ? 'Komiser Yardımcısı Gülşen' : 'Detective Sergeant Holloway');
      const { sessionId } = await call<{ sessionId: string }>(host, 'POST', '/sessions', locale, { caseId: 'kessler-workshop', mode: 'coop' });
      const v = await call<any>(host, 'GET', `/sessions/${sessionId}/v2`, locale);
      const guest = await player('guest', locale, locale === 'tr' ? 'Başkomiser Yardımcısı Şükriye' : 'Inspector Fenwick-Harrington');
      await call(guest, 'POST', '/rooms/join', locale, { code: v.room.code });
      await seed(b, host, locale, [sessionId]);
      await b.goto(`${WEB}/desk/${sessionId}/room`, 6000);
      await scroll(b, 360);
      await snap('room');
      const box = await b.eval<string>(`(() => { const e = document.querySelector('[data-testid="room-lead-badge"]'); if (!e) return 'none'; const r = e.getBoundingClientRect(); return e.innerText + ' ' + Math.round(r.width) + 'x' + Math.round(r.height) + ' right=' + Math.round(r.right); })()`);
      console.log(`    ${locale}: lead badge ${box}`);
    },
  },
];

function startMetro(): ChildProcess {
  const tmp = mkdtempSync(path.join(tmpdir(), 'indicia-w31d-metro-'));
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
      const dir = path.join(ROOT, 'docs/screens/w31/d', TAG);
      mkdirSync(dir, { recursive: true });
      const snap = async (name: string) => { await b.screenshot(path.join(dir, `${name}-${locale}.png`)); console.log(`    · ${name}-${locale}`); };
      const log = (s: string) => console.log(`    ${locale}: ${s}`);
      for (const shot of SHOTS) {
        if (only && !only.includes(shot.name)) continue;
        try { await shot.run({ b, locale, snap, log }); console.log(`  ✓ ${locale}/${shot.name}`); } catch (e) { console.log(`  ✗ ${locale}/${shot.name}: ${(e as Error).message}`); }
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
