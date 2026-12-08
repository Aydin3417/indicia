// W30-G (gameplay feel): the few new words the W30 fixes draw. Merged like every feature's strings.ts.
// Flat keys under "w30.". Turkish written in Turkish; the player is "Komiser".

const en = {
  // the interview's empty room: the three moves, each under the label of the button that makes it
  'w30.iv.raise': 'They tell their version. Each claim lands underlined.',
  'w30.iv.press': 'Lean on an underlined claim to get more out of them.',
  'w30.iv.present': 'Put proof against a claim that does not hold.',
  // the present picker: a fact or exhibit already shown in this case
  'w30.iv.shown': 'Shown',
  'w30.iv.shownA11y': 'Already shown',

  // the verdict: commendations folded after the first few
  'w30.verdict.more': 'and {n} more',
  'w30.verdict.more1': 'and 1 more',

  // the charge sheet's caution as three typed lines instead of one paragraph
  'w30.charge.rightK': 'Right person',
  'w30.charge.right': 'The investigation ends. You face them with what is in your notebook.',
  'w30.charge.wrongK': 'Wrong person',
  'w30.charge.wrong': 'The prosecutor throws the charge out, and the Proof star with it. After the first night it costs time too.',
  'w30.charge.secondK': 'Second wrong name',
  'w30.charge.second': 'The case is closed.',

  // board and deduction timeline for a screen reader
  'w30.board.asList': 'List',
  'w30.board.asBoard': 'Board',
  'w30.board.list': 'Read the board as a list',
  'w30.board.listHint': 'Every card on the board and the strings between them, in order.',
  'w30.board.close': 'Back to the board',
  'w30.board.links': 'Strung to {names}',
  'w30.board.noLinks': 'No string yet',
  'w30.board.empty': 'Nothing pinned yet.',
  'w30.order.card': 'Card {n} of {max}: {text}',
  'w30.order.hint': 'Swipe up or down to move it earlier or later.',
  'w30.order.up': 'Move earlier',
  'w30.order.down': 'Move later',
  'w30.order.moved': 'Now card {n} of {max}',
};

const tr = {
  'w30.iv.raise': 'Kendi hikâyesini anlatır; her iddianın altı çizilir.',
  'w30.iv.press': 'Altı çizili bir iddiaya yüklen, ağzından fazlasını al.',
  'w30.iv.present': 'Tutmayan iddianın karşısına kanıtını koy.',
  'w30.iv.shown': 'Gösterildi',
  'w30.iv.shownA11y': 'Daha önce gösterildi',

  'w30.verdict.more': '{n} nişan daha',
  'w30.verdict.more1': 'Bir nişan daha',

  'w30.charge.rightK': 'Doğru kişi',
  'w30.charge.right': 'Soruşturma biter. Karşısına defterinde ne varsa onunla çıkarsın.',
  'w30.charge.wrongK': 'Yanlış kişi',
  'w30.charge.wrong': 'Savcı suçlamayı reddeder, Kanıt yıldızı da gider. İlk geceden sonra zaman da kaybettirir.',
  'w30.charge.secondK': 'İkinci yanlış isim',
  'w30.charge.second': 'Dosya kapanır.',

  'w30.board.asList': 'Liste',
  'w30.board.asBoard': 'Pano',
  'w30.board.list': 'Panoyu liste olarak oku',
  'w30.board.listHint': 'Panodaki her kart ve aralarındaki ipler, sırayla.',
  'w30.board.close': 'Panoya dön',
  'w30.board.links': 'İple bağlı: {names}',
  'w30.board.noLinks': 'Henüz ip yok',
  'w30.board.empty': 'Panoda henüz bir şey yok.',
  'w30.order.card': '{max} kartın {n}. kartı: {text}',
  'w30.order.hint': 'Öne ya da sona almak için yukarı veya aşağı kaydır.',
  'w30.order.up': 'Öne al',
  'w30.order.down': 'Sona al',
  'w30.order.moved': 'Şimdi {max} kartın {n}. kartı',
};

const de: typeof en = {
  'w30.iv.raise': 'Man erzählt Ihnen seine Version. Jede Behauptung erscheint unterstrichen.',
  'w30.iv.press': 'Haken Sie bei einer unterstrichenen Behauptung nach, um mehr herauszuholen.',
  'w30.iv.present': 'Halten Sie einer Behauptung, die nicht stimmt, einen Beweis entgegen.',
  'w30.iv.shown': 'Gezeigt',
  'w30.iv.shownA11y': 'Schon gezeigt',

  'w30.verdict.more': 'und {n} weitere',
  'w30.verdict.more1': 'und 1 weitere',

  'w30.charge.rightK': 'Richtige Person',
  'w30.charge.right': 'Die Ermittlung endet. Sie konfrontieren die Person mit dem, was in Ihrem Notizbuch steht.',
  'w30.charge.wrongK': 'Falsche Person',
  'w30.charge.wrong': 'Die Staatsanwaltschaft verwirft die Anklage, und mit ihr den Beweis-Stern. Nach der ersten Nacht kostet es auch Zeit.',
  'w30.charge.secondK': 'Zweiter falscher Name',
  'w30.charge.second': 'Der Fall wird geschlossen.',

  'w30.board.asList': 'Liste',
  'w30.board.asBoard': 'Pinnwand',
  'w30.board.list': 'Pinnwand als Liste lesen',
  'w30.board.listHint': 'Jede Karte an der Pinnwand und die Fäden dazwischen, der Reihe nach.',
  'w30.board.close': 'Zurück zur Pinnwand',
  'w30.board.links': 'Verbunden mit {names}',
  'w30.board.noLinks': 'Noch kein Faden',
  'w30.board.empty': 'Noch nichts angepinnt.',
  'w30.order.card': 'Karte {n} von {max}: {text}',
  'w30.order.hint': 'Nach oben oder unten wischen, um sie früher oder später einzuordnen.',
  'w30.order.up': 'Früher',
  'w30.order.down': 'Später',
  'w30.order.moved': 'Jetzt Karte {n} von {max}',
};

export const strings = { en, tr, de };
export default strings;
