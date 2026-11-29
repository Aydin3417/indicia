// Copies server/ and shared/ into supabase/functions/_shared so the Edge Function bundle is self-contained.
// `--check` (CI) only compares: it fails when the copy is missing or differs from the sources (code review L8).
import { cpSync, existsSync, readFileSync, readdirSync, rmSync, statSync } from 'node:fs';
import path from 'node:path';

const out = 'supabase/functions/_shared';
const skip = (p) => /(\.test\.ts|[\\/]dev\.ts|fileStore\.ts)$/.test(p);

function files(dir) {
  const list = [];
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) list.push(...files(full));
    else if (!skip(full)) list.push(full);
  }
  return list;
}

if (process.argv.includes('--check')) {
  const drift = [];
  for (const src of [...files('server'), ...files('shared')]) {
    const dst = path.join(out, src);
    if (!existsSync(dst) || readFileSync(dst, 'utf8') !== readFileSync(src, 'utf8')) drift.push(src);
  }
  if (drift.length) {
    console.error(`supabase/functions/_shared is out of date (${drift.length} files, e.g. ${drift.slice(0, 3).join(', ')}). Run npm run sync:functions.`);
    process.exit(1);
  }
  console.log('supabase/functions/_shared matches server/ and shared/');
} else {
  rmSync(out, { recursive: true, force: true });
  cpSync('server', `${out}/server`, { recursive: true, filter: (p) => !skip(p) });
  cpSync('shared', `${out}/shared`, { recursive: true });
  console.log(`synced server/ and shared/ → ${out}`);
}
