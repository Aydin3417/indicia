# Bu gece telefonda Indicia

Oyun bu bilgisayarda çalışır, telefon aynı Wi‑Fi üzerinden ona bağlanır. Mağazaya yükleme, hesap, kablo gerekmez.

## 1. Telefona kur (bir kez)

- **iPhone:** App Store'dan **Expo Go**'yu indir.
- **Android:** Play Store'dan **Expo Go**'yu indir.

Telefon ve bilgisayar **aynı Wi‑Fi'ye** bağlı olsun. Telefonda mobil veri açık olabilir ama Wi‑Fi şart. Misafir ağı ya da
otel/kafe ağı çoğu zaman cihazları birbirinden ayırır; evdeki normal ağı kullan.

## 2. Bilgisayarda başlat

Proje klasöründe bir terminal aç (`Desktop\Proje\Indicia`) ve şunu yaz:

```
npm run phone
```

Bir dakika kadar sürer. Ekranda bilgisayarın adresi (`192.168.…`) ve büyük bir **QR kod** çıkar.

**Windows Güvenlik Duvarı** "Node.js'e izin verilsin mi?" diye sorarsa: **Özel ağlar** kutusunu işaretle, **İzin ver**'e
bas. Bu pencereyi kapatırsan ya da reddedersen telefon bilgisayara ulaşamaz. (Yanlışlıkla reddettiysen: Başlat →
"Güvenlik duvarı üzerinden uygulamaya izin ver" → listede Node.js → Özel kutusunu işaretle.)

Terminalde "expo güncellemesi var" gibi bir yazı görürsen boş ver, hiçbir şey güncelleme.

Oyun açıkken terminali **kapatma**. İşin bitince terminalde **Ctrl+C**'ye bas.

## 3. Telefonda aç

- **iPhone:** normal **Kamera** uygulamasıyla QR'a bak, çıkan "Expo Go'da aç" yazısına dokun.
- **Android:** **Expo Go**'yu aç, "Scan QR code"a dokun, QR'ı okut.

İlk açılış 1–2 dakika sürebilir (oyun bilgisayardan telefona yükleniyor). Sonraki açılışlar hızlı.

iPhone "Expo Go yerel ağdaki aygıtları bulmak istiyor" diye sorarsa **İzin Ver** de. Bildirim izni sorarsa istediğini seç.

**Bağlanmıyorsa:** telefonun tarayıcısında terminalde yazan API adresini aç, sonuna `/health` ekle
(ör. `http://192.168.1.107:8787/health`). `{"ok":true}` görürsen bağlantı tamam. Görmezsen Wi‑Fi aynı değil ya da güvenlik
duvarı engelliyor (yukarıya bak). Ayrıca Windows'ta bu Wi‑Fi "Genel ağ" olarak işaretliyse "Özel ağ" yap
(Ayarlar → Ağ ve İnternet → Wi‑Fi → ağın adı → Özel ağ).

## 4. Bu sırayla dene

Her adımda "bir şey bozuk mu, garip mi, sıkıcı mı" diye bak. Yavaşlık da not edilecek bir şey.

1. **Eğitim dosyası (İlk Nöbet).** Uygulama ilk açılışta seni buna götürür. Sonuna kadar oyna: olay yerinde
   dokunarak ipucu bul, şüpheliyle konuş, iddiayı kanıtla çürüt, suçluyu seç.
2. **Kessler dosyası, 1. gün.** Merkezden dosyayı aç. Brifingi oku, haritadan bir yere git, olay yerinde parmakla
   yakınlaştır/kaydır, bir şüpheliyle sorgu yap. Sorguda serbest soru kutusuna bir şey yaz: **klavye yazı kutusunu
   örtmemeli**. Günü bitir.
3. **Pano.** Dosyanın içindeki pano sekmesi: iki parmakla yakınlaştır, tek parmakla kaydır, kartlara dokun.
   Takılma, titreme, kartın parmaktan kaçması var mı?
4. **Günün soğuk dosyası.** Merkezdeki günlük dosyayı aç, çöz. Ertesi sabah için hatırlatma kartı çıkarsa açmayı dene.
5. **Ayarlar ve ses.** Ayarlar'da dili Türkçe ↔ English değiştir, ses efektleri / ortam sesi / müziği aç-kapat.
   **iPhone'un yanındaki sessiz düğmesi açıksa ses çalmaz**, bu normal; sesi denerken kapat.

Arada uygulamayı arka plana atıp geri dön; telefonu kilitleyip aç. Kaldığın yerden devam etmeli.

## 5. Hata bulunca

Her hata için şunları gönder:

1. **Ekran görüntüsü** (ya da ekran kaydı, daha da iyi).
2. **Ne yaptın:** "Kessler 1. gün, sorgu, Mara'ya 'dün gece neredeydin' yazdım, gönder'e bastım" gibi, adım adım.
3. **Ne bekliyordun, ne oldu.**
4. Ekran **kırmızıya** döndüyse o ekranın görüntüsü, bir de bilgisayardaki terminalin son satırlarının görüntüsü.
5. Telefon modeli (ör. iPhone 13, Galaxy S22).

Kırmızı ekran ya da donma olursa: telefonu salla → açılan menüden **Reload**. Olmazsa Expo Go'yu tamamen kapatıp
QR'ı yeniden okut. Hâlâ olmuyorsa terminalde Ctrl+C, sonra yine `npm run phone`.

## Bilinmesi gerekenler

- Bu bir test kurulumu: satın alma ekranı gerçek para çekmez, "test satın alma" gösterir.
- Serbest sorulara yapay zekâ değil, hazır yazılmış cevaplar gelir (bilgisayarda yapay zekâ anahtarı yok).
- Paylaş düğmesi Android'de sadece metin paylaşır, resim eklemez.
- Oyun kaydı bilgisayarda tutulur (`.data` klasörü). Bilgisayar kapalıyken telefonda oynanmaz.
