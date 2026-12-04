// W29-T: the performance check. Serves a production web export (`npx expo export -p web` built with
// EXPO_PUBLIC_API_URL=http://127.0.0.1:9201, EXPO_PUBLIC_SUPABASE_URL=http://127.0.0.1:9209, EXPO_PUBLIC_SUPABASE_ANON_KEY=perf), runs the API in-process on a throw-away data dir, and drives headless
// muted Chromium (375×812) over CDP. Three numbers, each the median of --runs:
//
//   1. cold start: navigation → HQ interactive (buttons on screen and a case title painted), JS bytes on the wire
//   2. co-op re-render cost: the player has visited all five desk tabs and sits on the map; a partner acts 8 times
//      through the API and the pulse brings each new view in. Main-thread script + task time per adopted view.
//   3. the art cache (after builds only): SVG strings parsed vs served from the cache during runs 1–2.
//
//   npx tsx scripts/w29/perf.ts --dir=<export dir> --tag=before|after [--runs=3]
import { createServer } from 'node:http';
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { serve } from '@hono/node-server';
import { GameService } from '../../server/service.ts';
import { FileStore } from '../../server/store/fileStore.ts';
import { createApp } from '../../server/http/app.ts';
import { ALL_CASES } from '../../server/cases/index.ts';
import { indexOf, shapeCenter } from '../../server/engine/v2/state.ts';
import type { CaseDefinition, PathStep } from '../../server/engine/types.ts';
import { Browser, wait } from '../store/cdp.ts';

const API_PORT = 9201;
const WEB_PORT = 9202;
const CDP_PORT = 9203;
const WEB = `http://127.0.0.1:${WEB_PORT}`;
const args = new Map(process.argv.slice(2).map((a) => { const [k, v] = a.replace(/^--/, '').split('='); return [k, v ?? '1'] as const; }));
const DIR = args.get('dir')!;
const TAG = args.get('tag') ?? 'after';
const RUNS = Number(args.get('runs') ?? 3);
const K = 'kessler-workshop';
/** --shots=<dir>: also capture the settings links and a thawed tab (visual check) */
const SHOTS = args.get('shots');

const dataDir = mkdtempSync(path.join(tmpdir(), 'indicia-perf-data-'));
const store = new FileStore(dataDir);
const service = new GameService(store, { provider: null, priceIn: 0, priceOut: 0 }, { perMinute: 100_000 });
const app = createApp(service, { allowDevAuth: true });
const def = ALL_CASES.find((c) => c.id === K)! as CaseDefinition;

async function call<T = any>(user: string, method: string, url: string, body?: unknown): Promise<T> {
  const res = await app.request(url, { method, headers: { authorization: `Bearer dev.${user}`, 'content-type': 'application/json', 'accept-language': 'en' }, body: body === undefined ? undefined : JSON.stringify(body) });
  const json = await res.json();
  if (res.status !== 200) throw new Error(`${method} ${url} → ${res.status} ${JSON.stringify(json)}`);
  return json as T;
}

function requests(step: PathStep): { url: string; body: unknown }[] {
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
    case 'interview': return [{ url: 'interview', body: { suspectId: step.suspect } }];
    case 'leave': return [{ url: 'interview/leave', body: { suspectId: step.suspect } }];
    case 'topic': return [{ url: 'topic', body: { suspectId: step.suspect, topicId: step.topic } }];
    case 'lab': return [{ url: 'lab', body: { analysisId: step.analysis } }];
    default: return [];
  }
}

let seq = 0;
const user = (tag: string) => `perf-${tag}-${++seq}-${Date.now().toString(36)}`;
async function plus(u: string) {
  await store.saveProfile({ userId: `dev-${u}`, displayName: 'Detective', plan: 'plus', plusUntil: Date.now() + 30 * 86_400_000, locale: 'en', createdAt: Date.now() - 20 * 86_400_000 } as never);
}
const COACHED = ['scene', 'notebook', 'talk', 'present', 'deduction'];
async function seed(b: Browser, u: string, sessions: string[] = []) {
  await b.seed({
    'indicia.token.v1': `dev.${u}`,
    // a release-style build signs in through Supabase; the stored session carries the dev token the local API accepts
    'indicia.auth.v1': JSON.stringify({ accessToken: `dev.${u}`, refreshToken: 'perf', expiresAt: Date.now() + 86_400_000, userId: `dev-${u}` }),
    'indicia.locale.v1': 'en',
    'indicia.prefs.v1': JSON.stringify({ onboarded: true, haptics: false, idleAssist: false, briefed: sessions, coached: COACHED, dailyReminder: false, reminderAsked: true }),
    'indicia.session.v1': JSON.stringify({ drafts: {}, introRead: sessions }),
    'indicia.sound.v1': JSON.stringify({ sfx: false, ambience: false }),
  });
}

