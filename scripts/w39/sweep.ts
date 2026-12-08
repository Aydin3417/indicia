// W39-A: one process per browser for a whole accessibility pass (the W33 driver starts node for every command, which on
// a busy machine cost more than the page). Drives a page that `scripts/w33/qa.ts launch` opened.
//
//   node --import tsx scripts/w39/sweep.ts --port=11610 --out=DIR --steps=FILE.json
//
// FILE.json is a list of steps, run in order:
//   { "goto": URL, "settle": ms }        { "seed": { key: value } }       { "fontscale": 1.35 }
//   { "click": TEXT, "exact"?: true }    { "tap": TESTID }                { "wait": ms }
//   { "hold": TESTID, "ms": 1600 }       { "scrub": [x, y, r] }           { "at": [x, y] }
//   { "shot": NAME }                     { "scroll": dy }                { "waitFor": CSS, "ms"?: 90000 }
//   { "check": LABEL }   → prints cut text (ellipsis or clipped box), pressables under 44×44, (W40-A) pressables
//                          pushed past the screen's edge, and the ARIA state of every
//                          control (aria-checked / -selected / -disabled / -expanded / -busy)
//   { "assert44": true } → like check's target list, but the run fails (exit 1) when any pressable is under 44×44
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const flags = new Map(process.argv.slice(2).filter((a) => a.startsWith('--')).map((a) => { const [k, v] = a.slice(2).split('='); return [k, v ?? '1'] as const; }));
const PORT = Number(flags.get('port') ?? 11610);
const OUT = flags.get('out') ?? '.scratch/w39';
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

type Step = Record<string, any>;

