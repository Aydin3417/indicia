# Indicia mağaza metinleri (Türkçe)

Metinler Türkçe kuruldu, İngilizceden çevrilmedi. Oyuncuya "Komiser" diye seslenilir. Sayımlara boşluklar dahil
(betikle sayıldı, W25-S). Sınırlar: App Store ad 30, alt başlık 30, tanıtım metni 170, anahtar kelime 100; Play
başlık 30, kısa açıklama 80, tam açıklama 4000.

`14c1848`'teki katalogla karşılaştırıldı (W35, `server/cases/index.ts`, 9 dava): ücretsiz = İlk Nöbet (eğitim),
Kessler Atölyesi, İlk Kar; Dedektif Plus = Kül ve Sır, Sesli Mesaj, Hiçbir Şey Çalınmadı, Gece Göçü, Göndericiye
İade, Son İstek. Bütün davalar Türkçe, İngilizce ve Almanca oynanıyor.
Günlük soru hakkı ücretsiz 80, Plus 400 (`server/service.ts`).

## Uygulama adı (30)

**Indicia: Cinayet Dedektifi** (26)

Neden: Türkçe aramada en çok yazılan iki kelime "cinayet" ve "dedektif". Ad, iOS'ta en ağır anahtar kelime alanı.
Play'de de aynı başlık.

## Alt başlık (30, yalnız App Store)

**Yalanı yakala, davayı kanıtla.** (30)

Deneme alternatifi: **Polisiye sorgu ve gizem oyunu** (29). Daha çok arama kelimesi taşır ("polisiye", "sorgu",
"gizem"), daha az ses.

## Tanıtım metni (170, App Store; incelemesiz değişir)

> Komiser, masanda dokuz dava var. Plus'ta yeni: Son İstek. Limandan iki saatlik canlı yayın; gece yarısını yirmi bir
> geçe bütün şehir sessizliği duydu. (150)

Yeni dava çıkınca ikinci cümleyi onun katalog satırıyla değiştir (bu alan incelemeye girmez).

## Play kısa açıklama (80)

> Karanlıkta iz sür, yalanı yakala, itirafı al. Dokuz dava seni bekliyor. (71)

## Açıklama (App Store ve Play tam açıklama, 3387 / 4000)

"Devamı"ndan önce görünen ilk üç satır kancayı taşır. Dava satırları kataloğun kendi tanıtım cümleleri
(`meta.tagline`), kısaltılmış hâli: tasarım gereği sürprizi bozmaz, oyundaki dava listesinde de aynısı yazar.

```
Her şüphelinin bir yalanı var. Hangisinin önemli olduğunu kanıtlamak sana düşüyor, Komiser.

Indicia, kara film havasında bir cinayet soruşturması oyunu. Dokuz dava var; her birinin tek bir gerçeği var ve sen başlamadan kilitlenmiş. Tahminle sona varılmaz: ararsın, sorgularsın, kanıtlarsın, sonra zanlıyla yüz yüze gelirsin.

KARANLIKTA İZ SÜR
Olay yerine elinde yalnızca bir fenerle girersin. Işığı gezdir, UV lambasına geç, parmak izi için toz serp, önemli olanın fotoğrafını çek. Davayı çözen ayrıntı yakın planlarda saklı.

YALANI YÜZÜNE VUR
Şüphelileri tek tek sorgula. Bir ifadenin üstüne git ya da karşısına bulduğun delili koy. Hikâye tutmazsa çatladığını görürsün; yalan, son yüzleşme için işaretlenir.

BÜTÜN İPLER SENDE
Pano sen çalıştıkça kendini kurar: kişiler, yerler, delil fişleri, yakaladığın yalanlar ve her kanıta uzanan kırmızı ip. Bir karta dokun, geldiği olay yerine, sorguya ya da soruya doğrudan dön; ya da ipi izle, öbür uçtaki karta git. Panoda hiçbir şey zaman yemez.

TAHMİN YOK, KANIT VAR
Çıkarımlarını deftere delille doldurarak yaz. Dava ya onaylar ya reddeder. Geceyi saat saat sıraya diz, oraya ait olmayan ayrıntıyı ayıkla.

SAATE KARŞI
Her hamle oyun saatinden yer. Gün biter; geceler haber ve zor seçimler getirir.

İTİRAFI SEN AL
Final tur tur süren bir yüzleşme. Her savunmaya doğru kanıtla karşılık ver, itirafı al. Yanılırsan dava çöker. Her dava üç yıldızla puanlanır: Gerçek, Kanıt, Saat.

DOSYALAR
Ücretsiz:
- İlk Nöbet (eğitim, 8-15 dk): ilk gece nöbetin. 1851'den beri zamanı tutan bir saat ortadan kayboldu.
- Kessler Atölyesi (3 gün): usta bir keman yapımcısı kırk yıl boyunca kusur aradı. Son gecesinde bir tane buldu.
- İlk Kar (2 gün): kırk yıl boyunca her gece iskelenin ucundan denize girdi. İlk karın yağdığı gece kendi merdiveninin dibinde boğuldu.
Dedektif Plus:
- Kül ve Sır (3 gün): bir seramikçinin hayatının sergisi için kırk parça kuruyordu. Gece ikide hepsi küldü.
- Sesli Mesaj (2 gün): 23.14'te "Eve vardım, iyiyim" diye sesli mesaj bıraktı. 22.50'de ölmüştü.
- Hiçbir Şey Çalınmadı (2 gün): biri müzeye girip bütün vitrinleri açtı ve hiçbir şey almadı. Üç gün sonra küratör ölü bulundu.
- Gece Göçü (3 gün): adadaki herkesi defterine bir kuş olarak yazardı. Ardıç kuşlarının geçtiği gece kendi fenerinden düştü.
- Göndericiye İade (2 gün): kırk bir yıl boyunca mektupla oynadığı satrançta her hamleye geldiği gün cevap verdi. Son kartı, hiç okumadığı bir hamleye cevap veriyor.
- Son İstek (2 gün): limandan canlı yayın, iki saat dinleyici istekleri. Gece yarısını yirmi bir geçe bütün şehir sessizliği duydu.

AYRICA
- Her gün yeni, 3-5 dakikalık bir soğuk dosya, herkese ücretsiz
- Arkadaşlarınla soruştur: bir davayı en fazla beş arkadaşınla paylaş
- Kariyer dosyası: rütbeler, yıldızlar, nişanlar ve kapattığın her davanın kaydı
- Baştan sona Türkçe, İngilizce ve Almanca

ÜCRETSİZ VE PLUS
Eğitim vakası, Kessler Atölyesi ve İlk Kar baştan sona ücretsiz; günlük soğuk dosya da öyle. Reklam yok, enerji yok, bekleme yok.
Dedektif Plus isteğe bağlı bir abonelik. Altı Plus dosyasını ve sonradan gelecekleri açar, kendi cümlenle sorduğun günlük soru hakkını 80'den 400'e çıkarır. Üstelemek, delil göstermek ve konu açmak bu hakka hiç sayılmaz. Plus oyun süresi satmaz: saat satılık değil.
Abonelik, dönem bitmeden en az 24 saat önce App Store veya Google Play hesap ayarlarından iptal edilmedikçe kendiliğinden yenilenir.
```

