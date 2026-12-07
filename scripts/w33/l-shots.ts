// W33-L: the German layout check at 375×812 on the web build. Key screens in de (plus en for comparison where useful),
// with an overflow probe: any text node that runs past the right edge, or an ellipsised line, is logged.
//
//   API in-process on :10010, Metro on :10020 (started here with a private TMP and --clear unless --metro-ready), CDP :10040
//   npx tsx scripts/w33/l-shots.ts [--metro-ready] [--only=hq,settings]
// Output: PNGs in $W33_SHOTS (default: OS temp), overflow report on stdout; then python scripts/w33/l-sheet.py <dir>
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
const API_PORT = 10010;
const WEB_PORT = 10020;
const WEB = `http://localhost:${WEB_PORT}`;
const OUT = process.env.W33_SHOTS ?? mkdtempSync(path.join(tmpdir(), 'w33-l-shots-'));
mkdirSync(OUT, { recursive: true });
const args = new Map(process.argv.slice(2).map((a) => { const [k, v] = a.replace(/^--/, '').split('='); return [k, v ?? '1'] as const; }));

const dataDir = mkdtempSync(path.join(tmpdir(), 'w33-l-data-'));
const store = new FileStore(dataDir);
const service = new GameService(store, { provider: null, priceIn: 0, priceOut: 0 }, { perMinute: 10_000 });
const app = createApp(service, { allowDevAuth: true });
const caseById = (id: string) => ALL_CASES.find((c) => c.id === id)!;

async function call<T = any>(user: string, method: string, url: string, locale: Locale, body?: unknown): Promise<T> {
  const res = await app.request(url, { method, headers: { authorization: `Bearer dev.${user}`, 'content-type': 'application/json', 'accept-language': locale }, body: body === undefined ? undefined : JSON.stringify(body) });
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
    case 'present':
    case 'wrongPresent': return [{ url: 'present', body: { suspectId: step.suspect, claimId: step.claim, itemId: step.item } }];
    case 'deduce':
    case 'wrongDeduce': return [{ url: 'deduce', body: { deductionId: step.deduction, fills: step.fills, order: step.order, outlier: step.outlier } }];
    case 'wait': return [{ url: 'wait', body: step.until ? { until: step.until } : { minutes: step.minutes } }];
    case 'nightChoice': return [{ url: 'night-choice', body: { optionId: step.option } }];
    case 'endDay': return [{ url: 'end-day', body: {} }];
    case 'finale': return [{ url: 'finale', body: { accusedId: step.accused } }, ...step.answers.map((a) => ({ url: 'finale/answer', body: { itemId: a } }))];
  }
}

async function play(user: string, locale: Locale, caseId: string, upto?: number): Promise<string> {
  const def = caseById(caseId);
  const { sessionId } = await call<{ sessionId: string }>(user, 'POST', '/sessions', locale, { caseId });
  for (const step of def.v2!.idealPath.slice(0, upto ?? def.v2!.idealPath.length)) for (const r of requests(def, step)) await call(user, 'POST', `/sessions/${sessionId}/v2/${r.url}`, locale, r.body);
  return sessionId;
}
const stepIndex = (caseId: string, pred: (s: PathStep) => boolean) => caseById(caseId).v2!.idealPath.findIndex(pred);

let seq = 0;
async function player(tag: string, locale: Locale, plus = false) {
  const user = `w33l-${locale}-${tag}-${++seq}-${Date.now().toString(36)}`;
  if (plus) await store.saveProfile({ userId: `dev-${user}`, displayName: 'Kommissar', plan: 'plus', plusUntil: Date.now() + 30 * 86_400_000, locale, createdAt: Date.now() });
  return user;
}
async function seed(b: Browser, user: string, locale: Locale, sessions: string[] = []) {
  await b.seed({
    'indicia.token.v1': `dev.${user}`,
    'indicia.locale.v1': locale,
    'indicia.prefs.v1': JSON.stringify({ onboarded: true, haptics: false, idleAssist: false, briefed: sessions, coached: ['scene', 'notebook', 'talk', 'present', 'deduction'], dailyReminder: false, reminderAsked: true, keepFileAsked: true }),
    'indicia.session.v1': JSON.stringify({ drafts: {}, introRead: sessions }),
    'indicia.sound.v1': JSON.stringify({ sfx: false, ambience: false, music: false }),
  });
}

