// UI strings of the night: the overnight decision card (wave 4 night forks) and the night plate. Flat keys under "night.".

const en = {
  'night.fork.eyebrow': 'Tonight’s call',
  'night.fork.decided': 'Decided',
  'night.fork.minutes': 'Costs {time} tomorrow morning',
  'night.fork.free': 'Costs no time',
  'night.fork.lab': 'Takes a lab slot: {name}, ready {at}',
  'night.fork.choose': 'Choose this',
  'night.fork.default': 'If you don’t choose, this one happens.',
  'night.fork.notChosen': 'Passed over',
  'night.fork.leadOnly': 'The lead investigator makes this call.',
  'night.fork.toastTitle': 'Decided overnight',
  'night.fork.waiting': 'A decision is waiting from last night',
  'night.fork.open': 'Decide',
};

const tr = {
  'night.fork.eyebrow': 'Bu gecenin kararı',
  'night.fork.decided': 'Karar verildi',
  'night.fork.minutes': 'Yarın sabahından {time} götürür',
  'night.fork.free': 'Zaman harcamaz',
  'night.fork.lab': 'Bir laboratuvar hattını tutar: {name}, sonuç {at}',
  'night.fork.choose': 'Bunu seç',
  'night.fork.default': 'Sen seçmezsen bu olur.',
  'night.fork.notChosen': 'Seçilmedi',
  'night.fork.leadOnly': 'Bu kararı Başkomiser verir.',
  'night.fork.toastTitle': 'Gece verilen karar',
  'night.fork.waiting': 'Dün geceden bekleyen bir karar var',
  'night.fork.open': 'Karar ver',
};

const de: typeof en = {
  'night.fork.eyebrow': 'Die Entscheidung heute Nacht',
  'night.fork.decided': 'Entschieden',
  'night.fork.minutes': 'Kostet morgen früh {time}',
  'night.fork.free': 'Kostet keine Zeit',
  'night.fork.lab': 'Belegt einen Laborplatz: {name}, fertig {at}',
  'night.fork.choose': 'Das hier',
  'night.fork.default': 'Wenn Sie nicht wählen, geschieht das.',
  'night.fork.notChosen': 'Verworfen',
  'night.fork.leadOnly': 'Das entscheidet die Ermittlungsleitung.',
  'night.fork.toastTitle': 'Über Nacht entschieden',
  'night.fork.waiting': 'Eine Entscheidung von letzter Nacht wartet',
  'night.fork.open': 'Entscheiden',
};

export const strings = { en, tr, de };
export default strings;
