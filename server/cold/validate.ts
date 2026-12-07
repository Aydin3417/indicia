// SERVER-ONLY. Structural and fairness checks for the authored cold cases. Run by `npm run validate:cases`
// (scripts/validate-cases.ts) and by the tests. A cold case that fails here never reaches the calendar.
import type { Bi, ColdCase } from './types.ts';

export interface ColdReport {
  ok: boolean;
  errors: string[];
  warnings: string[];
  stats: Record<string, number | string>;
}

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

/** VOICE_GUIDE §7 lint list (Turkish side) plus the cold-case specific bans. */
const TR_LINT = [
  'svap', 'Bayan ', 'izin belgesi', 'Müfettiş', 'müfettiş', 'Dedektif', 'korkarım', 'Korkarım', 'kastet', 'dair en ufak',
  'hakkını aldı', 'yokluğunu hissed', 'Olta', 'kaçırdım', 'Norrhavn\'un', 'bir virgül', 'Detective Plus', 'delil',
];
const EN_LINT = ['glass that isn', 'stops writing', 'Close. Not close enough', 'You\'re guessing', 'I know how it looks'];

/** Digit groups of a string, sorted ("21:40, €4.50" → 21 40 4 50). Documents keep the same figures in both languages. */
const digits = (s: string) => (s.match(/\d+/g) ?? []).map((d) => String(Number(d))).sort().join(' ');

export function validateColdCase(c: ColdCase): { errors: string[]; warnings: string[] } {
  const errors: string[] = [];
  const warnings: string[] = [];
  const at = (where: string) => `${c.id} ${where}`;

  const bi = (b: Bi | undefined, where: string, maxWords?: number) => {
    if (!b || typeof b.en !== 'string' || typeof b.tr !== 'string' || !b.en.trim() || !b.tr.trim()) {
      errors.push(at(`${where}: both English and Turkish are required`));
      return;
    }
    if (maxWords && (words(b.en) > maxWords || words(b.tr) > maxWords)) errors.push(at(`${where}: longer than ${maxWords} words`));
    for (const bad of TR_LINT) if (b.tr.includes(bad)) errors.push(at(`${where}: Turkish lint "${bad}"`));
    for (const bad of EN_LINT) if (b.en.includes(bad)) errors.push(at(`${where}: retired line "${bad}"`));
    if (/\{\{|\}\}/.test(b.en + b.tr)) errors.push(at(`${where}: no markup in cold cases`));
    // W33: every cold case carries German, under the same rules
    if (typeof b.de !== 'string' || !b.de.trim()) { errors.push(at(`${where}: German is required`)); return; }
    if (maxWords && words(b.de) > maxWords) errors.push(at(`${where}: German longer than ${maxWords} words`));
    if (/\{\{|\}\}/.test(b.de)) errors.push(at(`${where}: no markup in cold cases`));
    if (/Detective|Komiser/.test(b.de)) errors.push(at(`${where}: English/Turkish address in German`));
  };
  const sameFigures = (b: Bi, where: string) => {
    if (b && digits(b.en) !== digits(b.tr)) errors.push(at(`${where}: figures differ between languages (${digits(b.en)} / ${digits(b.tr)})`));
    if (b?.de !== undefined && digits(b.en) !== digits(b.de)) errors.push(at(`${where}: German figures differ (${digits(b.en)} / ${digits(b.de)})`));
  };

  if (!/^cc-[a-z0-9-]+$/.test(c.id)) errors.push(`bad cold case id "${c.id}"`);
  bi(c.title, 'title', 10);
  bi(c.premise, 'premise', 70);
  bi(c.document?.title, 'document.title', 12);
  bi(c.suspect?.role, 'suspect.role', 10);
  bi(c.suspect?.claim, 'suspect.claim', 60);
  bi(c.explanation, 'explanation', 90);
  if (!c.suspect?.name?.trim()) errors.push(at('suspect.name missing'));
  if (c.suspect?.claim && !/Komiser/.test(c.suspect.claim.tr)) warnings.push(at('suspect.claim: Turkish claim does not address the Komiser'));

  const lines = c.document?.lines ?? [];
  if (lines.length < 5 || lines.length > 14) errors.push(at(`document: ${lines.length} lines (5–14)`));
  lines.forEach((l, i) => {
    if (l.id !== `d${i + 1}`) errors.push(at(`document line ${i + 1}: id must be d${i + 1} (neutral ids)`));
    bi(l.text, `line ${l.id}`, 34);
    sameFigures(l.text, `line ${l.id}`);
  });
  const docWords = { en: lines.reduce((n, l) => n + words(l.text?.en ?? ''), 0), tr: lines.reduce((n, l) => n + words(l.text?.tr ?? ''), 0) };
  if (docWords.en < 80 || docWords.en > 220) errors.push(at(`document: ${docWords.en} English words (80–220)`));
  if (docWords.tr < 60 || docWords.tr > 220) errors.push(at(`document: ${docWords.tr} Turkish words (60–220)`));
  const deWords = lines.reduce((n, l) => n + words(l.text?.de ?? ''), 0);
  if (deWords < 60 || deWords > 220) errors.push(at(`document: ${deWords} German words (60–220)`));

  const recs = c.records ?? [];
  if (recs.length < 3 || recs.length > 5) errors.push(at(`${recs.length} records (3–5)`));
  recs.forEach((r, i) => {
    if (r.id !== `r${i + 1}`) errors.push(at(`record ${i + 1}: id must be r${i + 1} (neutral ids)`));
    bi(r.label, `record ${r.id} label`, 10);
    bi(r.text, `record ${r.id}`, 45);
    sameFigures(r.text, `record ${r.id}`);
  });

  const ids = [...lines.map((l) => l.id), ...recs.map((r) => r.id)];
  if (!ids.includes(c.answer)) errors.push(at(`answer "${c.answer}" is not a line or record`));
  const texts = [...lines.map((l) => l.text?.en), ...recs.map((r) => r.text?.en)];
  if (new Set(texts).size !== texts.length) errors.push(at('two pickable items have the same text'));

  if (c.proof) {
    bi(c.proof.question, 'proof.question', 16);
    const opts = c.proof.options ?? [];
    if (opts.length < 2 || opts.length > 3) errors.push(at(`proof: ${opts.length} options (2–3)`));
    opts.forEach((o, i) => {
      if (o.id !== 'abc'[i]) errors.push(at(`proof option ${i + 1}: id must be ${'abc'[i]}`));
      bi(o.text, `proof option ${o.id}`, 18);
    });
    if (!opts.some((o) => o.id === c.proof!.answer)) errors.push(at(`proof answer "${c.proof.answer}" is not an option`));
  }
  return { errors, warnings };
}

