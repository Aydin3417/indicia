// W32-S: "Keep your file" — sealing the guest file with Sign in with Apple / Google, the choice between two files, sign
// out. Flat keys under "w32s.", merged like every feature's strings.ts. The player is "Detective" in English and
// "Komiser" in Turkish. Turkish is written in Turkish, not translated from the English.

const en = {
  // the sealed personnel card (Settings and the dossier)
  'w32s.card.eyebrow': 'Your file',
  'w32s.card.form': 'Personnel record · sealing',
  'w32s.card.title.guest': 'Keep your file',
  'w32s.card.body.guest': 'Right now your file lives only on this phone. Seal it with your Apple ID or Google account and your cases, rank and cold-case streak follow you to a new phone or a reinstall. No password, and nothing is posted anywhere.',
  'w32s.card.stamp.guest': 'Unsealed',
  'w32s.card.stamp.kept': 'Sealed',
  'w32s.card.title.kept': 'File sealed',
  'w32s.card.body.kept': 'Kept under your {provider}. Sign in with it on any phone and this file opens there.',
  'w32s.provider.apple': 'Apple ID',
  'w32s.provider.google': 'Google account',
  'w32s.google.button': 'Continue with Google',
  'w32s.web.note': 'Sealing your file works in the iPhone and Android app. In a browser, your file stays in that browser.',
  'w32s.unavailable.note': 'Sealing is not open in this build yet. Your file is safe on this phone.',
  'w32s.busy': 'Checking with the records office…',

  // results
  'w32s.linked': 'File sealed. It will follow you to any phone.',
  'w32s.fail.network': 'Could not reach the records office. Check your connection and try again.',
  'w32s.fail.not_configured': 'Sealing is not open yet. Your file is safe on this phone.',
  'w32s.fail.unknown': 'The seal did not take. Your file is unchanged; try again.',
  'w32s.opened': 'Sealed file opened.',
  'w32s.opened.moved': 'Sealed file opened. {n} files from this phone were added to it.',
  'w32s.opened.moved_one': 'Sealed file opened. One file from this phone was added to it.',
  'w32s.kept': 'You kept this phone\'s file. It is not sealed.',

  // a kept file this phone lost its sign-in to
  'w32s.lost.title': 'Your sealed file is waiting',
  'w32s.lost.body': 'This phone lost its sign-in. Sign in again with your {provider} to open your file.',

  // two files, one detective (the identity is already another file's)
  'w32s.choice.eyebrow': 'Two files, one detective',
  'w32s.choice.title': 'Your {provider} already holds a file',
  'w32s.choice.body': 'Choose which file to work from on this phone. Nothing is thrown away without your say.',
  'w32s.choice.saved': 'Sealed file',
  'w32s.choice.here': 'On this phone',
  'w32s.choice.line': 'Cases closed: {closed} · stars: {stars}',
  'w32s.choice.open': 'Open the sealed file',
  'w32s.choice.openNote': 'This phone\'s work goes into it: closed cases and cold-case days. If both files have the same case open, the sealed file\'s copy stays.',
  'w32s.choice.keep': 'Keep this phone\'s file',
  'w32s.choice.keepNote': 'Nothing changes here. The sealed file stays under your {provider}, untouched, and this one stays unsealed.',

  // sign out
  'w32s.signout': 'Sign out on this phone',
  'w32s.signout.warn': 'This phone will open a blank file. Your sealed file stays safe: sign in with your {provider} to open it again.',
  'w32s.signout.confirm': 'Sign out and start a blank file',
  'w32s.signout.cancel': 'Stay signed in',

  // the one gentle prompt, after the first real case closes
  'w32s.prompt.eyebrow': 'From the records office',
  'w32s.prompt.text': 'First real case closed, Detective. Want this file sealed, so it follows you if you change phones? One tap, no password.',
  'w32s.prompt.no': 'No thanks',
  'w32s.prompt.later': 'You can always do it from Settings or your dossier.',

  // deleting a file sealed with Apple
  'w32s.delete.apple': 'Apple will ask you once more, so that it forgets Indicia too.',
};

