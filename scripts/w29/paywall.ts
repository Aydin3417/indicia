// W29-M: the purchase path on the web build (test store + a development API that accepts test purchases):
// paywall free / after a test purchase / lapsed with an open Plus case, Settings (privacy row, delete note) and the
// privacy screen with a data copy, EN and TR, 375×812 @2x.
//
//   npx tsx scripts/w29/paywall.ts [--metro-ready] [--lang=en|tr]
//
// Ports 9410 (API) / 9411 (Metro web) / 9412 (CDP). Output: docs/screens/w29/M/<shot>-<lang>.png (sheet: sheet.py)
import { spawn, type ChildProcess } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { serve } from '@hono/node-server';
import { GameService } from '../../server/service.ts';
import { FileStore } from '../../server/store/fileStore.ts';
import { createApp } from '../../server/http/app.ts';
import type { Locale } from '../../server/engine/types.ts';
import { Browser, wait } from '../store/cdp.ts';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const API_PORT = 9410;
const WEB_PORT = 9411;
const CDP_PORT = 9412;
const WEB = `http://localhost:${WEB_PORT}`;
const args = new Map(process.argv.slice(2).map((a) => { const [k, v] = a.replace(/^--/, '').split('='); return [k, v ?? '1'] as const; }));

const dataDir = mkdtempSync(path.join(tmpdir(), 'indicia-w29m-data-'));
const store = new FileStore(dataDir);
const service = new GameService(store, { provider: null, priceIn: 0, priceOut: 0 }, {
  perMinute: 10_000, billing: { entitlementId: 'plus', allowDevPurchases: true },
});
const app = createApp(service, { allowDevAuth: true });

