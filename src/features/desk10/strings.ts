// Wave 10, stream U2: UI strings for the desk chrome and the payoff moments. A new file (stream C edits the existing
// strings files this wave); merged like every feature's strings.ts. Flat keys under "w10.".

const en = {
  // strip: the Clock star chip
  'w10.star.chipDay': 'D{d} {time}',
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
  'w10.fork.step': 'Before the morning',
  'w10.fork.decide': 'Decide tonight’s move',
  'w10.fork.letTeam': 'Let the morning team handle it',
  'w10.fork.report': 'The day’s report',
  // finale
  'w10.lineup.hint': 'Tap a face to charge them.',
  'w10.round.held': 'Held',
  'w10.round.slipped': 'Slipped',
  'w10.verdict.rank': '{n}★ to {rank}',
  'w10.verdict.rank_one': '1★ to {rank}',
  'w10.verdict.rankTop': 'Rank: {rank}',
  'w10.verdict.details': 'Why these stars',
  'w10.verdict.hide': 'Hide',
  // map
  'w10.map.unexamined': '{n} unexamined',
  'w10.map.unexamined_one': '1 unexamined',
  'w10.map.done': 'Examined',
  // notebook
  'w10.nb.open': 'Open',
};

const tr = {
  'w10.star.chipDay': 'G{d} {time}',
  'w10.star.a11y': 'Saat yıldızının son saati',
  'w10.coach.hide': 'Bu ipucunu gizler',
  'w10.find.one': 'Deftere girdi',
  'w10.find.many': 'Deftere {n} not girdi',
  'w10.find.first': '+1 bulgu',
  'w10.cracked': 'Çatladı',
  'w10.presented': 'Gösterilen',
  'w10.fork.step': 'Sabah olmadan',
  'w10.fork.decide': 'Bu gece ne yapacağına karar ver',
  'w10.fork.letTeam': 'Sabah ekibi halletsin',
  'w10.fork.report': 'Günün raporu',
  'w10.lineup.hint': 'Suçlayacağın kişinin yüzüne dokun.',
  'w10.round.held': 'Tuttu',
  'w10.round.slipped': 'Kaçtı',
  'w10.verdict.rank': '{rank} rütbesine {n}★',
  'w10.verdict.rankTop': 'Rütbe: {rank}',
  'w10.verdict.details': 'Yıldızların gerekçesi',
  'w10.verdict.hide': 'Gizle',
  'w10.map.unexamined': '{n} yere bakılmadı',
  'w10.map.done': 'Hepsine bakıldı',
  'w10.nb.open': 'Aç',
};

export const strings = { en, tr };
export default strings;
