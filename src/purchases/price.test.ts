// W29-M: localised prices and offer wording (TRY, EUR, USD), and the EN/TR string tables of the purchase path.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ctaKey, introFromStore, introLine, monthlyOf, perMonth } from './price';
import { purchaseText, strings } from './strings';
import type { Plan } from './types';

const tr_ = (key: string, vars?: Record<string, string | number>) => purchaseText('tr', key, vars) ?? key;
const en_ = (key: string, vars?: Record<string, string | number>) => purchaseText('en', key, vars) ?? key;

test('the ≈ per-month line keeps the storefront currency format', () => {
  assert.equal(perMonth('$44.99'), '$3.75');
  assert.equal(perMonth('€44.99'), '€3.75');
  assert.equal(perMonth('44,99 €'), '3,75 €');
  assert.equal(perMonth('₺1.299,99'), '₺108,33');
  assert.equal(perMonth('₺449,99'), '₺37,50');
  assert.equal(perMonth('TRY 449.99'), 'TRY 37.50');
  assert.equal(perMonth('$1,299.00'), '$108.25');
  assert.equal(perMonth('¥4500'), '¥375.00');
  assert.equal(perMonth('free'), null);
  // the SDK's own figure wins; monthly plans have none
  assert.equal(monthlyOf({ id: 'a', title: 'Annual', price: '₺449,99', period: 'year', perMonth: '₺37,49' }), '₺37,49');
  assert.equal(monthlyOf({ id: 'm', title: 'Monthly', price: '₺69,99', period: 'month' }), null);
});

test('store intro offers become an offer we can word (7 days reads as 1 week)', () => {
  assert.deepEqual(introFromStore({ price: 0, priceString: '₺0,00', cycles: 1, period: 'P1W', periodUnit: 'WEEK', periodNumberOfUnits: 1 }),
    { free: true, price: '₺0,00', unit: 'week', units: 1, cycles: 1 });
  assert.deepEqual(introFromStore({ price: 0, priceString: '$0.00', cycles: 1, period: 'P7D', periodUnit: 'DAY', periodNumberOfUnits: 7 }),
    { free: true, price: '$0.00', unit: 'week', units: 1, cycles: 1 });
  assert.deepEqual(introFromStore({ price: 0.99, priceString: '0,99 €', cycles: 3, period: 'P1M', periodUnit: 'MONTH', periodNumberOfUnits: 1 }),
    { free: false, price: '0,99 €', unit: 'month', units: 1, cycles: 3 });
  assert.deepEqual(introFromStore({ price: 0, priceString: '$0', cycles: 1, period: 'P3D', periodUnit: '', periodNumberOfUnits: 0 }),
    { free: true, price: '$0', unit: 'day', units: 3, cycles: 1 });
  assert.equal(introFromStore(null), undefined);
});

test('offer lines say what is free or reduced, for how long, and the full price after — in EN and TR', () => {
  const year: Plan = { id: 'y', title: 'Annual', price: '₺449,99', period: 'year', intro: { free: true, price: '₺0,00', unit: 'week', units: 1, cycles: 1 } };
  assert.equal(introLine(year, en_), '1 week free, then ₺449,99 a year');
  assert.equal(introLine(year, tr_), '1 hafta ücretsiz, ardından yıllık ₺449,99');
  const days: Plan = { ...year, price: '$44.99', intro: { free: true, price: '$0', unit: 'day', units: 3, cycles: 1 } };
  assert.equal(introLine(days, en_), '3 days free, then $44.99 a year');
  assert.equal(introLine(days, tr_), '3 gün ücretsiz, ardından yıllık $44.99');
  const month: Plan = { id: 'm', title: 'Monthly', price: '6,99 €', period: 'month', intro: { free: false, price: '0,99 €', unit: 'month', units: 1, cycles: 3 } };
  assert.equal(introLine(month, en_), '0,99 € a month for the first 3 months, then 6,99 € a month');
  assert.equal(introLine(month, tr_), 'İlk 3 ay aylık 0,99 €, ardından aylık 6,99 €');
  const once: Plan = { ...month, intro: { free: false, price: '$1.99', unit: 'month', units: 3, cycles: 1 } };
  assert.equal(introLine(once, en_), '$1.99 for the first 3 months, then 6,99 € a month');
  assert.equal(introLine({ ...month, intro: undefined }, en_), null);
  assert.equal(ctaKey(year), 'purchases.cta.trial');
  assert.equal(ctaKey(month), 'purchases.cta.subscribe');
  assert.equal(ctaKey(undefined), 'purchases.cta.subscribe');
});

test('the 3.1.2 terms name the price, the period, auto-renewal, the 24 hours and where to cancel — EN and TR', () => {
  const plans = (t: typeof en_, title: string, period: string) => t('purchases.legal.plan', { title, price: '$44.99', period });
  const en = en_('purchases.legal', { store: 'App Store', plans: plans(en_, 'Yearly', 'year') });
  assert.match(en, /auto-renewing/);
  assert.match(en, /Yearly \(\$44\.99 \/ year\)/);
  assert.match(en, /24 hours/);
  assert.match(en, /cancel/);
  const tr = tr_('purchases.legal', { store: 'App Store', plans: plans(tr_, 'Yıllık', 'yıl') });
  assert.match(tr, /kendiliğinden yenilenen/);
  assert.match(tr, /Yıllık \(\$44\.99 \/ yıl\)/);
  assert.match(tr, /24 saat/);
  assert.match(tr, /iptal/);
});

test('every purchase-path string exists in EN and TR; placeholders match', () => {
  const en = Object.keys(strings.en).filter((k) => !k.endsWith('_one'));
  const tr = Object.keys(strings.tr);
  assert.deepEqual(en.filter((k) => !tr.includes(k)), [], 'missing in TR');
  assert.deepEqual(tr.filter((k) => !en.includes(k)), [], 'missing in EN');
  const holes = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(',');
  for (const k of en) assert.equal(holes(strings.tr[k]!), holes(strings.en[k]!), k);
  // TR calls the player "Komiser" when it addresses them by title, never "Dedektif" as a form of address
  for (const v of Object.values(strings.tr)) assert.doesNotMatch(v, /Sayın|Dedektif,/);
  // English singulars
  assert.equal(purchaseText('en', 'purchases.unit.day', { n: 1 }), '1 day');
  assert.equal(purchaseText('tr', 'purchases.unit.day', { n: 1 }), '1 gün');
  assert.equal(purchaseText('en', 'not.ours'), null);
});

test('legal links come from one config value, with overrides and a placeholder', async () => {
  const { legalUrls, legalBase, LEGAL_PLACEHOLDER } = await import('./legal');
  assert.deepEqual(legalUrls({ legal: 'https://indicia.game/', share: 'https://x.example' }),
    { privacy: 'https://indicia.game/privacy.html', terms: 'https://indicia.game/terms.html', placeholder: false });
  assert.equal(legalBase({ share: 'https://share.example' }), 'https://share.example');
  assert.equal(legalBase({ origin: 'http://localhost:9411' }), 'http://localhost:9411');
  assert.equal(legalUrls({ legal: 'https://a.example', privacy: 'https://p.example/policy' }).privacy, 'https://p.example/policy');
  const none = legalUrls({ origin: null });
  assert.equal(none.placeholder, true);
  assert.equal(none.privacy, `${LEGAL_PLACEHOLDER}/privacy.html`);
  assert.equal(legalBase({ legal: 'not a url' }), LEGAL_PLACEHOLDER);
});