const tr: Record<keyof typeof en, string> = {
  'w32s.card.eyebrow': 'Dosyan',
  'w32s.card.form': 'Personel sicili · mühürleme',
  'w32s.card.title.guest': 'Dosyanı mühürle',
  'w32s.card.body.guest': 'Dosyan şu an yalnızca bu telefonda duruyor. Apple kimliğinle ya da Google hesabınla mühürle; dosyaların, rütben ve soğuk dosya serin yeni telefona da, uygulamayı silip yeniden yüklediğinde de seninle gelsin. Şifre yok, hiçbir yerde bir şey paylaşılmaz.',
  'w32s.card.stamp.guest': 'Mühürsüz',
  'w32s.card.stamp.kept': 'Mühürlü',
  'w32s.card.title.kept': 'Dosya mühürlü',
  'w32s.card.body.kept': 'Dosyan {provider} hesabınla mühürlü. Hangi telefonda giriş yaparsan dosyan orada açılır.',
  'w32s.provider.apple': 'Apple',
  'w32s.provider.google': 'Google',
  'w32s.google.button': 'Google ile devam et',
  'w32s.web.note': 'Dosyanı mühürlemek iPhone ve Android uygulamasında çalışır. Tarayıcıda dosyan o tarayıcıda kalır.',
  'w32s.unavailable.note': 'Mühürleme bu sürümde henüz açık değil. Dosyan bu telefonda güvende.',
  'w32s.busy': 'Kayıt bürosuna soruluyor…',

  'w32s.linked': 'Dosya mühürlendi. Artık hangi telefona geçersen seninle gelir.',
  'w32s.fail.network': 'Kayıt bürosuna ulaşılamadı. Bağlantını kontrol edip yeniden dene.',
  'w32s.fail.not_configured': 'Mühürleme henüz açık değil. Dosyan bu telefonda güvende.',
  'w32s.fail.unknown': 'Mühür tutmadı. Dosyanda bir şey değişmedi, yeniden dene.',
  'w32s.opened': 'Mühürlü dosya açıldı.',
  'w32s.opened.moved': 'Mühürlü dosya açıldı. Bu telefondan {n} dosya ona eklendi.',
  'w32s.opened.moved_one': 'Mühürlü dosya açıldı. Bu telefondan bir dosya ona eklendi.',
  'w32s.kept': 'Bu telefondaki dosyayla devam ediyorsun. Dosya mühürsüz.',

  'w32s.lost.title': 'Mühürlü dosyan seni bekliyor',
  'w32s.lost.body': 'Bu telefonun oturumu düştü. Dosyanı açmak için {provider} hesabınla yeniden giriş yap.',

  'w32s.choice.eyebrow': 'İki dosya, tek komiser',
  'w32s.choice.title': 'Bu {provider} hesabında mühürlü bir dosyan zaten var',
  'w32s.choice.body': 'Bu telefonda hangi dosyayla devam edeceğini seç. Sen demeden hiçbir şey çöpe gitmez.',
  'w32s.choice.saved': 'Mühürlü dosya',
  'w32s.choice.here': 'Bu telefondaki',
  'w32s.choice.line': 'Kapanan dosya: {closed} · yıldız: {stars}',
  'w32s.choice.open': 'Mühürlü dosyayı aç',
  'w32s.choice.openNote': 'Bu telefondaki çalışmaların ona eklenir: kapanan dosyalar ve soğuk dosya günlerin. Aynı dava iki dosyada da açıksa mühürlüdeki kalır.',
  'w32s.choice.keep': 'Bu telefondakiyle devam et',
  'w32s.choice.keepNote': 'Burada hiçbir şey değişmez. Mühürlü dosya {provider} hesabında olduğu gibi kalır, bu dosya da mühürsüz kalır.',

  'w32s.signout': 'Bu telefonda oturumu kapat',
  'w32s.signout.warn': 'Bu telefonda boş bir dosya açılır. Mühürlü dosyan güvende kalır; yeniden açmak için {provider} hesabınla giriş yapman yeter.',
  'w32s.signout.confirm': 'Oturumu kapat, boş dosya aç',
  'w32s.signout.cancel': 'Vazgeç',

  'w32s.prompt.eyebrow': 'Kayıt bürosundan',
  'w32s.prompt.text': 'İlk gerçek dosyan kapandı, Komiser. Telefon değiştirirsen peşinden gelsin diye dosyanı mühürleyelim mi? Tek dokunuş, şifre yok.',
  'w32s.prompt.no': 'Gerek yok',
  'w32s.prompt.later': 'İstersen sonra Ayarlar’dan ya da sicil dosyandan yaparsın.',

  'w32s.delete.apple': 'Apple bir kez daha soracak; Indicia’yı o da unutsun diye.',
};

