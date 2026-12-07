// Store-listing kit, step 1: capture real in-game states at 430×932 @3x (1290×2796) in EN, TR and DE.
//
//   npx tsx scripts/store/capture.ts [--only=<shot>[,<shot>]] [--lang=en|tr|de] [--keep] [--metro-ready] [--selftest]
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
  await store.saveProfile({ userId: `dev-${user}`, displayName: locale === 'tr' ? 'Komiser' : locale === 'de' ? 'Kommissar' : 'Inspector', plan: 'plus', plusUntil: Date.now() + 30 * 86_400_000, locale, createdAt: Date.now() - 20 * 86_400_000 });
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

/** `run` brings the screen into the state; the runner then checks it for spoilers of `cases` and captures it */
type Shot = { name: string; cases: string[]; run: (b: Browser, locale: Locale, out: string) => Promise<void | 'captured'> };

/** the few UI labels the shots click, per language (the app's own strings: w15.star.gotIt, interview.present,
 *  finale.intro.choose) */
const UI: Record<Locale, { gotIt: string; present: string; choose: string }> = {
  en: { gotIt: 'Got it', present: 'Present', choose: 'Choose the accused' },
  tr: { gotIt: 'Anladım', present: 'Kanıt göster', choose: 'Sanığı seç' },
  de: { gotIt: 'Verstanden', present: 'Vorlegen', choose: 'Angeklagten wählen' },
};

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
    const p = await b.locate(UI[locale].gotIt, { exact: true });
    if (!p) return;
    await b.clickAt(p.x, p.y);
    await wait(600);
  }
}

/** where the torch is held in the cottage shot (CSS px, after one zoom-in) */
const SCENE_BEAM: [number, number] = [Number(process.env.STORE_BEAM_X ?? 215), Number(process.env.STORE_BEAM_Y ?? 400)];
/** how far the board is dragged (CSS px) so the middle suspects fill the frame */
const BOARD_PAN: [number, number] = [Number(process.env.STORE_BOARD_DX ?? -600), Number(process.env.STORE_BOARD_DY ?? -40)];

// ───────────────────────────── spoiler guard
// Store screenshots must never give a case away. For every case a shot uses, the guard plays it to the end once and
// collects what would: the confession, the verdict, and every confirmed deduction whose ideal-path answer names the
// culprit (its conclusion, its stamp narration and the facts filed in it: the motive, the entry, the cover-up …).
// After each shot is set up, the text actually on screen (inside the viewport) must contain none of it, or the shot
// fails. The culprit's name alone is not banned (every suspect is named somewhere); what ties it to the crime is.
const spoilers = new Map<string, string[]>();
async function spoilerLexicon(locale: Locale, caseId: string): Promise<string[]> {
  const key = `${locale}/${caseId}`;
  if (spoilers.has(key)) return spoilers.get(key)!;
  const def = caseById(caseId);
  const user = await player('guard', locale);
  const sid = await play(user, locale, caseId);
  const v = await view(user, locale, sid);
  const finale = def.v2!.idealPath.find((s) => s.do === 'finale') as Extract<PathStep, { do: 'finale' }>;
  const culprit = finale.accused;
  const chips = new Map<string, string>([...v.chips.facts, ...v.chips.evidence].map((c: any) => [c.id, c.label]));
  const out: unknown[] = [v.finale?.confession, v.result?.title, v.result?.detail];
  for (const step of def.v2!.idealPath) {
    if (step.do !== 'deduce' || !Object.values(step.fills ?? {}).includes(culprit)) continue;
    const d = v.deductions.find((x: any) => x.id === step.deduction);
    out.push(d?.conclusion, d?.confirmText);
    for (const f of Object.values(step.fills ?? {})) if (chips.has(f)) out.push(chips.get(f));
  }
  // compare on a distinctive head of each string (rendering may wrap or truncate the rest)
  const lex = out
    .filter((x): x is string => typeof x === 'string' && x.trim().length >= 12)
    .map((x) => x.replace(/\{\{[^|}]*\|([^}]*)\}\}/g, '$1').replace(/\s+/g, ' ').trim().slice(0, 32));
  console.log(`    spoiler guard ${key}: ${lex.length} phrases`);
  spoilers.set(key, lex);
  return lex;
}

