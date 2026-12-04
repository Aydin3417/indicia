// W31 QA: a step-at-a-time driver for the RC1 playtest. A headless, muted Chromium stays up between calls, so a run
// of commands plays like a person: tap, read, screenshot, reload. Works against a running API + Metro web build.
//
//   npx tsx scripts/w31/qa.ts launch [--port=9702] [--lang=tr] [--reduce=1]   start Chromium (375×812 @2; --reduce: OS reduced motion)
//   npx tsx scripts/w31/qa.ts <cmd> [args…] [--tab=N]        one command on page N (default 0)
//
// Commands: goto URL [settleMs] | reload [settleMs] | click TEXT [--exact] [--nth=N] | tap TESTID | at X Y |
//   type TEXT | key NAME | shot FILE | text [maxChars] | buttons | eval JS | wait MS | seed JSON | clearstore |
//   newtab | scroll DY | media reduce|no-preference | kill
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { tmpdir } from 'node:os';
import { findChrome } from '../store/cdp.ts';

const argv = process.argv.slice(2);
const flags = new Map(argv.filter((a) => a.startsWith('--')).map((a) => { const [k, v] = a.slice(2).split('='); return [k, v ?? '1'] as const; }));
const [cmd, ...rest] = argv.filter((a) => !a.startsWith('--'));
const PORT = Number(flags.get('port') ?? 9702);
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function pages(): Promise<any[]> {
  const list = (await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()) as any[];
  return list.filter((t) => t.type === 'page').sort((a, b) => a.id.localeCompare(b.id));
}

class Page {
  ws!: WebSocket; id = 0; pending = new Map<number, (m: any) => void>();
  async open(url: string) {
    this.ws = new WebSocket(url);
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
  async clickAt(x: number, y: number) {
    await this.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
    await this.send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
    await wait(60);
    await this.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 });
  }
  locate(text: string, exact: boolean, nth: number) {
    return this.eval<{ x: number; y: number; t: string } | null>(`(() => {
      const want = ${JSON.stringify(text)}, exact = ${exact}, nth = ${nth};
      const hits = [];
      for (const el of document.querySelectorAll('body *')) {
        const r = el.getBoundingClientRect();
        if (r.width < 2 || r.height < 2) continue;
        const st = getComputedStyle(el); if (st.visibility === 'hidden' || st.opacity === '0' || st.pointerEvents === 'none') continue;
        const id = el.getAttribute('data-testid'), al = el.getAttribute('aria-label');
        const t = (el.innerText || '').trim();
        if (id === want || al === want || (exact ? t === want : t.startsWith(want))) hits.push({ el, r });
      }
      const leaf = hits.filter((h) => !hits.some((o) => o !== h && h.el.contains(o.el)));
      const vis = leaf.filter((h) => h.r.bottom > 0 && h.r.top < innerHeight);
      const pool = vis.length > nth ? vis : leaf;
      pool.sort((a, b) => a.r.top - b.r.top || a.r.left - b.r.left);
      const h = pool[nth]; if (!h) return null;
      if (h.r.top < 40 || h.r.bottom > innerHeight - 40) { h.el.scrollIntoView({ block: 'center' }); h.r = h.el.getBoundingClientRect(); }
      return { x: h.r.left + h.r.width / 2, y: h.r.top + h.r.height / 2, t: (h.el.innerText || h.el.getAttribute('aria-label') || '').slice(0, 60) };
    })()`);
  }
}

