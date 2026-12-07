// W24-P: strings for the feel pass (docs/handoff/W24-P.md). Flat keys under "w24p.", merged like every feature's
// strings.ts. Turkish is written in Turkish, not translated from the English.

const en = {
  // a document line just taken into the notebook: the stamp that lands where the finger was
  'w24p.doc.noted': 'Noted',
};

const tr: Record<keyof typeof en, string> = {
  'w24p.doc.noted': 'Not alındı',
};

const de: Record<keyof typeof en, string> = {
  'w24p.doc.noted': 'Notiert',
};

export const strings = { en, tr, de };
export default strings;
