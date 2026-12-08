// W27-B (the desk): labels the desk's physical props add — the street plan, the lab trays, the file cards, the time
// card, the telegrams and the sign-in sheet. Flat keys under "w27b.", merged into the shell dictionaries by
// src/i18n/features.ts. TR is written for a Turkish player ("Komiser"), not translated word for word.

const en = {
  'w27b.plan.title': 'Street plan',
  'w27b.plan.station': 'Station',
  'w27b.plan.a11y': 'Street plan of the case: {n} places. You are at {here}.',
  'w27b.plan.north': 'N',

  'w27b.sgt.says': 'The desk sergeant, over his cup:',
  'w27b.sgt.ask': 'Ask the sergeant',

  'w27b.lab.tray': 'Tray {n}',
  'w27b.lab.awaiting': 'awaiting sample',
  'w27b.lab.request': 'Lab request',
  'w27b.lab.send': 'Send',
  'w27b.lab.sendFree': 'free',
  'w27b.lab.result': 'Result',

  'w27b.wait.title': 'Let the clock run',

  'w27b.people.file': 'File',
  'w27b.people.roster': 'On duty',
  'w27b.people.tapHint': 'Tap a file to open it.',
  'w27b.people.patience': 'patience',

  'w27b.strip.lastHour': 'Last hour of the day',
  'w27b.punch.card': 'Time card',
  'w27b.punch.in': 'In',
  'w27b.punch.now': 'Now',
  'w27b.punch.out': 'Out',
  'w27b.punch.hold': 'Punch out',
  'w27b.punch.costs': 'What things cost',
  'w27b.punch.costsHide': 'Fold the price list away',

  'w27b.night.day': 'Day',

  'w27b.tg.head': 'Telegram',
  'w27b.tg.from': 'Night desk',
  'w27b.tg.stop': 'stop',
  'w27b.tg.authorised': 'Authorised',
  'w27b.tg.pick': 'Choose one of the two telegrams above.',

  'w27b.report.carbon': 'Carbon copy · day {d}',

  'w27b.room.sheet': 'Sign-in sheet',
  'w27b.room.line': 'Name',
  'w27b.room.role': 'Role',
  'w27b.room.present': 'present',
  'w27b.room.away': 'away',

  'w27b.close.tag': 'Exhibit {n}',
  // W41: confirms before time is spent, the night fork's Clock-star line, the star's first verdict
  'w41.chip.confirm': 'Tap again to start · {cost}',
  'w41.sgt.confirm': 'A hint takes {cost} of today. {left} left today.',
  'w41.sgt.yes': 'Ask him',
  'w41.sgt.no': 'Not now',
  'w41.fork.starts': 'Day starts {at}',
  'w41.fork.starDay': 'day {d}, {time}',
  'w41.fork.starLeft': '{left} left before ★ {when}',
  'w41.fork.starRisk': 'Clock star at risk: only {left} left before ★ {when}',
  'w41.fork.starLost': 'Costs the Clock star: ★ {when} would already be gone',
  'w41.fork.yields': 'Brings: {what}',
  'w41.star.newRule': 'New rule.',
  'w41.star.explainHere': 'Bring the charge here before then and the star is yours. Later still closes the case, only without this star.',
};

const tr: typeof en = {
  'w27b.plan.title': 'Sokak planı',
  'w27b.plan.station': 'Karakol',
  'w27b.plan.a11y': 'Dosyanın sokak planı: {n} yer. Şu an buradasın: {here}.',
  'w27b.plan.north': 'K',

  'w27b.sgt.says': 'Nöbetçi amir, çayını karıştırırken:',
  'w27b.sgt.ask': 'Nöbetçi amire sor',

  'w27b.lab.tray': '{n}. tepsi',
  'w27b.lab.awaiting': 'numune bekleniyor',
  'w27b.lab.request': 'Tahlil istemi',
  'w27b.lab.send': 'Gönder',
  'w27b.lab.sendFree': 'bedava',
  'w27b.lab.result': 'Sonuç',

  'w27b.wait.title': 'Saati ilerlet',

  'w27b.people.file': 'Dosya',
  'w27b.people.roster': 'Ulaşılabildiği saatler',
  'w27b.people.tapHint': 'Açmak için bir dosyaya dokun.',
  'w27b.people.patience': 'sabır',

  'w27b.strip.lastHour': 'Günün son saati',
  'w27b.punch.card': 'Mesai kartı',
  'w27b.punch.in': 'Giriş',
  'w27b.punch.now': 'Şimdi',
  'w27b.punch.out': 'Çıkış',
  'w27b.punch.hold': 'Kart bas',
  'w27b.punch.costs': 'Neyin ne kadar sürdüğü',
  'w27b.punch.costsHide': 'Fiyat listesini kapat',

  'w27b.night.day': 'Gün',

  'w27b.tg.head': 'Telgraf',
  'w27b.tg.from': 'Nöbet masası',
  'w27b.tg.stop': 'stop',
  'w27b.tg.authorised': 'Onaylandı',
  'w27b.tg.pick': 'Yukarıdaki iki telgraftan birini seç.',

  'w27b.report.carbon': 'Kopya nüsha · {d}. gün',

  'w27b.room.sheet': 'Yoklama listesi',
  'w27b.room.line': 'Ad',
  'w27b.room.role': 'Görev',
  'w27b.room.present': 'burada',
  'w27b.room.away': 'yok',

  'w27b.close.tag': '{n} numaralı kanıt',
  'w41.chip.confirm': 'Başlamak için bir daha dokun · {cost}',
  'w41.sgt.confirm': 'İpucu bugünden {cost} götürür. Bugün {left} kaldı.',
  'w41.sgt.yes': 'Sor',
  'w41.sgt.no': 'Vazgeç',
  'w41.fork.starts': 'Sabah {at}',
  'w41.fork.starDay': '{d}. gün {time}',
  'w41.fork.starLeft': '★ {when} için {left} kalır',
  'w41.fork.starRisk': 'Saat yıldızı tehlikede: ★ {when} için yalnızca {left} kalır',
  'w41.fork.starLost': 'Saat yıldızı gider: ★ {when} çoktan geçmiş olur',
  'w41.fork.yields': 'Getireceği: {what}',
  'w41.star.newRule': 'Yeni kural.',
  'w41.star.explainHere': 'Suçlamayı o saatten önce burada yaparsan yıldız senin. Sonra da çözersin ama bu yıldız gider.',
};

