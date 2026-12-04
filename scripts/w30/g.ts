// W30-G: before/after shots of the gameplay-feel fixes, and a TR walk through Kessler. Same harness as
// scripts/w28/tour.ts (in-process API on a throw-away data dir, Metro web, headless muted Chromium over CDP).
//
//   npx tsx scripts/w30/g.ts --tag=before|after [--only=a,b] [--lang=en|tr] [--metro-ready]
//
// Output: docs/screens/w30/g/<tag>/<shot>-<lang>.png (scripts/w30/sheet.py turns them into one JPG)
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
const API_PORT = Number(process.env.W30_API_PORT ?? 9510);
const WEB_PORT = Number(process.env.W30_WEB_PORT ?? 9511);
const CDP_PORT = Number(process.env.W30_CDP_PORT ?? 9512);
const WEB = `http://localhost:${WEB_PORT}`;
const args = new Map(process.argv.slice(2).map((a) => { const [k, v] = a.replace(/^--/, '').split('='); return [k, v ?? '1'] as const; }));
const TAG = args.get('tag') ?? 'after';

const dataDir = mkdtempSync(path.join(tmpdir(), 'indicia-w30g-data-'));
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

async function steps(user: string, locale: Locale, caseId: string, sid: string, from: number, to: number) {
  const def = caseById(caseId);
  for (const step of def.v2!.idealPath.slice(from, to)) for (const r of requests(def, step)) await call(user, 'POST', `/sessions/${sid}/v2/${r.url}`, locale, r.body);
}
async function play(user: string, locale: Locale, caseId: string, upto?: number): Promise<string> {
  const { sessionId } = await call<{ sessionId: string }>(user, 'POST', '/sessions', locale, { caseId });
  await steps(user, locale, caseId, sessionId, 0, upto ?? caseById(caseId).v2!.idealPath.length);
  return sessionId;
}
function stepIndex(caseId: string, pred: (s: PathStep) => boolean, nth = 0): number {
  const p = caseById(caseId).v2!.idealPath;
  let seen = 0;
  for (let i = 0; i < p.length; i++) if (pred(p[i]) && seen++ === nth) return i;
  throw new Error(`no such step in ${caseId}`);
}

const ALL_COACHED = ['scene', 'notebook', 'talk', 'present', 'deduction', 'clockStar'];
let seq = 0;
const newUser = (tag: string, locale: Locale) => `w30g-${locale}-${tag}-${(++seq).toString().padStart(3, '0')}-${Date.now().toString(36)}`.slice(0, 64);

