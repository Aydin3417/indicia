# Indicia — Gizlilik Politikası

_Son güncelleme: [YAYIN TARİHİ]. Veri sorumlusu: [SAHİBİN ADI / ŞİRKET, ADRES]. İletişim: [DESTEK E-POSTASI]._

Aynı metin uygulamada da var (Ayarlar → Gizlilik ve verilerin). Bu sayfayı yayımla; adresini App Store Connect'e
(Gizlilik Politikası URL'si), Play Console'a ve `EXPO_PUBLIC_PRIVACY_URL` derleme değişkenine yaz.

## Hesap bilgisi yok (dosyanı mühürlemezsen)

Indicia senden ad, e-posta ya da şifre istemez. Uygulama ilk açıldığında cihazın rastgele, anonim bir kimlik alır
(anonim bir Supabase Auth kullanıcısı). Aşağıdaki her şey bu kimlikle saklanır.

**Dosyanı mühürlemek (isteğe bağlı).** “Dosyanı mühürle”yi seçip Apple ya da Google ile giriş yaparsan bu giriş aynı
kimliğe bağlanır; dosyan başka bir telefonda ya da uygulamayı yeniden yükleyince açılabilir. Bu durumda Supabase Auth,
sağlayıcının sana verdiği kullanıcı kimliğini ve sağlayıcının paylaştığı e-posta adresini de saklar (Apple'da gizli,
yönlendirmeli bir adres seçebilirsin). Şifren bize hiç gelmez. Apple'dan yalnızca e-postanı isteriz, adını istemeyiz.
Yeni bir telefonda giriş yaptığında o telefonda misafir bir dosya varsa ve mühürlü dosyanı açmayı seçersen, misafir
dosyadaki soruşturmalar ve soğuk dosya günleri mühürlü dosyana taşınır, misafir kimlik silinir.

## Neyi saklıyoruz

- Dosyaları imzaladığın ad ve dil tercihin.
- Soruşturmaların: gittiğin yerler, bulduğun ipuçları, yazdığın sorular dahil sorgu dökümleri, çıkarımlar, puanlar ve
  yıldızlar.
- Günün soğuk dosyasına verdiğin cevaplar ve günlük hak için her gün kaç serbest soru sorduğun.
- Üyeliğin: ücretsiz mi Dedektif Plus mı, Plus ne zaman bitiyor. Kart ya da ödeme bilgin bize hiç gelmez; ödemeyi Apple
  (App Store) ya da Google (Google Play) alır.
- Barındırıcımızın güvenlik ve sorun giderme için kısa süre tuttuğu teknik istek kayıtları.

## Kim işliyor (veri işleyenler)

| Kim | Ne için | Nerede |
|---|---|---|
| Supabase | oyun sunucusu ve veritabanı | AB (Frankfurt) |
| RevenueCat | aboneliğini mağazayla, anonim kimliğin üzerinden doğrulamak | ABD (AB Standart Sözleşme Maddeleri) |
| Mixpanel | “dosya açıldı” gibi kullanım olayları; yazdıkların asla gitmez. Ayarlar'dan kapatabilirsin | AB veri yerleşimi |
| Yapay zekâ sağlayıcısı (açıksa) | yazdığın bir soruyu anlamak; soru ve dosyanın bağlamı kimliğin olmadan gider | sağlayıcıya göre |
| Apple / Google | ödeme ve abonelik yönetimi, kendi gizlilik politikalarıyla; dosyanı mühürlersen girişin (Apple ile Giriş Yap, Google ile giriş) | — |

## Neden (KVKK / GDPR hukuki sebepleri)

İstediğin oyunu sunabilmek (sözleşmenin ifası): soruşturmaların, üyeliğin ve günlük hakkın. Oyunu geliştirmedeki meşru
menfaatimiz: kullanım analizi; istediğin an kapatabilirsin.

## Ne kadar süre

Sen silene dek. Uygulamayı kaldırmak veriyi silmez. Mühürsüz bir dosyaya uygulama olmadan bir daha ulaşılamaz; mühürlü
dosya aynı Apple kimliği ya da Google hesabıyla giriş yapınca yeniden açılır. Hiç
kullanılmayan veriler [SÜRE, örn. 24 ay] sonra silinebilir.

## Hakların

- **Kopya (erişim ve taşınabilirlik):** Ayarlar → Gizlilik ve verilerin → “Verilerimin kopyasını al”, kimliğinle saklanan
  her şeyi bir JSON dosyası olarak verir.
- **Silme:** Ayarlar → “Hesabımı ve verilerimi sil”; soruşturmalarını, profilini, sayaçlarını, analiz kimliğini,
  RevenueCat müşteri kaydını ve bağlı bir Apple ya da Google girişi dahil oturumun kendisini bir kerede siler. Apple ile
  mühürlenmiş bir dosyada Apple bir kez daha onay ister; böylece uygulamanın Apple kimliğine erişimini de kaldırırız
  (bunu Apple kimliği ayarların → Apple ile Giriş Yap bölümünden de yapabilirsin). Ortak bir oda sensiz devam eder. Silmek aboneliği
  iptal etmez; aboneliğini App Store ya da Google Play hesabından iptal et.
- **Oturumu kapatmak:** mühürlü bir dosyada tek bir telefonda oturumu kapatabilirsin (Ayarlar → Dosyan); dosya sen
  silene dek sunucuda kalır.
- **İtiraz:** analizi Ayarlar'dan kapat.
- Ayrıca Kişisel Verileri Koruma Kurulu'na ya da kendi ülkendeki veri koruma otoritesine başvurabilirsin.

## Çocuklar

Indicia gençler ve yetişkinler için bir polisiye oyunudur; 13 yaşından küçük çocuklara yönelik değildir.

## Değişiklikler

Neyi sakladığımız ya da kimin işlediği değişirse bu sayfayı ve tarihini güncelleriz.