Yapıştırmadan önce: abonelik adı uygulamadakiyle aynı kalsın ("Dedektif Plus", `src/i18n/tr.ts`), "Reklam yok" hâlâ
doğru mu bak (`29d4d13`'te `package.json`'da reklam SDK'sı yok) ve ücretsiz/Plus listesinin canlı katalogla
eşleştiğini doğrula. Gün sayıları `v2.days`'ten.

## Yenilikler (1.0.0, iki mağaza; Play'de "Sürüm notları", 500)

> İlk baskı. Masada dokuz dava var, üçü baştan sona ücretsiz; her gün de yeni bir soğuk dosya. Fenerini unutma. (109)

Sonraki sürümler: oyuncunun göreceği her değişiklik için oyunun sesiyle bir satır; hiçbir davanın çözümü yazılmaz.
Yeni dava örneği: "Plus'ta yeni: <ad>. <katalog satırı>"

## Adresler (alan adını sahibi doldurur; sayfalar web derlemesinde `public/` altından gelir)

| Alan | Değer |
|---|---|
| Gizlilik politikası (iki mağaza, zorunlu) | `https://[[ALAN ADI]]/privacy.html#tr` |
| Destek adresi (App Store, zorunlu) | `https://[[ALAN ADI]]/support.html` |
| Kullanım koşulları | `https://[[ALAN ADI]]/terms.html#tr` |

Alan adı yayına girince açıklamanın sonuna ekle:

```
Kullanım Koşulları: https://[[ALAN ADI]]/terms.html#tr · Gizlilik Politikası: https://[[ALAN ADI]]/privacy.html#tr
```

## Anahtar kelimeler (App Store, 100, virgülle, boşluksuz)

```
polisiye,gizem,suç,soruşturma,sorgu,katil,ipucu,delil,komiser,hikaye,bulmaca,noir,murder,mystery
```

(96)

W23'ten bu yana değişmedi: yeni davalar yeni bir arama terimi getirmiyor.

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

## Metnin iddia etmedikleri

- Yorum, puan, ödül, basın alıntısı ya da indirme sayısı yok (henüz hiçbiri yok).
- "Elle boyanmış" denmiyor: 5-9. davaların görselleri çizim (kapak, portre, olay yeri planı); metin "olay yeri" diyor.
- Yayın takvimi sözü yok: Plus "altı Plus dosyası ve sonradan gelecekler" diye anlatılıyor.

## Ekran görüntüsü başlıkları (`scripts/store/compose.py` içinde)

| # | Ekran | Başlık | Altındaki satır |
|---|---|---|---|
| 1 | Sorgu, bir şüphelinin (suçlu değil) ifadesi çöküyor (ÇATLADI) | Yalanı **yüzüne** vur. | Sorgunun ortasında açığını yakala |
| 2 | Olay yeri, fener | Karanlıkta **iz** sür. | Fener, UV lambası, toz, fotoğraf |
| 3 | Pano, ilk günün sonu | Bütün ipler **sende.** | Pano, sen çalıştıkça kendini kurar |
| 4 | Nasıl olduğuna dair bir çıkarım, mühürlü | Tahmin yok, **kanıt** var. | Çıkarımını dosyala, dava mühürlesin |
| 5 | Final, kimse suçlanmadan önceki sıra | Katili **sen** söyle. | Birini suçla, tur tur kanıtla |
| 6 | Plus dosya rafı (altı Plus davası, kapak ve tanıtım satırı) | Dokuz dava, **tek** gerçek. | Üçü baştan sona ücretsiz, altısı Plus'ta |

Play öne çıkan görseli: logo, "Yalanı **yüzüne** vur." ve "9 DAVA · 3'Ü BAŞTAN SONA ÜCRETSİZ".
