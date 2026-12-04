// SERVER-ONLY. The Voicemail — every finding (fact). Sources are declared where a fact is found (documents, zones,
// details, claims, lab results, night forks). `about` only names people the sentence itself names: a trace found on
// the scene is never filed under a suspect before the player has made that link.
import type { FactDef } from '../../engine/types.ts';
import { L } from '../text.ts';

export const facts: FactDef[] = [
  // ── the briefing papers: the mother's statement, the message, the doctor, the causeway notice
  { id: 'f-vm-msg-2314', time: '23:14', about: ['p-sigrid'], text: L('At 23:14 a voice message from Elin’s phone reached her mother: she was safe, she was home.', '23:14’te Elin’in telefonundan annesine bir sesli mesaj geldi: iyiymiş, eve varmış.') },
  { id: 'f-vm-horn', text: L('Behind the voice on the message: a ship’s horn, one long low blast.', 'Mesajda sesin arkasında bir gemi düdüğü var: tek, uzun ve kalın.') },
  { id: 'f-vm-quiet', text: L('Apart from the horn, the message is quiet: no wind.', 'Düdük dışında mesaj sessiz: rüzgâr sesi yok.') },
  { id: 'f-vm-left-2145', time: '21:45', about: ['p-elin'], text: L('Elin left her mother’s dinner at 21:45 to drive home to the point.', 'Elin annesinin yemeğinden 21:45’te çıktı; arabayla buruna, eve gidiyordu.') },
  { id: 'f-vm-ring-home', about: ['p-sigrid'], text: L('Her mother asked Elin to ring when she got home.', 'Annesi, Elin’den eve varınca aramasını istedi.') },
  { id: 'f-vm-row', about: ['aksel', 'p-elin'], text: L('At dinner Elin and Aksel quarrelled; Aksel left at 22:15 in his pickup.', 'Yemekte Elin’le Aksel tartıştı; Aksel 22:15’te kamyonetiyle çıktı.') },
  // wave 10 (records): her mother heard Maren's alibi before anyone asked for it — a second route to the statement
  {
    id: 'f-vm-maren-said-office', about: ['maren'], records: ['s-vm-maren-office'],
    text: L('Maren left the dinner at 22:05, saying she would be at the Sundby Line office half the night.', 'Maren yemekten 22:05’te çıktı; gecenin yarısını Sundby Hattı ofisinde geçireceğini söyledi.'),
  },
  {
    id: 'f-vm-henrik-went', about: ['henrik'], records: ['s-vm-henrik-quay'],
    text: L('Henrik left the dinner at 20:30 to sit with the boats through the storm.', 'Henrik yemekten 20:30’da, fırtına boyunca gemilerin başında durmak için çıktı.'),
  },
  { id: 'f-vm-fall-look', text: L('The duty doctor: injuries consistent with a fall down a steep stair.', 'Nöbetçi hekim: yaralar dik bir merdivenden düşmeyle uyumlu.') },
  { id: 'f-vm-window-wide', text: L('First estimate of the time of death: between 21:30 and 00:30.', 'Ölüm saati için ilk tahmin: 21:30 ile 00:30 arası.') },
  { id: 'f-vm-closed-2320', time: '23:20', text: L('The Skarnes causeway barrier came down for the surge at 23:20 and went up at 01:50.', 'Skarnes geçidinin bariyeri fırtına kabarması yüzünden 23:20’de indi, 01:50’de kalktı.') },

  // ── the keeper's cottage
  { id: 'f-vm-rug', text: L('The runner at the top of the stairs is folded back on itself, but its rubber underlay is still stuck flat to the boards.', 'Merdivenin başındaki yolluk kendi üstüne katlanmış; ama alttaki kaydırmaz altlık hâlâ tahtaya dümdüz yapışık.') },
  { id: 'f-vm-balusters', text: L('Two balusters at the top are cracked outwards at hip height; the splinters are fresh.', 'Merdivenin başında iki tırabzan dikmesi kalça hizasında dışarı doğru çatlamış; kıymıklar taze.') },
  { id: 'f-vm-palm', text: L('A palm print on the top newel post, fingers pointing down the stairs.', 'En üstteki tırabzan babasında, parmakları merdivenden aşağıyı gösteren bir avuç izi.') },
  { id: 'f-vm-phone-step', text: L('Elin’s phone was found on the third step from the bottom, face down, dry and clean.', 'Elin’in telefonu alttan üçüncü basamakta bulundu: yüzüstü, kuru ve tertemiz.') },
  { id: 'f-vm-slipper', text: L('One of her slippers lay on the flagstones; the other was still on the landing at the top.', 'Terliklerinden biri taş zemindeydi; öbürü hâlâ yukarıdaki sahanlıktaydı.') },
  {
    id: 'f-vm-timetable', time: '23:00', about: ['p-elin'],
    text: L('On Elin’s timetable the last ferry to Ølund leaves Hallstedt at 23:00 every night; beside it she wrote “my goodnight hoot”.', 'Elin’in tarifesinde Ølund’a son feribot her gece 23:00’te Hallstedt’ten kalkıyor; yanına “iyi geceler düdüğüm” yazmış.'),
  },
  { id: 'f-vm-nordvik', about: ['p-elin'], text: L('Elin had signed a letter of intent: her 60 % of Sundby Line to Nordvik Shipping, signing on Monday 9 November.', 'Elin bir niyet mektubu imzalamıştı: Sundby Hattı’ndaki %60’ı Nordvik Denizcilik’e geçecek, imza 9 Kasım Pazartesi.') },
  { id: 'f-vm-md-out', text: L('Nordvik keeps the boats but not the present management.', 'Nordvik gemileri tutuyor ama mevcut yönetimi tutmuyor.') },
  { id: 'f-vm-route-closes', text: L('Under Nordvik the Ølund route closes on 31 March.', 'Nordvik’in elinde Ølund hattı 31 Mart’ta kapanıyor.') },
  { id: 'f-vm-lisbon', about: ['p-elin'], text: L('Elin had a one-way ticket to Lisbon for 14 November.', 'Elin’in 14 Kasım için Lizbon’a tek yön bileti vardı.') },
  { id: 'f-vm-loan', about: ['ida', 'p-elin'], text: L('In May Elin lent Ida Moen €18,000, to be paid back in full by 1 December.', 'Elin mayısta Ida Moen’e 18.000 avro borç vermiş; borç 1 Aralık’a kadar tamamen ödenecekmiş.') },
  { id: 'f-vm-rings', text: L('Two dried tea rings on the kitchen table, a hand apart, and only one mug.', 'Mutfak masasında aralarında bir karış olan iki kurumuş çay halkası, ama tek bir kupa.') },
  { id: 'f-vm-mug-washed', text: L('On the drainer a second mug, washed and turned upside down, a tea towel folded in three beside it.', 'Süzgeçte ikinci bir kupa: yıkanmış, ters çevrilmiş; yanında üçe katlanmış bir kurulama bezi.') },
  { id: 'f-vm-drip', text: L('Under the second coat hook, a dried tide-line on the boards where a wet coat hung; Elin’s own coat is dry.', 'İkinci askının altında, ıslak bir paltonun asılı durduğu yerde tahtada kurumuş bir su izi; Elin’in kendi paltosu kuru.') },
  { id: 'f-vm-door', text: L('The front door was on the latch; no marks on the lock.', 'Ön kapı mandaldaydı; kilitte iz yok.') },

  // ── the harbour
  { id: 'f-vm-ferry-cancelled', text: L('The 23:00 Hallstedt–Ølund sailing was cancelled at 21:40 for the storm.', '23:00 Hallstedt–Ølund seferi fırtına yüzünden 21:40’ta iptal edildi.') },
  { id: 'f-vm-gale', text: L('Wind at the pier head at 23:00: gusting 28 m/s.', '23:00’te mendirek başında rüzgâr: saniyede 28 metreye varan hamleler.') },
  { id: 'f-vm-blast-rule', text: L('Sundby Line rule since 1962: one long blast when the ferry leaves Hallstedt.', '1962’den beri Sundby Hattı kuralı: feribot Hallstedt’ten çıkarken tek bir uzun düdük.') },
  { id: 'f-vm-two-estates', about: ['maren', 'henrik'], text: L('Sundby Line has two dark grey estates with a white ship on the front doors: SL-1 is Maren’s, SL-2 is Henrik’s.', 'Sundby Hattı’nın ön kapılarında beyaz gemi olan iki koyu gri steyşın arabası var: SL-1 Maren’in, SL-2 Henrik’in.') },
  { id: 'f-vm-notice-maren', about: ['maren'], text: L('The cancellation notice in the office printer, printed at 21:40, is signed by Maren as managing director.', 'Ofisteki yazıcıda 21:40’ta basılmış iptal duyurusu, genel müdür sıfatıyla Maren imzalı.') },
  { id: 'f-vm-mess', text: L('In the Ølund’s mess: a blanket balled up on the bench, an empty aquavit bottle, a captain’s cap with H. A. inside the band.', 'Ølund’un mürettebat salonunda: sedirin üstünde buruşmuş bir battaniye, boş bir akvavit şişesi, bandında H. A. yazan bir kaptan kasketi.') },
  { id: 'f-vm-mooring', text: L('MS Skarven’s stern line parted in the night; a new one has been run.', 'MS Skarven’in kıç palamarı gece kopmuş; yenisi bağlanmış.') },
  { id: 'f-vm-gate-logged', text: L('The port office logs every vehicle through the harbour gate; a night officer is on from 18:00 to 06:00.', 'Liman kapısından geçen her araç liman ofisince kayda geçiriliyor; 18:00–06:00 arası bir gece memuru görevde.') },
  { id: 'f-vm-sailed-1610', text: L('On 16 October the weather was fair and the 23:00 to Ølund sailed on time.', '16 Ekim’de hava açıktı; 23:00 Ølund seferi vaktinde kalktı.') },
  { id: 'f-vm-board-drove', about: ['maren', 'p-elin'], text: L('After the board on 16 October, at 22:30, Maren drove Elin home.', '16 Ekim’deki yönetim kurulundan sonra, 22:30’da Elin’i eve Maren götürdü.') },

  // ── the causeway
  { id: 'f-vm-elin-in', time: '22:16', text: L('At 22:16 a car crossed onto the point.', '22:16’da bir araba buruna geçti.') },
  { id: 'f-vm-in-2229', time: '22:29', text: L('At 22:29 a second car crossed onto the point.', '22:29’da ikinci bir araba buruna geçti.') },
  { id: 'f-vm-out-2318', time: '23:18', text: L('At 23:18 a car crossed back off the point.', '23:18’de bir araba burundan geri geçti.') },
  { id: 'f-vm-barrier-2331', time: '23:31', text: L('At 23:31 a vehicle stopped at the lowered barrier and got no further.', '23:31’de bir araç inik bariyerin önünde durdu, daha ileri gidemedi.') },
  { id: 'f-vm-emblem', text: L('The camera caught the 22:29 car: a dark estate with a pale ship emblem on its front door.', 'Kamera 22:29’daki arabayı yakalamış: ön kapısında soluk bir gemi amblemi olan koyu renk bir steyşın.') },
  { id: 'f-vm-pickup-2331', time: '23:31', text: L('At 23:31 a pickup with a roof rack sat at the lowered barrier, then turned in three goes and left at 23:38.', '23:31’de port bagajlı bir kamyonet inik bariyerin önünde bekledi, sonra üç manevrada dönüp 23:38’de gitti.') },
  { id: 'f-vm-cans', text: L('In the verge by the barrier post: two empty beer cans and an aquavit miniature, beaded with rain.', 'Bariyer direğinin dibindeki otlukta: yağmurdan boncuk boncuk olmuş iki boş bira kutusu ve küçük bir akvavit şişesi.') },
  { id: 'f-vm-ruts', text: L('Deep ruts in the verge where a heavy vehicle turned in three goes.', 'Otlukta, ağır bir aracın üç manevrada döndüğü derin tekerlek izleri.') },
  { id: 'f-vm-lens', text: L('The barrier camera sees cars, not faces; in rain the plates are unreadable.', 'Bariyer kamerası arabaları görür, yüzleri değil; yağmurda plakalar okunmaz.') },

  // ── Sundby House
  { id: 'f-vm-conservatory', about: ['maren'], text: L('Maren was offered a place at the Copenhagen Conservatory in 2011 and gave it up when her father died that autumn.', 'Maren’e 2011’de Kopenhag Konservatuvarı’ndan yer çıkmış; babası o sonbahar ölünce vazgeçmiş.') },
  { id: 'f-vm-tell-tonight', about: ['p-elin'], text: L('On the back of Elin’s place card, in her hand: “Tonight. Tell them.”', 'Elin’in yer kartının arkasında, kendi el yazısıyla: “Bu gece. Söyle onlara.”') },
  { id: 'f-vm-forwarded', text: L('The 23:14 message carries the label “Forwarded”: it was sent on from an older message.', '23:14 mesajının altında “İletildi” yazıyor: daha eski bir mesajdan iletilmiş.') },

  // ── her phone (extraction)
  { id: 'f-vm-missed-aksel', about: ['aksel'], text: L('Aksel rang Elin at 22:33 and 22:47; she did not answer.', 'Aksel, Elin’i 22:33’te ve 22:47’de aradı; açmadı.') },
  { id: 'f-vm-unlock-2313', time: '23:13', text: L('Elin’s phone was unlocked with its code at 23:13.', 'Elin’in telefonunun kilidi 23:13’te şifreyle açıldı.') },
  { id: 'f-vm-original-ida', time: '23:02', about: ['ida'], text: L('The original voice note went from Elin to Ida Moen on 16 October at 23:02.', 'Asıl sesli mesaj 16 Ekim’de saat 23:02’de Elin’den Ida Moen’e gitmiş.') },
  { id: 'f-vm-still', text: L('The phone’s motion sensor: still from 23:16 until it was found.', 'Telefonun hareket sensörü: 23:16’dan bulunana kadar kıpırdamamış.') },

  // ── the port officer's night book
  { id: 'f-vm-sl2-1748', time: '17:48', about: ['henrik'], text: L('SL-2, Henrik’s estate, came through the harbour gate at 17:48 and did not leave before morning.', 'Henrik’in arabası SL-2 liman kapısından 17:48’de girdi ve sabaha kadar çıkmadı.') },
  { id: 'f-vm-noanswer', about: ['henrik'], text: L('When the Skarven’s line parted at 22:35 the port officer rang Henrik three times; no answer.', 'Skarven’in palamarı 22:35’te kopunca liman memuru Henrik’i üç kez aradı; cevap yok.') },
  { id: 'f-vm-aksel-skipper', time: '22:50', about: ['aksel'], text: L('At 22:50 Aksel left the Skipper bar, unsteady, and drove off up the coast road.', '22:50’de Aksel Skipper barından sendeleyerek çıktı ve arabasıyla sahil yoluna saptı.') },
  { id: 'f-vm-office-dark', text: L('At 23:00 the port officer found the Sundby Line office dark and locked.', '23:00’te liman memuru Sundby Hattı ofisini karanlık ve kilitli buldu.') },
  { id: 'f-vm-sl1-2352', time: '23:52', about: ['maren'], text: L('SL-1, Maren’s estate, came through the harbour gate at 23:52.', 'Maren’in arabası SL-1 liman kapısından 23:52’de girdi.') },
  { id: 'f-vm-wet-2355', about: ['maren'], text: L('At 23:55 Maren came onto the quay wet through and said she had been in the office since ten.', '23:55’te Maren sırılsıklam rıhtıma çıktı ve saat ondan beri ofiste olduğunu söyledi.') },
  { id: 'f-vm-henrik-mess', about: ['henrik'], text: L('At 06:40 Henrik came up from the Ølund’s mess.', '06:40’ta Henrik Ølund’un mürettebat salonundan çıktı.') },

  // ── the lab
  { id: 'f-vm-watch-spike', text: L('From 22:38 to 22:49 Elin’s pulse ran at 118–132 without a single step.', '22:38’den 22:49’a kadar Elin’in nabzı tek adım atmadan 118–132 arasında seyretmiş.') },
  { id: 'f-vm-watch-2250', time: '22:50', text: L('Elin’s watch recorded her last pulse at 22:50.', 'Elin’in saati son nabzını 22:50’de kaydetti.') },
  { id: 'f-vm-grip', about: ['p-elin'], text: L('On Elin’s right upper arm: four small round bruises and a thumb mark, made around the time of death.', 'Elin’in sağ üst kolunda dört küçük yuvarlak morluk ve bir başparmak izi; ölüm saatine yakın oluşmuş.') },
  { id: 'f-vm-sober', text: L('No alcohol in Elin’s blood.', 'Elin’in kanında alkol yok.') },
  { id: 'f-vm-print-maren', about: ['maren'], text: L('The last thumbprint on the screen of Elin’s phone is Maren’s.', 'Elin’in telefon ekranındaki son başparmak izi Maren’e ait.') },
  { id: 'f-vm-horn-olund', text: L('The horn on the message is MS Ølund’s departure blast.', 'Mesajdaki düdük, MS Ølund’un kalkış düdüğü.') },

  // ── people's papers
  { id: 'f-vm-bar-2248', time: '22:48', about: ['aksel'], text: L('Aksel paid at the Skipper bar at 22:48: four lagers, two aquavits.', 'Aksel Skipper barında 22:48’de hesabı ödedi: dört bira, iki akvavit.') },
  { id: 'f-vm-onair', about: ['ida'], text: L('Ida read the storm bulletins live from studio 2 at 22:30, 23:00 and 23:30.', 'Ida 22:30, 23:00 ve 23:30’daki fırtına bültenlerini 2 numaralı stüdyodan canlı okudu.') },
  { id: 'f-vm-ida-file', about: ['ida'], text: L('On Ida’s screen: a sound file called ELIN_ferries_interview, last edited on Thursday.', 'Ida’nın ekranında ELIN_feribot_roportaj adında bir ses dosyası; en son perşembe günü düzenlenmiş.') },

  // ── what people said
  { id: 'f-vm-maren-pin', about: ['maren'], text: L('Maren set up Elin’s phone and chose its code: their father’s birthday.', 'Elin’in telefonunu Maren kurmuş, şifresini de o seçmiş: babalarının doğum günü.') },
  { id: 'f-vm-maren-fifteen', about: ['maren'], text: L('Maren has run Sundby Line for fifteen years, since their father died.', 'Maren, babaları öldüğünden beri on beş yıldır Sundby Hattı’nı yönetiyor.') },
  { id: 'f-vm-father-split', about: ['maren', 'p-elin'], text: L('Their father left Elin 60 % of Sundby Line and Maren 20 %.', 'Babaları Sundby Hattı’nın %60’ını Elin’e, %20’sini Maren’e bıraktı.') },
  { id: 'f-vm-maren-knew-2235', about: ['maren'], text: L('Maren knows the Skarven’s line parted at 22:35.', 'Maren, Skarven’in palamarının 22:35’te koptuğunu biliyor.') },
  { id: 'f-vm-maren-there', about: ['maren'], text: L('Maren admits she was at the cottage on Friday night.', 'Maren cuma gecesi burundaki evde olduğunu kabul ediyor.') },
  { id: 'f-vm-henrik-asleep', about: ['henrik'], text: L('Henrik slept through Friday night, drunk, in the Ølund’s mess.', 'Henrik cuma gecesini Ølund’un mürettebat salonunda sarhoş uyuyarak geçirdi.') },
  { id: 'f-vm-maren-recorded', about: ['maren', 'ida'], text: L('On 16 October Maren held Elin’s phone at the cottage door and had her record the message twice.', '16 Ekim’de Maren evin kapısında Elin’in telefonunu tuttu ve mesajı ona iki kez kaydettirdi.') },
];
