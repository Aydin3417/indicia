// Wave 18, stream J (game feel): the few words the feedback layer draws. Merged like every feature's strings.ts.
// Flat keys under "w18.". Turkish written in Turkish.

const en = {
  // the brass stamp beside the rank when the verdict moves the detective up a rank
  'w18.rank.promoted': 'Promoted',
};

const tr = {
  'w18.rank.promoted': 'Terfi',
};

const de: typeof en = {
  'w18.rank.promoted': 'Befördert',
};

export const strings = { en, tr, de };
export default strings;