async function main() {
  if (cmd === 'launch') {
    const profile = path.join(tmpdir(), `indicia-w31-chrome-${PORT}-${Date.now()}`);
    mkdirSync(profile, { recursive: true });
    const p = spawn(findChrome(), ['--headless', '--mute-audio', '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--hide-scrollbars',
      '--force-color-profile=srgb', '--window-size=375,812', '--force-device-scale-factor=2', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, ...(flags.get('lang') ? [`--lang=${flags.get('lang')}`, `--accept-lang=${flags.get('lang')}`] : []), ...(flags.get('reduce') ? ['--force-prefers-reduced-motion'] : []), 'about:blank'], { stdio: 'ignore', detached: true });
    p.unref();
    for (let i = 0; i < 60; i++) { await wait(250); try { if ((await pages()).length) break; } catch { /* */ } }
    console.log('up', p.pid);
    return;
  }
  if (cmd === 'newtab') { const r = await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: 'PUT' }); console.log((await r.json() as any).id); return; }
  const list = await pages();
  const t = list[Number(flags.get('tab') ?? 0)];
  if (!t) throw new Error('no such tab');
  const pg = new Page();
  await pg.open(t.webSocketDebuggerUrl);
  // the window itself is 375×812 @2 (launch flags): a per-call Emulation override would be dropped on detach and
  // flip the page between two sizes on every command
  const settle = async (ms: number) => { for (let i = 0; i < 300; i++) { try { if (await pg.eval('document.readyState') === 'complete') break; } catch { /* */ } await wait(200); } await wait(ms); };
  switch (cmd) {
    case 'goto': await pg.send('Page.navigate', { url: rest[0] }); await settle(Number(rest[1] ?? 3000)); break;
    case 'reload': await pg.send('Page.reload', {}); await settle(Number(rest[0] ?? 3000)); break;
    case 'click': {
      const end = Date.now() + Number(flags.get('timeout') ?? 8000);
      for (;;) {
        const p = await pg.locate(rest[0], flags.has('exact'), Number(flags.get('nth') ?? 0));
        if (p) { await wait(250); await pg.clickAt(p.x, p.y); console.log(`clicked ${Math.round(p.x)},${Math.round(p.y)} "${p.t.replace(/\n/g, ' ')}"`); break; }
        if (Date.now() > end) { console.log(`NOT FOUND: ${rest[0]}`); process.exitCode = 2; break; }
        await wait(250);
      }
      await wait(Number(flags.get('after') ?? 900));
      break;
    }
    case 'tap': {
      const sel = JSON.stringify(`[data-testid="${rest[0]}"]`);
      const ok = await pg.eval(`(() => { const e = document.querySelector(${sel}); if (!e) return false; e.scrollIntoView({ block: 'center' }); e.click(); return true; })()`);
      console.log(ok ? 'tapped' : 'NOT FOUND'); await wait(900); break;
    }
    case 'at': await pg.clickAt(Number(rest[0]), Number(rest[1])); await wait(900); break;
    case 'hold': {
      let x = Number(rest[0]), y = Number(rest[1]);
      if (Number.isNaN(x)) { const sel = JSON.stringify(`[data-testid="${rest[0]}"]`); const r = await pg.eval(`(() => { const e = document.querySelector(${sel}); if (!e) return null; e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()`); if (!r) { console.log('NOT FOUND'); break; } [x, y] = r; await wait(300); }
      const ms = Number(Number.isNaN(Number(rest[1])) || rest.length < 3 ? rest[1] ?? 1600 : rest[2]);
      await pg.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
      await pg.send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
      await wait(ms);
      await pg.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 });
      console.log('held', Math.round(x), Math.round(y), ms); await wait(900); break;
    }
    case 'type': await pg.send('Input.insertText', { text: rest[0] }); await wait(300); break;
    case 'key': {
      const k = rest[0];
      const code = k === 'Enter' ? 13 : k === 'Escape' ? 27 : k === 'Backspace' ? 8 : 0;
      await pg.send('Input.dispatchKeyEvent', { type: 'keyDown', key: k, code: k, windowsVirtualKeyCode: code, text: k === 'Enter' ? '\r' : undefined });
      await pg.send('Input.dispatchKeyEvent', { type: 'keyUp', key: k, code: k, windowsVirtualKeyCode: code });
      await wait(500); break;
    }
    case 'shot': {
      const r = await pg.send('Page.captureScreenshot', { format: 'jpeg', quality: 70 });
      mkdirSync(path.dirname(rest[0]), { recursive: true });
      writeFileSync(rest[0], Buffer.from(r.data, 'base64')); console.log('shot', rest[0]); break;
    }
    case 'text': console.log((await pg.eval<string>('document.body.innerText')).slice(0, Number(rest[0] ?? 4000))); break;
    case 'buttons': console.log((await pg.eval<string[]>(`[...document.querySelectorAll('[role=button],button,[data-testid],a')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1; }).map((e) => (e.getAttribute('data-testid') || '') + ' | ' + (e.innerText || e.getAttribute('aria-label') || '').trim().replace(/\\n/g, ' / ').slice(0, 70))`)).join('\n')); break;
    case 'eval': console.log(JSON.stringify(await pg.eval(rest[0]), null, 1)); break;
    case 'wait': await wait(Number(rest[0])); break;
    case 'seed': {
      const entries = JSON.parse(rest[0]) as Record<string, string>;
      await pg.eval(`(() => { ${Object.entries(entries).map(([k, v]) => `localStorage.setItem(${JSON.stringify(k)},${JSON.stringify(v)});`).join('')} })()`);
      break;
    }
    case 'clearstore': await pg.eval('localStorage.clear()'); break;
    case 'store': console.log(JSON.stringify(await pg.eval('Object.fromEntries(Object.entries(localStorage))'), null, 1)); break;
    case 'scroll': await pg.eval(`(() => { let best = null, area = 0;
      for (const e of document.querySelectorAll('div')) { const st = getComputedStyle(e);
        if (!/(auto|scroll)/.test(st.overflowY) || e.scrollHeight <= e.clientHeight + 4) continue;
        const r = e.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) continue; const a = r.width * r.height; if (a > area) { area = a; best = e; } }
      if (best) best.scrollTop += ${Number(rest[0])}; })()`); await wait(700); break;
    case 'media': await pg.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: rest[0] }] }); break;
    case 'errors': console.log(JSON.stringify(await pg.eval('window.__qaErrors || []'))); break;
    case 'dialog': console.log(JSON.stringify(await pg.send('Page.handleJavaScriptDialog', { accept: rest[0] !== 'no' }).catch((e) => String(e)))); break;
    case 'leak': {
      // lines on screen that look English (for a Turkish screen) or Turkish (for an English one)
      const want = rest[0] ?? 'tr';
      const lines = (await pg.eval<string>('document.body.innerText')).split(String.fromCharCode(10)).map((l) => l.trim()).filter((l) => l.length > 2);
      const en = /\b(the|and|you|your|with|of|to|is|was|this|that|day|case|tap|hold|back|open|press|present|detective|minutes?|hours?)\b/i;
      const tr = /[ğışçöüİĞŞ]|\b(ve|bir|bu|için|gün|dosya|kanıt|komiser)\b/i;
      const bad = lines.filter((l) => (want === 'tr' ? en.test(l) && !tr.test(l) : tr.test(l)));
      console.log(bad.length ? bad.map((l) => '  LEAK? ' + l.slice(0, 120)).join(String.fromCharCode(10)) : '  no leaks');
      break;
    }
    case 'overflow': {
      // text cut by an ellipsis or by its box (scrollWidth/scrollHeight beyond the client box), and boxes past the screen edge
      console.log(JSON.stringify(await pg.eval(`(() => { const out = [];
        for (const e of document.querySelectorAll('div, span')) {
          if (!e.childNodes.length || [...e.childNodes].some((n) => n.nodeType === 1 && n.tagName !== 'SPAN')) continue;
          const t = (e.innerText || '').trim(); if (!t) continue;
          const r = e.getBoundingClientRect(); if (r.width < 4 || r.bottom < 0 || r.top > innerHeight) continue;
          const st = getComputedStyle(e);
          const clipped = (e.scrollWidth > e.clientWidth + 2 && st.overflow !== 'visible') || (st.webkitLineClamp && st.webkitLineClamp !== 'none' && e.scrollHeight > e.clientHeight + 2) || (st.textOverflow === 'ellipsis' && e.scrollWidth > e.clientWidth + 1);
          const off = r.right > innerWidth + 1 || r.left < -1;
          if (clipped || off) out.push((clipped ? 'CUT ' : 'OFF ') + Math.round(r.left) + ',' + Math.round(r.top) + ' ' + t.slice(0, 70).split(String.fromCharCode(10)).join(' / '));
        } return out; })()`), null, 1));
      break;
    }
    case 'kill': await pg.send('Browser.close').catch(() => undefined); break;
    default: throw new Error(`unknown command ${cmd}`);
  }
  pg.ws.close();
}
main().then(() => process.exit(process.exitCode ?? 0), (e) => { console.error(String(e?.message ?? e)); process.exit(1); });
