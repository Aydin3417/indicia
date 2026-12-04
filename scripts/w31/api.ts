// W31 QA: drive a case over the running dev API (same user token as the browser), to fast-forward a playtest to the
// moment worth looking at. The requests are the ideal path's, as scripts/w30/g.ts sends them.
//
//   node --import tsx scripts/w31/api.ts path CASE                    list the ideal path with indexes
//   node --import tsx scripts/w31/api.ts new USER LOCALE CASE          open a session, print its id
//   node --import tsx scripts/w31/api.ts steps USER LOCALE SID FROM TO run ideal-path steps [FROM, TO)
//   node --import tsx scripts/w31/api.ts call USER LOCALE METHOD URL [JSON]
//   node --import tsx scripts/w31/api.ts plus USER                     (dev) mark the profile Plus via the dev store
import { ALL_CASES } from '../../server/cases/index.ts';
import { markedFacts, tx } from '../../server/engine/i18n.ts';
import { indexOf, shapeCenter } from '../../server/engine/v2/state.ts';
import type { CaseDefinition, Locale, PathStep } from '../../server/engine/types.ts';

const API = process.env.QA_API ?? 'http://localhost:9700';
const [cmd, ...a] = process.argv.slice(2);

async function call(user: string, method: string, url: string, locale: string, body?: unknown) {
  const res = await fetch(API + url, {
    method,
    headers: { authorization: `Bearer dev.${user}`, 'content-type': 'application/json', 'accept-language': locale },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const json = await res.json().catch(() => null);
  if (res.status !== 200) throw new Error(`${method} ${url} → ${res.status} ${JSON.stringify(json).slice(0, 300)}`);
  return json as any;
}
const caseById = (id: string) => ALL_CASES.find((c) => c.id === id)!;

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
    case 'finale': return [{ url: 'finale', body: { accusedId: step.accused } }, ...step.answers.map((x) => ({ url: 'finale/answer', body: { itemId: x } }))];
  }
}

async function main() {
  if (cmd === 'path') {
    caseById(a[0]).v2!.idealPath.forEach((s, i) => console.log(i, JSON.stringify(s)));
    return;
  }
  if (cmd === 'cases') { for (const c of ALL_CASES) console.log(c.id, c.v2?.idealPath.length); return; }
  const [user, locale] = a;
  if (cmd === 'new') { console.log((await call(user, 'POST', '/sessions', locale, { caseId: a[2] })).sessionId); return; }
  if (cmd === 'steps') {
    const sid = a[2];
    const v = await call(user, 'GET', `/sessions/${sid}/v2`, locale);
    const caseId = v.caseId ?? v.case?.id;
    const def = caseById(caseId);
    const to = a[4] === 'end' ? def.v2!.idealPath.length : Number(a[4]);
    for (let i = Number(a[3]); i < to; i++) {
      const st = def.v2!.idealPath[i];
      for (const r of requests(def, st)) await call(user, 'POST', `/sessions/${sid}/v2/${r.url}`, locale, r.body).catch((e) => console.log(`step ${i} ${st.do}: ${(e as Error).message}`));
    }
    console.log('ok', caseId, 'to', to);
    return;
  }
  if (cmd === 'answers') {
    // the ideal path's finale answers on an already charged session
    const sid = a[2];
    const v = await call(user, 'GET', `/sessions/${sid}/v2`, locale);
    const fin = caseById(v.case.id).v2!.idealPath.find((s) => s.do === 'finale') as Extract<PathStep, { do: 'finale' }>;
    for (const it of fin.answers) await call(user, 'POST', `/sessions/${sid}/v2/finale/answer`, locale, { itemId: it }).catch((e) => console.log(it, (e as Error).message));
    console.log('answered', fin.answers.length);
    return;
  }
  if (cmd === 'call') { console.log(JSON.stringify(await call(user, a[2], a[3], locale, a[4] ? JSON.parse(a[4]) : undefined), null, 1).slice(0, Number(process.env.QA_MAX ?? 3000))); return; }
  throw new Error(`unknown ${cmd}`);
}
main().catch((e) => { console.error(e.message); process.exit(1); });
