// W30-C: a timeline lint over every case (and the daily cold cases), EN and TR; W33: and DE.
//   npx tsx scripts/check-timeline.ts          → check, exit 1 on a problem
//   npx tsx scripts/check-timeline.ts --list   → also print every clock time per case, with where it was found
// It reads clock times in figures ("21:40") and in words, both languages ("ten to ten", "a quarter past eleven",
// "the eleven-eighteen", "ona on kala", "on biri çeyrek geçe", "on buçukta", "gece yarısını yirmi geçe") and checks:
//  1. EN/TR(/DE) parity: every string says the same clock times in every language (compared on a 12-hour dial).
//     German words: "Viertel nach zehn", "zehn vor elf", "halb elf" (= 10:30!), "elf Uhr zwanzig", "um zehn", "Mitternacht".
//  2. A timed fact (FactDef.time) says its own time, if its text gives a time at all.
//  3. Every {{factId|…}} span in a document that gives a clock time agrees with that fact's time; a span that says
//     "N minutes later" is measured from the last time given before it in the same document.
//  4. Weekday + date pairs ("Thursday 12 November", "Thu 12 Nov", "12 Kasım Perşembe") agree with each other and fit
//     one calendar year per case.
// Known speech rounding is listed in ALLOW with a reason; everything else is a real contradiction to fix.
import { ALL_CASES } from '../server/cases/index.ts';
import { COLD_CASES } from '../server/cold/cases/index.ts';

type Pair = { path: string; en: string; tr: string; de?: string };
type Lang = 'en' | 'tr' | 'de';
const problems: string[] = [];
const LIST = process.argv.includes('--list');

/** path fragments (case id + path) whose time mismatch is deliberate; each with a reason */
const ALLOW: Record<string, string> = {
  'kessler-workshop:fact f-thump-2320': 'the thump is "just after the 23:15 news began"; the time chip is 23:20',
  'skarnes-point:suspects[1].topics[0].tiers[1].claims[1].press.line': '"one and a bit" is beers, not a time',
  'nordbad-pier:v2.deductions[6].confirmText': '"an hour after the last snowflake" (EN) = "son kar tanesinden bir saat sonra"',
  'nordbad-pier:v2.nightEvents[2].text': '"more snow from noon" = "öğleden sonra yine kar"',
  'skarvoy-station:evidence[22].body[2]': 'the Turkish log line repeats the 112 call time in its own column',
  'skarvoy-station:v2.nightEvents[0].text': '"since this afternoon" = "öğleden beri"',
  'reperbanen-post:suspects[1].opening': '"beating him at twelve" is an age',
  'reperbanen-post:suspects[3].topics[0].tiers[1].claims[1].anchor': 'the English anchor leaves out the hour, the line names it just before',
  'cold#5 cc-no-card:explanation': '"six minutes after the cigarettes" is measured from an event, not a clock time',
  'cold#10 cc-coast-path:explanation': '"from twenty to nine to ten to nine" is two times in a row, read as ranges by the parser',
};

/** W33: deliberate EN/DE differences, each with a reason */
const ALLOW_DE: Record<string, string> = {
  'kessler-workshop:suspects[0].topics[0].tiers[1].claims[0].caught': 'EN "twenty-three minutes past" leaves the hour to the printout; German names it (dreiundzwanzig nach elf)',
  'kessler-workshop:suspects[0].topics[0].tiers[2].claims[0].caught': 'EN reads the log as "twenty-three thirty-eight" (not parsed); DE "Dreiundzwanzig Uhr achtunddreißig" is the same 23:38',
  'kessler-workshop:v2.nightEvents[0].choice.options[1].text': '"eine Stunde später" = "an hour late": a delay, not a clock time',
  'cold#21 cc-thursday-market:premise': '"zwischen neun und zwölf" = "between nine and noon" (ranges with zwischen are not read)',
  'cold#52 cc-drum-kit:records[1].text': '"mittags" = "at lunchtime"',
};

function walk(x: unknown, path: string, out: Pair[], seen = new Set<unknown>()) {
  if (!x || typeof x !== 'object' || seen.has(x)) return;
  seen.add(x);
  const o = x as Record<string, unknown>;
  if (typeof o.en === 'string' && typeof o.tr === 'string') {
    out.push({ path, en: o.en, tr: o.tr, ...(typeof o.de === 'string' ? { de: o.de } : {}) });
    return;
  }
  if (Array.isArray(x)) x.forEach((v, i) => walk(v, `${path}[${i}]`, out, seen));
  else for (const [k, v] of Object.entries(o)) walk(v, path ? `${path}.${k}` : k, out, seen);
}

// ── number words ──
const EN_N = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve',
  'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const EN_T: Record<string, number> = { twenty: 20, thirty: 30, forty: 40, fifty: 50 };
