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

  // card: verdict
  'share.card.closed': 'Case closed',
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

  'share.card.closed': 'Dosya kapandı',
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
  'share.daily.time': 'Süre',
  'share.daily.streak': 'Seri',
  'share.daily.streakDays': '{n} gün',
  'share.daily.streakDays_one': '{n} gün',
  'share.daily.invite': 'Her gün bir soğuk dosya. Üç deneme.',
  'share.daily.inviteSub': 'Herkese aynı dosya. Bugünkünü dene:',
};

const de: typeof en = {
  'share.open': 'Ergebnis teilen',
  'share.openDaily': 'Als Bild teilen',
  'share.title': 'Teilen',
  'share.hint': 'Keine Namen, keine Lösung: nur, wie Sie abgeschnitten haben. Freunde bekommen einen Link zum selben Fall.',
  'share.hintDaily': 'Keine Lösung auf der Karte: nur Ihre Versuche und Ihre Serie. Der Link öffnet den heutigen Altfall.',
  'share.format.story': 'Story 9:16',
  'share.format.square': 'Quadrat',
  'share.image': 'Bild teilen',
  'share.image.web': 'Bild speichern',
  'share.text': 'Text kopieren',
  'share.text.native': 'Als Text teilen',
  'share.close': 'Schließen',
  'share.saved': 'Bild gespeichert',
  'share.copied': 'Kopiert',
  'share.failed': 'Teilen geht gerade nicht.',

  'share.card.closed': 'Fall abgeschlossen',
  'share.card.stars': '{n} von 3 Sternen',
  'share.card.rank': 'Dienstgrad',
  'share.card.days': 'Tage',
  'share.card.clock': 'Auf der Uhr',
  'share.card.invite': 'Schaffen Sie es schneller?',
  'share.card.inviteWrong': 'Der hat mich geschlagen. Knacken Sie ihn?',
  'share.card.noSpoilers': 'Keine Spoiler auf dieser Karte',

  'share.line.confession': 'Am {d}. Tag ein Geständnis bekommen',
  'share.line.charged': 'Am {d}. Tag {who} aufgeklärt',
  'share.line.weak': 'Am {d}. Tag {who} aufgeklärt, die Anklage hielt knapp',
  'share.line.wrongful': 'Am {d}. Tag die falsche Person angeklagt',
  'share.who.murder': 'den Mord',
  'share.who.theft': 'den Diebstahl',
  'share.who.arson': 'die Brandstiftung',

  'share.textVerdict': 'Indicia · {title}\n{line} · {stars}\n{invite} {link}',

  'share.daily.eyebrow': 'Altfall',
  'share.daily.solved': 'Gelöst',
  'share.daily.failed': 'Ungelöst',
  'share.daily.tries': 'Versuche',
  'share.daily.time': 'Zeit',
  'share.daily.streak': 'Serie',
  'share.daily.streakDays': '{n} Tage',
  'share.daily.streakDays_one': '{n} Tag',
  'share.daily.invite': 'Ein Altfall am Tag. Drei Versuche.',
  'share.daily.inviteSub': 'Derselbe Fall für alle. Der von heute:',
};

export const strings = { en, tr, de };
export default strings;
