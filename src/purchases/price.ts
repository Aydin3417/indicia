// W29-M: price and intro-offer wording for the paywall. Pure, so it is tested under Node (price.test.ts).
// The store's formatted price is shown as it is (₺449,99 / 44,99 € / $44.99): we never convert or round it. Only the
// "≈ per month" line under a yearly plan is derived, and only when the SDK has no figure of its own.
import type { IntroOffer, Plan } from './types';

/** "$44.99" → "$3.75", "₺1.299,99" → "₺108,33", "44,99 €" → "3,75 €": the store's own format, divided by 12. */
export function perMonth(price: string): string | null {
  const m = price.match(/\d[\d.,\s  ]*/);
  if (!m) return null;
  const raw = m[0].trim();
  const lastSep = Math.max(raw.lastIndexOf('.'), raw.lastIndexOf(','));
  const decimals = lastSep >= 0 && raw.length - lastSep - 1 === 2;
  const dec = decimals ? raw[lastSep] : null;
  const value = Number(decimals ? raw.slice(0, lastSep).replace(/[^\d]/g, '') + '.' + raw.slice(lastSep + 1) : raw.replace(/[^\d]/g, ''));
  if (!Number.isFinite(value) || value <= 0) return null;
  const monthly = value / 12;
  const group = dec === ',' ? '.' : ',';
  const [int, frac] = monthly.toFixed(2).split('.');
  const intFmt = int!.replace(/\B(?=(\d{3})+(?!\d))/g, group);
  return price.replace(raw, `${intFmt}${dec ?? '.'}${frac}`);
}

/** The ≈ monthly figure for a yearly plan: the SDK's own string first, else derived from the price. */
export const monthlyOf = (p: Plan): string | null => (p.period === 'year' ? p.perMonth ?? perMonth(p.price) : null);

/** The paywall's translate function (src/purchases/strings.ts, falling back to the shell). */
export type Tr = (key: string, vars?: Record<string, string | number>) => string;

/** "7 days", "1 week", "3 months" / "7 gün", "1 hafta", "3 ay". */
export const duration = (t: Tr, unit: IntroOffer['unit'], n: number) => t(`purchases.unit.${unit}`, { n });

const UNITS: Record<string, IntroOffer['unit']> = { DAY: 'day', WEEK: 'week', MONTH: 'month', YEAR: 'year' };
/** RevenueCat's periodUnit ("DAY" … "YEAR") or an ISO-8601 period ("P1W", "P3D"). */
export function introFromStore(i: { price: number; priceString: string; cycles: number; period?: string; periodUnit: string; periodNumberOfUnits: number } | null | undefined): IntroOffer | undefined {
  if (!i) return undefined;
  let unit = UNITS[String(i.periodUnit).toUpperCase()];
  let units = i.periodNumberOfUnits;
  if (!unit && i.period) {
    const m = /^P(\d+)([DWMY])$/.exec(i.period);
    if (m) { unit = ({ D: 'day', W: 'week', M: 'month', Y: 'year' } as const)[m[2] as 'D']; units = Number(m[1]); }
  }
  if (!unit || !(units > 0)) return undefined;
  // a "7 day" trial is said as "1 week" by the stores; keep the store's unit, but 7 days reads better as a week
  if (unit === 'day' && units % 7 === 0) { unit = 'week'; units /= 7; }
  return { free: !(i.price > 0), price: i.priceString, unit, units, cycles: Math.max(1, i.cycles || 1) };
}

/**
 * The offer line under a plan, Apple 3.1.2 / Play style: what is free or reduced, for how long, and the full price
 * that follows. Null without an offer.
 *  free:  "1 week free, then $44.99 a year"                  / "1 hafta ücretsiz, sonra yıllık $44.99"
 *  paid:  "$0.99 a month for the first 3 months, then …"     / "İlk 3 ay aylık $0.99, sonra …"
 */
export function introLine(plan: Plan, t: Tr): string | null {
  const i = plan.intro;
  if (!i) return null;
  const then = t(`purchases.then.${plan.period}`, { price: plan.price });
  if (i.free) return t('purchases.trial', { duration: duration(t, i.unit, i.units * i.cycles), then });
  if (i.units === 1) return t(`purchases.introEach.${i.unit}`, { price: i.price, duration: duration(t, i.unit, i.cycles), then });
  return t('purchases.introOnce', { price: i.price, duration: duration(t, i.unit, i.units * i.cycles), then });
}

/** The main button: "Start the free week" style when the chosen plan has a trial, else the plain subscribe label. */
export const ctaKey = (plan: Plan | undefined): string => (plan?.intro?.free ? 'purchases.cta.trial' : 'purchases.cta.subscribe');