async function seed(b: Browser, user: string | null, locale: Locale, sessions: string[] = [], extra: Record<string, unknown> = {}) {
  await b.seed({
    ...(user ? { 'indicia.token.v1': `dev.${user}` } : {}),
    'indicia.locale.v1': locale,
    'indicia.prefs.v1': JSON.stringify({ onboarded: true, haptics: false, idleAssist: false, briefed: sessions, coached: ALL_COACHED, dailyReminder: false, reminderAsked: true, ...extra }),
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
async function scroll(b: Browser, dy: number) {
  await b.eval(`(() => { let best = null, area = 0;
    for (const e of document.querySelectorAll('div')) { const st = getComputedStyle(e);
      if (!/(auto|scroll)/.test(st.overflowY) || e.scrollHeight <= e.clientHeight + 4) continue;
      const r = e.getBoundingClientRect(); const a = r.width * r.height; if (a > area) { area = a; best = e; } }
    if (best) best.scrollTop += ${dy}; })()`);
  await wait(900);
}
/** words of visible text in the page (reading load) */
const words = (b: Browser) => b.eval<number>(`document.body.innerText.split(/\\s+/).filter(Boolean).length`);

type Ctx = { b: Browser; locale: Locale; snap: (name: string) => Promise<void>; log: (s: string) => void };
type Shot = { name: string; run: (c: Ctx) => Promise<void> };
const K = 'kessler-workshop';
const FW = 'first-watch';
const tr = (l: Locale, en: string, t: string) => (l === 'tr' ? t : en);

const SHOTS: Shot[] = [
  {
    // 1. the interview's teach card and the present picker after a fact was shown
    name: 'interview',
    run: async ({ b, locale, snap, log }) => {
      const user = await player('iv', locale);
      const i = stepIndex(K, (s) => s.do === 'interview');
      const sid = await play(user, locale, K, i + 1);
      const sus = (caseById(K).v2!.idealPath[i] as Extract<PathStep, { do: 'interview' }>).suspect;
      await seed(b, user, locale, [sid]);
      await b.goto(`${WEB}/desk/${sid}/interview/${sus}`, 5000);
      await snap('interview-teach');
      // the picker: play through the first present, then open the drawer against an open claim
      const u2 = await player('pick', locale);
      const p = stepIndex(K, (s) => s.do === 'present');
      const ps = caseById(K).v2!.idealPath[p] as Extract<PathStep, { do: 'present' }>;
      const s2 = await play(u2, locale, K, p + 1);
      await seed(b, u2, locale, [s2]);
      await b.goto(`${WEB}/desk/${s2}/interview/${ps.suspect}`, 5000);
      await dismissNotes(b, locale);
      const v = await call<any>(u2, 'GET', `/sessions/${s2}/v2`, locale);
      const susV = v.suspects.find((x: any) => x.id === ps.suspect);
      log(`presented ${ps.item} against ${ps.claim}; claims: ${susV?.claims?.map((c: any) => `${c.id}:${c.status ?? ''}`).join(',')}`);
      await b.tap('claim-next').catch(() => log('no next claim'));
      await wait(900);
      await snap('interview-claim');
      await b.click(tr(locale, 'Present', 'Kanıt göster'), { exact: true }).catch(() => log('no Present button'));
      await wait(1500);
      const news = await b.eval<string[]>(`[...document.querySelectorAll('[aria-label]')].map((e) => e.getAttribute('aria-label')).filter((l) => /^(New|Yeni)\\. /.test(l)).slice(0, 12)`);
      const factId = ps.item.replace(/^fact:/, '');
      log(`picker NEW labels (${news.length}); presented item ${factId}: ${news.join(' | ').slice(0, 400)}`);
      await snap('interview-picker');
      await scroll(b, 400); await snap('interview-picker-2');
    },
  },
  {
    // 2. the Clock-star teach line after the tutorial's first deduction
    name: 'star',
    run: async ({ b, locale, snap }) => {
      const user = await player('star', locale);
      const d = stepIndex(FW, (s) => s.do === 'deduce');
      const sid = await play(user, locale, FW, d + 1);
      await seed(b, user, locale, [sid], { coached: ALL_COACHED.filter((c) => c !== 'clockStar') });
      await b.goto(`${WEB}/desk/${sid}/deductions`, 6000);
      await snap('star-deductions');
      await b.goto(`${WEB}/desk/${sid}`, 5000);
      await snap('star-map');
    },
  },
  {
    // 3. the map tab of the one-room tutorial, and Kessler for comparison
    name: 'map',
    run: async ({ b, locale, snap }) => {
      const user = await player('map', locale);
      const sid = await play(user, locale, FW, 0);
      await seed(b, user, locale, [sid]);
      await b.goto(`${WEB}/desk/${sid}`, 5000);
      await snap('map-tutorial');
      const s2 = await play(user, locale, K, 0);
      await seed(b, user, locale, [sid, s2]);
      await b.goto(`${WEB}/desk/${s2}`, 5000);
      await snap('map-kessler');
    },
  },
  {
    // 4. the tutorial's prosecutor, charge and verdict
    name: 'finale',
    run: async ({ b, locale, snap, log }) => {
      const user = await player('fin', locale);
      const f = stepIndex(FW, (s) => s.do === 'finale');
      const sid = await play(user, locale, FW, f);
      await seed(b, user, locale, [sid]);
      await b.goto(`${WEB}/desk/${sid}/finale`, 6000);
      await dismissNotes(b, locale);
      log(`prosecutor words on screen: ${await words(b)}`);
      await snap('finale-prosecutor');
      await scroll(b, 700); await snap('finale-prosecutor-2');
      await b.click(tr(locale, 'Choose the accused', 'Sanığı seç'), { exact: true, scroll: true }).catch(() => log('no choose button'));
      await wait(1500);
      const step = caseById(FW).v2!.idealPath[f] as Extract<PathStep, { do: 'finale' }>;
      const v = await call<any>(user, 'GET', `/sessions/${sid}/v2`, locale);
      const who = v.accusable?.find((a: any) => a.id === step.accused)?.name;
      await snap('finale-choose');
      if (who) {
        await b.click(who, { scroll: true }); await wait(1800);
        log(`charge words on screen: ${await words(b)}`);
        await snap('finale-charge');
        await scroll(b, 700); await snap('finale-charge-2');
      }
      const u2 = await player('ver', locale);
      const s2 = await play(u2, locale, FW);
      await seed(b, u2, locale, [s2]);
      await b.goto(`${WEB}/desk/${s2}/finale`, 7000);
      await b.click(tr(locale, 'The verdict', 'Karar'), { exact: true }).catch(() => log('no verdict button'));
      await wait(9000);
      await snap('verdict');
      for (let i = 2; i <= 4; i++) { await scroll(b, 700); await snap(`verdict-${i}`); }
      const more = await b.eval<boolean>(`!!document.querySelector('[data-testid="verdict-medals-more"]')`);
      if (more) { await b.tap('verdict-medals-more'); await wait(1500); await snap('verdict-medals-open'); }
      const medals = await b.eval<number>(`(() => { const m = document.querySelector('[data-testid="verdict-medals"]'); if (!m) return -1; const r = m.getBoundingClientRect(); return Math.round(r.height); })()`);
      log(`medal box height ${medals}px; words on verdict page ${await words(b)}`);
    },
  },
  {
    // 7. board and deductions (screen-reader alternative)
    name: 'board',
    run: async ({ b, locale, snap }) => {
      const user = await player('board', locale);
      const sid = await play(user, locale, K, stepIndex(K, (s) => s.do === 'endDay'));
      await seed(b, user, locale, [sid]);
      await b.goto(`${WEB}/desk/${sid}/board`, 6000);
      await dismissNotes(b, locale);
      await snap('board');
      if (await b.eval<boolean>(`!!document.querySelector('[data-testid="board-list-toggle"]')`)) {
        await b.tap('board-list-toggle'); await wait(1200); await snap('board-list');
        await scroll(b, 700); await snap('board-list-2');
      }
      await b.goto(`${WEB}/desk/${sid}/deductions`, 5000);
      await snap('deductions');
    },
  },
  {
    // 8. Kessler start to finish, a screen at every kind of moment (the picky player's walk)
    name: 'kessler',
    run: async ({ b, locale, snap, log }) => {
      const user = await player('walk', locale, false);
      const { sessionId: sid } = await call<{ sessionId: string }>(user, 'POST', '/sessions', locale, { caseId: K });
      await seed(b, user, locale, []);
      await b.goto(`${WEB}/desk/${sid}/briefing`, 5000);
      await snap('k-00-briefing');
      await scroll(b, 700); await snap('k-00-briefing-2');
      await seed(b, user, locale, [sid]);
      const path_ = caseById(K).v2!.idealPath;
      const seen = new Map<string, number>();
      let n = 0;
      for (let i = 0; i < path_.length; i++) {
        const st = path_[i];
        await steps(user, locale, K, sid, i, i + 1).catch((e) => log(`step ${i} ${st.do}: ${(e as Error).message}`));
        const k = seen.get(st.do) ?? 0;
        seen.set(st.do, k + 1);
        const tag = `k-${String(++n).padStart(2, '0')}-${st.do}`;
        // one screen for the first two of each kind, every end of day, and the finale
        if (k >= 2 && st.do !== 'endDay' && st.do !== 'finale') continue;
        if (st.do === 'travel') { await b.goto(`${WEB}/desk/${sid}`, 4500); await dismissNotes(b, locale); await snap(tag); }
        else if (st.do === 'inspect' || st.do === 'detail') {
          const v = await call<any>(user, 'GET', `/sessions/${sid}/v2`, locale);
          const loc = v.map?.places?.find((p: any) => p.here)?.id;
          if (loc) { await b.goto(`${WEB}/desk/${sid}/scene/${loc}`, 5500); await dismissNotes(b, locale); await snap(tag); }
        } else if (st.do === 'interview' || st.do === 'topic' || st.do === 'press' || st.do === 'present') {
          await b.goto(`${WEB}/desk/${sid}/interview/${(st as any).suspect}`, 5000); await dismissNotes(b, locale); await snap(tag);
        } else if (st.do === 'collect') { await b.goto(`${WEB}/desk/${sid}/notebook`, 4500); await dismissNotes(b, locale); await snap(tag); }
        else if (st.do === 'deduce') { await b.goto(`${WEB}/desk/${sid}/deductions`, 4500); await dismissNotes(b, locale); await snap(tag); await scroll(b, 700); await snap(`${tag}-b`); }
        else if (st.do === 'endDay') {
          await b.goto(`${WEB}/desk/${sid}/report`, 5000); await snap(tag); await scroll(b, 700); await snap(`${tag}-b`);
          await b.goto(`${WEB}/desk/${sid}`, 4500); await dismissNotes(b, locale); await snap(`${tag}-desk`);
        } else if (st.do === 'lab' || st.do === 'labCollect' || st.do === 'wait') { await b.goto(`${WEB}/desk/${sid}?focus=lab`, 4500); await dismissNotes(b, locale); await snap(tag); }
        else if (st.do === 'finale') {
          await b.goto(`${WEB}/desk/${sid}/finale`, 7000); await snap(tag);
          await b.click(tr(locale, 'The verdict', 'Karar'), { exact: true }).catch(() => log('no verdict button'));
          await wait(9000); await snap(`${tag}-verdict`);
          for (let j = 2; j <= 4; j++) { await scroll(b, 700); await snap(`${tag}-verdict-${j}`); }
          await b.click(tr(locale, 'What really happened', 'Gerçekte ne oldu'), { exact: true }).catch(() => log('no debrief button'));
          await wait(2500); await snap(`${tag}-debrief`);
          for (let j = 2; j <= 4; j++) { await scroll(b, 700); await snap(`${tag}-debrief-${j}`); }
        }
      }
      // the board and people at the end
      await b.goto(`${WEB}/hq`, 5000); await snap('k-99-hq');
    },
  },
];

function startMetro(): ChildProcess {
  const tmp = mkdtempSync(path.join(tmpdir(), 'indicia-w30g-metro-'));
  const env = { ...process.env, EXPO_PUBLIC_API_URL: `http://localhost:${API_PORT}`, TMPDIR: tmp, TEMP: tmp, TMP: tmp, CI: '1', BROWSER: 'none' };
  return spawn(process.execPath, [path.join(ROOT, 'node_modules/expo/bin/cli'), 'start', ROOT, '--web', '--port', String(WEB_PORT), '--clear'], { cwd: ROOT, env, stdio: 'ignore' });
}

export async function main(extra: Shot[] = []) {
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
      const dir = path.join(ROOT, 'docs/screens/w30/g', TAG);
      mkdirSync(dir, { recursive: true });
      const snap = async (name: string) => { await b.screenshot(path.join(dir, `${name}-${locale}.png`)); console.log(`    · ${name}-${locale}`); };
      const log = (s: string) => console.log(`    ${locale}: ${s}`);
      for (const shot of [...SHOTS, ...extra]) {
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