function enNum(w: string): number | null {
  w = w.toLowerCase();
  const i = EN_N.indexOf(w);
  if (i > 0) return i;
  if (w in EN_T) return EN_T[w];
  const m = w.match(/^(twenty|thirty|forty|fifty)[- ](one|two|three|four|five|six|seven|eight|nine)$/);
  return m ? EN_T[m[1]] + EN_N.indexOf(m[2]) : null;
}
const EN_HOUR = '(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)';
const EN_MIN = '((?:twenty|thirty|forty|fifty)(?:[- ](?:one|two|three|four|five|six|seven|eight|nine))?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen)';

const TR_U = ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz'];
const TR_T: Record<string, number> = { on: 10, yirmi: 20, otuz: 30, kırk: 40, elli: 50 };
function trNum(w: string): number | null {
  const parts = w.toLowerCase().split(/\s+/);
  let n = 0;
  for (const p of parts) {
    if (p in TR_T) n += TR_T[p];
    else if (TR_U.indexOf(p) > 0) n += TR_U.indexOf(p);
    else return null;
  }
  return n || null;
}
const TR_MIN = '((?:on|yirmi|otuz|kırk|elli)(?: (?:bir|iki|üç|dört|beş|altı|yedi|sekiz|dokuz))?|bir|iki|üç|dört|beş|altı|yedi|sekiz|dokuz)';
// hour stems by case ending; value = hour
const TR_ACC: [string, number][] = [['on biri', 11], ['on ikiyi', 12], ['biri', 1], ['ikiyi', 2], ['üçü', 3], ['dördü', 4], ['beşi', 5], ['altıyı', 6], ['yediyi', 7], ['sekizi', 8], ['dokuzu', 9], ['onu', 10]];
const TR_DAT: [string, number][] = [['on bire', 11], ['on ikiye', 12], ['bire', 1], ['ikiye', 2], ['üçe', 3], ['dörde', 4], ['beşe', 5], ['altıya', 6], ['yediye', 7], ['sekize', 8], ['dokuza', 9], ['ona', 10]];
const TR_LOC: [string, number][] = [['on birde', 11], ['on ikide', 12], ['birde', 1], ['ikide', 2], ['üçte', 3], ['dörtte', 4], ['beşte', 5], ['altıda', 6], ['yedide', 7], ['sekizde', 8], ['dokuzda', 9], ['onda', 10]];
const TR_NOM: [string, number][] = [['on bir', 11], ['on iki', 12], ['bir', 1], ['iki', 2], ['üç', 3], ['dört', 4], ['beş', 5], ['altı', 6], ['yedi', 7], ['sekiz', 8], ['dokuz', 9], ['on', 10]];
const alt = (xs: [string, number][]) => `(${xs.map((x) => x[0]).join('|')})`;
const val = (xs: [string, number][], w: string) => xs.find((x) => x[0] === w.toLowerCase())![1];

