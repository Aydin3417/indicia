// W33-L: German as the third language. The case-content fallback: a case whose German is not written yet is played in
// English as a whole (server/engine/i18n.ts caseLocale), and the case file says so. Only a German reader ever sees
// these keys; EN and TR exist for parity (a future fourth language reuses them).
const en = {
  'w33.englishOnly': 'File in English only',
  'w33.englishOnlyNote': 'This case has not been translated yet. You play it in English; the menus stay in your language.',
};

const tr: typeof en = {
  'w33.englishOnly': 'Dosya yalnızca İngilizce',
  'w33.englishOnlyNote': 'Bu dava henüz çevrilmedi. İngilizce oynarsın; menüler senin dilinde kalır.',
};

const de: typeof en = {
  'w33.englishOnly': 'Akte nur auf Englisch',
  'w33.englishOnlyNote': 'Dieser Fall ist noch nicht übersetzt. Sie spielen ihn auf Englisch; die Menüs bleiben deutsch.',
};

export const strings = { en, tr, de };
export default strings;