/** every case in the catalogue, the tutorial included: a shot may show any case's title or cover (the Plus shelf, the
 *  library), so every shot is checked against all of them, not only the ones it plays */
const GUARDED = ALL_CASES.map((c) => c.id);

async function guard(b: Browser, locale: Locale, played: string[]) {
  const cases = [...new Set([...played, ...GUARDED])];
  const onScreen = await b.eval<string>(`(() => {
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); const out = []; let n;
    while ((n = w.nextNode())) {
      if (!n.textContent.trim()) continue;
      const r = document.createRange(); r.selectNodeContents(n); const q = r.getBoundingClientRect();
      if (q.width && q.height && q.bottom > 0 && q.top < innerHeight && q.right > 0 && q.left < innerWidth) out.push(n.textContent);
    }
    return out.join(' ').replace(/\\s+/g, ' ');
  })()`);
  for (const c of cases) {
    const hit = (await spoilerLexicon(locale, c)).find((x) => onScreen.includes(x));
    if (hit) throw new Error(`SPOILER on screen (${c}): "${hit}…"`);
  }
}

/** a case's ideal-path deduce step, typed */
const deduceStep = (caseId: string, id: string) => {
  const at = stepIndex(caseId, (s) => s.do === 'deduce' && s.deduction === id);
  return { at, step: caseById(caseId).v2!.idealPath[at] as Extract<PathStep, { do: 'deduce' }> };
};

