// W41-D (P1 #2): facts that plausibly answer a deduction blank or a finale round but are not accepted. A review aid:
// run it after authoring a round or a fill card and either widen `accept`, add the item to `decoys`, or record it as
// reviewed. Run: npx tsx scripts/near-miss.ts [case-id] [--all] [--record]
//   --all     also list the reviewed ones
//   --record  write every listed near miss into scripts/near-miss-reviewed.json as reviewed (after you have read them)
import { readFileSync, writeFileSync } from 'node:fs';
import { ALL_CASES } from '../server/cases/index.ts';
import { nearMisses } from '../server/engine/v2/validate.ts';

const FILE = new URL('./near-miss-reviewed.json', import.meta.url);
const reviewed: Record<string, string> = JSON.parse(readFileSync(FILE, 'utf8'));
const only = process.argv.slice(2).find((a) => !a.startsWith('--'));
const all = process.argv.includes('--all');
const record = process.argv.includes('--record');
let open = 0;
for (const def of ALL_CASES) {
  if (only && def.id !== only) continue;
  const list = nearMisses(def, reviewed).filter((m) => all || !m.reviewed);
  open += list.filter((m) => !m.reviewed).length;
  if (record) for (const m of list) reviewed[`${def.id}/${m.slot}/${m.item}`] ??= 'reviewed: stays rejected';
  if (!list.length) continue;
  console.log(`\n■ ${def.id}`);
  for (const m of list) console.log(`  ${m.reviewed ? '·' : '?'} ${m.slot.padEnd(26)} ${m.item.padEnd(22)} ${m.score.toFixed(2)}  ${m.text.slice(0, 110)}${m.reviewed ? `  — ${m.reviewed}` : ''}`);
}
if (record) writeFileSync(FILE, JSON.stringify(Object.fromEntries(Object.entries(reviewed).sort()), null, 1) + '\n');
console.log(`\nnear misses to review: ${record ? 0 : open}`);
