// W28-S: frame-by-frame captures of the transitions between places (src/feel/flight.tsx) at 375×812 in the web build,
// plus the sound log of each flow (which interface sounds fired; web dev exposes it as globalThis.__indiciaSound).
//
//   npx tsx scripts/feel/capture.ts --tag=before|after [--metro-ready] [--prod]
// (a development bundle by default: a production web build refuses the dev sign-in, and the sound log is dev-only)
//
// Runs the API in-process on :8710 (throw-away data dir, dev auth), Metro web on :8720 (CI=1, pointed at that API)
// unless --metro-ready, and muted headless Chromium over CDP on :8730 (scripts/store/cdp.ts). For each flow it taps the
// source and screenshots as fast as CDP allows for ~900 ms, writing docs/screens/w28/s/<tag>/<flow>-<i>.png and
// <flow>.json (frame times, sound log). `python scripts/feel/contact.py` builds the contact sheet.
import { spawn, spawnSync, type ChildProcess } from 'node:child_process';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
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
import type { CaseDefinition, PathStep } from '../../server/engine/types.ts';
import { Browser, wait } from '../store/cdp.ts';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const API_PORT = 8710;
const WEB_PORT = 8720;
const WEB = `http://localhost:${WEB_PORT}`;
const args = new Map(process.argv.slice(2).map((a) => { const [k, v] = a.replace(/^--/, '').split('='); return [k, v ?? '1'] as const; }));
const TAG = args.get('tag') ?? 'after';
const OUT = path.join(ROOT, 'docs', 'screens', 'w28', 's', TAG);
mkdirSync(OUT, { recursive: true });

const dataDir = mkdtempSync(path.join(tmpdir(), 'indicia-w28s-data-'));
const store = new FileStore(dataDir);
const service = new GameService(store, { provider: null, priceIn: 0, priceOut: 0 }, { perMinute: 10_000 });
const app = createApp(service, { allowDevAuth: true });
const KESSLER = 'kessler-workshop';

