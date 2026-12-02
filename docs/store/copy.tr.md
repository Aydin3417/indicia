# Indicia mağaza metinleri (Türkçe)

Metinler Türkçe kuruldu, İngilizceden çevrilmedi. Sayımlara boşluklar dahil. Sınırlar: App Store ad 30, alt başlık 30,
tanıtım metni 170, anahtar kelime 100; Play başlık 30, kısa açıklama 80, tam açıklama 4000.

## Uygulama adı (30)

**Indicia: Cinayet Dedektifi** (27)

Neden: Türkçe aramada en çok yazılan iki kelime "cinayet" ve "dedektif". Ad, iOS'ta en ağır anahtar kelime alanı.
Play'de de aynı başlık.

## Alt başlık (30, yalnız App Store)

**Yalanı yakala, davayı kanıtla.** (30)

Deneme alternatifi: **Polisiye sorgu ve gizem oyunu** (29). Daha çok arama kelimesi taşır ("polisiye", "sorgu",
"gizem"), daha az ses.

## Tanıtım metni (170, App Store; incelemesiz değişir)

> Her şüphelinin bir yalanı var. Karanlık olay yerini fenerle tara, sorguda çelişkiyi yakala, suçluyu itirafa
> zorla. Bugünün soğuk dosyası seni bekliyor. (151)

## Play kısa açıklama (80)

> Karanlıkta iz sür, her yalanı yakala, itirafı al. Polisiye dedektif oyunu. (74)

## Açıklama (App Store ve Play tam açıklama)

"Devamı"ndan önce görünen ilk üç satır kancayı taşır.

```
Her şüphelinin bir yalanı var. Senin işin, hangisinin önemli olduğunu kanıtlamak.

Indicia, kara film havasında bir cinayet soruşturması oyunu. Her davanın tek bir gerçeği var ve sen başlamadan kilitlenmiş. Tahminle sona varılmaz: ararsın, sorgularsın, kanıtlarsın, sonra zanlıyla yüz yüze gelirsin.

KARANLIKTA İZ SÜR
Elle boyanmış olay yerlerine yalnızca bir fenerle girersin. Işığı gezdir, UV lambasına geç, parmak izi için toz serp, önemli olanın fotoğrafını çek. Davayı çözen ayrıntı yakın planlarda saklı.

YALANI YÜZÜNE VUR
Şüphelileri tek tek sorgula. Bir ifadenin üstüne git ya da karşısına bulduğun delili koy. Hikâye tutmazsa çatladığını görürsün; yalan, son yüzleşme için işaretlenir.

BÜTÜN İPLER SENDE
Pano sen çalıştıkça kendini kurar: kişiler, yerler, delil fişleri, yakaladığın yalanlar ve her kanıta uzanan kırmızı ip. Panoda hiçbir şey zaman yemez.

TAHMİN YOK, KANIT VAR
Çıkarımlarını deftere delille doldurarak yaz. Dava ya onaylar ya reddeder. Geceyi saat saat sıraya diz, oraya ait olmayan ayrıntıyı ayıkla.

SAATE KARŞI
Her hamle oyun saatinden yer. Gün biter; geceler haber ve zor seçimler getirir.

İTİRAFI SEN AL
Final tur tur süren bir yüzleşme. Her savunmaya doğru kanıtla karşılık ver, itirafı al. Yanılırsan dava çöker. Her dava üç yıldızla puanlanır: Gerçek, Kanıt, Saat.

AYRICA
- Her gün yeni, 3-5 dakikalık bir soğuk dosya, herkese ücretsiz
- Arkadaşlarınla soruştur: bir davayı en fazla beş arkadaşınla paylaş
- Kariyer dosyası: rütbeler, yıldızlar ve kapattığın her davanın kaydı
- Baştan sona Türkçe ve İngilizce

ÜCRETSİZ VE PLUS
Eğitim vakası ve üç günlük tam bir cinayet davası olan Kessler Atölyesi baştan sona ücretsiz; günlük soğuk dosya da öyle. Reklam yok, enerji yok, bekleme yok.
Dedektif Plus isteğe bağlı bir abonelik. Plus dosyalarını yayımlandıkça açar, kendi cümlenle sorduğun günlük soru hakkını 80'den 400'e çıkarır. Üstelemek, delil göstermek ve konu açmak bu hakka hiç sayılmaz. Plus oyun süresi satmaz: saat satılık değil.
Abonelik, dönem bitmeden en az 24 saat önce App Store veya Google Play hesap ayarlarından iptal edilmedikçe kendiliğinden yenilenir.
```

