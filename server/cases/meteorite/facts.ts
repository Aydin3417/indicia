// SERVER-ONLY. Nothing Was Stolen — every finding (fact). Sources are declared where a fact is found (documents,
// zones, details, claims, lab results, the night fork). `about` only names people the sentence itself names: a trace
// on the scene is never filed under a suspect before the player has made that link.
import type { FactDef } from '../../engine/types.ts';
import { L } from '../text.ts';

export const facts: FactDef[] = [
  // ── the papers on the desk at the start: Tuesday's report, Nils, the doctor, the insurer, the first officer
  { id: 'f-mt-found-0540', time: '05:40', about: ['p-nils', 'p-vera'], text: L('At 05:40 on Saturday Nils Brekke found Vera Lindahl dead in the iron dry store.', 'Cumartesi 05:40’ta Nils Brekke, Vera Lindahl’ı kuru depoda ölü buldu.') },
  { id: 'f-mt-cases-open', text: L('In the early hours of Tuesday all fourteen gallery cases were found open, not forced, and nothing was missing.', 'Salı sabaha karşı salondaki on dört vitrinin hepsi açık bulundu; hiçbiri zorlanmamıştı ve eksik bir şey yoktu.') },
  { id: 'f-mt-alarm-0210', time: '02:10', text: L('On Tuesday the gallery fire door alarm went off at 02:10.', 'Salı günü salonun yangın kapısı alarmı 02:10’da çaldı.') },
  { id: 'f-mt-key-g3', text: L('A case key tagged G-3 was left in the lock of the last case.', 'Son vitrinin kilidinde G-3 etiketli bir vitrin anahtarı unutulmuştu.') },
  { id: 'f-mt-fans', text: L('At about ten to ten on Friday, crossing the quay, Nils heard the dry store’s purge fans running.', 'Cuma gecesi ona on kala gibi, rıhtımdan geçerken Nils kuru deponun azot fanlarının çalıştığını duydu.') },
  { id: 'f-mt-asphyxia', text: L('The duty doctor: no injuries; signs of asphyxia, as in a room without oxygen.', 'Nöbetçi hekim: yara yok; oksijensiz bir odadaki gibi boğulma belirtileri var.') },
  { id: 'f-mt-window', text: L('First estimate of the time of death: between 21:00 and midnight.', 'Ölüm saati için ilk tahmin: 21:00 ile gece yarısı arası.') },
  { id: 'f-mt-purge-nightly', text: L('The iron dry store is flushed with nitrogen every night to keep the irons from rusting.', 'Kuru depoya, demirler paslanmasın diye her gece azot basılıyor.') },
  { id: 'f-mt-insurer-count', text: L('After the break-in the insurer made renewal on 1 December conditional on a full count of the collection.', 'Hırsızlık girişiminden sonra sigorta şirketi poliçenin 1 Aralık’ta yenilenmesini koleksiyonun eksiksiz sayılmasına bağladı.') },
  { id: 'f-mt-lost-1974', text: L('M-0412, the Brunnsvik slice, had been written off as lost in the flood of 1974.', 'M-0412, yani Brunnsvik dilimi, 1974 selinde kaybolmuş sayılıp kayıtlardan düşülmüştü.') },
  {
    // wave 10 (records): the first officer wrote down his home story before anyone questioned him — a second route
    id: 'f-mt-simon-said-home', about: ['simon'], records: ['s-mt-simon-home'],
    text: L('Simon Ekdahl told the first officer he had been at home from 18:15 on Friday.', 'Simon Ekdahl ilk gelen polise cuma akşamı 18:15’ten beri evde olduğunu söyledi.'),
  },

  // ── the dry store
  { id: 'f-mt-manual', time: '21:47', text: L('The last purge of the dry store was started by hand, from the panel outside the door, at 21:47.', 'Kuru depoya son azot basımı 21:47’de, kapının dışındaki panelden elle başlatıldı.') },
  { id: 'f-mt-timer', text: L('The store’s nightly purge runs on a timer at 23:00.', 'Deponun gece azot basımı saat 23:00’e kurulu bir zamanlayıcıyla çalışıyor.') },
  { id: 'f-mt-door-2138', time: '21:38', text: L('The dry store door opened at 21:38.', 'Kuru deponun kapısı 21:38’de açıldı.') },
  { id: 'f-mt-door-2146', time: '21:46', text: L('The dry store door closed at 21:46.', 'Kuru deponun kapısı 21:46’da kapandı.') },
  { id: 'f-mt-o2-2150', time: '21:50', text: L('By 21:50 the oxygen in the dry store was down to 4 %.', '21:50’de kuru depodaki oksijen %4’e düşmüştü.') },
  { id: 'f-mt-alarm-off', text: L('The store’s oxygen alarm had been off since Monday; a notice on the door said so, initialled S.E.', 'Deponun oksijen alarmı pazartesiden beri kapalıydı; kapıdaki S.E. paraflı bir not bunu söylüyordu.') },
  { id: 'f-mt-scuffs', text: L('Fresh scuffs and a smear at shoulder height on the inside of the store door, beside the push bar.', 'Deponun kapısının iç yüzünde, itme kolunun yanında, omuz hizasında taze sürtünme izleri ve bir leke.') },
  { id: 'f-mt-palm-out', text: L('A palm print on the outside of the store door at shoulder height, fingers up, as if someone leaned on it to hold it shut.', 'Deponun kapısının dış yüzünde omuz hizasında, parmakları yukarı bakan bir avuç izi; biri kapıyı kapalı tutmak için yaslanmış gibi.') },
  { id: 'f-mt-panel-wiped', text: L('The purge button has been wiped: no prints on it at all, not even old ones.', 'Azot düğmesi silinmiş: üstünde hiç iz yok, eskisi bile.') },
  { id: 'f-mt-slot-empty', text: L('Drawer 6: the tray for M-0390 is empty, with a slice-shaped dent in the foam.', '6 numaralı çekmece: M-0390’ın tablası boş; süngerde dilim biçiminde bir çukur var.') },
  { id: 'f-mt-drawer9-card', text: L('Drawer 9: an old catalogue card for M-0412 Brunnsvik in brown ink, its corners clean and sharp.', '9 numaralı çekmece: M-0412 Brunnsvik için kahverengi mürekkeple yazılmış eski bir katalog kartı; köşeleri temiz ve keskin.') },
  { id: 'f-mt-clipboard', text: L('Her clipboard on the floor: drawers 6 and 9, and “390?” ringed twice.', 'Yerdeki klipsli altlığı: 6 ve 9 numaralı çekmeceler, bir de iki kez daire içine alınmış “390?”.') },
  { id: 'f-mt-all-knew', text: L('On Monday every member of staff was emailed that the store’s oxygen alarm was off.', 'Pazartesi günü bütün personele deponun oksijen alarmının kapalı olduğu e-postayla bildirildi.') },
  { id: 'f-mt-drawer-keys', text: L('Only the keeper and her deputy hold keys to the store’s steel drawers.', 'Deponun çelik çekmecelerinin anahtarları yalnızca küratörde ve yardımcısında var.') },
  { id: 'f-mt-drips', text: L('Dried drips on the corridor floor lead from the loading bay to the store door, up the stairs to the offices and back to the bay.', 'Koridorda kurumuş damlalar yükleme kapısından deponun kapısına, oradan merdivenle ofislere, sonra yine yükleme kapısına gidiyor.') },
  { id: 'f-mt-bay-key', text: L('The loading bay door has a key lock and no card reader.', 'Yükleme kapısında anahtarlı bir kilit var, kart okuyucu yok.') },

  // ── the offices
  { id: 'f-mt-too-good', about: ['p-vera'], text: L('In Vera’s notebook, Friday: “214 of 214. Too good. 390 — twice?”', 'Vera’nın defterinde, cuma: “214’te 214. Fazla iyi. 390 — iki kez mi?”') },
  { id: 'f-mt-unsigned', about: ['p-vera'], text: L('The certificate for M-0412 lies unsigned on her desk; in pencil: “Not yet. V.L.”', 'M-0412’nin belgesi masasında imzasız duruyor; kurşun kalemle: “Henüz değil. V.L.”') },
  { id: 'f-mt-no-prints', text: L('Her hand lens lies on the blotter; there are no photographs on her desk.', 'El büyüteci sümen üstünde duruyor; masasında hiç fotoğraf yok.') },
  { id: 'f-mt-printed-2041', time: '20:41', about: ['p-vera'], text: L('At 20:41 Vera printed two photographs: IMG_4471 and IMG_4630.', 'Vera 20:41’de iki fotoğraf bastı: IMG_4471 ve IMG_4630.') },
  { id: 'f-mt-call-wiik', time: '20:50', about: ['p-vera', 'konrad'], text: L('At 20:50 Vera rang Wiik Meteorites; the call lasted four minutes.', 'Vera 20:50’de Wiik Göktaşları’nı aradı; görüşme dört dakika sürdü.') },
  { id: 'f-mt-call-2124', time: '21:24', about: ['p-vera'], text: L('At 21:24 Vera rang the mobile 0417 22 39; three minutes.', 'Vera 21:24’te 0417 22 39 numaralı cep telefonunu aradı; üç dakika.') },
  { id: 'f-mt-simon-number', about: ['simon'], text: L('On the staff list, 0417 22 39 is Simon Ekdahl’s mobile.', 'Personel listesinde 0417 22 39, Simon Ekdahl’ın cep telefonu.') },
  { id: 'f-mt-g3-nora', about: ['nora'], text: L('The key register: case key G-3 was issued to Nora Falk on 3 June and never returned.', 'Anahtar defteri: G-3 vitrin anahtarı 3 Haziran’da Nora Falk’a verilmiş, hiç iade edilmemiş.') },
  { id: 'f-mt-edge-wed', text: L('IMG_4471, Wednesday, drawer 6, M-0390: the number painted on the slice’s edge reads 390.', 'IMG_4471, çarşamba, 6 numaralı çekmece, M-0390: dilimin kenarına boyanmış numara 390 okunuyor.') },
  { id: 'f-mt-edge-thu', text: L('IMG_4630, Thursday, drawer 9, “M-0412 Brunnsvik”: under black lacquer on the edge, the raking flash shows 390.', 'IMG_4630, perşembe, 9 numaralı çekmece, “M-0412 Brunnsvik”: kenardaki siyah lakın altında, yandan gelen flaş 390’ı gösteriyor.') },
  { id: 'f-mt-tray9-se', about: ['simon'], text: L('Thursday’s drawer 9 tray was laid out by S.E. at 07:40; the photograph was taken at 08:05.', 'Perşembe günü 9 numaralı çekmecenin tablasını 07:40’ta S.E. hazırlamış; fotoğraf 08:05’te çekilmiş.') },
  { id: 'f-mt-count-214', text: L('The recount ticked 214 of 214 entries: for the first time since 1974 the register was complete.', 'Yeniden sayımda 214 kaydın 214’ü de işaretlendi: 1974’ten beri ilk kez envanter eksiksizdi.') },
  { id: 'f-mt-vote', text: L('On Thursday 3 December the culture committee votes on closing the meteorite gallery and selling the collection.', '3 Aralık Perşembe günü kültür komisyonu göktaşı salonunu kapatıp koleksiyonu satmayı oylayacak.') },
  { id: 'f-mt-nosignificance', text: L('The committee’s report: the collection “holds no object of national significance”.', 'Komisyon raporu: koleksiyonda “ulusal önemi olan tek bir parça bile yok”.') },
  { id: 'f-mt-press', text: L('Draft press release: “Lost meteorite found after break-in”, press conference on Monday at 10:00.', 'Basın bülteni taslağı: “Hırsızlık girişiminin ardından kayıp göktaşı bulundu”; basın toplantısı pazartesi saat 10:00’da.') },
  { id: 'f-mt-firstfall', text: L('Brunnsvik, 1879: the first meteorite ever seen to fall on the Hallstedt coast.', 'Brunnsvik, 1879: Hallstedt kıyısında düştüğü görülen ilk göktaşı.') },
  { id: 'f-mt-window-bay', text: L('From the keeper’s window you look straight down on the loading bay and across to the guard’s desk.', 'Küratör odasının penceresinden yükleme kapısı tam aşağıda, bekçi masası da karşıda görünüyor.') },
  { id: 'f-mt-umbrella', about: ['simon'], text: L('A green-and-white striped umbrella stands by Simon’s desk.', 'Simon’ın masasının yanında yeşil beyaz çizgili bir şemsiye duruyor.') },
  { id: 'f-mt-ink', about: ['simon'], text: L('In Simon’s drawer: blank catalogue cards from the 1880s and a bottle of iron-gall ink.', 'Simon’ın çekmecesinde: 1880’lerden kalma boş katalog kartları ve bir şişe demir-mazı mürekkebi.') },

  // ── Ostkai: the guard's desk, the bay from outside, the shop
  { id: 'f-mt-van-2135', time: '21:35', about: ['konrad'], text: L('21:35: Wiik Meteorites’ van at the loading bay, engine running, driver inside.', '21:35: Wiik Göktaşları’nın minibüsü yükleme kapısında; motor çalışıyor, sürücü içinde.') },
  { id: 'f-mt-someone-bay', text: L('At 21:35 Nils saw someone with an umbrella going in at the loading bay.', 'Nils 21:35’te şemsiyeli birinin yükleme kapısından içeri girdiğini gördü.') },
  { id: 'f-mt-astrid-in', time: '19:05', about: ['astrid'], text: L('19:05: Astrid Lindahl signed in as a visitor for her mother.', '19:05: Astrid Lindahl annesini görmeye gelen ziyaretçi olarak deftere yazıldı.') },
  { id: 'f-mt-astrid-out', time: '19:40', about: ['astrid'], text: L('19:40: Astrid Lindahl signed out.', '19:40: Astrid Lindahl çıkış yaptı.') },
  { id: 'f-mt-bay-2240', time: '22:40', text: L('At 22:40 Nils found the loading bay unlocked and locked it.', 'Nils 22:40’ta yükleme kapısını açık buldu ve kilitledi.') },
  { id: 'f-mt-simon-out', time: '18:05', about: ['simon'], text: L('Simon Ekdahl’s card went out by the staff door at 18:05 on Friday.', 'Simon Ekdahl’ın kartı cuma günü 18:05’te personel kapısından çıkış yaptı.') },
  { id: 'f-mt-nora-in', time: '20:28', about: ['nora'], text: L('Nora Falk’s card came in at the staff door at 20:28 on Friday.', 'Nora Falk’ın kartı cuma günü 20:28’de personel kapısından giriş yaptı.') },
  { id: 'f-mt-nora-out', time: '21:22', about: ['nora'], text: L('Nora Falk’s card went out at the staff door at 21:22.', 'Nora Falk’ın kartı 21:22’de personel kapısından çıkış yaptı.') },
  { id: 'f-mt-no-cards-tue', text: L('On Monday night no card was used at the staff door between 18:40 and 07:31.', 'Pazartesi gecesi 18:40 ile 07:31 arasında personel kapısında hiç kart kullanılmadı.') },
  { id: 'f-mt-cigarillos', text: L('Four cigarillo ends in the gutter by the loading bay, one hardly smoked.', 'Yükleme kapısının yanındaki olukta dört puro izmariti; biri neredeyse hiç içilmemiş.') },
  { id: 'f-mt-tyres', text: L('Wide tyre marks of a van in the wet grit by the bay.', 'Yükleme kapısının önündeki ıslak kumda bir minibüsün geniş lastik izleri.') },
  { id: 'f-mt-shop-umbrella', text: L('The museum shop sells green-and-white striped umbrellas; staff get one free.', 'Müze dükkânı yeşil beyaz çizgili şemsiyeler satıyor; personele bir tane bedava veriliyor.') },

  // ── the gallery
  { id: 'f-mt-motion-0152', time: '01:52', text: L('On Tuesday the gallery motion sensor first went off at 01:52.', 'Salı günü salonun hareket sensörü ilk kez 01:52’de tetiklendi.') },
  { id: 'f-mt-pried-inside', text: L('The fire door was forced from the inside: the bar is bent outwards and the splinters lie on the quay side.', 'Yangın kapısı içeriden zorlanmış: kol dışarı doğru eğilmiş, kıymıklar rıhtım tarafına düşmüş.') },
  { id: 'f-mt-keyed', text: L('Every case lock was turned with a key; there is not one scratch.', 'Vitrinlerin bütün kilitleri anahtarla açılmış; tek bir çizik bile yok.') },
  { id: 'f-mt-dust-rings', text: L('Inside the cases the dust rings round every iron are unbroken: nothing was even lifted.', 'Vitrinlerin içinde her demirin çevresindeki toz halkaları bozulmamış: hiçbir şey yerinden bile kaldırılmamış.') },
  { id: 'f-mt-simon-built', about: ['simon'], text: L('Simon Ekdahl designed and built the meteorite gallery in 2009.', 'Göktaşı salonunu 2009’da Simon Ekdahl tasarlayıp kurdu.') },

  // ── the lab
  { id: 'f-mt-key-wiped', text: L('Key G-3 has been wiped: no prints on it at all.', 'G-3 anahtarı silinmiş: üstünde hiç iz yok.') },
  { id: 'f-mt-hypoxia', text: L('Post-mortem: she died for lack of oxygen, around 21:50.', 'Otopsi: oksijensizlikten, saat 21:50 sularında öldü.') },
  { id: 'f-mt-knuckles', about: ['p-vera'], text: L('Her right knuckles are bruised and a nail is torn: she beat on something hard.', 'Sağ elinin parmak eklemleri morarmış, bir tırnağı kopmuş: sert bir şeye vurmuş.') },
  { id: 'f-mt-muonio', text: L('The “Brunnsvik” slice is Muonionalusta, a common Swedish iron (nickel 8.4 %), not Brunnsvik.', '“Brunnsvik” dilimi aslında Muonionalusta: sıradan bir İsveç demiri (nikel %8,4). Brunnsvik değil.') },
  { id: 'f-mt-new-etch', text: L('The slice was trimmed and etched with a trade etchant within the last two months.', 'Dilim son iki ay içinde kesilmiş ve piyasada satılan bir asitle dağlanmış.') },
  { id: 'f-mt-ink-fresh', text: L('The ink on the 1881 Brunnsvik card is weeks old, not a century.', '1881 tarihli Brunnsvik kartındaki mürekkep yüz yıllık değil, birkaç haftalık.') },
  { id: 'f-mt-man-2133', time: '21:33', text: L('At 21:33 a man on foot, a striped umbrella up, went in at the loading bay.', '21:33’te yürüyerek gelen, çizgili şemsiyesi açık bir adam yükleme kapısından içeri girdi.') },
  { id: 'f-mt-driver-stayed', text: L('The van’s dashcam: its driver’s door stayed shut from 21:19 until it drove off at 21:58.', 'Minibüsün araç kamerası: sürücü kapısı 21:19’dan, araç 21:58’de ayrılana kadar hiç açılmadı.') },
  { id: 'f-mt-wifi-2131', time: '21:31', about: ['simon'], text: L('A phone registered to Simon Ekdahl joined the museum’s staff Wi-Fi at 21:31 and left it at 22:04.', 'Simon Ekdahl adına kayıtlı bir telefon müzenin personel kablosuz ağına 21:31’de bağlandı, 22:04’te ayrıldı.') },

  // ── the workshop
  { id: 'f-mt-job-simon', about: ['simon', 'konrad'], text: L('Wiik’s job book, 14 October: a Muonionalusta slice trimmed to 212 g and etched “old style” for S. Ekdahl, cash.', 'Wiik’in iş defteri, 14 Ekim: S. Ekdahl için bir Muonionalusta dilimi 212 grama kesilmiş ve “eski usul” dağlanmış; nakit.') },
  { id: 'f-mt-etch-bench', text: L('On Wiik’s etching bench: trade ferric chloride and a card of test etches, one marked “old style, coarse”.', 'Wiik’in dağlama tezgâhında: piyasada satılan demir klorür ve deneme dağlamalarının dizildiği bir kart; biri “eski usul, kaba” diye işaretli.') },
  { id: 'f-mt-offcut', text: L('On the saw bench: freshly cut Muonionalusta offcuts in an envelope dated 14/10.', 'Testere tezgâhında: üstünde 14/10 tarihi olan bir zarfın içinde taze kesilmiş Muonionalusta kırpıntıları.') },

  // ── what people said
  { id: 'f-mt-nora-studio', about: ['nora'], text: L('Nora used the photo studio on Friday from 20:30 for a private job, against her contract.', 'Nora cuma günü 20:30’dan itibaren fotoğraf stüdyosunu, sözleşmesine aykırı olarak özel bir iş için kullandı.') },
  { id: 'f-mt-vera-2115', time: '21:15', about: ['nora', 'p-vera'], text: L('At 21:15 Nora saw Vera at her desk with two photographs and her hand lens.', 'Nora 21:15’te Vera’yı masasında, önünde iki fotoğraf ve elinde büyüteciyle gördü.') },
  { id: 'f-mt-jeweller-2140', time: '21:40', about: ['nora'], text: L('At 21:40 Nora handed prints to the jeweller on Storgata, two kilometres away.', 'Nora 21:40’ta iki kilometre ötede, Storgata’daki kuyumcuya baskıları teslim etti.') },
  { id: 'f-mt-g3-lost', about: ['nora'], text: L('Nora lost key G-3 at the harbour festival in July and never reported it.', 'Nora G-3 anahtarını temmuzda liman şenliğinde kaybetti ve hiç bildirmedi.') },
  { id: 'f-mt-keys-turn-up', about: ['nora', 'simon'], text: L('In August Simon told Nora not to worry about the key: “Keys always turn up.”', 'Ağustosta Simon, Nora’ya anahtarı dert etmemesini söyledi: “Anahtarlar hep bir yerden çıkar.”') },
  { id: 'f-mt-flash', about: ['nora'], text: L('Nora lights every tray with a low raking flash that shows numbers painted over.', 'Nora her tablayı alçaktan, yandan gelen bir flaşla aydınlatıyor; bu ışık üstü boyanmış numaraları gösteriyor.') },
  { id: 'f-mt-astrid-row', about: ['astrid', 'p-vera'], text: L('On Friday Astrid told her mother she was moving to Toronto in January; they quarrelled.', 'Astrid cuma günü annesine ocakta Toronto’ya taşınacağını söyledi; tartıştılar.') },
  { id: 'f-mt-taxi-2006', time: '20:06', about: ['astrid'], text: L('Astrid’s taxi took her from Ostkai at 19:42 to Vesterlund, arriving at 20:06.', 'Astrid’in taksisi onu 19:42’de Ostkai’den aldı, 20:06’da Vesterlund’a bıraktı.') },
  { id: 'f-mt-someone-trust', about: ['astrid', 'p-vera'], text: L('Vera told her daughter on Friday that something was wrong with the count, and that it was someone she trusted.', 'Vera cuma günü kızına sayımda bir terslik olduğunu ve bunun güvendiği biri olduğunu söyledi.') },
  { id: 'f-mt-astrid-flat', about: ['astrid'], text: L('Astrid inherits her mother’s flat.', 'Annesinin dairesi Astrid’e kalıyor.') },
  { id: 'f-mt-wiik-saw', about: ['konrad'], text: L('Konrad says a man went in at the bay while he sat in his van.', 'Konrad, kendisi minibüste otururken bir adamın yükleme kapısından girdiğini söylüyor.') },
  { id: 'f-mt-wiik-offer', about: ['konrad'], text: L('Konrad Wiik has offered to buy the whole meteorite collection if the gallery closes.', 'Konrad Wiik, salon kapanırsa bütün göktaşı koleksiyonunu satın almayı teklif etmiş.') },
  { id: 'f-mt-value', text: L('A real Brunnsvik slice with the museum’s 1881 card would be worth about €85,000.', 'Müzenin 1881 kartıyla gerçek bir Brunnsvik dilimi 85.000 avro kadar ederdi.') },
  { id: 'f-mt-simon-27y', about: ['simon', 'p-vera'], text: L('Simon has worked under Vera Lindahl for twenty-seven years, since he was nineteen.', 'Simon yirmi yedi yıldır, on dokuz yaşından beri Vera Lindahl’ın yanında çalışıyor.') },
  { id: 'f-mt-simon-polish', about: ['simon', 'konrad'], text: L('Simon admits he took a slice to Wiik’s workshop in October “to be re-polished”.', 'Simon ekimde Wiik’in atölyesine “yeniden parlatılsın diye” bir dilim götürdüğünü kabul ediyor.') },
  { id: 'f-mt-nils-foot', about: ['p-nils'], text: L('Nils: the man at the bay came on foot from the town end of the quay; the van’s driver never got out.', 'Nils: yükleme kapısındaki adam rıhtımın şehir tarafından yürüyerek geldi; minibüsün sürücüsü hiç inmedi.') },
  { id: 'f-mt-umbrella-striped', about: ['p-nils'], text: L('Nils: the umbrella was striped green and white, like the ones in the museum shop.', 'Nils: şemsiye yeşil beyaz çizgiliydi, müze dükkânındakiler gibi.') },
];
