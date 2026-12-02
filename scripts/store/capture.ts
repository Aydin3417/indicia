// Store-listing kit, step 1: capture real in-game states at 430×932 @3x (1290×2796) in EN and TR.
//
//   npx tsx scripts/store/capture.ts [--only=<shot>[,<shot>]] [--lang=en|tr] [--keep] [--metro-ready]
//
// What it does (nothing in app/ or src/ is touched; every capture hook lives here):
//   1. runs the real API in-process on :8885 over a throw-away data dir (dev auth on), so it can grant Plus to the
//      capture players and replay each case's authored ideal path to the exact step a screenshot needs;
//   2. starts Metro (web) on :8235 pointed at that API, unless --metro-ready says one is already running there;
//   3. drives headless, muted Chromium over CDP (scripts/store/cdp.ts): seeds localStorage (dev token, language,
//      onboarded, coach marks seen, briefing read), opens the route, clicks where a live moment is needed, saves a PNG
//      to docs/store/raw/<lang>/<shot>.png;
//   4. stops everything it started.
// Then `python scripts/store/compose.py` turns the raw captures into the store screenshots.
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
import { Browser, wait } from './cdp.ts';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const API_PORT = Number(process.env.STORE_API_PORT ?? 8885);
const WEB_PORT = Number(process.env.STORE_WEB_PORT ?? 8235);
const WEB = `http://localhost:${WEB_PORT}`;
const args = new Map(process.argv.slice(2).map((a) => { const [k, v] = a.replace(/^--/, '').split('='); return [k, v ?? '1'] as const; }));

// ───────────────────────────── the API, in-process
const dataDir = mkdtempSync(path.join(tmpdir(), 'indicia-store-data-'));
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

async function grantPlus(user: string, locale: Locale) {
  await store.saveProfile({ userId: `dev-${user}`, displayName: locale === 'tr' ? 'Komiser' : 'Inspector', plan: 'plus', plusUntil: Date.now() + 30 * 86_400_000, locale, createdAt: Date.now() - 20 * 86_400_000 });
}

/** the same request mapping as server/content/playthrough.ts */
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

/** Start `caseId` for `user` and replay its ideal path up to (not including) step `upto` (all of it when omitted). */
async function play(user: string, locale: Locale, caseId: string, upto?: number): Promise<string> {
  const def = caseById(caseId);
  const { sessionId } = await call<{ sessionId: string }>(user, 'POST', '/sessions', locale, { caseId });
  const steps = def.v2!.idealPath.slice(0, upto ?? def.v2!.idealPath.length);
  for (const step of steps) for (const r of requests(def, step)) await call(user, 'POST', `/sessions/${sessionId}/v2/${r.url}`, locale, r.body);
  return sessionId;
}

/** index of the n-th ideal-path step matching `pred` */
function stepIndex(caseId: string, pred: (s: PathStep) => boolean, nth = 0): number {
  const p = caseById(caseId).v2!.idealPath;
  let seen = 0;
  for (let i = 0; i < p.length; i++) if (pred(p[i]) && seen++ === nth) return i;
  throw new Error(`no such step in ${caseId}`);
}

// ───────────────────────────── the client
const COACHED = ['scene', 'notebook', 'talk', 'present', 'deduction'];
let userSeq = 0;
function newUser(tag: string, locale: Locale) {
  return `store-${locale}-${tag}-${(++userSeq).toString().padStart(3, '0')}-${Date.now().toString(36)}`.slice(0, 64);
}

async function seed(b: Browser, user: string, locale: Locale, sessions: string[] = [], drafts: Record<string, unknown> = {}) {
  await b.seed({
    'indicia.token.v1': `dev.${user}`,
    'indicia.locale.v1': locale,
    'indicia.prefs.v1': JSON.stringify({ onboarded: true, haptics: false, idleAssist: false, briefed: sessions, coached: COACHED, dailyReminder: false, reminderAsked: true }),
    'indicia.session.v1': JSON.stringify({ drafts, introRead: sessions }),
    'indicia.sound.v1': JSON.stringify({ sfx: false, ambience: false }),
  });
}

