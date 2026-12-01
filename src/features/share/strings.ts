// Wave 19, stream S (share): words on the share cards and the share panel. Flat keys under "share.", merged like
// every feature's strings.ts, and read directly by the pure builders in text.ts (so node:test can cover them).
// Turkish written in Turkish. Nothing here may ever name a suspect, the culprit or the answer.

const en = {
  // panel
  'share.open': 'Share the verdict',
  'share.openDaily': 'Share as a picture',
  'share.title': 'Share',
  'share.hint': 'No names, no answer: only how you did. Friends get a link to the same case.',
  'share.hintDaily': 'No answer on the card: only your tries and your streak. The link opens today’s cold case.',
  'share.format.story': 'Story 9:16',
  'share.format.square': 'Square',
  'share.image': 'Share the picture',
  'share.image.web': 'Save the picture',
  'share.text': 'Copy the text',
  'share.text.native': 'Share as text',
  'share.close': 'Close',
  'share.saved': 'Picture saved',
  'share.copied': 'Copied',
  'share.failed': 'Could not share right now.',
  'share.preparing': 'Developing the print…',

  // card: verdict
  'share.card.closed': 'Case closed',
  'share.card.file': 'File',
  'share.card.day': 'Day {d} of {n}',
  'share.card.stars': '{n} of 3 stars',
  'share.card.rank': 'Rank',
  'share.card.days': 'Days',
  'share.card.clock': 'On the clock',
  'share.card.invite': 'Can you close it faster?',
  'share.card.inviteWrong': 'It beat me. Can you crack it?',
  'share.card.noSpoilers': 'No spoilers on this card',

  // one-liners (verdict). {who}: the culprit word for the case, never a name
  'share.line.confession': 'Got a confession on day {d}',
  'share.line.charged': 'Named the {who} on day {d}',
  'share.line.weak': 'Named the {who} on day {d}, the charge barely held',
  'share.line.wrongful': 'Charged the wrong person on day {d}',
  'share.who.murder': 'killer',
  'share.who.theft': 'thief',
  'share.who.arson': 'arsonist',

  // text share (verdict)
  'share.textVerdict': 'Indicia · {title}\n{line} · {stars}\n{invite} {link}',

  // card: daily
  'share.daily.eyebrow': 'Cold case',
  'share.daily.solved': 'Solved',
  'share.daily.failed': 'Unsolved',
  'share.daily.tries': 'Tries',
  'share.daily.proof': 'Proof',
  'share.daily.time': 'Time',
  'share.daily.streak': 'Streak',
  'share.daily.streakDays': '{n} days',
  'share.daily.streakDays_one': '{n} day',
  'share.daily.invite': 'One cold case a day. Three tries.',
  'share.daily.inviteSub': 'Same case for everyone. Try today’s:',
};

const tr: typeof en = {
  'share.open': 'Kararı paylaş',
  'share.openDaily': 'Resim olarak paylaş',
  'share.title': 'Paylaş',
  'share.hint': 'İsim yok, cevap yok: yalnızca nasıl çözdüğün. Arkadaşların aynı dosyanın bağlantısını alır.',
  'share.hintDaily': 'Kartta cevap yok: yalnızca denemelerin ve serin. Bağlantı bugünkü soğuk dosyayı açar.',
  'share.format.story': 'Hikâye 9:16',
  'share.format.square': 'Kare',
  'share.image': 'Resmi paylaş',
  'share.image.web': 'Resmi kaydet',
  'share.text': 'Metni kopyala',
  'share.text.native': 'Metin olarak paylaş',
  'share.close': 'Kapat',
  'share.saved': 'Resim kaydedildi',
  'share.copied': 'Kopyalandı',
  'share.failed': 'Şu an paylaşılamadı.',
  'share.preparing': 'Baskı hazırlanıyor…',

  'share.card.closed': 'Dosya kapandı',
  'share.card.file': 'Dosya',
  'share.card.day': '{n} günün {d}. günü',
  'share.card.stars': '3 yıldızdan {n}',
  'share.card.rank': 'Rütbe',
  'share.card.days': 'Gün',
  'share.card.clock': 'Harcanan süre',
  'share.card.invite': 'Sen daha hızlı kapatabilir misin?',
  'share.card.inviteWrong': 'Bu dosya beni yendi. Sen çözebilir misin?',
  'share.card.noSpoilers': 'Bu kartta sürpriz bozan yok',

  'share.line.confession': '{d}. günde itirafı aldım',
  'share.line.charged': '{d}. günde {who} buldum',
  'share.line.weak': '{d}. günde {who} buldum, suçlama zor tuttu',
  'share.line.wrongful': '{d}. günde yanlış kişiyi suçladım',
  'share.who.murder': 'katili',
  'share.who.theft': 'hırsızı',
  'share.who.arson': 'kundakçıyı',

  'share.textVerdict': 'Indicia · {title}\n{line} · {stars}\n{invite} {link}',

  'share.daily.eyebrow': 'Soğuk dosya',
  'share.daily.solved': 'Çözüldü',
  'share.daily.failed': 'Çözülemedi',
  'share.daily.tries': 'Deneme',
  'share.daily.proof': 'Kanıt',
  'share.daily.time': 'Süre',
  'share.daily.streak': 'Seri',
  'share.daily.streakDays': '{n} gün',
  'share.daily.streakDays_one': '{n} gün',
  'share.daily.invite': 'Her gün bir soğuk dosya. Üç deneme.',
  'share.daily.inviteSub': 'Herkese aynı dosya. Bugünkünü dene:',
};

export const strings = { en, tr };
export default strings;
