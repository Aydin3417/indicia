// Store-listing kit: a tiny Chrome DevTools Protocol driver (no Playwright dependency in this repo).
// Launches the Playwright-managed Chromium (or $STORE_CHROME) headless and muted, talks CDP over Node's built-in
// WebSocket. Only what the capture script needs: navigate, run JS, click by text, emulate a phone, screenshot.
import { spawn, type ChildProcess } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir, homedir } from 'node:os';
import path from 'node:path';

export function findChrome(): string {
  if (process.env.STORE_CHROME && existsSync(process.env.STORE_CHROME)) return process.env.STORE_CHROME;
  const roots = [
    process.env.PLAYWRIGHT_BROWSERS_PATH,
    path.join(homedir(), 'AppData', 'Local', 'ms-playwright'),
    path.join(homedir(), '.cache', 'ms-playwright'),
    path.join(homedir(), 'Library', 'Caches', 'ms-playwright'),
  ].filter((x): x is string => !!x && existsSync(x));
  for (const root of roots) {
    // the headless shell first (it is what headless capture needs, and some machines block the full chrome.exe)
    const rev = (d: string) => Number(d.split('-').pop());
    const dirs = readdirSync(root).filter((d) => /^chromium(_headless_shell)?-\d+$/.test(d))
      .sort((a, b) => Number(b.includes('headless')) - Number(a.includes('headless')) || rev(b) - rev(a));
    for (const d of dirs) {
      for (const rel of ['chrome-headless-shell-win64/chrome-headless-shell.exe', 'chrome-headless-shell-linux64/chrome-headless-shell',
        'chrome-headless-shell-mac-arm64/chrome-headless-shell', 'chrome-headless-shell-mac-x64/chrome-headless-shell', 'chrome-win64/chrome.exe', 'chrome-win/chrome.exe', 'chrome-linux/chrome', 'chrome-linux64/chrome', 'chrome-mac/Chromium.app/Contents/MacOS/Chromium']) {
        const p = path.join(root, d, rel);
        if (existsSync(p)) return p;
      }
    }
  }
  throw new Error('No Chromium found. Set STORE_CHROME to a Chrome/Chromium executable.');
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export class Browser {
  private proc!: ChildProcess;
  private profile!: string;
  private ws!: WebSocket;
  private id = 0;
  private pending = new Map<number, { ok: (v: any) => void; ko: (e: Error) => void }>();
  private listeners: ((m: any) => void)[] = [];

  async launch(port = Number(process.env.STORE_CDP_PORT ?? 9335)) {
    this.profile = mkdtempSync(path.join(tmpdir(), 'indicia-store-chrome-'));
    this.proc = spawn(findChrome(), [
      '--headless', '--mute-audio', '--no-first-run', '--no-default-browser-check', '--disable-extensions',
      '--hide-scrollbars', '--force-color-profile=srgb', `--remote-debugging-port=${port}`, `--user-data-dir=${this.profile}`, 'about:blank',
    ], { stdio: 'ignore' });
    let target: any;
    for (let i = 0; i < 60 && !target; i++) {
      await wait(250);
      try {
        const list = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()) as any[];
        target = list.find((t) => t.type === 'page');
      } catch { /* not up yet */ }
    }
    if (!target) throw new Error('Chromium did not open a debugging port');
    this.ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise<void>((ok, ko) => { this.ws.onopen = () => ok(); this.ws.onerror = () => ko(new Error('CDP socket failed')); });
    this.ws.onmessage = (ev) => {
      const m = JSON.parse(String(ev.data));
      if (m.id && this.pending.has(m.id)) {
        const p = this.pending.get(m.id)!;
        this.pending.delete(m.id);
        if (m.error) p.ko(new Error(m.error.message)); else p.ok(m.result);
      } else for (const l of this.listeners) l(m);
    };
    await this.send('Page.enable');
    await this.send('Runtime.enable');
  }

  send(method: string, params: Record<string, unknown> = {}): Promise<any> {
    const id = ++this.id;
    this.ws.send(JSON.stringify({ id, method, params }));
    return new Promise((ok, ko) => this.pending.set(id, { ok, ko }));
  }

  /** CSS-pixel viewport at a device pixel ratio (430×932 @3 = 1290×2796, the 6.7" iPhone). */
  async phone(width = 430, height = 932, dpr = 3) {
    await this.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: dpr, mobile: true, screenWidth: width, screenHeight: height });
    await this.send('Emulation.setTouchEmulationEnabled', { enabled: false });
  }

  private boot?: string;
  /** localStorage seeded before any app script runs on every following load */
  async seed(entries: Record<string, string>) {
    if (this.boot) await this.send('Page.removeScriptToEvaluateOnNewDocument', { identifier: this.boot });
    const src = `try{localStorage.clear();${Object.entries(entries).map(([k, v]) => `localStorage.setItem(${JSON.stringify(k)},${JSON.stringify(v)});`).join('')}}catch(e){}`;
    this.boot = (await this.send('Page.addScriptToEvaluateOnNewDocument', { source: src })).identifier;
  }

  async goto(url: string, settle = 2500, timeout = 60_000) {
    await this.send('Page.navigate', { url });
    await this.waitFor('document.readyState === "complete"', timeout);
    await wait(settle);
  }

  async eval<T = unknown>(expr: string): Promise<T> {
    const r = await this.send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(`eval failed: ${r.exceptionDetails.exception?.description ?? r.exceptionDetails.text}`);
    return r.result.value as T;
  }

  async waitFor(expr: string, timeout = 20_000) {
    const end = Date.now() + timeout;
    while (Date.now() < end) {
      try { if (await this.eval<boolean>(`!!(${expr})`)) return; } catch { /* page in flux */ }
      await wait(200);
    }
    throw new Error(`timed out waiting for: ${expr}`);
  }

  /** wait until some visible text on the page contains `text` */
  waitText(text: string, timeout = 30_000) {
    return this.waitFor(`document.body && document.body.innerText.includes(${JSON.stringify(text)})`, timeout);
  }

  /** centre of the smallest visible element whose own text equals / starts with `text` (or whose testID / aria-label is it) */
  async locate(text: string, opts: { exact?: boolean; nth?: number; scroll?: boolean } = {}): Promise<{ x: number; y: number } | null> {
    return this.eval(`(() => {
      const want = ${JSON.stringify(text)}, exact = ${opts.exact ?? false}, nth = ${opts.nth ?? 0}, scroll = ${opts.scroll ?? false};
      const hits = [];
      for (const el of document.querySelectorAll('body *')) {
        const r = el.getBoundingClientRect();
        if (r.width < 2 || r.height < 2 || (!scroll && (r.bottom < 0 || r.top > innerHeight))) continue;
        const st = getComputedStyle(el); if (st.visibility === 'hidden' || st.opacity === '0') continue;
        const id = el.getAttribute('data-testid'), al = el.getAttribute('aria-label');
        const t = (el.innerText || '').trim();
        const ok = id === want || al === want || (exact ? t === want : t.startsWith(want));
        if (ok) hits.push({ el, r, a: r.width * r.height });
      }
      // innermost first: drop any hit that contains another hit
      const leaf = hits.filter((h) => !hits.some((o) => o !== h && h.el.contains(o.el)));
      leaf.sort((a, b) => a.r.top - b.r.top || a.r.left - b.r.left);
      const h = leaf[nth]; if (!h) return null;
      if (scroll && (h.r.top < 60 || h.r.bottom > innerHeight - 60)) { h.el.scrollIntoView({ block: 'center' }); h.r = h.el.getBoundingClientRect(); }
      return { x: h.r.left + h.r.width / 2, y: h.r.top + h.r.height / 2 };
    })()`);
  }

  async clickAt(x: number, y: number) {
    await this.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
    await this.send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
    await wait(60);
    await this.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 });
  }

  /** press at (x0,y0), drag to (x1,y1) in steps and keep the button down (call up() later) */
  async dragHold(x0: number, y0: number, x1: number, y1: number, steps = 12) {
    await this.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: x0, y: y0 });
    await this.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: x0, y: y0, button: 'left', clickCount: 1 });
    for (let i = 1; i <= steps; i++) {
      await this.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: x0 + ((x1 - x0) * i) / steps, y: y0 + ((y1 - y0) * i) / steps, button: 'left', buttons: 1 });
      await wait(30);
    }
  }

  async up(x: number, y: number) { await this.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 }); }

  async move(x: number, y: number) { await this.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y }); }

  async click(text: string, opts: { exact?: boolean; nth?: number; timeout?: number; scroll?: boolean } = {}) {
    const end = Date.now() + (opts.timeout ?? 15_000);
    while (Date.now() < end) {
      const p = await this.locate(text, opts);
      if (p) { if (opts.scroll) await wait(400); const q = opts.scroll ? (await this.locate(text, opts)) ?? p : p; await this.clickAt(q.x, q.y); return; }
      await wait(250);
    }
    throw new Error(`nothing to click: ${text}`);
  }

  /** DOM click on a testID (inline text links whose box centre may fall between their lines) */
  async tap(testId: string, timeout = 15_000) {
    const sel = JSON.stringify(`[data-testid="${testId}"]`);
    await this.waitFor(`document.querySelector(${sel})`, timeout);
    await this.eval(`(() => { const e = document.querySelector(${sel}); e.scrollIntoView({ block: 'center' }); e.click(); })()`);
  }

  /** visible texts of buttons (for debugging a flow) */
  buttons(): Promise<string[]> {
    return this.eval(`[...document.querySelectorAll('[role=button],button,[data-testid]')].map((e) => (e.getAttribute('data-testid') || '') + ' | ' + (e.innerText || e.getAttribute('aria-label') || '').trim().slice(0, 50)).filter((x) => x.length > 3)`);
  }

  async screenshot(file: string) {
    const r = await this.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
    writeFileSync(file, Buffer.from(r.data, 'base64'));
  }

  async close() {
    // the socket can drop before Chromium answers: never wait on that reply for long
    try { await Promise.race([this.send('Browser.close'), wait(3000)]); } catch { /* gone */ }
    try { this.ws.close(); } catch { /* gone */ }
    await wait(500);
    try { this.proc.kill(); } catch { /* gone */ }
    await wait(300);
    try { rmSync(this.profile, { recursive: true, force: true }); } catch { /* chrome may still hold a lock */ }
  }
}

export { wait };
