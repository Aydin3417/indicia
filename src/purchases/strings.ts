// W29-M: every sentence of the purchase path (paywall, restore, offers, legal, account and privacy) in EN and TR.
// Pure tables (no React), so Node tests can render the wording; `usePurchaseT` (./usePurchaseT.ts) reads them in the UI
// language and falls back to the shell's translate for every other key. Turkish is written in Turkish.

type Table = Record<string, string>;

const en: Table = {
  // durations (`_one` is the English singular)
  'purchases.unit.day': '{n} days',
  'purchases.unit.day_one': '{n} day',
  'purchases.unit.week': '{n} weeks',
  'purchases.unit.week_one': '{n} week',
  'purchases.unit.month': '{n} months',
  'purchases.unit.month_one': '{n} month',
  'purchases.unit.year': '{n} years',
  'purchases.unit.year_one': '{n} year',
  // the full price that follows an offer
  'purchases.then.year': '{price} a year',
  'purchases.then.month': '{price} a month',
  // introductory offers
  'purchases.trial': '{duration} free, then {then}',
  'purchases.introEach.day': '{price} a day for the first {duration}, then {then}',
  'purchases.introEach.week': '{price} a week for the first {duration}, then {then}',
  'purchases.introEach.month': '{price} a month for the first {duration}, then {then}',
  'purchases.introEach.year': '{price} a year for the first {duration}, then {then}',
  'purchases.introOnce': '{price} for the first {duration}, then {then}',
  'purchases.cta.trial': 'Start the free trial',
  'purchases.cta.subscribe': 'Start Detective Plus',
  // what went wrong
  'purchases.fail.pending': 'Waiting for approval. Plus switches on by itself once the payment is approved — keep playing in the meantime.',
  'purchases.fail.network': 'Cannot reach the store. Check your connection and try again.',
  'purchases.fail.store': 'The store ran into a problem. Try again in a moment.',
  'purchases.fail.not_allowed': 'Purchases are turned off on this device, for example by Screen Time or family settings.',
  'purchases.fail.unavailable': 'Detective Plus is not on sale in this store right now.',
  'purchases.fail.already_owned': 'This store account already has Detective Plus. Tap Restore purchases to bring it here.',
  'purchases.fail.in_progress': 'A purchase is already under way. Give it a moment.',
  'purchases.fail.unknown': 'The purchase did not go through.',
  'purchases.unconfirmed': 'Payment received. Plus switches on as soon as the store confirms it, usually within a minute.',
  'purchases.restore.none': 'No Detective Plus subscription found on this store account.',
  'purchases.restore.failed': 'Could not restore purchases. Try again in a moment.',
  'purchases.plans.failed': 'Could not load the prices.',
  'purchases.plans.retry': 'Try again',
  // a subscription that ended while cases were open (the fair rule: started files stay open)
  'purchases.lapsed': 'Your Plus has ended. Cases you had already opened stay open until you close them; new Plus cases need Plus.',
  // Apple 3.1.2 / Play: always on the paywall
  'purchases.legal': 'Detective Plus is an auto-renewing subscription: {plans}. Payment is charged to your {store} account when you confirm the purchase. It renews at the same price unless you cancel at least 24 hours before the current period ends; the renewal is charged within the 24 hours before that. Manage or cancel it any time in your {store} account settings. If a free trial is offered, any unused part of it ends when you subscribe.',
  'purchases.legal.plan': '{title} ({price} / {period})',
  'purchases.store.ios': 'App Store',
  'purchases.store.android': 'Google Play',
  'purchases.store.other': 'App Store or Google Play',
  'purchases.link.terms': 'Terms of Use',
  'purchases.link.privacy': 'Privacy Policy',
  'purchases.manage': 'Manage subscription',
  'purchases.manageNote': 'Change or cancel it in your {store} account.',
  // account deletion with an active subscription
  'purchases.deleteNote': 'Deleting your data does not cancel Detective Plus: cancel it in your {store} account first, or it keeps renewing. If you come back later, Restore purchases brings an active subscription back.',
  // privacy (app/privacy.tsx, and docs/legal/privacy.en.md for the store listing)
  'privacy.title': 'Privacy',
  'privacy.open': 'Privacy and your data',
  'privacy.openNote': 'What we keep, who sees it, how to take it or erase it',
  'privacy.intro': 'Indicia needs no name, e-mail or password. Your device gets a random anonymous id the first time it opens the game, and everything below is kept under that id.',
  // W32-S: sealing the file (Sign in with Apple / Google), shown under the intro
  'privacy.sealed': 'If you seal your file with Apple or Google, that sign-in is linked to the same id so the file opens on another phone. Supabase then also keeps the provider’s user id and the e-mail it shares (Apple lets you use a private relay address). Never a password, and we do not ask Apple for your name. If a new phone already holds a guest file and you open your sealed file there, the guest’s cases and cold-case days move into it and the guest id is deleted.',
  'privacy.store.title': 'What we keep',
  'privacy.store.text': '• The name you sign case files with, and your language.\n• Your investigations: where you went, what you found, interview transcripts including the questions you typed, deductions, scores and stars.\n• Daily cold case answers, and how many questions you asked each day.\n• Your plan: free or Plus, and when Plus ends. Never your card or payment details — the App Store or Google Play take the payment.',
  'privacy.who.title': 'Who handles it',
  'privacy.who.text': '• Supabase (servers in Frankfurt, EU) stores the game data.\n• RevenueCat checks your subscription with the store, under your anonymous id.\n• Mixpanel (EU) receives usage events such as "case opened" — never what you typed. You can switch this off in Settings.\n• When an AI model helps understand a typed question, the question and the case context are sent to its provider, without your id.',
  'privacy.keep.title': 'How long',
  'privacy.keep.text': 'Until you delete it. Removing the app does not erase it. An unsealed file cannot be reached again without the app; a sealed file opens again when you sign in with the same Apple ID or Google account.',
  'privacy.rights.title': 'Take it or erase it',
  'privacy.rights.text': 'Get a copy of everything kept under your id with the button below. Settings → Delete my account and data erases it all at once: investigations, profile, counts, the analytics identity and the sign-in itself, including a linked Apple or Google sign-in. A shared room carries on without you.',
  'privacy.export': 'Get a copy of my data',
  'privacy.exportNote': 'A JSON file you can save or send.',
  'privacy.exportFailed': 'Could not fetch your data. Try again.',
  'privacy.exportShown': 'Your data, as stored today:',
  'privacy.contact': 'Questions: write to the support address on the store page.',
};