export function validateColdCases(cases: readonly ColdCase[]): ColdReport {
  const errors: string[] = [];
  const warnings: string[] = [];
  const seen = new Set<string>();
  for (const c of cases) {
    if (seen.has(c.id)) errors.push(`duplicate cold case id ${c.id}`);
    seen.add(c.id);
    const r = validateColdCase(c);
    errors.push(...r.errors);
    warnings.push(...r.warnings);
  }
  if (cases.length < 14) errors.push(`only ${cases.length} cold cases (at least 14)`);
  // variety: no trick more than three times, answers spread over documents and records
  const tricks = new Map<string, number>();
  for (const c of cases) tricks.set(c.trick, (tricks.get(c.trick) ?? 0) + 1);
  for (const [t, n] of tricks) if (n > 3) warnings.push(`trick "${t}" used ${n} times`);
  const inDoc = cases.filter((c) => c.answer.startsWith('d')).length;
  if (cases.length && (inDoc === 0 || inDoc === cases.length)) warnings.push('every answer sits on the same side (document vs records)');
  // neighbours must not repeat the answer position (players would learn "it's always r3")
  for (let i = 1; i < cases.length; i++) if (cases[i].answer === cases[i - 1].answer) warnings.push(`${cases[i].id}: same answer id as the day before (${cases[i].answer})`);
  // neighbours must not repeat the kind of contradiction either (the wrap from the last case to #1 counts too)
  for (let i = 0; i < cases.length && cases.length > 1; i++) {
    const prev = cases[(i - 1 + cases.length) % cases.length];
    if (cases[i].trick === prev.trick) warnings.push(`${cases[i].id}: same trick as the day before (${cases[i].trick})`);
  }
  return {
    ok: errors.length === 0,
    errors,
    warnings,
    stats: { cases: cases.length, tricks: tricks.size, answersInDocument: inDoc, withProof: cases.filter((c) => c.proof).length },
  };
}