const PROBE = `(() => {
  const W = innerWidth, out = [];
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) {
    const t = n.textContent.trim(); if (!t) continue;
    const el = n.parentElement; const r = document.createRange(); r.selectNodeContents(n); const q = r.getBoundingClientRect();
    if (!q.width || q.bottom < 0 || q.top > innerHeight) continue;
    if (q.right > W + 1) out.push('past edge (' + Math.round(q.right) + 'px): ' + t.slice(0, 60));
    const st = getComputedStyle(el);
    if ((st.textOverflow === 'ellipsis' || st.webkitLineClamp !== 'none') && (el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1)) out.push('cut: ' + t.slice(0, 60));
  }
  return [...new Set(out)];
})()`;

type Shot = { name: string; langs?: Locale[]; run: (b: Browser, l: Locale) => Promise<void> };
const KESSLER = 'kessler-workshop';
const SHOTS: Shot[] = [
  { name: 'hq', langs: ['de', 'en'], run: async (b, l) => { const u = await player('hq', l); await play(u, l, 'first-watch'); await seed(b, u, l); await b.goto(`${WEB}/hq`, 5000); } },
  { name: 'cases', run: async (b, l) => { const u = await player('cases', l); await seed(b, u, l); await b.goto(`${WEB}/hq/cases`, 5000); } },
  { name: 'cases-plus', run: async (b, l) => { const u = await player('cases', l); await seed(b, u, l); await b.goto(`${WEB}/hq/cases`, 5000);
    await b.eval(`(() => { const e = [...document.querySelectorAll('div')].find((d) => /Akte nur auf Englisch/i.test(d.textContent || '') && d.children.length < 4); e?.scrollIntoView({ block: 'center' }); })()`); } },
  { name: 'case-plus', run: async (b, l) => { const u = await player('casep', l); await seed(b, u, l); await b.goto(`${WEB}/case/fennick-yard`, 5000); } },
  { name: 'briefing-plus', run: async (b, l) => { const u = await player('brief', l, true); const { sessionId } = await call(u, 'POST', '/sessions', l, { caseId: 'fennick-yard' }); await seed(b, u, l); await b.goto(`${WEB}/desk/${sessionId}/briefing`, 5000); } },
  { name: 'desk', langs: ['de', 'en'], run: async (b, l) => { const u = await player('desk', l); const sid = await play(u, l, KESSLER, 8); await seed(b, u, l, [sid]); await b.goto(`${WEB}/desk/${sid}`, 6000); } },
  { name: 'interview', langs: ['de', 'en'], run: async (b, l) => {
    const u = await player('int', l); const at = stepIndex(KESSLER, (s) => s.do === 'present' && s.claim === 'c-leo-home'); const sid = await play(u, l, KESSLER, at);
    await call(u, 'POST', `/sessions/${sid}/v2/lab/collect`, l, {}).catch(() => undefined);
    await seed(b, u, l, [sid]); await b.goto(`${WEB}/desk/${sid}/interview/leo`, 5000);
    await b.tap('claim-c-leo-home').catch(() => undefined); await wait(900); } },
  { name: 'deductions', run: async (b, l) => { const u = await player('ded', l); const at = stepIndex(KESSLER, (s) => s.do === 'deduce'); const sid = await play(u, l, KESSLER, at + 1); await seed(b, u, l, [sid]); await b.goto(`${WEB}/desk/${sid}/deductions`, 6000); await b.waitFor('document.body.innerText.includes("Ein Sturz")', 60_000).catch(() => undefined); } },
  { name: 'deduction-open', run: async (b, l) => {
    const u = await player('ded2', l); const at = stepIndex(KESSLER, (s) => s.do === 'deduce'); const sid = await play(u, l, KESSLER, at);
    const step = caseById(KESSLER).v2!.idealPath[at] as Extract<PathStep, { do: 'deduce' }>;
    const v = await call(u, 'GET', `/sessions/${sid}/v2`, l); const title = v.deductions.find((d: any) => d.id === step.deduction)?.title;
    await seed(b, u, l, [sid]); await b.goto(`${WEB}/desk/${sid}/deductions`, 6000); await b.click(title, { scroll: true }).catch(() => undefined); await wait(1200); } },
  { name: 'finale', run: async (b, l) => { const u = await player('fin', l); const sid = await play(u, l, KESSLER, stepIndex(KESSLER, (s) => s.do === 'finale')); await seed(b, u, l, [sid]); await b.goto(`${WEB}/desk/${sid}/finale`, 6000); } },
  { name: 'verdict', run: async (b, l) => { const u = await player('ver', l); const sid = await play(u, l, KESSLER); await seed(b, u, l, [sid]); await b.goto(`${WEB}/desk/${sid}/finale`, 7000); await b.waitFor('document.body.innerText.length > 200', 60_000).catch(() => undefined); } },
  { name: 'paywall', langs: ['de', 'en'], run: async (b, l) => { const u = await player('pay', l); await seed(b, u, l); await b.goto(`${WEB}/premium`, 6000); } },
  { name: 'settings', langs: ['de', 'en', 'tr'], run: async (b, l) => { const u = await player('set', l); await seed(b, u, l); await b.goto(`${WEB}/settings`, 5000); } },
  { name: 'daily', run: async (b, l) => { const u = await player('daily', l); await seed(b, u, l); await b.goto(`${WEB}/daily`, 6000); } },
  { name: 'dossier', run: async (b, l) => { const u = await player('dos', l); await play(u, l, KESSLER); await seed(b, u, l); await b.goto(`${WEB}/hq/dossier`, 6000); } },
];

