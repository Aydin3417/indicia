// Wave 10 (U1): strings for the new shell pieces (title screen, staged briefing, HQ desk, paywall, assist level).
// Kept in their own file so the shared dictionaries (en.ts / tr.ts, owned by the content stream) are not touched.
// `useShellT` reads this table in the current UI language and falls back to the shared `t` for every other key,
// so a screen can use one translate function for both. Turkish is written in Turkish, not translated from English.
import { useCallback } from 'react';
import { translate, useI18n, type Locale, type Translate, type Vars } from './index';

type Table = Record<string, string>;

const en: Table = {
  // title screen (cold open)
  'shell.title.hook': 'Everyone lies. Evidence doesn’t.',
  'shell.title.begin': 'Begin',
  'shell.title.tap': 'Tap anywhere to begin',
  'shell.title.preparing': 'Opening the file…',

  // staged briefing
  'shell.briefing.orders': 'Your orders',
  'shell.briefing.shift_one': 'One shift · {start}–{end}',
  'shell.briefing.shift': '{n} days · {start}–{end} each',
  'shell.briefing.more': 'Read the full report',
  'shell.briefing.less': 'Hide the full report',

  // headquarters
  'shell.hq.friendsNote': 'Have a room code from a friend? Join their desk.',

  // case detail
  'shell.case.suspects': 'Suspects',

  // paywall
  'shell.premium.title': 'More cases on your desk.',
  'shell.premium.sub': 'Every Plus case file as it is released.',
  'shell.premium.perMonth': '≈ {price} a month',
  'shell.premium.included': 'What you get',
  'shell.premium.close': 'Close',
  'shell.premium.plusStamp': 'PLUS',

  // settings
  'shell.settings.assist': 'Assist level',
  'shell.settings.assist.guided': 'Guided',
  'shell.settings.assist.detective': 'Detective',
  'shell.settings.assist.guidedNote': 'A faint glow when you are stuck, and the game points at what is new.',
  'shell.settings.assist.detectiveNote': 'No glow, no nudges. You find it or you don’t.',
  'shell.settings.delete': 'Delete my account and data',
  'shell.settings.delete.confirm': 'Tap again to delete for good',
  'shell.settings.delete.note': 'Erases your cases, progress and profile from our servers. Shared rooms carry on without you.',
  'shell.settings.delete.confirmNote': 'This cannot be undone. A subscription is managed in your store account and is not cancelled here.',
  'shell.settings.delete.failed': 'Could not delete right now. Check your connection and try again.',

  // wave 13: the "next cold case is ready" local reminder (src/notify)
  'shell.notify.channel': 'Daily cold case',
  'shell.notify.ask.title': 'Want a note on your desk?',
  'shell.notify.ask.text': 'A new cold case opens every day. We can leave you one reminder the next morning at 9. Nothing else, and you can turn it off in Settings.',
  'shell.notify.ask.yes': 'Remind me',
  'shell.notify.ask.no': 'Not now',
  'shell.notify.on': 'Done. See you at 9.',
  'shell.notify.denied': 'No reminders, then.',
  'shell.notify.deniedText': 'If you change your mind, it’s in Settings.',
  'shell.settings.notify': 'Notifications',
  'shell.settings.notify.daily': 'Daily case reminder',
  'shell.settings.notify.dailyNote': 'One reminder at 9 the morning after you close a cold case. Never more than one.',
  'shell.settings.notify.blocked': 'Notifications for Indicia are off in your phone’s settings.',
  'shell.settings.notify.openSettings': 'Open phone settings',
  // ── W27-A (paper kit, shell screens)
  'shell.error.card': "Records office · index card",
  'shell.error.stamp': "NOT ON FILE",
  'shell.title.slip': "Duty slip · night desk",
  'shell.title.slipSub': "Report to the Serious Crime Desk",
  'shell.hq.onDuty': "On duty tonight",
  'shell.hq.roster': "Duty roster",
  'shell.hq.rosterLine': "Closed {closed} · Correct {correct} · Stars {stars}",
  'shell.hq.noRoom': "No open room with that code.",
  'shell.cases.meta': "{difficulty} · {from}–{to} min",
  'shell.case.form': "Case summary · form CID-4",
  'shell.daily.tries': "Tries",
  'shell.daily.calendar': "This week on the desk",
  'shell.dossier.photo': "Rank",
  'shell.settings.form': "Desk requisition · form R-7",
  'shell.premium.coupon': "Subscription coupon",
  'shell.title.stamp': "Night",
  'shell.briefing.received': "Received · {time}",
};

