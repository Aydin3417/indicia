// Seed / refresh the published cases in Supabase (wave 10, code review C2 + H1). Run at every case release, after
// `supabase db push` and before or after `supabase functions deploy api` (docs/GO_LIVE.md):
//
//   SUPABASE_URL=https://<ref>.supabase.co SUPABASE_SERVICE_ROLE_KEY=... npm run seed:cases
//   npm run seed:cases -- --dry-run          (prints what would be written; no network)
//
// For every case in server/cases it upserts the catalogue row in `public.cases` (the foreign key every session
// points at) and inserts the current edition into `public.case_versions` keyed by its logic hash, so sessions opened on
// it can still be loaded after later edits. Existing editions are never touched. The cases are validated first; an
// invalid case stops the run. (The server also stores an edition on the first session that uses it, so a forgotten
// seed does not break play — this script just does it up front.)
import { ALL_CASES } from '../server/cases/index.ts';
import { validateCase } from '../server/engine/validate.ts';
import { logicHash } from '../server/store/editions.ts';
import { SupabaseStore, caseRow } from '../server/store/supabaseStore.ts';

const dry = process.argv.includes('--dry-run');
const url = process.env.SUPABASE_URL?.replace(/\/$/, '');
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

async function main() {
  if (!dry && (!url || !key)) {
    console.error('Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (or pass --dry-run).');
    process.exit(2);
  }
  const store = dry ? null : new SupabaseStore(url!, key!);
  for (const def of ALL_CASES) {
    const report = validateCase(def);
    if (!report.ok) {
      console.error(`[seed] ${def.id} fails validation; nothing written for it:\n  ${report.errors.join('\n  ')}`);
      process.exitCode = 1;
      continue;
    }
    const hash = await logicHash(def);
    const row = caseRow(def);
    if (store) {
      const had = await store.hasEdition(def.id, hash);
      await store.putEdition(def, hash);
      console.log(`[seed] ${def.id} v${def.version} edition ${hash} ${had ? '(already stored)' : 'stored'} — ${row.title}`);
    } else {
      console.log(`[seed] would write ${def.id} v${def.version} edition ${hash} (${JSON.stringify(def).length} bytes) — ${row.title}`);
    }
  }
}

main().catch((e) => {
  console.error('[seed] failed:', (e as Error).message);
  process.exit(1);
});