async function main() {
  const steps = JSON.parse(readFileSync(flags.get('steps')!, 'utf8')) as Step[];
  const list = (await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()) as any[];
  const t = list.filter((x) => x.type === 'page').sort((a, b) => a.id.localeCompare(b.id))[0];
  const ws = new WebSocket(t.webSocketDebuggerUrl);
  await new Promise<void>((ok, ko) => { ws.onopen = () => ok(); ws.onerror = () => ko(new Error('cdp')); });
  let id = 0; const pending = new Map<number, (m: any) => void>();
  ws.onmessage = (ev) => { const m = JSON.parse(String(ev.data)); if (m.id && pending.has(m.id)) { pending.get(m.id)!(m); pending.delete(m.id); } };
  const send = (method: string, params: Record<string, unknown> = {}): Promise<any> => {
    const n = ++id; ws.send(JSON.stringify({ id: n, method, params }));
    return new Promise((ok, ko) => pending.set(n, (m) => (m.error ? ko(new Error(m.error.message)) : ok(m.result))));
  };
  const ev = async <T = any>(expr: string): Promise<T> => {
    const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
    return r.result.value;
  };
  const click = async (x: number, y: number) => {
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
    await send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
    await wait(60);
    await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 });
  };
  const settle = async (ms: number) => { for (let i = 0; i < 300; i++) { try { if (await ev('document.readyState') === 'complete') break; } catch { /* navigating */ } await wait(200); } await wait(ms); };
  let failed = false;
  mkdirSync(OUT, { recursive: true });

  for (const s of steps) {
    if (s.goto) { await send('Page.navigate', { url: s.goto }); await settle(s.settle ?? 5000); continue; }
    if (s.seed) { await ev(`(() => { const e = ${JSON.stringify(s.seed)}; for (const k in e) localStorage.setItem(k, typeof e[k] === 'string' ? e[k] : JSON.stringify(e[k])); })()`); continue; }
    if (s.wait) { await wait(s.wait); continue; }
    if (s.eval) { console.log(JSON.stringify(await ev(s.eval))); continue; }
    if (s.waitFor) {
      // a CSS selector (e.g. [data-testid="x"]) to appear, up to `ms`
      const end = Date.now() + (s.ms ?? 90_000);
      while (Date.now() < end && !(await ev<boolean>(`!!document.querySelector(${JSON.stringify(s.waitFor)})`).catch(() => false))) await wait(500);
      await wait(s.after ?? 800); continue;
    }
    if (s.scroll) { await ev(`(() => { let best = null, area = 0; for (const e of document.querySelectorAll('div')) { const st = getComputedStyle(e); if (!/(auto|scroll)/.test(st.overflowY) || e.scrollHeight <= e.clientHeight + 4) continue; const r = e.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) continue; const a = r.width * r.height; if (a > area) { area = a; best = e; } } if (best) best.scrollTop += ${Number(s.scroll)}; })()`); await wait(700); continue; }
    if (s.fontscale) { console.log(await ev(fontscale(Number(s.fontscale)))); continue; }
    if (s.shot) { const r = await send('Page.captureScreenshot', { format: 'jpeg', quality: 72 }); writeFileSync(path.join(OUT, `${s.shot}.jpg`), Buffer.from(r.data, 'base64')); console.log('shot', s.shot); continue; }
    if (s.at) { await click(s.at[0], s.at[1]); await wait(s.after ?? 900); continue; }
    if (s.tap) {
      const r = await ev<[number, number] | null>(`(() => { const e = document.querySelector(${JSON.stringify(`[data-testid="${s.tap}"]`)}); if (!e) return null; e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()`);
      if (!r) console.log('NOT FOUND', s.tap); else { await wait(250); await click(r[0], r[1]); }
      await wait(s.after ?? 900); continue;
    }
    if (s.click) {
      const r = await ev<[number, number] | null>(`(() => { const want = ${JSON.stringify(s.click)}, exact = ${!!s.exact}; const hits = [];
        for (const el of document.querySelectorAll('body *')) { const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) continue;
          const t = (el.innerText || '').trim(); const al = el.getAttribute('aria-label');
          if (al === want || (exact ? t === want : t.startsWith(want))) hits.push(el); }
        const leaf = hits.filter((h) => !hits.some((o) => o !== h && h.contains(o))); const h = leaf[${Number(s.nth ?? 0)}]; if (!h) return null;
        h.scrollIntoView({ block: 'center' }); const r = h.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()`);
      if (!r) console.log('NOT FOUND', s.click); else { await wait(250); await click(r[0], r[1]); }
      await wait(s.after ?? 900); continue;
    }
    if (s.hold) {
      const r = await ev<[number, number] | null>(`(() => { const e = document.querySelector(${JSON.stringify(`[data-testid="${s.hold}"]`)}); if (!e) return null; e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()`);
      if (!r) { console.log('NOT FOUND', s.hold); continue; }
      await wait(300);
      await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: r[0], y: r[1] });
      await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: r[0], y: r[1], button: 'left', clickCount: 1 });
      await wait(s.ms ?? 1600);
      await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: r[0], y: r[1], button: 'left', clickCount: 1 });
      await wait(s.after ?? 1200); continue;
    }
    if (s.scrub) {
      const [cx, cy, rr = 18] = s.scrub as number[];
      await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: cx - rr, y: cy - rr });
      await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: cx - rr, y: cy - rr, button: 'left', buttons: 1, clickCount: 1 });
      for (let i = 0; i <= 24; i++) { await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: cx + (i % 2 ? rr : -rr), y: cy - rr + (2 * rr * i) / 24, button: 'left', buttons: 1 }); await wait(25); }
      await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: cx + rr, y: cy + rr, button: 'left', buttons: 0, clickCount: 1 });
      await wait(s.after ?? 1200); continue;
    }
    if (s.check || s.assert44) {
      const r = await ev<{ cut: string[]; small: string[]; aria: string[]; off: string[] }>(CHECK);
      console.log(`== ${s.check ?? 'assert44'}`);
      console.log(`  cut: ${r.cut.length ? '\n    ' + r.cut.join('\n    ') : 'none'}`);
      console.log(`  under 44: ${r.small.length ? '\n    ' + r.small.join('\n    ') : 'none'}`);
      console.log(`  off screen: ${r.off.length ? '\n    ' + r.off.join('\n    ') : 'none'}`);
      if (s.check) console.log(`  aria state: ${r.aria.length ? '\n    ' + r.aria.join('\n    ') : 'none'}`);
      if (s.assert44 && r.small.length) failed = true;
      continue;
    }
    console.log('unknown step', JSON.stringify(s));
  }
  ws.close();
  if (failed) { console.error('pressables under 44×44 (see above)'); process.exit(1); }
}