const SHOTS: Shot[] = [
  {
    // a lie breaking live: Leo Brandt's "home all evening" against his bicycle's tracks (Leo is a suspect, not the
    // culprit), through the real interview UI (underlined claim → Present → pick the fact → confirm)
    name: 'lie',
    cases: [KESSLER],
    run: async (b, locale, out) => {
      const user = await player('lie', locale);
      const at = stepIndex(KESSLER, (s) => s.do === 'present' && s.claim === 'c-leo-home');
      const sid = await play(user, locale, KESSLER, at);
      const v = await view(user, locale, sid);
      const item = [...v.chips.facts, ...v.chips.evidence].find((c: any) => c.id === 'f-bike-tracks');
      if (!item) throw new Error('f-bike-tracks is not in the notebook yet');
      // pick up a finished lab result first, or its "lab result ready" banner sits over the portrait
      await call(user, 'POST', `/sessions/${sid}/v2/lab/collect`, locale, {}).catch(() => undefined);
      await seed(b, user, locale, [sid]);
      await b.goto(`${WEB}/desk/${sid}/interview/leo`, 4000);
      await b.tap('claim-c-leo-home');
      await wait(900);
      await b.click(UI[locale].present, { exact: true });
      await wait(1200);
      await b.click(item.label, { scroll: true });
      await wait(500);
      await b.click(`${UI[locale].present} ·`);
      // the break beat is short (W24-P): the presented card slams on and the CRACKED stamp inks in over the face, then
      // lifts with the card about 0.9 s later (W27-D). Watch for the stamp at full ink and capture that frame here (guarded first).
      const inked = `(() => { const e = document.querySelector('[data-testid=interview-cracked]'); if (!e) return 0;
        let o = 1; for (let n = e; n && n !== document.body; n = n.parentElement) o *= Number(getComputedStyle(n).opacity);
        return o; })()`;
      for (let i = 0; i < 120; i++) {
        if ((await b.eval<number>(inked)) > 0.9) {
          await wait(Number(process.env.STORE_LIE_MS ?? 120)); // W29: the card slam holds ~900 ms (W27-D), so shoot early
          await guard(b, locale, [KESSLER]);
          await b.screenshot(out);
          return 'captured';
        }
        await wait(25);
      }
      throw new Error('the CRACKED stamp never showed');
    },
  },
  {
    // the torch in a painted room: The Voicemail's cottage, zoomed in, the beam held on the stair top
    name: 'scene',
    cases: [VOICE],
    run: async (b, locale) => {
      const user = await player('scene', locale);
      const sid = await play(user, locale, VOICE, stepIndex(VOICE, (s) => s.do === 'travel') + 1);
      await seed(b, user, locale, [sid]);
      await b.goto(`${WEB}/desk/${sid}/scene/loc-vm-cottage`, 7000);
      await b.tap('zoom-in');
      await wait(900);
      const [x, y] = SCENE_BEAM;
      await b.dragHold(x - 40, y - 30, x, y);
      await wait(900);
    },
  },
  {
    // the corkboard at the end of day one, panned onto the middle suspects: photographs, cracked statements, thread
    name: 'board',
    cases: [KESSLER],
    run: async (b, locale) => {
      const user = await player('board', locale);
      // just before "who came in at 23:04" is filed (the guard refuses that proof on screen)
      const sid = await play(user, locale, KESSLER, deduceStep(KESSLER, 'd-entry').at);
      await seed(b, user, locale, [sid]);
      await b.goto(`${WEB}/desk/${sid}/board`, 6000);
      await dismissNotes(b, locale);
      const [dx, dy] = BOARD_PAN;
      await b.dragHold(330, 600, 330 + dx, 600 + dy, 16);
      await b.up(330 + dx, 600 + dy);
      await wait(900);
    },
  },
  {
    // a deduction being stamped: The Voicemail's "fall" (how it happened, not who), filed from a full draft through
    // the real UI so the stamp lands
    name: 'deduction',
    cases: [VOICE],
    run: async (b, locale) => {
      const user = await player('ded', locale);
      const { at, step } = deduceStep(VOICE, 'd-vm-fall');
      const sid = await play(user, locale, VOICE, at);
      const v = await view(user, locale, sid);
      const title = v.deductions.find((d: any) => d.id === step.deduction)?.title;
      await seed(b, user, locale, [sid], { [`${sid}/${step.deduction}`]: { fills: step.fills, at: Date.now() } });
      await b.goto(`${WEB}/desk/${sid}/deductions`, 6000);
      await dismissNotes(b, locale);
      await b.click(title, { scroll: true });
      await wait(1200);
      // W27-C: filing is a press-and-hold stamp (half a second)
      const hold = await b.locate('deduction-hold');
      if (!hold) throw new Error('no filing stamp on screen');
      await b.dragHold(hold.x, hold.y, hold.x + 1, hold.y, 2);
      await wait(800);
      await b.up(hold.x + 1, hold.y);
      await wait(1400);
    },
  },
  {
    // the confrontation before anyone is named: the finale's "choose the accused" line-up
    name: 'finale',
    cases: [KESSLER],
    run: async (b, locale) => {
      const user = await player('fin', locale);
      const sid = await play(user, locale, KESSLER, stepIndex(KESSLER, (s) => s.do === 'finale'));
      await seed(b, user, locale, [sid]);
      await b.goto(`${WEB}/desk/${sid}/finale`, 6000);
      await dismissNotes(b, locale);
      // past the prosecutor's brief to the line-up itself; nobody is picked
      await b.click(UI[locale].choose, { exact: true }).catch(() => undefined);
      await wait(1500);
    },
  },
  {
    // the Plus case shelf on the subscription page, scrolled so the five Plus cases fill the screen: cover, kind,
    // difficulty, length and the catalogue's own hook line (spoiler-free by design). A Plus player, so no price shows.
    name: 'shelf',
    cases: [],
    run: async (b, locale) => {
      const user = await player('shelf', locale);
      await seed(b, user, locale);
      await b.goto(`${WEB}/premium`, 6000);
      await b.waitFor('document.querySelector("[data-testid=paywall-shelf]")', 30_000);
      await b.eval(`(() => { const e = document.querySelector('[data-testid=paywall-shelf]'); e.scrollIntoView({ block: 'start' });
        let p = e.parentElement; while (p && !(p.scrollHeight > p.clientHeight + 4 && getComputedStyle(p).overflowY !== 'visible')) p = p.parentElement;
        if (p) p.scrollTop -= ${Number(process.env.STORE_SHELF_LIFT ?? 24)}; })()`);
      // the dashed "Development build" note exists only with the test store (no store connected); a shipped build
      // never shows it, so it is hidden here (visibility only: the layout does not move)
      // (it is the page's only dashed box; matched by its border, since TR's dotted İ does not survive toLowerCase)
      await b.eval(`(() => { for (const e of document.querySelectorAll('div')) { const st = getComputedStyle(e);
        if (st.borderTopStyle === 'dashed' && e.getBoundingClientRect().height < 260) e.style.visibility = 'hidden'; } })()`);
      await wait(1200);
    },
  },
  {
    // the career dossier after three painted cases closed with three stars
    name: 'dossier',
    cases: [KESSLER, VOICE, ASH],
    run: async (b, locale) => {
      const user = await player('dos', locale);
      const sids = [await play(user, locale, KESSLER), await play(user, locale, VOICE), await play(user, locale, ASH)];
      await seed(b, user, locale, sids);
      await b.goto(`${WEB}/hq/dossier`, 6000);
    },
  },
];