const tr: Table = {
  'shell.title.hook': 'Herkes yalan söyler. Kanıt söylemez.',
  'shell.title.begin': 'Başla',
  'shell.title.tap': 'Başlamak için ekrana dokun',
  'shell.title.preparing': 'Dosya açılıyor…',

  'shell.briefing.orders': 'Görevin',
  'shell.briefing.shift_one': 'Tek vardiya · {start}–{end}',
  'shell.briefing.shift': '{n} gün · her gün {start}–{end}',
  'shell.briefing.more': 'Raporun tamamını oku',
  'shell.briefing.less': 'Raporu kapat',

  'shell.hq.friendsNote': 'Bir arkadaşından oda kodu mu aldın? Onun masasına geç.',

  'shell.case.suspects': 'Şüpheliler',

  'shell.premium.title': 'Masana yeni dosyalar.',
  'shell.premium.sub': 'Yayımlanan her Plus dosyası senin.',
  'shell.premium.perMonth': 'aylık ≈ {price}',
  'shell.premium.included': 'Neler var',
  'shell.premium.close': 'Kapat',
  'shell.premium.plusStamp': 'PLUS',

  'shell.settings.assist': 'Yardım düzeyi',
  'shell.settings.assist.guided': 'Rehberli',
  'shell.settings.assist.detective': 'Komiser',
  'shell.settings.assist.guidedNote': 'Takıldığında hafif bir parıltı çıkar, oyun yeni olanı gösterir.',
  'shell.settings.assist.detectiveNote': 'Parıltı yok, dürtme yok. Ya bulursun ya bulamazsın.',
  'shell.settings.delete': 'Hesabımı ve verilerimi sil',
  'shell.settings.delete.confirm': 'Kalıcı olarak silmek için tekrar dokun',
  'shell.settings.delete.note': 'Dosyaların, ilerlemen ve profilin sunucularımızdan silinir. Ortak odalar sensiz devam eder.',
  'shell.settings.delete.confirmNote': 'Bu işlem geri alınamaz. Aboneliğin mağaza hesabından yönetilir, burada iptal edilmez.',
  'shell.settings.delete.failed': 'Şu an silinemedi. Bağlantını kontrol edip tekrar dene.',

  'shell.notify.channel': 'Günlük soğuk dosya',
  'shell.notify.ask.title': 'Masana not bırakalım mı?',
  'shell.notify.ask.text': 'Her gün yeni bir soğuk dosya açılıyor. İstersen ertesi sabah 9’da tek bir hatırlatma bırakırız. Başka bir şey göndermeyiz, Ayarlar’dan da kapatabilirsin.',
  'shell.notify.ask.yes': 'Hatırlat',
  'shell.notify.ask.no': 'Şimdi değil',
  'shell.notify.on': 'Tamam. Sabah 9’da görüşürüz.',
  'shell.notify.denied': 'Peki, hatırlatma yok.',
  'shell.notify.deniedText': 'Fikrin değişirse Ayarlar’da.',
  'shell.settings.notify': 'Bildirimler',
  'shell.settings.notify.daily': 'Günlük dosya hatırlatması',
  'shell.settings.notify.dailyNote': 'Bir soğuk dosyayı kapattığın günün ertesi sabahı, saat 9’da tek bir hatırlatma. Fazlası yok.',
  'shell.settings.notify.blocked': 'Indicia’nın bildirimleri telefon ayarlarında kapalı.',
  'shell.settings.notify.openSettings': 'Telefon ayarlarını aç',
  // ── W27-A (paper kit, shell screens)
  'shell.error.card': "Arşiv · fiş kartı",
  'shell.error.stamp': "KAYITTA YOK",
  'shell.title.slip': "Nöbet fişi · nöbet masası",
  'shell.title.slipSub': "Ağır Suçlar Bürosu’nda nöbete başla",
  'shell.hq.onDuty': "Bu gece nöbette",
  'shell.hq.roster': "Nöbet çizelgesi",
  'shell.hq.rosterLine': "Kapanan {closed} · İsabet {correct} · Yıldız {stars}",
  'shell.hq.noRoom': "Bu kodla açık bir oda yok.",
  'shell.cases.meta': "{difficulty} · {from}–{to} dk",
  'shell.case.form': "Dosya özeti · CID-4 formu",
  'shell.daily.tries': "Hak",
  'shell.daily.calendar': "Bu hafta masada",
  'shell.dossier.photo': "Rütbe",
  'shell.settings.form': "Masa talep formu · R-7",
  'shell.premium.coupon': "Abonelik kuponu",
  'shell.title.stamp': "Gece",
  'shell.briefing.received': "Teslim alındı · {time}",
};

