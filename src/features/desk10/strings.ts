// Wave 10, stream U2: UI strings for the desk chrome and the payoff moments. A new file (stream C edits the existing
// strings files this wave); merged like every feature's strings.ts. Flat keys under "w10.".

const en = {
  // strip: the Clock star chip
  'w10.star.a11y': 'Clock star deadline',
  // coach tip
  'w10.coach.hide': 'Hides this tip',
  // finds flying into the notebook
  'w10.find.one': 'Into the notebook',
  'w10.find.many': '{n} into the notebook',
  'w10.find.first': '+1 find',
  // interview breakthrough
  'w10.cracked': 'Cracked',
  'w10.presented': 'Presented',
  // night fork as its own step
  'w10.fork.decide': 'Decide tonight’s move',
  'w10.fork.letTeam': 'Let the morning team handle it',
  'w10.fork.report': 'The day’s report',
  // finale
  'w10.lineup.hint': 'Tap a face to charge them.',
  'w10.verdict.rank': '{n}★ to {rank}',
  'w10.verdict.rankTop': 'Rank: {rank}',
  'w10.verdict.details': 'Why these stars',
  'w10.verdict.hide': 'Hide',
  // map
  'w10.map.unexamined': '{n} unexamined',
  'w10.map.done': 'Examined',
  // notebook
};

const tr = {
  'w10.star.a11y': 'Saat yıldızının son saati',
  'w10.coach.hide': 'Bu ipucunu gizler',
  'w10.find.one': 'Deftere girdi',
  'w10.find.many': 'Deftere {n} not girdi',
  'w10.find.first': '+1 bulgu',
  'w10.cracked': 'Çatladı',
  'w10.presented': 'Gösterilen',
  'w10.fork.decide': 'Bu gece ne yapacağına karar ver',
  'w10.fork.letTeam': 'Sabah ekibi halletsin',
  'w10.fork.report': 'Günün raporu',
  'w10.lineup.hint': 'Suçlayacağın kişinin yüzüne dokun.',
  'w10.verdict.rank': '{rank} rütbesine {n}★',
  'w10.verdict.rankTop': 'Rütbe: {rank}',
  'w10.verdict.details': 'Yıldızların gerekçesi',
  'w10.verdict.hide': 'Gizle',
  'w10.map.unexamined': '{n} yere bakılmadı',
  'w10.map.done': 'Hepsine bakıldı',
};

const de: typeof en = {
  'w10.star.a11y': 'Frist für den Zeitstern',
  'w10.coach.hide': 'Blendet diesen Tipp aus',
  'w10.find.one': 'Ins Notizbuch',
  'w10.find.many': '{n} ins Notizbuch',
  'w10.find.first': '+1 Fund',
  'w10.cracked': 'Geknackt',
  'w10.presented': 'Vorgelegt',
  'w10.fork.decide': 'Zug für heute Nacht wählen',
  'w10.fork.letTeam': 'Das macht die Frühschicht',
  'w10.fork.report': 'Der Tagesbericht',
  'w10.lineup.hint': 'Tippen Sie auf ein Gesicht, um Anklage zu erheben.',
  'w10.verdict.rank': '{n}★ bis {rank}',
  'w10.verdict.rankTop': 'Dienstgrad: {rank}',
  'w10.verdict.details': 'Warum diese Sterne',
  'w10.verdict.hide': 'Ausblenden',
  'w10.map.unexamined': '{n} nicht untersucht',
  'w10.map.done': 'Untersucht',
};

export const strings = { en, tr, de };
export default strings;