type Shot = { name: string; run: (b: Browser, locale: Locale, out: string) => Promise<void> };

const KESSLER = 'kessler-workshop';
const ASH = 'fennick-yard';
const VOICE = 'skarnes-point';

/** one capture player per shot, with Plus (so no upsell sits over a screen and the Plus cases open) */
async function player(tag: string, locale: Locale) {
  const user = newUser(tag, locale);
  await grantPlus(user, locale);
  return user;
}

const view = (user: string, locale: Locale, sid: string) => call<any>(user, 'GET', `/sessions/${sid}/v2`, locale);

/** the "Clock star: see the prosecutor by …" banner and similar one-off notes */
async function dismissNotes(b: Browser, locale: Locale) {
  for (let i = 0; i < 3; i++) {
    const p = await b.locate(locale === 'tr' ? 'Anladım' : 'Got it', { exact: true });
    if (!p) return;
    await b.clickAt(p.x, p.y);
    await wait(600);
  }
}

/** where the torch is held in the workshop shot (CSS px, after one zoom-in) */
const SCENE_BEAM: [number, number] = [Number(process.env.STORE_BEAM_X ?? 230), Number(process.env.STORE_BEAM_Y ?? 380)];

const SHOTS: Shot[] = [
  {
    // a lie caught live: Clara's "my aunt's birthday dinner" against her father's text message, through the real
    // interview UI (tap the underlined claim → Present → pick the fact → confirm), so the brass stamp and flash show
    name: 'lie',
    run: async (b, locale, out) => {
      const user = await player('lie', locale);
      const at = stepIndex(KESSLER, (s) => s.do === 'present' && s.claim === 'c-clara-dinner');
      const sid = await play(user, locale, KESSLER, at);
      const v = await view(user, locale, sid);
      const sms = [...v.chips.facts, ...v.chips.evidence].find((c: any) => c.id === 'f-sms');
      if (!sms) throw new Error('f-sms is not in the notebook yet');
      await seed(b, user, locale, [sid]);
      await b.goto(`${WEB}/desk/${sid}/interview/clara`, 4000);
      await b.tap('claim-c-clara-dinner');
      await wait(900);
      await b.click(locale === 'tr' ? 'Kanıt göster' : 'Present', { exact: true }).catch(async () => {
        console.log('    buttons:', (await b.buttons()).join(' || '));
        throw new Error('no Present button');
      });
      await wait(1200);
      await b.click(sms.label, { scroll: true });
      await wait(500);
      await b.click(locale === 'tr' ? 'Kanıt göster ·' : 'Present ·');
      await wait(1500);
      await b.screenshot(out);
    },
  },
  {
    // the torch in a painted room: the beam held over the workbench
    name: 'scene',
    run: async (b, locale, out) => {
      const user = await player('scene', locale);
      const sid = await play(user, locale, KESSLER, 1);
      await seed(b, user, locale, [sid]);
      await b.goto(`${WEB}/desk/${sid}/scene/loc-workshop`, 7000);
      await b.tap('zoom-in');
      await wait(900);
      const [x, y] = SCENE_BEAM;
      await b.dragHold(x - 40, y - 30, x, y);
      await wait(900);
      await b.screenshot(out);
      await b.up(x, y);
    },
  },
  {
    // the corkboard on the last morning: people, cracked lies, proofs and red thread
    name: 'board',
    run: async (b, locale, out) => {
      const user = await player('board', locale);
      const at = stepIndex(KESSLER, (s) => s.do === 'finale');
      const sid = await play(user, locale, KESSLER, at);
      await seed(b, user, locale, [sid]);
      await b.goto(`${WEB}/desk/${sid}/board`, 6000);
      await dismissNotes(b, locale);
      await wait(800);
      await b.screenshot(out);
    },
  },
  {
    // a deduction being stamped: "The motive", all blanks filled (seeded as the player's unfiled draft), filed
    // through the real UI so the PROVEN stamp lands
    name: 'deduction',
    run: async (b, locale, out) => {
      const user = await player('ded', locale);
      const at = stepIndex(KESSLER, (s) => s.do === 'deduce' && s.deduction === 'd-motive');
      const step = caseById(KESSLER).v2!.idealPath[at] as Extract<PathStep, { do: 'deduce' }>;
      const sid = await play(user, locale, KESSLER, at);
      const v = await view(user, locale, sid);
      const title = v.deductions.find((d: any) => d.id === 'd-motive')?.title;
      await seed(b, user, locale, [sid], { [`${sid}/d-motive`]: { fills: step.fills, at: Date.now() } });
      await b.goto(`${WEB}/desk/${sid}/deductions`, 6000);
      await dismissNotes(b, locale);
      await b.click(title, { scroll: true });
      await wait(1200);
      const file = locale === 'tr' ? 'Dosyala' : 'File deduction';
      await b.click(file, { exact: true });
      await wait(700);
      await b.click(locale === 'tr' ? 'Dosyala' : 'File it', { exact: true });
      await wait(1400);
      await b.screenshot(out);
    },
  },
  {
    name: 'finale',
    run: async (b, locale, out) => {
      const user = await player('fin', locale);
      const sid = await play(user, locale, KESSLER);
      await seed(b, user, locale, [sid]);
      await b.goto(`${WEB}/desk/${sid}/finale`, 6000);
      await b.screenshot(out);
    },
  },
  {
    // the career dossier after three painted cases closed with three stars
    name: 'dossier',
    run: async (b, locale, out) => {
      const user = await player('dos', locale);
      const sids = [await play(user, locale, KESSLER), await play(user, locale, VOICE), await play(user, locale, ASH)];
      await seed(b, user, locale, sids);
      await b.goto(`${WEB}/hq/dossier`, 6000);
      await b.screenshot(out);
    },
  },
];