const de: Record<keyof typeof en, string> = {
  'w32s.card.eyebrow': 'Ihre Akte',
  'w32s.card.form': 'Personalakte · Versiegelung',
  'w32s.card.title.guest': 'Akte sichern',
  'w32s.card.body.guest': 'Ihre Akte liegt im Moment nur auf diesem Telefon. Versiegeln Sie sie mit Ihrer Apple-ID oder Ihrem Google-Konto, dann folgen Ihnen Fälle, Dienstgrad und Altfall-Serie auf ein neues Telefon oder nach einer Neuinstallation. Kein Passwort, und nirgends wird etwas veröffentlicht.',
  'w32s.card.stamp.guest': 'Unversiegelt',
  'w32s.card.stamp.kept': 'Versiegelt',
  'w32s.card.title.kept': 'Akte versiegelt',
  'w32s.card.body.kept': 'Verwahrt unter Ihrem {provider}. Melden Sie sich damit auf einem beliebigen Telefon an, und die Akte öffnet sich dort.',
  'w32s.provider.apple': 'Apple-ID',
  'w32s.provider.google': 'Google-Konto',
  'w32s.google.button': 'Weiter mit Google',
  'w32s.web.note': 'Versiegeln geht in der App für iPhone und Android. Im Browser bleibt Ihre Akte in diesem Browser.',
  'w32s.unavailable.note': 'Versiegeln ist in dieser Version noch nicht verfügbar. Ihre Akte ist auf diesem Telefon sicher.',
  'w32s.busy': 'Rückfrage bei der Registratur …',

  'w32s.linked': 'Akte versiegelt. Sie folgt Ihnen auf jedes Telefon.',
  'w32s.fail.network': 'Die Registratur ist nicht erreichbar. Prüfen Sie die Verbindung und versuchen Sie es erneut.',
  'w32s.fail.not_configured': 'Versiegeln ist noch nicht verfügbar. Ihre Akte ist auf diesem Telefon sicher.',
  'w32s.fail.unknown': 'Das Siegel hat nicht gehalten. An Ihrer Akte hat sich nichts geändert; versuchen Sie es erneut.',
  'w32s.opened': 'Versiegelte Akte geöffnet.',
  'w32s.opened.moved': 'Versiegelte Akte geöffnet. {n} Akten von diesem Telefon wurden ihr hinzugefügt.',
  'w32s.opened.moved_one': 'Versiegelte Akte geöffnet. Eine Akte von diesem Telefon wurde ihr hinzugefügt.',
  'w32s.kept': 'Sie arbeiten mit der Akte dieses Telefons weiter. Sie ist nicht versiegelt.',

  'w32s.lost.title': 'Ihre versiegelte Akte wartet',
  'w32s.lost.body': 'Dieses Telefon ist abgemeldet. Melden Sie sich erneut mit Ihrem {provider} an, um Ihre Akte zu öffnen.',

  'w32s.choice.eyebrow': 'Zwei Akten, ein Kommissar',
  'w32s.choice.title': 'Unter Ihrem {provider} liegt schon eine Akte',
  'w32s.choice.body': 'Wählen Sie, mit welcher Akte Sie auf diesem Telefon arbeiten. Ohne Ihr Wort wird nichts weggeworfen.',
  'w32s.choice.saved': 'Versiegelte Akte',
  'w32s.choice.here': 'Auf diesem Telefon',
  'w32s.choice.line': 'Gelöste Fälle: {closed} · Sterne: {stars}',
  'w32s.choice.open': 'Versiegelte Akte öffnen',
  'w32s.choice.openNote': 'Die Arbeit dieses Telefons wandert hinein: gelöste Fälle und Altfall-Tage. Ist derselbe Fall in beiden Akten offen, bleibt der Stand der versiegelten Akte.',
  'w32s.choice.keep': 'Diese Akte behalten',
  'w32s.choice.keepNote': 'Hier ändert sich nichts. Die versiegelte Akte bleibt unberührt unter Ihrem {provider}, und diese bleibt unversiegelt.',

  'w32s.signout': 'Auf diesem Telefon abmelden',
  'w32s.signout.warn': 'Dieses Telefon öffnet dann eine leere Akte. Ihre versiegelte Akte bleibt sicher: Melden Sie sich mit Ihrem {provider} an, um sie wieder zu öffnen.',
  'w32s.signout.confirm': 'Abmelden, leere Akte anlegen',
  'w32s.signout.cancel': 'Angemeldet bleiben',

  'w32s.prompt.eyebrow': 'Von der Registratur',
  'w32s.prompt.text': 'Der erste echte Fall ist gelöst. Sollen wir die Akte versiegeln, damit sie Ihnen bei einem Telefonwechsel folgt? Ein Tippen, kein Passwort.',
  'w32s.prompt.no': 'Nein danke',
  'w32s.prompt.later': 'Das geht jederzeit in den Einstellungen oder im Dossier.',

  'w32s.delete.apple': 'Apple fragt noch einmal nach, damit auch Apple Indicia vergisst.',
};

export const strings = { en, tr, de };
export default strings;