Yapıştırmadan önce: abonelik adı uygulamadakiyle aynı kalsın ("Dedektif Plus", `src/i18n/tr.ts`), "Reklam yok" hâlâ
doğru mu bak (080858a'da `package.json`'da reklam SDK'sı yok) ve Plus dosya listesinin canlı katalogla eşleştiğini
doğrula.

## Anahtar kelimeler (App Store, 100, virgülle, boşluksuz)

```
polisiye,gizem,suç,soruşturma,sorgu,katil,ipucu,delil,komiser,hikaye,bulmaca,noir,murder,mystery
```

(96)

Gerekçe:

- **Adda ve alt başlıkta geçenler tekrar edilmedi** (Apple bir kez indeksler, alanlar arasında kelimeleri birleştirir):
  cinayet, dedektif, yalan, dava. "cinayet" + "gizem" ile "cinayet gizem", "dedektif" + "oyun" ile "dedektif oyunu"
  aramalarında çıkar.
- **Türün baş terimleri**: `polisiye`, `gizem`, `suç`, `soruşturma`, `katil` (Türk mağazasında rakip oyunların
  başlıkları bunlarla dolu: "Katil Kim", "Polisiye Oyunu", "Gizemli Dava").
- **Uzun kuyruk, düşük rekabet**: `sorgu`, `ipucu`, `delil`, `komiser` (oyunun kendi rütbe dili de komiser).
- **Tür kesişimi**: `hikaye` (ş/â'sız yazılır, aramalar öyle), `bulmaca` (oyun özünde bir mantık bulmacası).
- **TR mağazasında İngilizce arayanlar için**: `murder`, `mystery`, `noir`. Türkiye'de bu terimlerle arama azımsanmayacak
  kadar çok; TR yerelleştirmesinin anahtar alanı yalnız TR mağazasında okunur, EN alanı ayrıca İngilizce aramayı tutar.
- Bilerek dışarıda: `oyun`/`oyunu` (kategori kelimesi, Apple ekler), `ücretsiz` (düşük niyet), `saklı nesne`
  (Indicia saklı nesne oyunu değil; yanlış oyuncu ve kötü yorum getirir), rakip marka adları (kurallara aykırı).

## Play Store

Google'da anahtar kelime alanı yok: başlığı, kısa açıklamayı ve tam açıklamayı okur. Yukarıdaki tam açıklama çekirdek
terimleri doğal cümlelerde tekrar ediyor (cinayet, soruşturma, olay yeri, delil, şüpheli, sorgu, dava, kanıt). Fazlası
doldurma sayılır, Google cezalandırır.

Kategori: Oyunlar > Bulmaca (ya da Macera). Play Console etiketleri: Dedektif, Gizem, Bulmaca, Hikâye.

## Ekran görüntüsü başlıkları (`scripts/store/compose.py` içinde)

| # | Ekran | Başlık | Altındaki satır |
|---|---|---|---|
| 1 | Sorgu, bir şüphelinin (suçlu değil) ifadesi çöküyor (ÇATLADI) | Yalanı **yüzüne** vur. | Sorgunun ortasında açığını yakala |
| 2 | Boyalı olay yeri, fener | Karanlıkta **iz** sür. | Fener, UV lambası, toz, fotoğraf |
| 3 | Pano, davanın sonlarına doğru | Bütün ipler **sende.** | Pano, sen çalıştıkça kendini kurar |
| 4 | Nasıl olduğuna dair bir çıkarım, mühürlü | Tahmin yok, **kanıt** var. | Çıkarımını dosyala, dava mühürlesin |
| 5 | Final, kimse suçlanmadan önceki sıra | Katili **sen** söyle. | Birini suçla, tur tur kanıtla |
| 6 | Kariyer dosyası | Rütbeni **kazan.** | (bkz. compose.py) |
