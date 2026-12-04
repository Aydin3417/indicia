// W32-S: "Keep your file" on the web build, 375×812: the dossier card (guest + "sealed"), Settings, the HQ prompt after a
// real case and the two-files card, EN + TR. The web build cannot sign in (no Apple sheet, no app redirect), so the
// sealed / prompt / choice states are set through the development hook in src/features/account/state.ts.
//
//   API:  PORT=9910 DATA_DIR=<dir> npx tsx server/dev.ts
//   web:  EXPO_PUBLIC_API_URL=http://localhost:9910 npx expo start --web --port 9920
//   then: DATA_DIR=<same dir> npx tsx scripts/w32/shots.ts
// Output: docs/screens/w32/S/<shot>-<lang>.png (contact sheet: python scripts/w29/sheet.py style, see the handoff)
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { FileStore } from '../../server/store/fileStore.ts';
import { Browser, wait } from '../store/cdp.ts';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const API = 'http://localhost:9910';
const WEB = 'http://localhost:9920';
const OUT = path.join(ROOT, 'docs/screens/w32/S');
mkdirSync(OUT, { recursive: true });
const store = new FileStore(path.resolve(process.env.DATA_DIR ?? '.tmp-w32/data'));

async function call<T>(user: string, method: string, url: string, body?: unknown): Promise<T> {
  const r = await fetch(`${API}${url}`, { method, headers: { authorization: `Bearer dev.${user}`, 'content-type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body) });
  if (!r.ok) throw new Error(`${method} ${url} → ${r.status} ${await r.text()}`);
  return (await r.json()) as T;
}

/** A player who has closed Kessler (a real case): written to the dev server's file store. */
async function closedPlayer(user: string) {
  const { sessionId } = await call<{ sessionId: string }>(user, 'POST', '/sessions', { caseId: 'kessler-workshop' });
  const rec = (await store.getSession(sessionId))!;
  rec.state.status = 'closed';
  rec.state.closedAt = Date.now();
  rec.state.result = { score: 82, rating: 'B', culpritCorrect: true } as typeof rec.state.result;
  if (rec.state.v2) (rec.state.v2 as { finale?: unknown }).finale = { ...(rec.state.v2.finale ?? {}), stars: { truth: true, proof: true, clock: false } };
  await store.saveSession(rec);
  await call(user, 'PUT', '/me', { displayName: 'Aksoy' });
}

const hook = (js: string) => `(() => { const a = globalThis.__indiciaAccount; if (!a) return 'no hook'; ${js}; return 'ok'; })()`;

async function run(lang: 'en' | 'tr') {
  const b = new Browser();
  await b.launch(9930 + (lang === 'tr' ? 1 : 0));
  await b.phone(375, 812, 2);
  const user = `w32s-${lang}-${Date.now().toString(36)}`;
  await closedPlayer(user);
  await b.seed({
    'indicia.token.v1': `dev.${user}`,
    'indicia.locale.v1': lang,
    'indicia.prefs.v1': JSON.stringify({ onboarded: true, haptics: false, idleAssist: false, briefed: [], coached: ['scene', 'notebook', 'talk', 'present', 'deduction'], dailyReminder: false, reminderAsked: true, keepFileAsked: false }),
    'indicia.sound.v1': JSON.stringify({ sfx: false, ambience: false, music: false }),
  });
  const shot = async (name: string) => { await wait(900); await b.screenshot(path.join(OUT, `${name}-${lang}.png`)); };

  // the dossier as the web shows it (sealing lives in the app)
  await b.goto(`${WEB}/hq/dossier`, 3500);
  const bundled = await b.eval<string>(hook(''));
  if (bundled !== 'ok') throw new Error('the bundle has no W32-S code (Metro served another tree?)');
  await b.eval(`(() => { const all = [...document.querySelectorAll('[data-testid="keepfile-dossier"]')]; all[0]?.scrollIntoView({ block: 'center' }); })()`);
  await shot('dossier-web');
  // what a phone sees: a guest file with Google offered (Android), then sealed
  await b.eval(hook(`a.setState({ ready: true, offered: ['google'], account: { anonymous: true, providers: [] } })`));
  await shot('dossier-guest');
  await b.eval(hook(`a.setState({ account: { anonymous: false, providers: ['apple'] } })`));
  await shot('dossier-sealed');

  // Settings: sealed, with sign out and its warning
  await b.goto(`${WEB}/settings`, 3000);
  await b.eval(hook(`a.setState({ ready: true, offered: ['google'], account: { anonymous: false, providers: ['google'] } })`));
  await shot('settings-sealed');
  await b.tap('keepfile-signout');
  await shot('settings-signout');

  // HQ: the one prompt after a real case
  await b.goto(`${WEB}/hq`, 3500);
  await b.eval(hook(`a.setState({ ready: true, offered: ['google'], account: { anonymous: true, providers: [] } })`));
  await b.eval(`(() => { document.querySelector('[data-testid="keepfile-prompt"]')?.scrollIntoView({ block: 'center' }); })()`);
  await shot('hq-prompt');
  const hasPrompt = await b.eval<boolean>(`!!document.querySelector('[data-testid="keepfile-prompt"]')`);
  // "No thanks" files it away for good
  if (hasPrompt) {
    await b.tap('keepfile-prompt-no');
    await wait(600);
  }
  const gone = await b.eval<boolean>(`!document.querySelector('[data-testid="keepfile-prompt"]')`);

  // the two-files card
  await b.eval(hook(`a.setState({ choice: { provider: 'apple',
    saved: { name: 'Aksoy', rank: '${lang === 'tr' ? 'Başkomiser' : 'Inspector'}', rankIndex: 4, casesClosed: 6, stars: 11, plus: true },
    here: { name: 'Investigator', rank: '${lang === 'tr' ? 'Komiser Yardımcısı' : 'Detective Constable'}', rankIndex: 0, casesClosed: 1, stars: 2, plus: false } } })`));
  await shot('choice');
  await b.close();
  return { hasPrompt, gone };
}

(async () => { for (const lang of ['en', 'tr'] as const) console.log(lang, await run(lang)); process.exit(0); })().catch((e) => { console.error(e); process.exit(1); });
