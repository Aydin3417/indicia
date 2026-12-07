// W33: React-free locale helpers (node:test covers them). Which plural form a count takes, which app language a
// device tag maps to, and the BCP-47 tag for Intl and upper-casing.
import type { Locale } from '../../shared/api';

/**
 * English and German use the `_one` key for exactly 1 (CLDR "one": n = 1 — "1,5 Stunden" is plural in German).
 * Turkish has no separate singular after a number; its tables simply omit `_one` keys.
 */
export function isPluralOne(_locale: Locale, n: number): boolean {
  return n === 1;
}

/** A language tag ("de-AT", "tr", "en-GB") → the app language; anything else is English. */
export function localeFromTag(tag: string | undefined | null): Locale {
  const t = (tag ?? '').toLowerCase();
  return t.startsWith('tr') ? 'tr' : t.startsWith('de') ? 'de' : 'en';
}

/** BCP-47 tag for Intl / toLocaleUpperCase: dates "14.03.2026", 24-hour clock, German "ß" → "SS". */
export const intlTag = (l: Locale | string | undefined): string => (l === 'tr' ? 'tr-TR' : l === 'de' ? 'de-DE' : 'en-GB');

/** Quotation marks by content language: English/Turkish “…” with ‘…’ inside, German „…“ with ‚…‘ inside. */
export const quoteMarks = (l: Locale | string | undefined): [string, string] => (l === 'de' ? ['„', '“'] : ['“', '”']);
/** Quotes inside a line that the UI wraps in quotes become the inner pair, so the outer pair never doubles up. */
export const nestQuotes = (s: string, l: Locale | string | undefined): string =>
  l === 'de' ? s.replace(/„/g, '‚').replace(/“/g, '‘') : s.replace(/“/g, '‘').replace(/”/g, '’');
/** `s` wrapped in the content language's quotation marks (inner quotes left as they are). */
export const quoted = (s: string, l: Locale | string | undefined): string => { const [o, c] = quoteMarks(l); return `${o}${s}${c}`; };