async function call<T = unknown>(user: string, method: string, url: string, body?: unknown): Promise<T> {
  const res = await app.request(url, { method, headers: { authorization: `Bearer dev.${user}`, 'content-type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body) });
  const json = await res.json();
  if (res.status !== 200) throw new Error(`${method} ${url} → ${res.status} ${JSON.stringify(json)}`);
  return json as T;
}

let seq = 0;
const newUser = (tag: string, l: Locale) => `w29m-${l}-${tag}-${(++seq).toString().padStart(3, '0')}-${Date.now().toString(36)}`.slice(0, 64);
async function seed(b: Browser, user: string, locale: Locale) {
  await b.seed({
    'indicia.token.v1': `dev.${user}`,
    'indicia.locale.v1': locale,
    'indicia.prefs.v1': JSON.stringify({ onboarded: true, haptics: false, idleAssist: false, briefed: [], coached: ['scene', 'notebook', 'talk', 'present', 'deduction'], dailyReminder: false, reminderAsked: true }),
    'indicia.sound.v1': JSON.stringify({ sfx: false, ambience: false }),
  });
}
async function scroll(b: Browser, dy: number) {
  await b.eval(`(() => { let best = null, area = 0;
    for (const e of document.querySelectorAll('div')) { const st = getComputedStyle(e);
      if (!/(auto|scroll)/.test(st.overflowY) || e.scrollHeight <= e.clientHeight + 4) continue;
      const r = e.getBoundingClientRect(); const a = r.width * r.height; if (a > area) { area = a; best = e; } }
    if (best) best.scrollTop += ${dy}; })()`);
  await wait(900);
}
const text = (b: Browser) => b.eval<string>('document.body.innerText');

function startMetro(): ChildProcess {
  const tmp = mkdtempSync(path.join(tmpdir(), 'indicia-w29m-metro-'));
  const env = { ...process.env, EXPO_PUBLIC_API_URL: `http://localhost:${API_PORT}`, TMPDIR: tmp, TEMP: tmp, TMP: tmp, CI: '1', BROWSER: 'none' };
  return spawn(process.execPath, [path.join(ROOT, 'node_modules/expo/bin/cli'), 'start', ROOT, '--web', '--port', String(WEB_PORT), '--clear'], { cwd: ROOT, env, stdio: 'ignore' });
}

const checks: string[] = [];
const expect = (ok: boolean, what: string) => { checks.push(`${ok ? 'ok  ' : 'FAIL'} ${what}`); };

async function main() {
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
    await b.goto(`${WEB}/premium`, 1000, 900_000);
    await b.waitFor('document.body.innerText.length > 200', 300_000).catch(() => undefined);
    // the bundle must be this worktree's code
    expect((await text(b)).includes('Terms of Use'), 'bundle carries the W29-M paywall');
    const dir = path.join(ROOT, 'docs/screens/w29/M');
    mkdirSync(dir, { recursive: true });
    for (const l of langs) {
      const snap = async (name: string) => { await b.screenshot(path.join(dir, `${name}-${l}.png`)); console.log(`    · ${name}-${l}`); };
      const tr = (en: string, t: string) => (l === 'tr' ? t : en);

      // 1. free player: plans, legal text, restore / terms / privacy
      const free = newUser('free', l);
      await seed(b, free, l);
      await b.goto(`${WEB}/premium?source=hq`, 5000);
      await snap('paywall');
      await scroll(b, 520); await snap('paywall-2');
      const t1 = await text(b);
      expect(t1.includes(tr('auto-renewing subscription', 'kendiliğinden yenilenen')), `${l}: 3.1.2 terms always visible`);
      expect(t1.includes(tr('Terms of Use', 'Kullanım Koşulları')) && t1.includes(tr('Privacy Policy', 'Gizlilik Politikası')), `${l}: terms + privacy links`);
      expect(t1.includes(tr('Restore purchases', 'Satın alımları geri yükle')), `${l}: restore button`);
      // restore with nothing bought: an answer, not an error
      await b.tap('paywall-restore');
      const noneText = tr('No Detective Plus subscription found', 'Dedektif Plus aboneliği bulunamadı');
      // toast titles are set in capitals (text-transform), and innerText returns them so
      const said = await b.waitFor(`document.body.innerText.toLocaleLowerCase(${JSON.stringify(l)}).includes(${JSON.stringify(noneText.toLocaleLowerCase(l))})`, 3000).then(() => true, () => false);
      await snap('paywall-restore-none');
      if (!said) console.log('restore page text:', (await text(b)).slice(0, 400).split(String.fromCharCode(10)).join(' | '));
      expect(said, `${l}: restore without a purchase says so`);
      // 2. a (test) purchase unlocks without a restart
      await scroll(b, -2000);
      await b.tap('paywall-buy');
      await wait(3000);
      await snap('paywall-bought');
      const t2 = await text(b);
      expect(t2.includes(tr('Manage subscription', 'Aboneliği yönet')), `${l}: active → manage subscription`);
      await b.goto(`${WEB}/hq/cases`, 4500);
      const cases = await call<{ id: string; tier: string; locked: boolean }[]>(free, 'GET', '/cases');
      expect(cases.filter((c) => c.tier === 'plus').every((c) => !c.locked), `${l}: every Plus case unlocked after the purchase`);

      // 3. lapsed with an open Plus case
      const lapsed = newUser('lapsed', l);
      await call(lapsed, 'POST', '/me/entitlement/sync', { devGrant: true });
      await call(lapsed, 'POST', '/sessions', { caseId: 'fennick-yard' });
      await call(lapsed, 'POST', '/me/entitlement/dev-reset');
      await seed(b, lapsed, l);
      await b.goto(`${WEB}/premium?source=hq`, 5000);
      await snap('paywall-lapsed');
      expect((await text(b)).includes(tr('stay open until you close them', 'kapatana dek açık kalır')), `${l}: lapsed note`);
      await b.goto(`${WEB}/case/fennick-yard`, 5000);
      await snap('case-lapsed');

      // 4. settings (subscriber): privacy row and the delete note
      const sub = newUser('sub', l);
      await call(sub, 'POST', '/me/entitlement/sync', { devGrant: true });
      await seed(b, sub, l);
      await b.goto(`${WEB}/settings`, 4000);
      await scroll(b, 900); await snap('settings');
      await scroll(b, 700); await snap('settings-2');
      const t4 = await text(b);
      expect(t4.includes(tr('Privacy and your data', 'Gizlilik ve verilerin')), `${l}: settings → privacy`);
      expect(t4.includes(tr('does not cancel Detective Plus', 'aboneliğini iptal etmez')), `${l}: delete note for subscribers`);

      // 5. privacy + a copy of the data
      await b.goto(`${WEB}/privacy`, 4000);
      await snap('privacy');
      await scroll(b, 700); await snap('privacy-2');
      await b.tap('privacy-export');
      await wait(2000);
      await scroll(b, 900); await snap('privacy-export');
      expect((await text(b)).includes('"exportedAt"'), `${l}: data copy shown`);
    }
  } finally {
    console.log(checks.join('\n'));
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

main().then(() => process.exit(checks.some((c) => c.startsWith('FAIL')) ? 1 : 0), (e) => { console.error(e); process.exit(1); });