/** German store shots for now: only shots whose cases are all free (and not the Plus shelf) */
const deReady = (shot: Shot) => shot.cases.length > 0 && shot.cases.every((c) => caseById(c).meta.tier === 'free');

// ───────────────────────────── run
function startMetro(): ChildProcess {
  const tmp = mkdtempSync(path.join(tmpdir(), 'indicia-store-metro-'));
  const env = { ...process.env, EXPO_PUBLIC_API_URL: `http://localhost:${API_PORT}`, TMPDIR: tmp, TEMP: tmp, TMP: tmp, CI: '1', BROWSER: 'none' };
  return spawn(process.execPath, [path.join(ROOT, 'node_modules/expo/bin/cli'), 'start', ROOT, '--web', '--port', String(WEB_PORT), '--clear'], { cwd: ROOT, env, stdio: 'ignore' });
}

async function main() {
  const only = args.get('only')?.split(',');
  const langs: Locale[] = args.get('lang') ? [args.get('lang') as Locale] : ['en', 'tr', 'de'];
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
    if (args.has('selftest')) {
      // proves the guard bites: a closed case's verdict screen must be refused, for every case in the catalogue
      for (const locale of langs) for (const c of ALL_CASES) {
        const user = await player('selftest', locale);
        const sid = await play(user, locale, c.id);
        await seed(b, user, locale, [sid]);
        await b.goto(`${WEB}/desk/${sid}/finale`, 6000);
        let caught = '';
        try { await guard(b, locale, [c.id]); } catch (e) { caught = (e as Error).message; }
        console.log(`  ${caught ? '✓' : '✗'} selftest ${locale}/${c.id}: ${caught || 'the verdict screen passed the guard'}`);
        if (!caught) process.exitCode = 1;
      }
      return;
    }
    for (const locale of langs) {
      // build every case's spoiler lexicon up front: a guard check mid-shot must be instant (the CRACKED beat is ~1 s)
      for (const c of GUARDED) await spoilerLexicon(locale, c);
      const dir = path.join(ROOT, 'docs/store/raw', locale);
      mkdirSync(dir, { recursive: true });
      for (const shot of SHOTS) {
        if (only && !only.includes(shot.name)) continue;
        // W34-P: German covers the free cases only for now (the Plus cases are still being translated): a shot that
        // plays a Plus case, or shows the Plus shelf, is left for later
        if (locale === 'de' && !deReady(shot)) { console.log(`  - de/${shot.name}: Plus case not in German yet, skipped`); continue; }
        const t = Date.now();
        try {
          const out = path.join(dir, `${shot.name}.png`);
          if ((await shot.run(b, locale, out)) !== 'captured') {
            await guard(b, locale, shot.cases);
            await b.screenshot(out);
          }
          await b.up(0, 0); // let go of a held torch or board drag
        } catch (e) {
          console.log(`  ✗ ${locale}/${shot.name}: ${(e as Error).message}`);
          continue;
        }
        console.log(`  ✓ ${locale}/${shot.name}  ${((Date.now() - t) / 1000).toFixed(1)} s`);
      }
    }
  } finally {
    await b.close();
    (server as unknown as { closeAllConnections?: () => void }).closeAllConnections?.();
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