function startMetro(): ChildProcess {
  const tmp = mkdtempSync(path.join(tmpdir(), 'w33-l-metro-'));
  const env = { ...process.env, EXPO_PUBLIC_API_URL: `http://localhost:${API_PORT}`, TMPDIR: tmp, TEMP: tmp, TMP: tmp, CI: '1', BROWSER: 'none' };
  return spawn(process.execPath, [path.join(ROOT, 'node_modules/expo/bin/cli'), 'start', ROOT, '--web', '--port', String(WEB_PORT), '--clear'], { cwd: ROOT, env, stdio: 'ignore' });
}

async function main() {
  const only = args.get('only')?.split(',');
  const server = serve({ fetch: app.fetch, port: API_PORT, hostname: '127.0.0.1' });
  const metro = args.has('metro-ready') ? null : startMetro();
  const b = new Browser();
  try {
    for (let i = 0; ; i++) {
      try { const r = await fetch(WEB); if (r.ok) break; } catch { /* starting */ }
      if (i > 600) throw new Error('Metro did not come up');
      await wait(1000);
    }
    await b.launch(10040);
    await b.phone(375, 812, 2);
    await seed(b, await player('warm', 'de'), 'de');
    await b.goto(`${WEB}/settings`, 1000, 900_000);
    await b.waitFor('document.querySelectorAll("[role=button]").length > 2', 300_000).catch(() => undefined);
    const ours = await b.eval<boolean>(`document.body.innerText.includes('Deutsch')`);
    if (!ours) throw new Error('the bundle has no German option (Metro served another tree?)');
    for (const shot of SHOTS) {
      if (only && !only.includes(shot.name)) continue;
      for (const l of shot.langs ?? ['de']) {
        try {
          await shot.run(b, l);
          await wait(900);
          const issues = await b.eval<string[]>(PROBE);
          await b.screenshot(path.join(OUT, `${shot.name}-${l}.png`));
          console.log(`✓ ${shot.name}-${l}${issues.length ? '\n    ' + issues.join('\n    ') : ''}`);
        } catch (e) { console.log(`✗ ${shot.name}-${l}: ${(e as Error).message}`); }
      }
    }
  } finally {
    await b.close();
    (server as unknown as { closeAllConnections?: () => void }).closeAllConnections?.();
    server.close();
    if (metro?.pid) { if (process.platform === 'win32') spawn('taskkill', ['/pid', String(metro.pid), '/T', '/F'], { stdio: 'ignore' }); else metro.kill(); await wait(1500); }
    rmSync(dataDir, { recursive: true, force: true });
    console.log(`shots in ${OUT}`);
  }
}
main().then(() => process.exit(0), (e) => { console.error(e); process.exit(1); });
