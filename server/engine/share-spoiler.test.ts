// Wave 19 (stream S): the share cards and share texts never spoil a case. For every case, both languages and every
// outcome, nothing a verdict card or message prints may name a suspect, the culprit, a person or the weapon; for every
// cold case, nothing the daily card or message prints may carry the suspect, the title or any line of the file.
// (Lives under server/ because it reads the case files; the client builders it tests are in src/features/share.)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ALL_CASES } from '../cases/index.ts';
import { COLD_CASES } from '../cold/cases/index.ts';
import { applyPick, applyProof, newPlay, playSeconds, shareText } from '../cold/judge.ts';
import type { ColdCase } from '../cold/types.ts';
import { tx } from './i18n.ts';
import type { Locale } from '../../shared/api.ts';
import { cardStrings, dailyCard, dailyText, verdictCard, verdictText, type VerdictOutcome } from '../../src/features/share/text.ts';
import { layoutDaily, layoutVerdict, printed } from '../../src/features/share/layout.ts';

const LOCALES: Locale[] = ['en', 'tr'];
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/** whole-word, case-insensitive, Unicode letters as word characters */
const word = (w: string) => new RegExp(`(^|[^\\p{L}])${esc(w)}($|[^\\p{L}])`, 'iu');

function assertClean(out: string[], banned: string[], where: string) {
  const all = out.join('\n');
  for (const b of banned) {
    if (!b || b.length < 2) continue;
    // a long line of the file: a plain substring check; a name: a whole-word match
    const hit = b.length > 24 ? all.toLowerCase().includes(b.toLowerCase()) : word(b).test(all);
    assert.ok(!hit, `${where}: "${b}" appears in\n${all}`);
  }
}

const OUTCOMES: VerdictOutcome[] = ['confession', 'charged', 'weak', 'wrongful'];
const STARS = [
  { truth: true, proof: true, clock: true },
  { truth: true, proof: false, clock: true },
  { truth: false, proof: false, clock: false },
];

test('verdict cards and texts name nobody, for every case, language and outcome', () => {
  let checked = 0;
  for (const def of ALL_CASES) {
    for (const locale of LOCALES) {
      const title = tx(def.meta.title, locale);
      const titleWords = new Set(title.toLowerCase().split(/[^\p{L}]+/u).filter(Boolean));
      const suspects = def.suspects.map((s) => s.name);
      const people = def.people.map((p) => p.name);
      const culprit = def.suspects.find((s) => s.id === def.truth.killerId)?.name ?? def.truth.killerId;
      const weapon = def.evidence.find((e) => e.id === def.truth.weaponEvidenceId);
      const banned = [
        culprit, ...suspects, ...people,
        // first names always; surnames unless the public title carries them ("The Kessler Workshop")
        ...[...suspects, ...people, culprit].flatMap((n) => n.split(/\s+/).filter((part) => !/^dr\.?$/i.test(part)))
          .filter((part) => !titleWords.has(part.toLowerCase())),
        ...(weapon ? [tx(weapon.name, locale)] : []),
      ];
      for (const outcome of OUTCOMES) {
        for (const culpritCorrect of [true, false]) {
          for (const stars of STARS) {
            const input = {
              locale, caseId: def.id, title, caseNumber: def.meta.caseNumber, offence: def.meta.crime ?? 'murder',
              outcome, culpritCorrect, stars, day: 2, days: 3, elapsed: 615, rank: locale === 'tr' ? 'Komiser' : 'Detective',
              link: `https://indicia.example/case/${def.id}`,
            } as const;
            const card = verdictCard(input);
            const out = [...cardStrings(card), verdictText(input), ...printed(layoutVerdict(card, 'story', { w: 900, h: 1200 })), ...printed(layoutVerdict(card, 'square'))];
            assertClean(out, banned, `${def.id}/${locale}/${outcome}/${culpritCorrect}`);
            // the card says what kind of case it was, never who
            assert.ok(card.line.length > 0 && !card.line.includes('{'), `${def.id}: unfilled one-liner "${card.line}"`);
            checked++;
          }
        }
      }
    }
  }
  assert.ok(checked >= ALL_CASES.length * 2 * 4 * 2 * 3);
});

const wrongIds = (c: ColdCase) => [...c.document.lines, ...c.records].map((x) => x.id).filter((id) => id !== c.answer);

test('daily cards and texts carry no name, title or line of the file, for every cold case', () => {
  for (const c of COLD_CASES) {
    for (const locale of LOCALES) {
      const items = [...c.document.lines, ...c.records].map((x) => x.text[locale]);
      const banned = [
        c.suspect.name, ...c.suspect.name.split(/\s+/), c.title[locale], c.premise[locale], c.explanation[locale], c.suspect.claim[locale],
        c.document.title[locale], ...items, ...(c.proof ? [c.proof.question[locale], ...c.proof.options.map((o) => o.text[locale])] : []),
      ];
      // a solved day (two wrong, then right, proof right) and a failed one (three wrong)
      const solved = newPlay('u', '2027-01-10', 7, c.id, 0);
      applyPick(solved, c, wrongIds(c)[0], 30_000);
      applyPick(solved, c, wrongIds(c)[1], 60_000);
      applyPick(solved, c, c.answer, 90_000);
      if (c.proof) applyProof(solved, c, c.proof.answer, 120_000);
      const failed = newPlay('u', '2027-01-10', 7, c.id, 0);
      for (const id of wrongIds(c).slice(0, 3)) applyPick(failed, c, id, 200_000);
      for (const [p, streak] of [[solved, 4], [failed, 0]] as const) {
        const line = shareText(p, c, streak, locale);
        const input = {
          locale, number: p.number, solved: p.solved, picks: p.picks.map((id) => id === c.answer), maxAttempts: 3,
          proof: c.proof && p.proof !== undefined ? p.proof === c.proof.answer : undefined,
          seconds: playSeconds(p), streak, link: 'https://indicia.example/daily',
        };
        const card = dailyCard(input);
        const out = [...cardStrings(card), dailyText(line, input.link), ...printed(layoutDaily(card, 'story')), ...printed(layoutDaily(card, 'square'))];
        assertClean(out, banned.filter((x): x is string => !!x), `${c.id}/${locale}/${p.solved ? 'solved' : 'failed'}`);
        assert.equal(card.cells.length, 3);
      }
    }
  }
});
