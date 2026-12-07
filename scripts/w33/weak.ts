// W33 QA (RC2): a weak run over the dev API, for checking the Reconstruction debrief's found / missed marks against
// what the session really holds. Opens a case, plays the first FRACTION of the ideal path, then charges the culprit
// and answers what it can (missing items lose their rounds). Prints the session id and, per beat clue, what the
// server marked and what the session holds, so the screen can be compared.
//
//   QA_API=http://localhost:10200 node --import tsx scripts/w33/weak.ts USER LOCALE CASE FRACTION
import { ALL_CASES } from '../../server/cases/index.ts';
import { tx } from '../../server/engine/i18n.ts';

const API = process.env.QA_API ?? 'http://localhost:10200';
const [user, locale, caseId, frac] = process.argv.slice(2);

async function call(method: string, url: string, body?: unknown, retry = 1): Promise<any> {
  // the dev server closes idle keep-alive sockets while the step runner blocks this process: retry once
  const res = await fetch(API + url, {
    method,
    headers: { authorization: `Bearer dev.${user}`, 'content-type': 'application/json', 'accept-language': locale },
    body: body === undefined ? undefined : JSON.stringify(body),
  }).catch((e) => { if (retry) return null; throw e; });
  if (!res) return call(method, url, body, 0);
  const json = await res.json().catch(() => null);
  if (res.status !== 200) throw new Error(`${method} ${url} → ${res.status} ${JSON.stringify(json).slice(0, 200)}`);
  return json as any;
}

async function main() {
  const def = ALL_CASES.find((c) => c.id === caseId)!;
  const path = def.v2!.idealPath;
  const { sessionId: sid } = await call('POST', '/sessions', { caseId });
  const upto = Math.floor((path.length - 1) * Number(frac));
  // reuse scripts/w31/api.ts's request mapping by spawning it would be slow; it is small, so call it as a module
  const { execFileSync } = await import('node:child_process');
  execFileSync(process.execPath, ['--import', 'tsx', 'scripts/w31/api.ts', 'steps', user, locale, sid, '0', String(upto)], { stdio: 'ignore', env: { ...process.env, QA_API: API } });
  const fin = path[path.length - 1] as { do: 'finale'; accused: string; answers: string[] };
  await call('POST', `/sessions/${sid}/v2/finale`, { accusedId: fin.accused }).catch((e) => console.log('finale:', e.message));
  for (const it of fin.answers) await call('POST', `/sessions/${sid}/v2/finale/answer`, { itemId: it }).catch(() => undefined);
  // a lost round can leave the confrontation waiting: keep answering with anything until it closes
  for (let i = 0; i < 30; i++) {
    const v = await call('GET', `/sessions/${sid}/v2`);
    if (v.status === 'closed' || v.result) break;
    const pick = v.notebook.facts[i % v.notebook.facts.length].id;
    await call('POST', `/sessions/${sid}/v2/finale/answer`, { itemId: pick }).catch(() => undefined);
  }
  const v = await call('GET', `/sessions/${sid}/v2`);
  const held = new Set<string>([...(v.notebook?.facts ?? []).map((f: any) => f.id), ...(v.notebook?.evidence ?? []).map((e: any) => e.id)]);
  console.log(sid, v.status, `path ${upto}/${path.length}`);
  const beats = v.result?.debrief?.beats ?? [];
  beats.forEach((b: any, i: number) => {
    const src = def.truth.beats![i];
    b.clues.forEach((c: any, j: number) => {
      const ids = src.clues![j].ids;
      const has = ids.some((id) => held.has(id));
      console.log(`${has === c.found ? '  ' : '!!'} ${i}.${j} ${c.found ? 'FOUND ' : 'missed'} ${tx(src.clues![j].label, 'en')}${has === c.found ? '' : `  (client view holds: ${has})`}`);
    });
  });
}
main().catch((e) => { console.error(e.message); process.exit(1); });