// German (W33): Sie-form, glossary in docs/VOICE_GUIDE.md §8.
const de: Table = {
  'shell.title.hook': 'Jeder lügt. Beweise nicht.',
  'shell.title.begin': 'Beginnen',
  'shell.title.tap': 'Zum Beginnen irgendwo tippen',
  'shell.title.preparing': 'Akte wird geöffnet…',

  'shell.briefing.orders': 'Ihr Auftrag',
  'shell.briefing.shift_one': 'Eine Schicht · {start}–{end}',
  'shell.briefing.shift': '{n} Tage · je {start}–{end}',
  'shell.briefing.more': 'Ganzen Bericht lesen',
  'shell.briefing.less': 'Bericht zuklappen',

  'shell.hq.friendsNote': 'Raumcode von einem Freund? Steigen Sie an seinem Tisch ein.',

  'shell.case.suspects': 'Verdächtige',

  'shell.premium.title': 'Mehr Fälle auf Ihrem Tisch.',
  'shell.premium.sub': 'Jede Plus-Akte, sobald sie erscheint.',
  'shell.premium.perMonth': '≈ {price} im Monat',
  'shell.premium.included': 'Was Sie bekommen',
  'shell.premium.close': 'Schließen',
  'shell.premium.plusStamp': 'PLUS',

  'shell.settings.assist': 'Hilfestufe',
  'shell.settings.assist.guided': 'Geführt',
  'shell.settings.assist.detective': 'Kommissar',
  'shell.settings.assist.guidedNote': 'Ein schwacher Schimmer, wenn Sie feststecken, und das Spiel zeigt, was neu ist.',
  'shell.settings.assist.detectiveNote': 'Kein Schimmer, keine Winke. Sie finden es – oder nicht.',
  'shell.settings.delete': 'Mein Konto und meine Daten löschen',
  'shell.settings.delete.confirm': 'Zum endgültigen Löschen erneut tippen',
  'shell.settings.delete.note': 'Löscht Ihre Fälle, Ihren Fortschritt und Ihr Profil von unseren Servern. Gemeinsame Räume laufen ohne Sie weiter.',
  'shell.settings.delete.confirmNote': 'Das lässt sich nicht rückgängig machen. Ein Abo wird in Ihrem Store-Konto verwaltet und hier nicht gekündigt.',
  'shell.settings.delete.failed': 'Löschen gerade nicht möglich. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.',

  'shell.notify.channel': 'Täglicher Altfall',
  'shell.notify.ask.title': 'Eine Notiz auf Ihren Tisch?',
  'shell.notify.ask.text': 'Jeden Tag öffnet sich ein neuer Altfall. Wir können Ihnen am nächsten Morgen um 9 Uhr eine Erinnerung hinlegen. Sonst nichts, und Sie können sie in den Einstellungen abschalten.',
  'shell.notify.ask.yes': 'Erinnern',
  'shell.notify.ask.no': 'Nicht jetzt',
  'shell.notify.on': 'Erledigt. Bis morgen um 9.',
  'shell.notify.denied': 'Dann keine Erinnerungen.',
  'shell.notify.deniedText': 'Falls Sie es sich anders überlegen: Es steht in den Einstellungen.',
  'shell.settings.notify': 'Mitteilungen',
  'shell.settings.notify.daily': 'Erinnerung an den Tagesfall',
  'shell.settings.notify.dailyNote': 'Eine Erinnerung um 9 Uhr am Morgen, nachdem Sie einen Altfall abgeschlossen haben. Nie mehr als eine.',
  'shell.settings.notify.blocked': 'Mitteilungen für Indicia sind in den Einstellungen Ihres Telefons ausgeschaltet.',
  'shell.settings.notify.openSettings': 'Telefoneinstellungen öffnen',
  // ── W27-A (paper kit, shell screens)
  'shell.error.card': 'Archiv · Karteikarte',
  'shell.error.stamp': 'NICHT IN DEN AKTEN',
  'shell.title.slip': 'Dienstzettel · Nachtdienst',
  'shell.title.slipSub': 'Melden bei der Kripo Hallstedt, Dezernat Kapitaldelikte',
  'shell.hq.onDuty': 'Heute Nacht im Dienst',
  'shell.hq.roster': 'Dienstplan',
  'shell.hq.rosterLine': 'Abgeschlossen {closed} · Richtig {correct} · Sterne {stars}',
  'shell.hq.noRoom': 'Kein offener Raum mit diesem Code.',
  'shell.cases.meta': '{difficulty} · {from}–{to} Min.',
  'shell.case.form': 'Akte · Formular CID-4',
  'shell.daily.tries': 'Versuche',
  'shell.daily.calendar': 'Diese Woche auf dem Tisch',
  'shell.dossier.photo': 'Dienstgrad',
  'shell.settings.form': 'Materialanforderung · Formular R-7',
  'shell.premium.coupon': 'Abo',
  'shell.title.stamp': 'Nacht',
  'shell.briefing.received': 'Eingegangen · {time}',
};

const tables: Record<Locale, Table> = { en, tr, de };

const fill = (s: string, vars?: Vars) =>
  vars ? s.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m)) : s;

/** Shell key in this language (singular `_one` when n === 1), else English, else the shared dictionaries. */
export function shellTranslate(locale: Locale, key: string, vars?: Vars): string {
  const table = tables[locale];
  if (vars?.n === 1) {
    const one = table[`${key}_one`] ?? (table[key] === undefined ? en[`${key}_one`] : undefined);
    if (one !== undefined) return fill(one, vars);
  }
  const s = table[key] ?? en[key];
  return s === undefined ? translate(locale, key, vars) : fill(s, vars);
}

/** One translate function for shell screens: shell keys from this file, everything else from the shared `t`. */
export function useShellT(): Translate {
  const locale = useI18n((s) => s.locale);
  const rev = useI18n((s) => s.rev);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useCallback((key: string, vars?: Vars) => shellTranslate(locale, key, vars), [locale, rev]);
}