const de: typeof en = {
  'w27b.plan.title': 'Stadtplan',
  'w27b.plan.station': 'Wache',
  'w27b.plan.a11y': 'Stadtplan des Falls: {n} Orte. Sie sind hier: {here}.',
  'w27b.plan.north': 'N',

  'w27b.sgt.says': 'Der Wachhabende, über seiner Tasse:',
  'w27b.sgt.ask': 'Wachhabenden fragen',

  'w27b.lab.tray': 'Schale {n}',
  'w27b.lab.awaiting': 'wartet auf Probe',
  'w27b.lab.request': 'Laborauftrag',
  'w27b.lab.send': 'Senden',
  'w27b.lab.sendFree': 'gratis',
  'w27b.lab.result': 'Ergebnis',

  'w27b.wait.title': 'Die Uhr laufen lassen',

  'w27b.people.file': 'Akte',
  'w27b.people.roster': 'Erreichbar',
  'w27b.people.tapHint': 'Tippen Sie auf eine Akte, um sie zu öffnen.',
  'w27b.people.patience': 'Geduld',

  'w27b.strip.lastHour': 'Letzte Stunde des Tages',
  'w27b.punch.card': 'Stempelkarte',
  'w27b.punch.in': 'Kommen',
  'w27b.punch.now': 'Jetzt',
  'w27b.punch.out': 'Gehen',
  'w27b.punch.hold': 'Ausstempeln',
  'w27b.punch.costs': 'Was wie lange dauert',
  'w27b.punch.costsHide': 'Preisliste zuklappen',

  'w27b.night.day': 'Tag',

  'w27b.tg.head': 'Telegramm',
  'w27b.tg.from': 'Nachtdienst',
  'w27b.tg.stop': 'stop',
  'w27b.tg.authorised': 'Genehmigt',
  'w27b.tg.pick': 'Wählen Sie eines der beiden Telegramme oben.',

  'w27b.report.carbon': 'Durchschlag · Tag {d}',

  'w27b.room.sheet': 'Anwesenheitsliste',
  'w27b.room.line': 'Name',
  'w27b.room.role': 'Funktion',
  'w27b.room.present': 'anwesend',
  'w27b.room.away': 'abwesend',

  'w27b.close.tag': 'Beweisstück {n}',
  'w41.chip.confirm': 'Zum Beginnen noch einmal tippen · {cost}',
  'w41.sgt.confirm': 'Ein Hinweis kostet {cost} vom heutigen Tag. Heute bleiben {left}.',
  'w41.sgt.yes': 'Fragen',
  'w41.sgt.no': 'Lieber nicht',
  'w41.fork.starts': 'Beginn {at}',
  'w41.fork.starDay': 'Tag {d}, {time}',
  'w41.fork.starLeft': 'Bis ★ {when} bleiben {left}',
  'w41.fork.starRisk': 'Zeitstern in Gefahr: bis ★ {when} bleiben nur {left}',
  'w41.fork.starLost': 'Kostet den Zeitstern: ★ {when} wäre schon vorbei',
  'w41.fork.yields': 'Bringt: {what}',
  'w41.star.newRule': 'Neue Regel.',
  'w41.star.explainHere': 'Erheben Sie die Anklage vorher hier, dann gehört der Stern Ihnen. Lösen können Sie den Fall auch danach, nur ohne diesen Stern.',
};

export const strings = { en, tr, de };
export default strings;
