// W33 QA (RC2): a long session in one tab, never reloaded. Three cases back to back: open the case from HQ (or the
// debrief's "Open the next case"), take it, read the briefing, then fast-forward the investigation over the dev API
// (scripts/w31/api.ts steps), look round the desk's tabs, go to the prosecutor through the door, charge and answer over
// the API, then read the verdict and the whole Reconstruction in the app and take the next case from there. Prints
// the JS heap and DOM size after each case; run `qa.ts watch FILE` beside it for console errors.
//
//   QA_API=http://localhost:10200 npx tsx scripts/w33/long.ts PORT USER LOCALE CASE1 CASE2 CASE3
import { execFileSync } from 'node:child_process';
import { ALL_CASES } from '../../server/cases/index.ts';

const [portArg, user, locale, ...caseIds] = process.argv.slice(2);
const PORT = Number(portArg);
const API = process.env.QA_API ?? 'http://localhost:10200';
const WEB = process.env.QA_WEB ?? 'http://localhost:10201';
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const L = locale === 'tr'
  ? { take: 'Davayı al', start: 'Soruşturmayı başlat', next: 'Gerçekte ne oldu', all: 'Hepsini göster', nextCase: 'Sıradaki dosyayı aç' }
  : { take: 'Take the case', start: 'Start the investigation', next: 'What really happened', all: 'Show it all', nextCase: 'Open the next case' };

class Page {
  ws!: WebSocket; id = 0; pending = new Map<number, (m: any) => void>();
  async open() {
    const list = (await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()) as any[];
    const t = list.filter((x) => x.type === 'page').sort((a, b) => a.id.localeCompare(b.id))[0];
    this.ws = new WebSocket(t.webSocketDebuggerUrl);
    await new Promise<void>((ok, ko) => { this.ws.onopen = () => ok(); this.ws.onerror = () => ko(new Error('cdp')); });
    this.ws.onmessage = (ev) => { const m = JSON.parse(String(ev.data)); if (m.id && this.pending.has(m.id)) { this.pending.get(m.id)!(m); this.pending.delete(m.id); } };
  }
  send(method: string, params: Record<string, unknown> = {}): Promise<any> {
    const id = ++this.id; this.ws.send(JSON.stringify({ id, method, params }));
    return new Promise((ok, ko) => this.pending.set(id, (m) => (m.error ? ko(new Error(m.error.message)) : ok(m.result))));
  }
  async eval<T = any>(expr: string): Promise<T> {
    const r = await this.send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
    return r.result.value;
  }
  async click(text: string, { exact = true, timeout = 15000, optional = false } = {}) {
    const end = Date.now() + timeout;
    for (;;) {
      const p = await this.eval<{ x: number; y: number } | null>(`(() => {
        const want = ${JSON.stringify(text)}, exact = ${exact}; const hits = [];
        for (const el of document.querySelectorAll('body *')) {
          const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) continue;
          const st = getComputedStyle(el); if (st.visibility === 'hidden' || st.opacity === '0' || st.pointerEvents === 'none') continue;
          const id = el.getAttribute('data-testid'), al = el.getAttribute('aria-label'), t = (el.innerText || '').trim();
          if (id === want || al === want || (exact ? t === want : t.startsWith(want))) hits.push({ el, r });
        }
        const leaf = hits.filter((h) => !hits.some((o) => o !== h && h.el.contains(o.el)));
        const h = leaf[0]; if (!h) return null;
        h.el.scrollIntoView({ block: 'center' }); const r = h.el.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      })()`);
      if (p) {
        await wait(300);
        await this.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: p.x, y: p.y, button: 'left', clickCount: 1 });
        await wait(60);
        await this.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: p.x, y: p.y, button: 'left', clickCount: 1 });
        await wait(1200);
        return true;
      }
      if (Date.now() > end) { if (optional) return false; throw new Error(`not found: ${text} on ${await this.eval('location.pathname')}`); }
      await wait(400);
    }
  }
  path() { return this.eval<string>('location.pathname'); }
  /** the player switches away and back (React Native Web's AppState follows document visibility): the desk refetches */
  async awayAndBack() {
    const flip = (hidden: boolean) => this.eval(`(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => ${hidden} });
      Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => '${hidden ? 'hidden' : 'visible'}' });
      document.dispatchEvent(new Event('visibilitychange')); return 1; })()`);
    await flip(true); await wait(800); await flip(false); await wait(2500);
  }
  async heap(tag: string) {
    await this.send('HeapProfiler.collectGarbage').catch(() => undefined);
    await this.send('Performance.enable');
    const m = (await this.send('Performance.getMetrics')).metrics as { name: string; value: number }[];
    const g = (n: string) => m.find((x) => x.name === n)?.value ?? 0;
    console.log(`[${tag}] heap ${(g('JSHeapUsedSize') / 1e6).toFixed(1)} MB, DOM nodes ${g('Nodes')}, listeners ${g('JSEventListeners')}, path ${await this.path()}`);
  }
}