const tr: Table = {
  'purchases.unit.day': '{n} gün',
  'purchases.unit.week': '{n} hafta',
  'purchases.unit.month': '{n} ay',
  'purchases.unit.year': '{n} yıl',
  'purchases.then.year': 'yıllık {price}',
  'purchases.then.month': 'aylık {price}',
  'purchases.trial': '{duration} ücretsiz, ardından {then}',
  'purchases.introEach.day': 'İlk {duration} günlük {price}, ardından {then}',
  'purchases.introEach.week': 'İlk {duration} haftalık {price}, ardından {then}',
  'purchases.introEach.month': 'İlk {duration} aylık {price}, ardından {then}',
  'purchases.introEach.year': 'İlk {duration} yıllık {price}, ardından {then}',
  'purchases.introOnce': 'İlk {duration} {price}, ardından {then}',
  'purchases.cta.trial': 'Ücretsiz denemeyi başlat',
  'purchases.cta.subscribe': 'Dedektif Plus’ı başlat',
  'purchases.fail.pending': 'Onay bekleniyor. Ödeme onaylanınca Plus kendiliğinden açılır; sen bu arada oynamaya devam et.',
  'purchases.fail.network': 'Mağazaya bağlanılamadı. Bağlantını kontrol edip yeniden dene.',
  'purchases.fail.store': 'Mağaza tarafında bir sorun çıktı. Birazdan yeniden dene.',
  'purchases.fail.not_allowed': 'Bu cihazda satın almalar kapalı; Ekran Süresi ya da aile ayarları kapatmış olabilir.',
  'purchases.fail.unavailable': 'Dedektif Plus şu an bu mağazada satışta değil.',
  'purchases.fail.already_owned': 'Bu mağaza hesabında Dedektif Plus zaten var. Buraya taşımak için “Satın alımları geri yükle”ye dokun.',
  'purchases.fail.in_progress': 'Bir satın alma zaten sürüyor. Biraz bekle.',
  'purchases.fail.unknown': 'Satın alma tamamlanmadı.',
  'purchases.unconfirmed': 'Ödeme alındı. Mağaza onaylar onaylamaz Plus açılır; genelde bir dakikayı bulmaz.',
  'purchases.restore.none': 'Bu mağaza hesabında Dedektif Plus aboneliği bulunamadı.',
  'purchases.restore.failed': 'Satın alımlar geri yüklenemedi. Birazdan yeniden dene.',
  'purchases.plans.failed': 'Fiyatlar yüklenemedi.',
  'purchases.plans.retry': 'Yeniden dene',
  'purchases.lapsed': 'Plus üyeliğin sona erdi. Açtığın dosyalar sen kapatana dek açık kalır; yeni Plus dosyaları için Plus gerekir.',
  'purchases.legal': 'Dedektif Plus kendiliğinden yenilenen bir aboneliktir: {plans}. Ücret, satın almayı onayladığın anda {store} hesabından alınır. Dönem bitmeden en az 24 saat önce iptal etmezsen abonelik aynı fiyattan yenilenir; yenileme ücreti dönemin son 24 saati içinde çekilir. Aboneliğini istediğin zaman {store} hesap ayarlarından yönetebilir ya da iptal edebilirsin. Ücretsiz deneme sunulduysa, abone olduğun anda denemenin kalan kısmı sona erer.',
  'purchases.legal.plan': '{title} ({price} / {period})',
  'purchases.store.ios': 'App Store',
  'purchases.store.android': 'Google Play',
  'purchases.store.other': 'App Store ya da Google Play',
  'purchases.link.terms': 'Kullanım Koşulları',
  'purchases.link.privacy': 'Gizlilik Politikası',
  'purchases.manage': 'Aboneliği yönet',
  'purchases.manageNote': 'Değiştirmek ya da iptal etmek için {store} hesabına git.',
  'purchases.deleteNote': 'Verilerini silmek Dedektif Plus aboneliğini iptal etmez: önce {store} hesabından iptal et, yoksa yenilenmeye devam eder. Sonra geri dönersen “Satın alımları geri yükle” süresi bitmemiş aboneliğini geri getirir.',
  'privacy.title': 'Gizlilik',
  'privacy.open': 'Gizlilik ve verilerin',
  'privacy.openNote': 'Neyi saklıyoruz, kim görüyor, nasıl alır ya da silersin',
  'privacy.intro': 'Indicia senden ad, e-posta ya da şifre istemez. Cihazın oyunu ilk açtığında rastgele, anonim bir kimlik alır; aşağıdaki her şey bu kimlikle saklanır.',
  'privacy.sealed': 'Dosyanı Apple ya da Google ile mühürlersen bu giriş aynı kimliğe bağlanır; dosyan başka bir telefonda da açılır. Bu durumda Supabase, sağlayıcının verdiği kullanıcı kimliğini ve paylaştığı e-postayı da saklar (Apple gizli, yönlendirmeli bir adres kullanmana izin verir). Şifre asla gelmez, Apple’dan adını da istemeyiz. Yeni telefonda misafir bir dosya varken mühürlü dosyanı orada açarsan misafir dosyadaki davalar ve soğuk dosya günleri mühürlü dosyana taşınır, misafir kimlik silinir.',
  'privacy.store.title': 'Neyi saklıyoruz',
  'privacy.store.text': '• Dosyaları imzaladığın ad ve dil tercihin.\n• Soruşturmaların: gittiğin yerler, bulduğun ipuçları, yazdığın sorular dahil sorgu dökümleri, çıkarımlar, puanlar ve yıldızlar.\n• Günün soğuk dosyasına verdiğin cevaplar ve her gün kaç soru sorduğun.\n• Üyeliğin: ücretsiz mi Plus mı, Plus ne zaman bitiyor. Kart ya da ödeme bilgin asla bizde değil; ödemeyi App Store ya da Google Play alır.',
  'privacy.who.title': 'Kim işliyor',
  'privacy.who.text': '• Oyun verisini Supabase saklar (sunucular Frankfurt’ta, AB).\n• RevenueCat aboneliğini mağazayla, anonim kimliğin üzerinden doğrular.\n• Mixpanel (AB) “dosya açıldı” gibi kullanım olaylarını alır; yazdıklarını asla almaz. Bunu Ayarlar’dan kapatabilirsin.\n• Yazdığın bir soruyu anlamak için yapay zekâ modeli devreye girerse soru ve dosyanın bağlamı, kimliğin olmadan model sağlayıcısına gider.',
  'privacy.keep.title': 'Ne kadar süre',
  'privacy.keep.text': 'Sen silene dek. Uygulamayı kaldırmak verini silmez. Mühürsüz bir dosyaya uygulama olmadan bir daha ulaşılamaz; mühürlü dosya aynı Apple kimliği ya da Google hesabıyla giriş yapınca yeniden açılır.',
  'privacy.rights.title': 'Al ya da sil',
  'privacy.rights.text': 'Kimliğinle saklanan her şeyin bir kopyasını aşağıdaki düğmeyle alabilirsin. Ayarlar → Hesabımı ve verilerimi sil hepsini bir kerede siler: soruşturmalar, profil, sayaçlar, analiz kimliği ve bağlı bir Apple ya da Google girişi dahil oturumun kendisi. Ortak bir oda sensiz devam eder.',
  'privacy.export': 'Verilerimin kopyasını al',
  'privacy.exportNote': 'Kaydedebileceğin ya da gönderebileceğin bir JSON dosyası.',
  'privacy.exportFailed': 'Verilerin alınamadı. Yeniden dene.',
  'privacy.exportShown': 'Bugün saklandığı haliyle verilerin:',
  'privacy.contact': 'Soruların için mağaza sayfasındaki destek adresine yaz.',
};

export const strings = { en, tr };
export default strings;

/** Pure lookup with `{name}` fill and the `_one` English singular (mirrors src/i18n translate). Null = not ours. */
export function purchaseText(locale: 'en' | 'tr', key: string, vars?: Record<string, string | number>): string | null {
  const table = strings[locale];
  const n = vars?.n;
  let s: string | undefined;
  if (n === 1) s = table[`${key}_one`] ?? (table[key] === undefined ? en[`${key}_one`] : undefined);
  s ??= table[key] ?? en[key];
  if (s === undefined) return null;
  return vars ? s.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m)) : s;
}