/** the W33 font-scale emulation (scripts/w33/qa.ts `fontscale`), with the W39-A rule-count guard */
function fontscale(k: number) {
  return `(() => { const k = ${k};
    if (window.__qaFont) return 'already ' + window.__qaFont;
    window.__qaFont = k;
    const fix = (st) => { for (const p of ['font-size', 'line-height']) { const v = st.getPropertyValue(p); if (v && v.endsWith('px')) st.setProperty(p, (parseFloat(v) * k).toFixed(2) + 'px', st.getPropertyPriority(p)); } };
    const counts = new WeakMap();
    const walk = (sheet) => { try { if (counts.get(sheet) === sheet.cssRules.length) return; counts.set(sheet, sheet.cssRules.length); for (const r of sheet.cssRules) { if (r.style && !r.__qa) { fix(r.style); r.__qa = 1; } if (r.cssRules) walk(r); } } catch {} };
    for (const sh of document.styleSheets) walk(sh);
    const ins = CSSStyleSheet.prototype.insertRule;
    CSSStyleSheet.prototype.insertRule = function (rule, i) { const n = ins.call(this, rule, i); try { const r = this.cssRules[n]; if (r.style && !r.__qa) { fix(r.style); r.__qa = 1; } } catch {} return n; };
    const seen = new WeakMap();
    const inline = (el) => { const fs = el.style.fontSize, lh = el.style.lineHeight; const key = fs + '|' + lh; if (seen.get(el) === key || (!fs && !lh)) return;
      if (fs.endsWith('px')) el.style.fontSize = (parseFloat(fs) * k).toFixed(2) + 'px'; if (lh.endsWith('px')) el.style.lineHeight = (parseFloat(lh) * k).toFixed(2) + 'px';
      seen.set(el, el.style.fontSize + '|' + el.style.lineHeight); };
    document.querySelectorAll('[style]').forEach(inline);
    new MutationObserver((ms) => { for (const m of ms) { if (m.type === 'attributes') inline(m.target); else m.addedNodes.forEach((n) => { if (n.nodeType === 1) { if (n.hasAttribute('style')) inline(n); n.querySelectorAll?.('[style]').forEach(inline); } }); } for (const sh of document.styleSheets) walk(sh); })
      .observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['style'] });
    return 'scaled ' + k; })()`;
}

const CHECK = `(() => {
  const cut = [], small = [], aria = [], off = [];
  const name = (e) => ((e.getAttribute('data-testid') || '') + ' ' + (e.getAttribute('aria-label') || e.innerText || '')).trim().replace(/\\s+/g, ' ').slice(0, 60);
  for (const e of document.querySelectorAll('div, span')) {
    if (!e.childNodes.length || [...e.childNodes].some((n) => n.nodeType === 1 && n.tagName !== 'SPAN')) continue;
    const t = (e.innerText || '').trim(); if (!t) continue;
    const r = e.getBoundingClientRect(); if (r.width < 4 || r.bottom < 0 || r.top > innerHeight) continue;
    const st = getComputedStyle(e);
    const clipped = (st.textOverflow === 'ellipsis' && e.scrollWidth > e.clientWidth + 1) || (st.webkitLineClamp && st.webkitLineClamp !== 'none' && e.scrollHeight > e.clientHeight + 2) || (e.scrollWidth > e.clientWidth + 2 && st.overflow !== 'visible');
    if (clipped) cut.push(Math.round(r.left) + ',' + Math.round(r.top) + ' ' + t.slice(0, 70).replace(/\\n/g, ' / '));
  }
  for (const e of document.querySelectorAll('[role=button],[role=link],[role=checkbox],[role=tab],[role=switch],[role=radio],a,button')) {
    const r = e.getBoundingClientRect(); if (r.width < 1 || r.height < 1 || r.bottom < 0 || r.top > innerHeight) continue;
    const st = getComputedStyle(e); if (st.visibility === 'hidden' || st.pointerEvents === 'none') continue;
    // an inline link inside running text (a claim) follows the line height: WCAG 2.5.8's inline exception
    if (st.display === 'inline') continue;
    // W40-A: a control pushed past the screen's edge by the layout (more than 8 pt of it lost and less than 44 left on
    // screen); not one in a sideways-scrolling row or on a scaled / panned canvas (the board), which are meant to run on
    const vis = Math.min(r.right, innerWidth) - Math.max(r.left, 0);
    let held = false; for (let a = e.parentElement; a && a !== document.body; a = a.parentElement) { const st = getComputedStyle(a); if (/(auto|scroll)/.test(st.overflowX) || (st.transform !== 'none' && st.transform !== 'matrix(1, 0, 0, 1, 0, 0)')) { held = true; break; } }
    if (!held && vis < Math.min(44, r.width) && r.width - vis > 8) off.push(Math.round(r.left) + '..' + Math.round(r.right) + ' ' + name(e));
    if (r.width < 44 || r.height < 44) small.push(Math.round(r.width) + 'x' + Math.round(r.height) + ' @' + Math.round(r.left) + ',' + Math.round(r.top) + ' ' + name(e));
    const a = ['checked', 'selected', 'disabled', 'expanded', 'busy'].map((k) => e.hasAttribute('aria-' + k) ? k + '=' + e.getAttribute('aria-' + k) : '').filter(Boolean);
    if (a.length) aria.push((e.getAttribute('role') || e.tagName.toLowerCase()) + ' ' + a.join(' ') + ' | ' + name(e).slice(0, 40));
  }
  return { cut, small, aria, off };
})()`;

main().catch((e) => { console.error(String(e?.message ?? e)); process.exit(1); });
