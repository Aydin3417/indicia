import { ALL_CASES } from '../server/cases/index.ts';
import { catalogueTells, validateCase } from '../server/engine/validate.ts';
import { difficultyBand } from '../server/engine/v2/validate.ts';
import { COLD_CASES } from '../server/cold/cases/index.ts';
import { validateColdCases } from '../server/cold/validate.ts';
import { closeUpReport } from './check-closeups.ts';

let failed = false;
for (const def of ALL_CASES) {
  const r = validateCase(def);
  console.log(`\n■ ${def.id} v${def.version} — ${r.ok ? 'VALID' : 'INVALID'}`);
  console.log('  ' + Object.entries(r.stats).map(([k, v]) => `${k}=${v}`).join('  '));
  for (const e of r.errors) console.log(`  ✗ ${e}`);
  for (const w of r.warnings) console.log(`  ! ${w}`);
  if (!r.ok) failed = true;
}

// W37-C (C1): the culprit's place in the cast must not become a habit across the catalogue
{
  const errs = catalogueTells(ALL_CASES);
  console.log(`\n■ catalogue — ${errs.length ? 'INVALID' : 'VALID'} (culprit positions: ${ALL_CASES.filter((c) => !c.meta.tutorial).map((c) => c.suspects.findIndex((s) => s.id === c.truth.killerId) + 1).join(' ')})`);
  for (const e of errs) console.log(`  ✗ ${e}`);
  if (errs.length) failed = true;
}

// W37-C (C7): the difficulty curve: the ideal path's share of the budget against its band. W38-F: a gate (every case
// was brought inside its band); the share is printed to one decimal so a case on the edge reads as such
{
  const out: string[] = [];
  for (const def of ALL_CASES) {
    if (!def.v2) continue;
    const b = difficultyBand(def);
    const band = b.band ? [b.band.min !== undefined ? `≥ ${b.band.min * 100}%` : '', b.band.max !== undefined ? `≤ ${b.band.max * 100}%` : ''].filter(Boolean).join(' ') : 'no band';
    out.push(`  ${b.inBand ? '✓' : '✗'} ${def.id.padEnd(20)} ${b.difficulty.padEnd(12)} ideal ${(b.share * 100).toFixed(1)}% (${band})`);
    if (!b.inBand) failed = true;
  }
  const bad = out.some((l) => l.startsWith('  ✗'));
  console.log(`\n■ difficulty bands — ${bad ? 'INVALID' : 'VALID'}`);
  for (const l of out) console.log(l);
}

// W41-D: close-up details sit on the object the card draws (P2 #3); painted close-ups are checked by eye
{
  const r = closeUpReport();
  console.log(`
■ close-up details — ${r.errors.length ? 'INVALID' : 'VALID'} (${r.checked} on drawn cards checked, ${r.byEye.length} on paintings)`);
  for (const e of r.errors) console.log(`  ✗ ${e}`);
  if (r.errors.length) failed = true;
}

// wave 11: the daily cold cases (server/cold/)
{
  const r = validateColdCases(COLD_CASES);
  console.log(`\n■ daily cold cases — ${r.ok ? 'VALID' : 'INVALID'}`);
  console.log('  ' + Object.entries(r.stats).map(([k, v]) => `${k}=${v}`).join('  '));
  for (const e of r.errors) console.log(`  ✗ ${e}`);
  for (const w of r.warnings) console.log(`  ! ${w}`);
  if (!r.ok) failed = true;
}
process.exit(failed ? 1 : 0);