async function call<T = any>(user: string, method: string, url: string, body?: unknown): Promise<T> {
  const res = await app.request(url, {
    method,
    headers: { authorization: `Bearer dev.${user}`, 'content-type': 'application/json', 'accept-language': 'en' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const json = await res.json();
  if (res.status !== 200) throw new Error(`${method} ${url} → ${res.status} ${JSON.stringify(json)}`);
  return json as T;
}

/** the same request mapping as server/content/playthrough.ts (copied from scripts/store/capture.ts) */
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

/** Kessler up to (not including) its first interview: a few exhibits in the notebook, Jonas available. */
async function play(user: string): Promise<string> {
  const def = ALL_CASES.find((c) => c.id === KESSLER)!;
  const { sessionId } = await call<{ sessionId: string }>(user, 'POST', '/sessions', { caseId: KESSLER });
  const p = def.v2!.idealPath;
  const upto = p.findIndex((s) => s.do === 'interview');
  for (const step of p.slice(0, upto)) for (const r of requests(def, step)) await call(user, 'POST', `/sessions/${sessionId}/v2/${r.url}`, r.body);
  return sessionId;
}

const COACHED = ['scene', 'notebook', 'talk', 'present', 'deduction', 'clockStar'];
/** frames come every ~100 ms over CDP, so the flights are slowed down 4× in the captures (dev-only hook) */
const SLOW = 4;
async function seed(b: Browser, user: string, sessions: string[]) {
  await b.send('Page.addScriptToEvaluateOnNewDocument', { source: `globalThis.__indiciaFlightSlow = ${SLOW};` });
  await b.seed({
    'indicia.token.v1': `dev.${user}`,
    'indicia.locale.v1': 'en',
    'indicia.prefs.v1': JSON.stringify({ onboarded: true, haptics: false, idleAssist: false, briefed: sessions, coached: COACHED, dailyReminder: false, reminderAsked: true }),
    'indicia.session.v1': JSON.stringify({ drafts: {}, introRead: sessions }),
    // sound effects on (Chromium is muted): the engine's log then says what would have played
    'indicia.sound.v1': JSON.stringify({ sfx: true, ambience: false, music: false }),
  });
}

/** a fast frame (JPEG: a PNG at 2× takes several hundred ms in headless Chromium) */
async function frame(b: Browser, file: string) {
  const r = await b.send('Page.captureScreenshot', { format: 'jpeg', quality: 80, captureBeyondViewport: false });
  writeFileSync(file, Buffer.from(r.data, 'base64'));
}

/** tap at the centre of `target` (testID / label / text) and screenshot as fast as possible for `ms` */
async function burst(b: Browser, flow: string, target: string, ms = 900) {
  const at = await b.locate(target, { scroll: true });
  if (!at) throw new Error(`${flow}: nothing at ${target}`);
  await frame(b, path.join(OUT, `${flow}-0.jpg`));
  await b.eval('globalThis.__indiciaSound && (globalThis.__indiciaSound.log.length = 0)');
  const t0 = Date.now();
  await b.clickAt(at.x, at.y);
  const frames: number[] = [];
  let i = 1;
  while (Date.now() - t0 < ms) {
    await frame(b, path.join(OUT, `${flow}-${i}.jpg`));
    frames.push(Date.now() - t0);
    i++;
  }
  await wait(900);
  await frame(b, path.join(OUT, `${flow}-${i}.jpg`));
  frames.push(Date.now() - t0);
  const log = await b.eval('globalThis.__indiciaSound ? globalThis.__indiciaSound.log.filter((e) => e.kind === "sfx") : []');
  writeFileSync(path.join(OUT, `${flow}.json`), JSON.stringify({ frames, slow: SLOW, sounds: log }, null, 2));
  console.log(`${flow}: ${frames.length} frames (${frames.join(', ')} ms); sounds ${JSON.stringify(log)}`);
}

async function main() {
  const api = serve({ fetch: app.fetch, port: API_PORT, hostname: '127.0.0.1' });
  let metro: ChildProcess | null = null;
  if (!args.has('metro-ready')) {
    metro = spawn('npx', ['expo', 'start', '--web', ...(args.has('prod') ? ['--no-dev', '--minify'] : []), '--port', String(WEB_PORT)], {
      cwd: ROOT, shell: true, stdio: 'ignore',
      env: { ...process.env, CI: '1', BROWSER: 'none', EXPO_PUBLIC_API_URL: `http://localhost:${API_PORT}` },
    });
  }
  const b = new Browser();
  try {
    for (let i = 0; i < 240; i++) { try { if ((await fetch(WEB)).ok) break; } catch { /* not yet */ } await wait(1000); }
    await b.launch(8730);
    await b.phone(375, 812, 2);
    const user = `w28s-${TAG}-${Date.now().toString(36)}`;
    await call(user, 'GET', '/profile').catch(() => undefined);
    const sid = await play(user);
    await seed(b, user, [sid]);

    // warm-up: the first load bundles; a first gesture unlocks web audio; the case page's code is loaded once
    await b.goto(`${WEB}/case/${KESSLER}`, 4000, 240_000);
    await b.clickAt(5, 400);
    // 1. case files → case page
    await b.goto(`${WEB}/hq/cases`, 3000, 240_000);
    await b.waitFor('document.querySelector(\'[data-testid="case-folder-kessler-workshop"]\')', 120_000);
    await wait(800);
    await burst(b, 'cover', 'case-folder-kessler-workshop', 1900);

    // 2. people → interview
    await b.goto(`${WEB}/desk/${sid}/people`, 3000);
    await b.waitFor('document.querySelector(\'[data-testid="file-jonas"]\')', 60_000);
    const file = await b.locate('file-jonas', { scroll: true });
    if (file) { await b.clickAt(file.x, file.y); await wait(700); }
    // warm-up: the interview is a lazily loaded feature (several seconds the first time in a dev bundle); open it once,
    // come back, and capture the second walk in (the interview is open now: the door goes straight in)
    const door = await b.locate('interview-jonas', { scroll: true });
    if (door) await b.clickAt(door.x, door.y);
    await b.waitFor(`document.querySelector('[data-testid="interview-portrait"]')`, 90_000);
    await wait(1500);
    // back out in the app (a reload would fetch the feature again)
    const leave = await b.locate('interview-leave');
    if (leave) await b.clickAt(leave.x, leave.y);
    await b.waitFor(`document.querySelector('[data-testid="interview-jonas"]')`, 60_000);
    await wait(1500);
    await burst(b, 'face', 'interview-jonas', 2100);

    // 3. evidence bag → document reader
    await b.goto(`${WEB}/desk/${sid}/notebook`, 3000);
    // the tab's text is set in capitals by CSS (innerText sees them), its label is the plain word
    // the notebook is a lazily loaded feature: wait for its tabs
    let tab: { x: number; y: number } | null = null;
    for (let i = 0; i < 120 && !tab; i++) { tab = (await b.locate('Evidence')) ?? (await b.locate('EVIDENCE')); if (!tab) await wait(500); }
    if (!tab) throw new Error(`no Evidence tab: ${(await b.buttons()).join(' / ')}`);
    await b.clickAt(tab.x, tab.y);
    await wait(700);
    const bag = await b.eval<string | null>('(() => { const e = document.querySelector(\'[data-testid^="evidence-"]\'); return e ? e.getAttribute("data-testid") : null; })()');
    if (!bag) throw new Error('no evidence bag on the notebook');
    await burst(b, 'evidence', bag, 1900);
  } catch (e) {
    try { await frame(b, path.join(OUT, 'debug.jpg')); console.error('url', await b.eval('location.href'), (await b.buttons()).slice(0, 20)); } catch { /* browser gone */ }
    throw e;
  } finally {
    await b.close().catch(() => undefined);
    api.close();
    if (metro?.pid) spawnSync('taskkill', ['/pid', String(metro.pid), '/T', '/F'], { stdio: 'ignore', shell: true });
    // `npx` under a shell can leave the expo CLI orphaned: stop whatever still listens on our Metro port
    if (metro) spawnSync('powershell', ['-NoProfile', '-Command', `Get-NetTCPConnection -LocalPort ${WEB_PORT} -State Listen -ErrorAction SilentlyContinue | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force }`], { stdio: 'ignore' });
  }
}

main().then(() => process.exit(0), (e) => { console.error(e); process.exit(1); });
