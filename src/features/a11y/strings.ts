// W29-T: screen-reader words for controls that had none (hold-to-charge, the drawn paper kit). Merged into `t` like
// every feature's strings.ts. Turkish is written for Turkish players, not translated word for word.

const en = {
  'a11y.hold.hint': 'Press and hold to confirm. With a screen reader, double-tap.',
  'legal.title': 'Legal and support',
  'legal.privacy': 'Privacy Policy',
  'legal.terms': 'Terms of Use',
  'legal.support': 'Support',
  'legal.opensBrowser': 'Opens in your browser',
};

const tr: typeof en = {
  'a11y.hold.hint': 'Onaylamak için basılı tut. Ekran okuyucuyla iki kez dokun.',
  'legal.title': 'Yasal bilgiler ve destek',
  'legal.privacy': 'Gizlilik Politikası',
  'legal.terms': 'Kullanım Koşulları',
  'legal.support': 'Destek',
  'legal.opensBrowser': 'Tarayıcıda açılır',
};

const de: typeof en = {
  'a11y.hold.hint': 'Zum Bestätigen gedrückt halten. Mit Screenreader doppelt tippen.',
  'legal.title': 'Rechtliches und Support',
  'legal.privacy': 'Datenschutzerklärung',
  'legal.terms': 'Nutzungsbedingungen',
  'legal.support': 'Support',
  'legal.opensBrowser': 'Öffnet sich im Browser',
};

export const strings = { en, tr, de };
export default strings;
