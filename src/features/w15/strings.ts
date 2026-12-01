// Wave 15, stream U: UI strings for the PLAYTEST_V7 polish pass (Clock star chip, paywall shelf, "new" badge).
// Merged like every feature's strings.ts. Flat keys under "w15.". Turkish written in Turkish.

const en = {
  // the Clock star chip: a caption over the time
  'w15.star.today': 'Today',
  'w15.star.day': 'Day {d}',
  'w15.star.work': 'Work time',
  // what the Clock star needs, said once where the player first meets the chip, and on the day sheet
  'w15.star.explain': 'Make your accusation (the gavel, top right) before then. Later still closes the case, only without this star.',
  'w15.star.explainWork': 'Make your accusation (the gavel, top right) within that much work. Later still closes the case, only without this star.',
  'w15.star.gotIt': 'Got it',
  'w15.star.gotItA11y': 'Hides the Clock star explanation',
  'w15.star.title': 'Clock star',
  // paywall: the Plus shelf, newest first
  'w15.premium.cases': '{n} Plus cases: {list}',
  // case library
  'w15.cases.new': 'New',
};

const tr = {
  'w15.star.today': 'Bugün',
  'w15.star.day': '{d}. gün',
  'w15.star.work': 'Mesai',
  'w15.star.explain': 'Suçlamanı o saatten önce yap (sağ üstteki tokmak). Sonra da çözersin ama bu yıldız gider.',
  'w15.star.explainWork': 'Suçlamanı bu kadar mesai içinde yap (sağ üstteki tokmak). Sonra da çözersin ama bu yıldız gider.',
  'w15.star.gotIt': 'Anladım',
  'w15.star.gotItA11y': 'Saat yıldızı açıklamasını gizler',
  'w15.star.title': 'Saat yıldızı',
  'w15.premium.cases': '{n} Plus dosyası: {list}',
  'w15.cases.new': 'Yeni',
};

export const strings = { en, tr };
export default strings;