// ───────────────────────────── run
function startMetro(): ChildProcess {
  const tmp = mkdtempSync(path.join(tmpdir(), 'indicia-store-metro-'));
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
    // the first web bundle can take minutes on a cold Metro cache
    for (let i = 0; ; i++) {
      try { const r = await fetch(WEB); if (r.ok) break; } catch { /* starting */ }
      if (i > 600) throw new Error('Metro did not come up');
      await wait(1000);
    }
    await b.launch();
    await b.phone();
    // warm the bundle once
    await seed(b, newUser('warm', 'en'), 'en');
    await b.goto(`${WEB}/hq`, 1000, 900_000);
    await b.waitFor('document.querySelectorAll("[role=button]").length > 2', 300_000).catch(() => undefined);
    for (const locale of langs) {
      const dir = path.join(ROOT, 'docs/store/raw', locale);
      mkdirSync(dir, { recursive: true });
      for (const shot of SHOTS) {
        if (only && !only.includes(shot.name)) continue;
        const t = Date.now();
        try {
          await shot.run(b, locale, path.join(dir, `${shot.name}.png`));
        } catch (e) {
          console.log(`  ✗ ${locale}/${shot.name}: ${(e as Error).message}`);
          continue;
        }
        console.log(`  ✓ ${locale}/${shot.name}  ${((Date.now() - t) / 1000).toFixed(1)} s`);
      }
    }
  } finally {
    await b.close();
    server.close();
    if (metro?.pid) {
      // Metro forks workers: take the whole tree down
      if (process.platform === 'win32') spawn('taskkill', ['/pid', String(metro.pid), '/T', '/F'], { stdio: 'ignore' });
      else metro.kill();
      await wait(1500);
    }
    if (!args.has('keep')) rmSync(dataDir, { recursive: true, force: true });
  }
}

main().then(() => process.exit(0), (e) => { console.error(e); process.exit(1); });
