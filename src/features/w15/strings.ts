// Wave 15, stream U: UI strings for the PLAYTEST_V7 polish pass (Clock star chip, paywall shelf, "new" badge).
// Merged like every feature's strings.ts. Flat keys under "w15.". Turkish written in Turkish.

const en = {
  // the Clock star chip: a caption over the time
  'w15.star.today': 'Today',
  'w15.star.day': 'Day {d}',
  'w15.star.work': 'Work time',
  // what the Clock star needs, said once where the player first meets the chip, and on the day sheet
  'w15.star.explain': 'Make your accusation (the door, top right) before then. Later still closes the case, only without this star.',
  'w15.star.explainWork': 'Make your accusation (the door, top right) within that much work. Later still closes the case, only without this star.',
  'w15.star.gotIt': 'Got it',
  'w15.star.gotItA11y': 'Hides the Clock star explanation',
  // paywall: the Plus shelf, newest first
  'w15.premium.cases': '{n} Plus cases: {list}',
  // case library
  'w15.cases.new': 'New',
};

const tr = {
  'w15.star.today': 'Bugün',
  'w15.star.day': '{d}. gün',
  'w15.star.work': 'Mesai',
  'w15.star.explain': 'Suçlamanı o saatten önce yap (sağ üstteki kapı). Sonra da çözersin ama bu yıldız gider.',
  'w15.star.explainWork': 'Suçlamanı bu kadar mesai içinde yap (sağ üstteki kapı). Sonra da çözersin ama bu yıldız gider.',
  'w15.star.gotIt': 'Anladım',
  'w15.star.gotItA11y': 'Saat yıldızı açıklamasını gizler',
  'w15.premium.cases': '{n} Plus dosyası: {list}',
  'w15.cases.new': 'Yeni',
};

const de: typeof en = {
  'w15.star.today': 'Heute',
  'w15.star.day': 'Tag {d}',
  'w15.star.work': 'Arbeitszeit',
  'w15.star.explain': 'Erheben Sie die Anklage vorher (die Tür oben rechts). Lösen können Sie den Fall auch danach, nur ohne diesen Stern.',
  'w15.star.explainWork': 'Erheben Sie die Anklage innerhalb dieser Arbeitszeit (die Tür oben rechts). Lösen können Sie den Fall auch danach, nur ohne diesen Stern.',
  'w15.star.gotIt': 'Verstanden',
  'w15.star.gotItA11y': 'Blendet die Erklärung zum Zeitstern aus',
  'w15.premium.cases': '{n} Plus-Fälle: {list}',
  'w15.cases.new': 'Neu',
};

export const strings = { en, tr, de };
export default strings;