function staticServer() {
  const root = path.resolve(DIR);
  return createServer((req, res) => {
    const u = decodeURIComponent((req.url ?? '/').split('?')[0]);
    let f = path.join(root, u);
    if (!f.startsWith(root) || !existsSync(f) || statSync(f).isDirectory()) f = path.join(root, 'index.html');
    const ext = path.extname(f);
    const type = ({ '.js': 'application/javascript', '.html': 'text/html', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ttf': 'font/ttf', '.json': 'application/json', '.mp3': 'audio/mpeg', '.m4a': 'audio/mp4' } as Record<string, string>)[ext] ?? 'application/octet-stream';
    res.writeHead(200, { 'content-type': type, 'cache-control': 'no-store' });
    res.end(readFileSync(f));
  }).listen(WEB_PORT, '127.0.0.1');
}

const median = (xs: number[]) => { const s = [...xs].sort((a, b) => a - b); return s[Math.floor(s.length / 2)]; };
async function metrics(b: Browser) {
  const r = await b.send('Performance.getMetrics');
  const m = new Map<string, number>((r.metrics as { name: string; value: number }[]).map((x) => [x.name, x.value]));
  return { script: (m.get('ScriptDuration') ?? 0) * 1000, task: (m.get('TaskDuration') ?? 0) * 1000, layout: (m.get('LayoutDuration') ?? 0) * 1000, style: (m.get('RecalcStyleDuration') ?? 0) * 1000 };
}

async function coldStart(b: Browser) {
  const u = user('cold');
  await plus(u);
  await seed(b, u);
  await b.send('Network.setCacheDisabled', { cacheDisabled: true });
  const t0 = Date.now();
  await b.send('Page.navigate', { url: `${WEB}/hq` });
  await b.waitFor(`document.querySelectorAll("[role=button]").length > 4 && document.body.innerText.includes("First Watch")`, 60_000).catch(async (e) => { console.error((await b.eval<string>("document.body.innerText")).slice(0, 600)); throw e; });
  const ms = Date.now() - t0;
  const js = await b.eval<number>('performance.getEntriesByType("resource").filter(e => e.name.endsWith(".js")).reduce((a, e) => a + (e.encodedBodySize || 0), 0)');
  const nav = await b.eval<number>('Math.round(performance.now())');
  return { ms, nav, jsKB: Math.round(js / 1024) };
}

async function coopRun(b: Browser) {
  const host = user('host');
  const guest = user('guest');
  await plus(host); await plus(guest);
  const { sessionId } = await call<any>(host, 'POST', '/sessions', { caseId: K, mode: 'coop' });
  const v = await call<any>(host, 'GET', `/sessions/${sessionId}/v2`);
  await call(guest, 'POST', '/rooms/join', { code: v.room.code });
  const path0 = def.v2!.idealPath;
  // the host has done the first part of the case, so the notebook and board have something on them
  for (const step of path0.slice(0, 24)) for (const r of requests(step)) await call(host, 'POST', `/sessions/${sessionId}/v2/${r.url}`, r.body).catch(() => undefined);
  await seed(b, host, [sessionId]);
  await b.send('Network.setCacheDisabled', { cacheDisabled: false });
  await b.goto(`${WEB}/desk/${sessionId}`, 4000);
  for (let i = 0; i < 3; i++) { const p = await b.locate('Got it', { exact: true }); if (!p) break; await b.clickAt(p.x, p.y); await wait(400); }
  for (const tab of ['Notebook', 'Board', 'Deductions', 'People', 'Map']) {
    const p = await b.locate(tab, { exact: true });
    if (p) { await b.clickAt(p.x, p.y); await wait(1500); }
  }
  await wait(1500);
  if (SHOTS) {
    // a tab frozen while away comes back with its content (Notebook visited before, then away for ~6 s)
    const p = await b.locate('Notebook', { exact: true });
    if (p) { await b.clickAt(p.x, p.y); await wait(800); await b.screenshot(path.join(SHOTS, 'notebook-thawed.png')); }
    const m = await b.locate('Map', { exact: true });
    if (m) { await b.clickAt(m.x, m.y); await wait(1500); }
  }
  // partner moves: travel between two places (always allowed, each bumps the version)
  const places = (v.map.places as { id: string }[]).map((l) => l.id).slice(0, 3);
  const N = 8;
  // the same window with nobody acting: the pulse, the lamp and the clock cost this much on their own
  const idle0 = await metrics(b);
  await wait(3000 * N);
  const idle1 = await metrics(b);
  if (args.has('profile')) { await b.send('Profiler.enable'); await b.send('Profiler.start'); }
  const before = await metrics(b);
  for (let i = 0; i < N; i++) {
    await call(guest, 'POST', `/sessions/${sessionId}/v2/travel`, { locationId: places[(i % (places.length - 1)) + 1] }).catch(() => undefined);
    await wait(3000);
  }
  const after = await metrics(b);
  if (args.has('profile')) {
    const { profile } = await b.send('Profiler.stop');
    const self = new Map<string, number>();
    const dt = profile.timeDeltas as number[];
    const byId = new Map<number, any>((profile.nodes as any[]).map((n) => [n.id, n]));
    (profile.samples as number[]).forEach((id, i) => {
      const n = byId.get(id); const f = n.callFrame;
      const k = `${f.functionName || '(anon)'} ${String(f.url).split('/').pop()}:${f.lineNumber}:${f.columnNumber}`;
      self.set(k, (self.get(k) ?? 0) + (dt[i] ?? 0) / 1000);
    });
    console.error([...self].sort((x, y) => y[1] - x[1]).slice(0, 25).map(([k, v]) => `${v.toFixed(0).padStart(6)} ms ${k}`).join('\n'));
  }
  // per adopted view, with the idle window taken off
  const per = (k: keyof typeof before) => ((after[k] - before[k]) - (idle1[k] - idle0[k])) / N;
  return { scriptPer: per('script'), taskPer: per('task'), layoutPer: per('layout'), stylePer: per('style') };
}

async function main() {
  const api = serve({ fetch: app.fetch, port: API_PORT, hostname: '127.0.0.1' });
  const web = staticServer();
  const b = new Browser();
  try {
    await b.launch(CDP_PORT);
    await b.phone(375, 812, 2);
    await b.send('Performance.enable');
    await b.send('Network.enable');
    const cold: Awaited<ReturnType<typeof coldStart>>[] = [];
    if (SHOTS) {
      await b.goto(`${WEB}/settings`, 3000);
      await b.eval('(() => { for (const e of document.querySelectorAll("div")) { const st = getComputedStyle(e); if (/(auto|scroll)/.test(st.overflowY)) e.scrollTop = e.scrollHeight; } })()');
      await wait(600);
      await b.screenshot(path.join(SHOTS, 'settings-legal.png'));
    }
    for (let i = 0; i < RUNS; i++) cold.push(await coldStart(b));
    const coop: Awaited<ReturnType<typeof coopRun>>[] = [];
    if (!args.has('cold-only')) for (let i = 0; i < RUNS; i++) coop.push(await coopRun(b));
    const svg = await b.eval<unknown>('globalThis.__indiciaSvg ?? null');
    const out = {
      tag: TAG,
      coldStartMs: median(cold.map((c) => c.ms)),
      jsKB: median(cold.map((c) => c.jsKB)),
      coopScriptMsPerView: Math.round(median(coop.map((c) => c.scriptPer)) * 10) / 10,
      coopTaskMsPerView: Math.round(median(coop.map((c) => c.taskPer)) * 10) / 10,
      coopLayoutStyleMsPerView: Math.round(median(coop.map((c) => c.layoutPer + c.stylePer)) * 10) / 10,
      svgCacheLastPage: svg,
      raw: { cold, coop },
    };
    console.log(JSON.stringify(out, null, 2));
  } finally {
    await b.close();
    web.close();
    (api as unknown as { closeAllConnections?: () => void }).closeAllConnections?.();
    api.close();
    rmSync(dataDir, { recursive: true, force: true });
  }
}

main().then(() => process.exit(0), (e) => { console.error(e); process.exit(1); });