// German: 1–59 in words ("einundzwanzig", "achtunddreißig"); hours 1–12 (and 0–23 before "Uhr")
const DE_U = ['', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun'];
const DE_TEEN: Record<string, number> = { zehn: 10, elf: 11, zwölf: 12, dreizehn: 13, vierzehn: 14, fünfzehn: 15, sechzehn: 16, siebzehn: 17, achtzehn: 18, neunzehn: 19 };
const DE_T: Record<string, number> = { zwanzig: 20, dreißig: 30, vierzig: 40, fünfzig: 50 };
function deNum(w: string): number | null {
  w = w.toLowerCase();
  if (w === 'eins' || w === 'eine' || w === 'einer') return 1;
  if (DE_U.indexOf(w) > 0) return DE_U.indexOf(w);
  if (w in DE_TEEN) return DE_TEEN[w];
  if (w in DE_T) return DE_T[w];
  const m = w.match(/^(ein|zwei|drei|vier|fünf|sechs|sieben|acht|neun)und(zwanzig|dreißig|vierzig|fünfzig)$/);
  return m ? DE_U.indexOf(m[1]) + DE_T[m[2]] : null;
}
const DE_HOUR = '(eins|ein|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf)';
const DE_HOUR24 = '(einundzwanzig|zweiundzwanzig|dreiundzwanzig|dreizehn|vierzehn|fünfzehn|sechzehn|siebzehn|achtzehn|neunzehn|zwanzig|eins|ein|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf|null)';
const DE_MIN = '((?:(?:ein|zwei|drei|vier|fünf|sechs|sieben|acht|neun)und)?(?:zwanzig|dreißig|vierzig|fünfzig)|zehn|elf|zwölf|dreizehn|vierzehn|fünfzehn|sechzehn|siebzehn|achtzehn|neunzehn|eins|ein|eine|zwei|drei|vier|fünf|sechs|sieben|acht|neun)';
const DE_MINNC = DE_MIN.replace(/^\(/, '(?:');
const deHour = (w: string) => (w.toLowerCase() === 'null' ? 0 : deNum(w)!);
const EN_MINNC = EN_MIN.replace(/^\(/, '(?:');
const TR_MINNC = TR_MIN.replace(/^\(/, '(?:');
const L = '(?<![\\p{L}\\d])';
const R = '(?![\\p{L}])';
const PL = String.raw`\p{L}`;
const RANGE_AFTER = new RegExp(`^ ${alt(TR_DAT)} kadar`, 'iu');
const rxCache = new Map<string, RegExp>();
const rx = (s: string) => { let r = rxCache.get(s); if (!r) rxCache.set(s, (r = new RegExp(L + s + R, 'giu'))); return r; };

export interface Hit { min: number; at: number; raw: string; rel?: number; elided?: number }

/** Clock times in a string, minutes on a 12-hour dial (0–719); `rel` marks "N minutes later" (no clock). */
const memo = new Map<string, Hit[]>();
export function times(text: string, lang: Lang): Hit[] {
  const key = lang + text;
  let hit = memo.get(key);
  if (!hit) memo.set(key, (hit = parse(text, lang)));
  return hit;
}
let calls = 0;
function parse(text: string, lang: Lang): Hit[] {
  calls++;
  // Turkish dotted/dotless capitals do not case-fold in a JS regex; same length, so positions stay put
  if (lang === 'tr') text = text.replace(/İ/g, 'i').replace(/I/g, 'ı');
  const hits: Hit[] = [];
  const taken: [number, number][] = [];
  const add = (m: RegExpExecArray, min: number | null, extra: Partial<Hit> = {}) => {
    const a = m.index, b = m.index + m[0].length;
    if (taken.some(([x, y]) => a < y && b > x)) return;
    taken.push([a, b]);
    if (min !== null) hits.push({ min: ((min % 720) + 720) % 720, at: a, raw: m[0], ...extra });
    else hits.push({ min: -1, at: a, raw: m[0], ...extra });
  };
  const run = (re: RegExp, f: (m: RegExpExecArray) => number | null) => {
    for (const m of text.matchAll(re)) add(m as RegExpExecArray, f(m as RegExpExecArray));
  };
  const runRel = (re: RegExp, f: (m: RegExpExecArray) => number) => {
    for (const m of text.matchAll(re)) add(m as RegExpExecArray, null, { rel: f(m as RegExpExecArray) });
  };
  /** a time whose hour is left out ("at twelve past", "dokuz geçe"): minutes past (+) or to (−) the hour last named */
  const runElided = (re: RegExp, f: (m: RegExpExecArray) => number) => {
    for (const m of text.matchAll(re)) add(m as RegExpExecArray, null, { elided: f(m as RegExpExecArray) });
  };
  // figures, 24-hour: 21:40, 09:05 (not ratios like 3:1 — minutes need two digits)
  run(/(?<![\d:.])([01]?\d|2[0-3]):([0-5]\d)(?!\d|:\d)/g, (m) => +m[1] * 60 + +m[2]);
  if (lang === 'en') {
    const NOT_CLOCK = String.raw`(?! (?:hours?|years?|days?|weeks?|months?|minutes?|seconds?|kroner|euros?|pounds?|metres?|centimetres?|kilometres?|km|grams?|kilos?|people|men|women|times|of|per|percent|past|feet|knots|degrees|hands?|calls?|small|glass(?:es)?|birds?|boats?|names?|nights?|mornings?|evenings?|more|others?|point|beers?|drinks?|pints?|cups?|doors?|to \w+ (?:degrees|hours|kilometres|metres|years|days))\b)(?!-)`;
    // minutes in "N to/past H" are only the ones people say (a range "seven to ten" is not a time)
    const SAID_MIN = String.raw`(a quarter|quarter|half|one|two|three|four|five|ten|twenty|twenty-five|${EN_MINNC} minutes)`;
    run(rx(`${SAID_MIN} (past|to|after) ${EN_HOUR}${NOT_CLOCK}`), (m) => {
      const mins = /quarter/i.test(m[1]) ? 15 : /half/i.test(m[1]) ? 30 : enNum(m[1].replace(/ minutes$/, ''))!;
      const h = enNum(m[3])!;
      return m[2].toLowerCase() === 'to' ? h * 60 - mins : h * 60 + mins;
    });
    run(rx(`${SAID_MIN} (past|to) midnight`), (m) => (m[2] === 'to' ? -1 : 1) * (/quarter/i.test(m[1]) ? 15 : /half/i.test(m[1]) ? 30 : enNum(m[1].replace(/ minutes$/, ''))!));
    run(rx(`(midnight|noon|midday)`), (m) => (/midnight/i.test(m[1]) ? 0 : 720));
    run(rx(`${EN_HOUR} o[’']clock`), (m) => enNum(m[1])! * 60);
    run(rx(`half(?:-past)?-${EN_HOUR}`), (m) => enNum(m[1])! * 60 + 30);
    run(rx(`half ${EN_HOUR}${NOT_CLOCK}`), (m) => enNum(m[1])! * 60 + 30);
    // "the eleven-eighteen", "Seven fifty-two."
    run(rx(`${EN_HOUR}-(?:oh-)?${EN_MIN}(?= (?:bus|train|ferry|boat|service|sailing)| from|[.,;!?]|$)`), (m) => enNum(m[1])! * 60 + enNum(m[2])!);
    run(rx(`(?<=^|[.!?,] )${EN_HOUR} ${EN_MIN}(?=[.,;!?])`), (m) => enNum(m[1])! * 60 + enNum(m[2])!);
    run(rx(`(?:at|by|about|around|after|before|until|till|from|since|gone) ${EN_HOUR}(?: ${EN_MIN})?${NOT_CLOCK}`), (m) =>
      enNum(m[1])! * 60 + (m[2] ? enNum(m[2])! : 0));
    run(rx(`(?<=^|[.!?,—] )${EN_HOUR}(?= to| till| until)`), (m) => enNum(m[1])! * 60);
    run(rx(String.raw`(?<=from \S+(?: \S+)? )to ${EN_HOUR}${NOT_CLOCK}`), (m) => enNum(m[1])! * 60);
    runElided(rx(`(a quarter|quarter|half|${EN_MINNC})(?: minutes)? past(?! ${EN_HOUR})`), (m) => (/quarter/i.test(m[1]) ? 15 : /half/i.test(m[1]) ? 30 : enNum(m[1])!));
    runRel(rx(`(ten|five|six|twenty|thirty|fifteen|forty|two|three|twenty-five|forty-five) minutes (later|after that|afterwards)`), (m) => enNum(m[1])!);
    runRel(rx(`(an|half an) hour later`), (m) => (m[1] === 'an' ? 60 : 30));
  } else if (lang === 'de') {
    const NOT_CLOCK = String.raw`(?! (?:Stunden?|Jahren?|Jahre|Tagen?|Tage|Wochen?|Monaten?|Minuten|Sekunden|Euro|Kronen|Meter|Metern|Zentimeter|Kilometer|km|Gramm|Kilo|Leute|Leuten|Männer|Frauen|Mal|Prozent|Grad|Knoten|Schritte|Schritten|Gläser|Flaschen|Boote|Namen|Nächte|Nächten|mehr|andere|anderen|Stück|Personen)(?!\p{L}))`;
    const M = (x: string) => (/^viertel$/i.test(x) ? 15 : deNum(x.replace(/ Minuten$/i, ''))!);
    // "Viertel nach zehn", "zwanzig vor zwölf", "acht nach elf", "zehn Minuten nach neun"
    run(rx(`(Viertel|${DE_MINNC}(?: Minuten)?) (nach|vor) ${DE_HOUR}${NOT_CLOCK}`), (m) => {
      const h = deNum(m[3])!;
      return m[2].toLowerCase() === 'vor' ? h * 60 - M(m[1]) : h * 60 + M(m[1]);
    });
    run(rx(`(Viertel|${DE_MINNC}(?: Minuten)?) (nach|vor) Mitternacht`), (m) => (m[2].toLowerCase() === 'vor' ? -1 : 1) * M(m[1]));
    run(rx(`[Kk]urz (?:nach|vor) halb ${DE_HOUR}${NOT_CLOCK}`), (m) => (deNum(m[1])! - 1) * 60 + 30);
    run(rx(`[Hh]alb ${DE_HOUR}${NOT_CLOCK}`), (m) => (deNum(m[1])! - 1) * 60 + 30);
    run(rx(`(?:[Dd]rei)?[Vv]iertel ${DE_HOUR}${NOT_CLOCK}`), (m) => (deNum(m[1])! - 1) * 60 + (/drei/i.test(m[0]) ? 45 : 15));
    run(rx(`Mitternacht`), () => 0);
    // noon: "Mittag", "mittags", "Mittwochmittag" — but "nach dem Mittag" / "zu Mittag" is lunch, not a clock time
    run(rx(`(?:(?<!(?:dem|zu) )[Mm]ittag|mittags|\\p{L}+(?<![Nn]ach|[Vv]or)mittag)`), () => 720);
    // "elf Uhr", "Dreiundzwanzig Uhr achtunddreißig", "um zehn Uhr zwanzig", "bis 13 Uhr"
    run(rx(`${DE_HOUR24} Uhr(?: ${DE_MIN}(?!\\p{L}))?`), (m) => deHour(m[1]) * 60 + (m[2] ? deNum(m[2])! : 0));
    run(/(?<![\d:.])([01]?\d|2[0-3]) Uhr(?! ?\d)/g, (m) => +m[1] * 60);
    // "um zehn", "bis etwa elf", "um Punkt sieben" ("ein" is left out: "um ein Familienessen"); not "um fünf nach" (elided)
    const HOUR_P = '(eins|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf)';
    const NOT_ELIDED = '(?! (?:nach|vor)(?!\\p{L}))';
    run(rx(`(?:[Kk]urz )?(?:um|gegen|bis|ab|seit|nach|vor)(?: etwa| ungefähr| gegen| Punkt| kurz nach| kurz vor)? ${HOUR_P}(?! Uhr)${NOT_ELIDED}${NOT_CLOCK}`), (m) => deNum(m[1])! * 60);
    // ranges "von sechs bis sieben" (EN "from six till seven"); "zwischen … und …" is not read, like EN "between"
    run(rx(`[Vv]on(?: etwa| ungefähr)? ${HOUR_P}(?= bis )`), (m) => deNum(m[1])! * 60);
    runElided(rx(`(Viertel|${DE_MINNC}) nach(?! (?:eins|ein|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf|Mitternacht)(?!\\p{L}))`), (m) => M(m[1]));
    runRel(rx(`(zehn|fünf|sechs|zwanzig|dreißig|fünfzehn|vierzig|zwei|drei|fünfundzwanzig|fünfundvierzig) Minuten (später|danach|darauf)`), (m) => deNum(m[1])!);
    runRel(rx(`(eine|eine halbe) Stunde (später|danach)`), (m) => (m[1] === 'eine' ? 60 : 30));
  } else {
    const K = (x: string) => { const s = x.toLocaleLowerCase('tr'); return s === 'çeyrek' ? 15 : s === 'yarım' ? 30 : s === 'yarım saat' ? 30 : trNum(s.replace(/ dakika$/, ''))!; };
    run(rx(`gece yarısını (çeyrek|yarım saat|${TR_MINNC}(?: dakika)?) geç${PL}*`), (m) => K(m[1]));
    run(rx(`gece yarısına (çeyrek|${TR_MINNC}) kala${PL}*`), (m) => -K(m[1]));
    run(rx(`gece yarısı${PL}*`), () => 0);
    run(rx(`(?:öğlen${PL}*|öğleden(?! sonra))`), () => 0);
    run(rx(`(?:[Ss]aat )?yarım(?:daki|da|a kadar)`), () => 30);
    run(rx(`${alt(TR_ACC)} (?:çeyrek )?biraz geç${PL}*`), (m) => val(TR_ACC, m[1]) * 60 + (/çeyrek/.test(m[0]) ? 15 : 0));
    run(rx(`${alt(TR_DAT)} (?:birkaç dakika|az) (?:kala|var)${PL}*`), (m) => val(TR_DAT, m[1]) * 60);
    run(rx(`${alt(TR_ACC)} (çeyrek|yarım|${TR_MINNC}) geç(?:e|iyor|ene|ti)${PL}*`), (m) => val(TR_ACC, m[1]) * 60 + K(m[2]));
    run(rx(`${alt(TR_DAT)} (çeyrek|${TR_MINNC}) (?:kala|var)${PL}*`), (m) => val(TR_DAT, m[1]) * 60 - K(m[2]));
    run(rx(`${alt(TR_NOM)} buçu[kğ]${PL}*(?! (?:saat|gram|kilo|metre|yıl|gün|ay|hafta|litre|milyon|bin))`), (m) => val(TR_NOM, m[1]) * 60 + 30);
    run(rx(`${alt(TR_ACC)} ${TR_MIN}(?= (?:otobüs|tren|vapur|feribot|sefer|tekne))`), (m) => val(TR_ACC, m[1]) * 60 + trNum(m[2])!);
    run(rx(`[Ss]aat ${alt(TR_NOM)}(?: ${TR_MIN})?[’']?${PL}{0,4}`), (m) => val(TR_NOM, m[1]) * 60 + (m[2] ? trNum(m[2])! : 0));
    run(rx(`${alt(TR_NOM)} (?:sularında|sıralarında|civarında|gibi)`), (m) => val(TR_NOM, m[1]) * 60);
    // "sabahın dördünde", "gecenin ikisinde"
    run(rx(`(?:sabahın|gecenin|akşamın) (on bir|on iki|bir|iki|üç|dört|dörd|beş|altı|yedi|sekiz|dokuz|on)${PL}*`), (m) => val([...TR_NOM, ['dörd', 4]], m[1]) * 60);
    // bare locative / ablative hours: "sekizde", "dokuzdan". "onda", "birde", "ondan", "birden" mean other things too:
    // only after a time-of-day word, at the start of a sentence, or before a verb of coming and going.
    // Never inside a bigger number ("on sekizde" = at number 18) or a fraction ("üçte ikisi").
    const LOCABL: [string, number][] = [...TR_LOC.map(([w, h]) => [`${w}n`, h] as [string, number]), ...TR_LOC];
    const ambiguous = /^(onda|birde|ondan|birden)$/;
    for (const m of text.matchAll(rx(`(?<!(?:on|yirmi|otuz|kırk|elli|numara) )(?:(akşam|sabah|gece|saat|öğleden sonra) )?${alt(LOCABL)}(?! (?:ikisi|biri)${PL}*)`))) {
      const w = m[2].toLowerCase();
      if (ambiguous.test(w) && !m[1]) {
        const after = text.slice(m.index + m[0].length);
        const verb = /^ (?:aşağı|indi|yatt|uyu|kapa|çık|gel|dön|kalk|ayrıl|gitt|bit)/.test(after);
        const range = RANGE_AFTER.test(after) || /^(?:birden) (?:sonra|önce)/.test(w + after);
        if (/^(?:ondan|birden)$/.test(w) && !range) continue; // "ondan geldi" = it came from him
        if (!verb && !range) continue;
      }
      add(m as RegExpExecArray, val(LOCABL, w) * 60);
    }
    run(rx(`(?<=(?:den|dan|ten|tan) )${alt(TR_DAT)}`), (m) => val(TR_DAT, m[1]) * 60);
    run(rx(`${alt(TR_DAT)} (?:doğru|kadar)`), (m) => val(TR_DAT, m[1]) * 60);
    runElided(rx(`(çeyrek|yarım|${TR_MINNC}|beşi|onu|yirmiyi|yirmi beşi) geçe${PL}*`), (m) => K(m[1].replace(/^(beş|on|yirmi|yirmi beş)(?:i|u|yi)$/, '$1')));
    runElided(rx(`[Bb]uçukta`), () => 30);
    runRel(rx(`(on|beş|altı|yirmi|otuz|on beş|kırk|iki|üç|yirmi beş|kırk beş) dakika sonra`), (m) => trNum(m[1])!);
    runRel(rx(`(bir|yarım) saat sonra`), (m) => (m[1] === 'bir' ? 60 : 30));
  }
  hits.sort((a, b) => a.at - b.at);
  // fill elided hours from the hour last named (a "ten to eleven" names eleven)
  let named: number | null = null;
  for (const h of hits) {
    if (h.elided !== undefined) {
      if (named !== null) h.min = ((named * 60 + h.elided) % 720 + 720) % 720;
      continue;
    }
    if (h.min >= 0) named = Math.round(h.min / 60) % 12;
  }
  return hits.filter((h) => h.min >= 0 || h.rel !== undefined);
}

const fmt = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
const dial = (hhmm: string) => { const [h, m] = hhmm.split(':').map(Number); return ((h * 60 + m) % 720 + 720) % 720; };
/** figures must match to the minute; a time said in words may round to the nearest five minutes (±2) */
const agrees = (h: { min: number; raw: string }, want: number) => {
  const d = Math.abs(h.min - want);
  return Math.min(d, 720 - d) <= (/\d/.test(h.raw) ? 0 : 2);
};
const clockSet = (hs: Hit[]) => hs.filter((h) => h.min >= 0).map((h) => h.min).sort((a, b) => a - b);

// ── weekday + date ──
const MONTHS_EN = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
const MONTHS_TR = ['ocak', 'şubat', 'mart', 'nisan', 'mayıs', 'haziran', 'temmuz', 'ağustos', 'eylül', 'ekim', 'kasım', 'aralık'];
const DAYS_EN = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
const DAYS_TR = ['pazar', 'pazartesi', 'salı', 'çarşamba', 'perşembe', 'cuma', 'cumartesi'];
const MONTHS_DE = ['januar', 'februar', 'märz', 'april', 'mai', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'dezember'];
const DAYS_DE = ['sonntag', 'montag', 'dienstag', 'mittwoch', 'donnerstag', 'freitag', 'samstag'];
const DAYS_DE_SHORT = ['so', 'mo', 'di', 'mi', 'do', 'fr', 'sa'];
function monthOf(w: string): number {
  const x = w.toLowerCase();
  let i = MONTHS_EN.findIndex((m) => m.startsWith(x.slice(0, 3)) && m.startsWith(x.replace(/\.$/, '')));
  if (i < 0) i = MONTHS_TR.findIndex((m) => x.startsWith(m.slice(0, 3)) && (m.startsWith(x) || x.startsWith(m)));
  if (i < 0) i = MONTHS_DE.findIndex((m) => x.length >= 3 && m.startsWith(x.replace(/\.$/, '')));
  return i;
}
interface DayDate { wd: number; d: number; mo: number; raw: string }
function dayDates(text: string, lang: Lang): DayDate[] {
  const out: DayDate[] = [];
  if (lang === 'de') {
    const days = '(Montag|Dienstag|Mittwoch|Donnerstag|Freitag|Samstag|Sonntag|Mo|Di|Mi|Do|Fr|Sa|So)';
    const mons = '(Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember|Jan|Feb|Mär|Apr|Jun|Jul|Aug|Sept|Sep|Okt|Nov|Dez)';
    const wdOf = (w: string) => { const x = w.toLowerCase(); const i = DAYS_DE.indexOf(x); return i >= 0 ? i : DAYS_DE_SHORT.indexOf(x); };
    for (const m of text.matchAll(new RegExp(`(?<!\\p{L})${days}\\.?,? (?:(?:den|dem) )?(\\d{1,2})\\. ${mons}(?!\\p{L})`, 'gu'))) out.push({ wd: wdOf(m[1]), d: +m[2], mo: monthOf(m[3]), raw: m[0] });
  } else if (lang === 'en') {
    const re = /\b(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*\.?,? (\d{1,2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\b/g;
    for (const m of text.matchAll(re)) out.push({ wd: DAYS_EN.indexOf(m[1].toLowerCase()), d: +m[2], mo: monthOf(m[3]), raw: m[0] });
  } else {
    const days = '(Pazartesi|Salı|Çarşamba|Perşembe|Cumartesi|Cuma|Pazar|Pzt|Sal|Çar|Per|Cmt|Cum|Paz)';
    const mons = '(Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık|Oca|Şub|Mar|Nis|May|Haz|Tem|Ağu|Eyl|Eki|Kas|Ara)';
    const short: Record<string, number> = { pzt: 1, sal: 2, çar: 3, per: 4, cum: 5, cmt: 6, paz: 0 };
    const wdOf = (w: string) => { const x = w.toLowerCase(); const i = DAYS_TR.indexOf(x); return i >= 0 ? i : short[x]; };
    for (const m of text.matchAll(new RegExp(`(\\d{1,2}) ${mons}\\p{L}*\\.?,? ${days}(?!\\p{L})`, 'giu'))) out.push({ wd: wdOf(m[3]), d: +m[1], mo: monthOf(m[2]), raw: m[0] });
    for (const m of text.matchAll(new RegExp(`(?<!\\p{L})${days}\\.?,? (\\d{1,2}) ${mons}`, 'giu'))) out.push({ wd: wdOf(m[1]), d: +m[2], mo: monthOf(m[3]), raw: m[0] });
  }
  return out.filter((x) => x.mo >= 0 && x.wd >= 0);
}

// ── per case ──
function checkPairs(id: string, pairs: Pair[], facts: { id: string; time?: string; text: { en: string; tr: string; de?: string } }[]) {
  const listing: string[] = [];
  // 1. parity
  for (const p of pairs) {
    const allow = Object.keys(ALLOW).find((k) => `${id}:${p.path}`.includes(k));
    const e = times(p.en, 'en');
    const t = times(p.tr, 'tr');
    for (const h of e) if (h.min >= 0) listing.push(`${fmt(h.min)}  ${p.path}  “${p.en.slice(Math.max(0, h.at - 40), h.at + h.raw.length + 30).replace(/\n/g, ' ')}”`);
    const a = clockSet(e).join(','), b = clockSet(t).join(',');
    if (a !== b && !allow) problems.push(`${id}:${p.path}: EN times [${clockSet(e).map(fmt)}] ≠ TR times [${clockSet(t).map(fmt)}]\n    EN ${p.en.slice(0, 160)}\n    TR ${p.tr.slice(0, 160)}`);
    const re = e.filter((h) => h.rel !== undefined).map((h) => h.rel).join(','), rt = t.filter((h) => h.rel !== undefined).map((h) => h.rel).join(',');
    if (re !== rt && !allow) problems.push(`${id}:${p.path}: EN "minutes later" [${re}] ≠ TR [${rt}]`);
    if (p.de !== undefined) {
      const allowDe = allow || Object.keys(ALLOW_DE).find((k) => `${id}:${p.path}`.includes(k));
      const d = times(p.de, 'de');
      if (a !== clockSet(d).join(',') && !allowDe) problems.push(`${id}:${p.path}: EN times [${clockSet(e).map(fmt)}] ≠ DE times [${clockSet(d).map(fmt)}]\n    EN ${p.en.slice(0, 160)}\n    DE ${p.de.slice(0, 160)}`);
      const rd = d.filter((h) => h.rel !== undefined).map((h) => h.rel).join(',');
      if (re !== rd && !allowDe) problems.push(`${id}:${p.path}: EN "minutes later" [${re}] ≠ DE [${rd}]`);
    }
  }
  // 2. timed facts say their own time
  const factTime = new Map<string, number>();
  for (const f of facts) {
    if (!f.time) continue;
    factTime.set(f.id, dial(f.time));
    for (const lang of ['en', 'tr', 'de'] as const) {
      const ft = f.text[lang];
      if (ft === undefined) continue;
      const all = times(ft, lang).filter((h) => h.min >= 0);
      const hs = all.map((h) => h.min);
      if (hs.length && !all.some((h) => agrees(h, dial(f.time!))) && !ALLOW[`${id}:fact ${f.id}`]) problems.push(`${id}:fact ${f.id} (time ${f.time}) [${lang}] says ${hs.map(fmt)}: ${ft.slice(0, 120)}`);
    }
  }
  // 3. tagged spans agree with the fact's time
  const docs = new Map<string, Pair[]>();
  for (const p of pairs) { const k = p.path.replace(/\[\d+\]$/, ''); if (!docs.has(k)) docs.set(k, []); docs.get(k)!.push(p); }
  for (const [doc, lines] of docs) {
    for (const lang of ['en', 'tr', 'de'] as const) {
      let last: number | null = null;
      for (const p of lines) {
        const s = p[lang];
        if (s === undefined) continue;
        const spans = [...s.matchAll(/\{\{([\w-]+)\|([^}]*)\}\}/g)].map((m) => ({ id: m[1], at: m.index!, text: m[2] }));
        const said = new Map<(typeof spans)[number], { t: number; spoken: boolean; label: string }[]>();
        for (const h of times(s, lang)) {
          const span = spans.find((sp) => h.at >= sp.at && h.at < sp.at + sp.text.length + sp.id.length + 5);
          const t: number | null = h.min >= 0 ? h.min : last !== null ? (last + h.rel!) % 720 : null;
          if (t === null) continue;
          if (span && factTime.has(span.id)) {
            if (!said.has(span)) said.set(span, []);
            said.get(span)!.push({ t, spoken: !/\d/.test(h.raw), label: h.min < 0 ? `${fmt(t)} (“${h.raw}” after ${fmt(last!)})` : fmt(t) });
          }
          last = t;
        }
        // a span may give several times (a timetable line); one of them must be the fact's
        for (const [span, ts] of said) {
          const want = factTime.get(span.id)!;
          if (ts.some((x) => agrees({ min: x.t, raw: x.spoken ? 'spoken' : '0' }, want))) continue;
          if (!Object.keys(ALLOW).some((k) => `${id}:${doc}:${span.id}`.includes(k))) problems.push(`${id}:${doc} [${lang}]: {{${span.id}}} says ${ts.map((x) => x.label).join(', ')} but the fact’s time is ${fmt(want)}`);
        }
      }
    }
  }
  // 4. weekday + date
  const seen = new Map<string, Set<number>>();
  for (const p of pairs) for (const lang of ['en', 'tr', 'de'] as const) for (const x of p[lang] === undefined ? [] : dayDates(p[lang]!, lang)) {
    const k = `${x.d}/${x.mo + 1}`;
    if (!seen.has(k)) seen.set(k, new Set());
    seen.get(k)!.add(x.wd);
  }
  for (const [k, wds] of seen) if (wds.size > 1) problems.push(`${id}: ${k} is given two weekdays: ${[...wds].map((w) => DAYS_TR[w])}`);
  // a case's backstory may sit in other years, so the check is per month: the dates of one month fit one year
  const byMonth = new Map<string, [string, Set<number>][]>();
  for (const e of seen) { const mo = e[0].split('/')[1]; if (!byMonth.has(mo)) byMonth.set(mo, []); byMonth.get(mo)!.push(e); }
  for (const [, entries] of byMonth) {
    const fits = (y: number) => entries.every(([k, wds]) => { const [d, mo] = k.split('/').map(Number); return new Date(Date.UTC(y, mo - 1, d)).getUTCDay() === [...wds][0]; });
    const years: number[] = [];
    for (let y = 2010; y <= 2030; y++) if (fits(y)) years.push(y);
    if (!years.length) problems.push(`${id}: weekday/date pairs fit no single year 2010–2030: ${entries.map(([k, w]) => `${DAYS_EN[[...w][0]]} ${k}`).join(', ')}`);
    else if (LIST) listing.push(`weekdays ${entries.map(([k]) => k).join(' ')} fit year(s): ${years.join(', ')}`);
  }
  if (LIST) console.log(`\n=== ${id} ===\n${listing.sort().join('\n')}`);
}

/** run as a script (npm run check:timeline); importing the module only gives `times` */
if (/check-timeline\.ts$/.test(process.argv[1] ?? '')) {
  for (const def of ALL_CASES) {
    const pairs: Pair[] = [];
    walk(def, '', pairs);
    const facts = ((def as unknown as { v2?: { facts: { id: string; time?: string; text: { en: string; tr: string; de?: string } }[] } }).v2?.facts) ?? [];
    checkPairs(def.id, pairs, facts);
  }
  COLD_CASES.forEach((c, i) => {
    const pairs: Pair[] = [];
    walk(c, '', pairs);
    checkPairs(`cold#${i + 1} ${c.id}`, pairs, []);
  });

  for (const p of problems) console.log(`✗ ${p}`);
  if (LIST) console.log(`parsed ${calls} strings`);
  console.log(`check-timeline: ${ALL_CASES.length} cases, ${COLD_CASES.length} cold cases, ${problems.length} problem(s)`);
  process.exit(problems.length ? 1 : 0);
}