/** HQ → the case files tab → the case's folder → the case page */
async function openFromCaseFiles(pg: Page, caseId: string) {
  if ((await pg.path()) === `/case/${caseId}`) return;
  // the tab bar can take a moment after the screen change: try until the case files tab is the one showing
  for (let i = 0; i < 5 && (await pg.path()) !== '/hq/cases'; i++) {
    await pg.click(locale === 'tr' ? 'Dosyalar' : 'Case files', { optional: true, timeout: 8000 });
    await wait(1500);
  }
  await pg.click(`case-folder-${caseId}`, { timeout: 15000 });
  await wait(2000);
}

async function call(method: string, url: string, body?: unknown, retry = 2): Promise<any> {
  const res = await fetch(API + url, {
    method,
    headers: { authorization: `Bearer dev.${user}`, 'content-type': 'application/json', 'accept-language': locale },
    body: body === undefined ? undefined : JSON.stringify(body),
  }).catch((e) => { if (retry) return null; throw e; });
  if (!res) return call(method, url, body, retry - 1);
  const json = await res.json().catch(() => null);
  if (res.status !== 200) throw new Error(`${method} ${url} → ${res.status} ${JSON.stringify(json).slice(0, 200)}`);
  return json;
}

async function main() {
  const pg = new Page();
  await pg.open();
  await pg.heap('start');
  for (const [i, caseId] of caseIds.entries()) {
    const def = ALL_CASES.find((c) => c.id === caseId)!;
    const path = def.v2!.idealPath;
    // arrive at the case page: from HQ the first time (the case files tab), then from the previous debrief
    if (i === 0) await openFromCaseFiles(pg, caseId);
    let p = await pg.path();
    if (p.startsWith('/case/')) { await pg.click(L.take); await wait(2500); p = await pg.path(); }
    console.log(`case ${i + 1} ${caseId}: at ${p}`);
    if (!p.startsWith('/desk/')) throw new Error(`could not open ${caseId} (at ${p})`);
    if (p.endsWith('/briefing')) { await pg.click(L.start, { exact: false }); await wait(2500); }
    const sid = (await pg.path()).split('/')[2];
    // the investigation, fast-forwarded (all but the charge)
    execFileSync(process.execPath, ['--import', 'tsx', 'scripts/w31/api.ts', 'steps', user, locale, sid, '0', String(path.length - 1)], { stdio: 'ignore', env: { ...process.env, QA_API: API } });
    // the API moved the case on behind the app's back: switch away and back, then look round the desk's tabs
    await pg.awayAndBack();
    for (const tab of locale === 'tr' ? ['Defter', 'Pano', 'Çıkarımlar', 'Kişiler', 'Harita'] : ['Notebook', 'Board', 'Deductions', 'People', 'Map']) await pg.click(tab, { optional: true, timeout: 5000 });
    await pg.heap(`case ${i + 1} desk`);
    // the charge and the answers over the API, then the door to the prosecutor in the app
    const fin = path[path.length - 1] as { accused: string; answers: string[] };
    await call('POST', `/sessions/${sid}/v2/finale`, { accusedId: fin.accused }).catch((e) => console.log('  charge:', e.message));
    for (const it of fin.answers) await call('POST', `/sessions/${sid}/v2/finale/answer`, { itemId: it }).catch((e) => console.log('  answer:', e.message.slice(0, 120)));
    const v = await call('GET', `/sessions/${sid}/v2`);
    console.log(`  server: ${v.status}, stars ${v.result?.starCount ?? '-'}`);
    await pg.awayAndBack();
    await pg.eval(`document.querySelector('[data-testid="strip-finale"]')?.click()`);
    await wait(4000);
    // a confession first (the accused's statement), then the verdict, then the whole night
    await pg.click(locale === 'tr' ? 'Karar' : 'The verdict', { optional: true, timeout: 12000 });
    await wait(5000);
    const gotVerdict = await pg.click(L.next, { optional: true, timeout: 20000 });
    if (!gotVerdict) { console.log(`  NO VERDICT on ${await pg.path()}: ${(await pg.eval<string>('document.body.innerText')).slice(0, 300).replace(/\n/g, ' / ')}`); return; }
    await pg.click(L.all);
    await wait(1500);
    const tally = await pg.eval<string>(`document.querySelector('[data-testid=recon-tally]')?.innerText ?? '-'`);
    console.log(`  debrief: ${tally}`);
    await pg.heap(`case ${i + 1} debrief`);
    if (i < caseIds.length - 1) {
      // the next case from the debrief's own button when it offers the one we want, else through HQ
      const offered = await pg.eval<string>('document.body.innerText');
      const next = await call('GET', '/cases').then((cs: any[]) => (Array.isArray(cs) ? cs : (cs as any).cases).find((c: any) => c.id === caseIds[i + 1]));
      const nextTitle: string = next?.title ?? '???';
      if (offered.includes(nextTitle) && await pg.click(L.nextCase, { optional: true })) {
        console.log(`  next case from the debrief → ${await pg.path()}`);
      } else {
        await pg.click(locale === 'tr' ? 'Karargâha dön' : 'Back to headquarters', { exact: false, optional: true });
        await wait(2500);
        await openFromCaseFiles(pg, caseIds[i + 1]);
        console.log(`  next case through HQ → ${await pg.path()}`);
      }
    }
  }
  await pg.heap('end');
  pg.ws.close();
}
main().then(() => process.exit(0), (e) => { console.error(String(e?.message ?? e)); process.exit(1); });
