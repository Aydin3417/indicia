// SERVER-ONLY. Night Passage — every finding (fact). Sources are declared where a fact is found (documents, zones,
// details, claims, lab results, the night forks). `about` only names people the sentence itself names: a trace on the
// scene is never filed under a suspect before the player has made that link. Rakel's notebook names nobody, so its
// facts are filed under nobody: the birds are the player's to decode.
import type { FactDef } from '../../engine/types.ts';
import { L } from '../text.ts';

export const facts: FactDef[] = [
  // ── the papers on the desk at the start: the first officer, the volunteer, the doctor, the weather station
  { id: 'f-sv-found-0610', time: '06:10', about: ['liv', 'p-rakel'], text: L('At 06:10 on Thursday Liv Sandberg found Rakel Hovde at the foot of the lighthouse.', 'Perşembe sabahı 06:10’da Liv Sandberg, Rakel Hovde’yi fenerin dibinde buldu.') },
  { id: 'f-sv-door-shut', about: ['p-rakel'], text: L('The tower door was shut on its latch; Rakel’s tower key was in her pocket.', 'Kule kapısı mandalına oturmuş, kapalıydı; Rakel’in kule anahtarı cebindeydi.') },
  {
    // the first officer wrote down the assistant warden's evening before anyone questioned her — a second route
    id: 'f-sv-jorunn-said', about: ['jorunn'], records: ['s-sv-jorunn-hut'],
    text: L('Jorunn Vik told the first officer she was in the ringing hut from half past nine until eleven, then in the common room.', 'Jorunn Vik ilk gelen polise dokuz buçuktan on bire kadar halkalama kulübesinde, sonra ortak salonda olduğunu söyledi.'),
  },
  {
    id: 'f-sv-liv-said', about: ['liv'], records: ['s-sv-liv-slept'],
    text: L('Liv Sandberg says the wind woke her at half past eleven and she sat up with Jorunn until one.', 'Liv Sandberg rüzgârın onu on bir buçukta uyandırdığını, saat bire kadar Jorunn’la oturduğunu söylüyor.'),
  },
  { id: 'f-sv-lamp-off', about: ['p-rakel'], text: L('Rakel’s head torch was switched off. On the gallery she never switched it off.', 'Rakel’in kafa lambası kapalıydı. Balkonda onu hiç kapatmazdı.') },
  { id: 'f-sv-fall', text: L('Injuries of a fall from height onto rock.', 'Yüksekten kayalığa düşmeye uyan yaralar.') },
  { id: 'f-sv-height-158', about: ['p-rakel'], text: L('Rakel Hovde was 158 centimetres tall.', 'Rakel Hovde’nin boyu 158 santimetreydi.') },
  { id: 'f-sv-window', text: L('First estimate of the time of death: between 22:00 and 02:00.', 'Ölüm saati için ilk tahmin: 22:00 ile 02:00 arası.') },
  { id: 'f-sv-wind-s', text: L('Until 23:10 the night was dry, the wind light and southerly.', '23:10’a kadar gece kuruydu; rüzgâr hafif, güneyden.') },
  { id: 'f-sv-rain-2315', time: '23:15', text: L('At 23:15 the rain began and the wind went round to a south-westerly gale.', '23:15’te yağmur başladı; rüzgâr lodosa çevirip fırtınaya dönüştü.') },

  // ── the lighthouse
  { id: 'f-sv-latch', text: L('The tower door’s iron latch drops shut with a clang that carries; from inside it opens by its handle.', 'Kule kapısının demir mandalı uzağa kadar duyulan bir şangırtıyla düşer; içeriden kolu çevrilerek açılır.') },
  { id: 'f-sv-rail-120', text: L('The gallery rail is solid iron and 120 centimetres high.', 'Balkon korkuluğu som demir ve 120 santimetre yüksekliğinde.') },
  { id: 'f-sv-scuffs', text: L('By the rail, fresh scrapes on the gallery boards, the kind boot heels leave when they are dragged.', 'Korkuluğun dibinde, balkon tahtalarında yeni sürtme izleri; sürüklenen bot topuklarının bıraktığı türden.') },
  { id: 'f-sv-ring-found', text: L('On the gallery boards lay a loose aluminium bird ring, a falcon size, numbered 4A1135.', 'Balkon tahtalarında, doğan boyunda, 4A1135 numaralı, boşta duran alüminyum bir kuş halkası vardı.') },
  { id: 'f-sv-sevens', text: L('On the count sheet, from the 22:50 line on, every seven has a bar through it. Above that line, none do.', 'Sayım kâğıdında 22:50 satırından itibaren bütün yedilerin ortasında bir çizgi var. O satırın üstündekilerin hiçbirinde yok.') },
  { id: 'f-sv-one-mug', text: L('In the lantern room stands Rakel’s enamel mug with cold coffee in it, and no thermos.', 'Fener odasında içinde soğumuş kahve olan emaye kupası duruyor; termos yok.') },
  { id: 'f-sv-tally-rain', text: L('Rakel’s count sheet records redwings passing every ten minutes from 23:20 to 00:30.', 'Rakel’in sayım kâğıdına göre 23:20’den 00:30’a kadar her on dakikada kızıl ardıçlar geçmiş.') },
  { id: 'f-sv-tally-0030', time: '00:30', text: L('The count sheet has a line every ten minutes from 22:00 to 00:30, then stops.', 'Sayım kâğıdında 22:00’den 00:30’a kadar her on dakikada bir satır var, sonra bitiyor.') },

  // ── Rakel's notebook (the birds are people; the player decodes them)
  { id: 'f-sv-nb-home', text: L('Rakel’s notebook, Monday: ring 4A1133 “came home” from Abu Dhabi.', 'Rakel’in defteri, pazartesi: 4A1133 numaralı halka Abu Dabi’den “eve döndü”.') },
  { id: 'f-sv-nb-boat', text: L('Rakel’s notebook, Monday: the Cuckoo and the Wryneck came off the morning boat.', 'Rakel’in defteri, pazartesi: Guguk Kuşu ile Boyunçeviren sabah teknesinden indi.') },
  { id: 'f-sv-nb-wryneck', text: L('Rakel’s notebook, Tuesday: the Wryneck wants the series; she will let it have it.', 'Rakel’in defteri, salı: Boyunçeviren seriyi istiyor; Rakel ona vermeye karar vermiş.') },
  { id: 'f-sv-nb-july', text: L('Rakel’s notebook, Tuesday: she asked the Cuckoo about July again; “an eagle owl”.', 'Rakel’in defteri, salı: Guguk Kuşu’na temmuzu yine sormuş; cevap: “bir puhu”.') },
  { id: 'f-sv-nb-warbler', text: L('Rakel’s notebook, Tuesday: the Willow Warbler is out on the heath at night with its little machine.', 'Rakel’in defteri, salı: Söğütbülbülü geceleri küçük makinesiyle fundalıkta.') },
  { id: 'f-sv-nb-coffee', time: '21:40', text: L('Rakel’s notebook, Wednesday: at 21:40 the Cuckoo brought her coffee on the gallery.', 'Rakel’in defteri, çarşamba: 21:40’ta Guguk Kuşu balkona kahvesini getirdi.') },
  { id: 'f-sv-nb-tomorrow', text: L('Rakel’s notebook, Wednesday: she told the Cuckoo she would ring the Ringing Centre in the morning, then the police.', 'Rakel’in defteri, çarşamba: Guguk Kuşu’na sabah Halkalama Merkezi’ni, sonra polisi arayacağını söylemiş.') },
  { id: 'f-sv-nb-2200', time: '22:00', text: L('Rakel’s notebook, Wednesday, her last line: at 22:00 the thrushes were beginning.', 'Rakel’in defteri, çarşamba, son satır: 22:00’de ardıç kuşları geçmeye başlamış.') },

  // ── the station house
  { id: 'f-sv-complaint', about: ['mats'], text: L('A draft letter to Mats Saltvik’s dean: Rakel withdraws her consent to his using the station’s series.', 'Mats Saltvik’in dekanına yazılmış bir taslak mektup: Rakel, istasyonun serisini kullanmasına verdiği izni geri çekiyor.') },
  { id: 'f-sv-dontsend', about: ['p-rakel'], text: L('In the margin of the draft, in pencil, dated Tuesday: “Don’t send. Let him.”', 'Taslağın kenarında, kurşun kalemle, salı tarihli: “Gönderme. Bırak alsın.”') },
  { id: 'f-sv-envelope', about: ['p-rakel'], text: L('On Rakel’s desk, an empty envelope from the Ringing Centre, postmarked 2 October.', 'Rakel’in masasında Halkalama Merkezi’nden gelmiş, 2 Ekim damgalı boş bir zarf.') },
  { id: 'f-sv-copy-screen', text: L('On the office computer: “Copy complete 00:10 — 412 000 records, 1992–2026.”', 'Ofis bilgisayarının ekranında: “Kopyalama tamamlandı 00:10 — 412 000 kayıt, 1992–2026.”') },
  { id: 'f-sv-drive', about: ['mats'], text: L('In Mats Saltvik’s bag in the dormitory, an external drive labelled “SKARVØY 1992–2026”.', 'Mats Saltvik’in yatakhanedeki çantasında “SKARVØY 1992–2026” etiketli harici bir disk.') },
  { id: 'f-sv-earplugs', about: ['mats'], text: L('On Mats Saltvik’s pillow, a box of earplugs, still sealed.', 'Mats Saltvik’in yastığında, ambalajı açılmamış bir kutu kulak tıkacı.') },
  { id: 'f-sv-rule', text: L('Inside the cover of Rakel’s first notebook, 1992: whoever comes to Skarvøy is named for the first bird she rings on the day they arrive.', 'Rakel’in 1992 tarihli ilk defterinin kapağının içinde: Skarvøy’e gelen herkes, geldiği gün halkaladığı ilk kuşun adını alır.') },
  { id: 'f-sv-arr-arne', about: ['arne'], text: L('Arne Rønning came to Skarvøy as the station’s boatman on 2 April 1993.', 'Arne Rønning, 2 Nisan 1993’te istasyonun teknecisi olarak Skarvøy’e geldi.') },
  { id: 'f-sv-arr-jorunn', about: ['jorunn'], text: L('Jorunn Vik first came to Skarvøy on 14 May 2014.', 'Jorunn Vik Skarvøy’e ilk kez 14 Mayıs 2014’te geldi.') },
  { id: 'f-sv-arr-mats', about: ['mats'], text: L('Mats Saltvik first came to Skarvøy on 9 September 2019.', 'Mats Saltvik Skarvøy’e ilk kez 9 Eylül 2019’da geldi.') },
  { id: 'f-sv-crib', time: '00:58', text: L('On the common-room table, a cribbage board and a score: “J 121 – L 96, 00:58”.', 'Ortak salonun masasında bir krib tahtası ve bir skor: “J 121 – L 96, 00:58”.') },
  { id: 'f-sv-boots', about: ['liv'], text: L('In the drying room, Liv’s boots are soaked through, with heather seeds caught in the laces.', 'Kurutma odasında Liv’in botları sırılsıklam; bağcıklarına funda tohumları takılmış.') },
  { id: 'f-sv-burned', about: ['jorunn'], text: L('In the stove in Jorunn’s room, the charred corner of a Ringing Centre letter: “…4A1133… falconry… Abu Dhabi…”.', 'Jorunn’un odasındaki sobada, Halkalama Merkezi’nden gelmiş bir mektubun kömürleşmiş köşesi: “…4A1133… şahin terbiyesi… Abu Dabi…”.') },
  { id: 'f-sv-buyer', about: ['jorunn'], text: L('In Jorunn’s drawer, a note in her hand: “Bergen — 3 peregrine chicks — 60 000 — paid 18.7.”', 'Jorunn’un çekmecesinde onun el yazısıyla bir not: “Bergen — 3 gökdoğan yavrusu — 60 000 — ödendi 18.7.”') },

  // ── the ringing hut
  { id: 'f-sv-chicks', text: L('Ring register, 12 June 2025: three peregrine chicks on the north cliff, rings 4A1132–4A1134, ringers R.H. and J.V.', 'Halka defteri, 12 Haziran 2025: kuzey yarda üç gökdoğan yavrusu, 4A1132–4A1134 halkaları, halkalayanlar R.H. ve J.V.') },
  { id: 'f-sv-first-2026', about: ['liv'], text: L('Ring register, 3 August 2026, the day the new volunteer L. Sandberg came: the first bird of the day was a willow warbler.', 'Halka defteri, 3 Ağustos 2026, yeni gönüllü L. Sandberg’in geldiği gün: günün ilk kuşu bir söğütbülbülü.') },
  { id: 'f-sv-hand-jv', about: ['jorunn'], text: L('In the ring register, every seven Jorunn writes has a bar through it.', 'Halka defterinde Jorunn’un yazdığı her yedinin ortasında bir çizgi var.') },
  { id: 'f-sv-hand-rh', about: ['p-rakel'], text: L('On every sheet in the count binder, Rakel writes her sevens without a bar.', 'Sayım klasöründeki bütün kâğıtlarda Rakel yedilerini çizgisiz yazıyor.') },
  { id: 'f-sv-string-gap', text: L('The string of falcon rings on its hook in the hut begins at 4A1136; 4A1135 is missing.', 'Kulübedeki çiviye asılı doğan halkası dizisi 4A1136’dan başlıyor; 4A1135 eksik.') },
  { id: 'f-sv-rain-rule', text: L('The night-count rules: in rain or a headwind the thrushes do not pass; write RAIN and a nought.', 'Gece sayımı kuralları: yağmurda ya da karşı rüzgârda ardıç kuşları geçmez; YAĞMUR yaz, yanına sıfır koy.') },
  { id: 'f-sv-tue-rain', about: ['p-rakel'], text: L('Rakel’s count sheet for Tuesday night: “23:10 RAIN · 0” on every line to the end.', 'Rakel’in salı gecesi sayım kâğıdı: “23:10 YAĞMUR · 0”, sonuna kadar her satırda.') },
  { id: 'f-sv-nest-jv', text: L('Nest card, peregrine, north cliff: “2 July 2025: nest empty. Eagle owl suspected. J.V.”', 'Yuva kartı, gökdoğan, kuzey yar: “2 Temmuz 2025: yuva boş. Puhudan şüpheleniliyor. J.V.”') },
  { id: 'f-sv-no-owl', text: L('The station’s island list: eagle owl, last recorded on Skarvøy in 2011.', 'İstasyonun ada listesi: puhu, Skarvøy’de en son 2011’de kaydedilmiş.') },
  { id: 'f-sv-thermos', text: L('In the hut’s drying rack, the station thermos, washed and turned upside down.', 'Kulübenin kurutmalığında istasyonun termosu, yıkanmış ve ters çevrilmiş.') },

  // ── the jetty
  { id: 'f-sv-boat-mon', about: ['jorunn', 'mats'], text: L('Boat log, Monday 07:30 from Hallstedt: J. Vik and M. Saltvik.', 'Tekne defteri, pazartesi 07:30 Hallstedt’ten: J. Vik ve M. Saltvik.') },
  { id: 'f-sv-hours-wed', about: ['arne'], text: L('Boat log, Wednesday 17:00, the last entry: engine hours 1 412.6.', 'Tekne defteri, çarşamba 17:00, son kayıt: motor saati 1 412,6.') },
  { id: 'f-sv-hours', text: L('The boat’s engine-hour meter now reads 1 414.0.', 'Teknenin motor saati sayacı şimdi 1 414,0’ı gösteriyor.') },
  { id: 'f-sv-salt', text: L('Fresh salt crust on the boat’s windscreen; spray dried white on the seats.', 'Teknenin ön camında taze tuz kabuğu; koltuklarda bembeyaz kurumuş serpinti.') },
  { id: 'f-sv-knot', text: L('The boat is moored with hasty half hitches; every other line on the jetty is tied with a bowline.', 'Tekne aceleyle atılmış yarım bağlarla bağlanmış; iskeledeki öbür bütün halatlarda izbarço bağı var.') },
  { id: 'f-sv-ward-card', about: ['arne'], text: L('In Arne’s cabin, a card: “Long-stay ward, Hallstedt hospital — ring any time, day or night.”', 'Arne’nin kulübesinde bir kart: “Uzun süreli bakım servisi, Hallstedt hastanesi — gece gündüz arayabilirsiniz.”') },
  { id: 'f-sv-oilskin', about: ['arne'], text: L('Arne’s oilskin hangs by his stove, still damp, salt dried white on the sleeves.', 'Arne’nin muşambası sobasının yanında asılı, hâlâ nemli; kollarında tuz beyaz beyaz kurumuş.') },
  { id: 'f-sv-signal', text: L('A sign at the end of the jetty: “Mobile signal: here, and nowhere else on the island.”', 'İskelenin ucunda bir tabela: “Telefon çeker: burada, adanın başka hiçbir yerinde değil.”') },

  // ── the heath
  { id: 'f-sv-recorder-ls', about: ['liv'], text: L('On the sound recorder on the heath, a label: “L. Sandberg — night calls”.', 'Fundalıktaki ses kayıt cihazında bir etiket: “L. Sandberg — gece ötüşleri”.') },
  { id: 'f-sv-heath-400', text: L('The recorder stands four hundred metres from the tower, across the heath.', 'Kayıt cihazı kuleden dört yüz metre uzakta, fundalığın öbür ucunda duruyor.') },
  { id: 'f-sv-anchors', text: L('Above the eyrie ledge on the north cliff, two climbing anchors with a tag: “R.H. / J.V. 2025”.', 'Kuzey yardaki yuva çıkıntısının üstünde iki tırmanış ankrajı ve bir etiket: “R.H. / J.V. 2025”.') },
  { id: 'f-sv-net-board', text: L('The net board: Wednesday’s last round 17:30, Thursday’s first round due at 06:10.', 'Ağ panosu: çarşambanın son turu 17:30, perşembenin ilk turu 06:10’da.') },

  // ── the long-stay ward (across the water)
  { id: 'f-sv-call-2241', time: '22:41', about: ['arne'], text: L('Ward night log: at 22:41 the night nurse rang Arne Rønning on Skarvøy.', 'Servis gece defteri: gece hemşiresi 22:41’de Skarvøy’deki Arne Rønning’i aradı.') },
  { id: 'f-sv-ward-2352', time: '23:52', about: ['arne'], text: L('Ward night log: at 23:52 Arne Rønning arrived by boat, soaked, and sat with his wife.', 'Servis gece defteri: 23:52’de Arne Rønning tekneyle geldi; sırılsıklamdı, karısının yanına oturdu.') },
  { id: 'f-sv-ward-0430', time: '04:30', about: ['arne'], text: L('Ward night log: at 04:30 Arne Rønning left the ward.', 'Servis gece defteri: 04:30’da Arne Rønning servisten ayrıldı.') },
  { id: 'f-sv-chair', text: L('In room 6, a chair pulled close to the bed; under it, a ring of salt water dried white on the floor.', '6 numaralı odada yatağa iyice yanaştırılmış bir sandalye; altında, yerde beyaz beyaz kurumuş tuzlu su halkası.') },
  { id: 'f-sv-eva', about: ['arne'], text: L('Eva Rønning, 59, has been on the long-stay ward since March.', 'Eva Rønning, 59 yaşında, marttan beri uzun süreli bakım servisinde yatıyor.') },

  // ── the lab
  { id: 'f-sv-grip', text: L('Post-mortem: bruises on both upper arms, made before death by two hands, from the front.', 'Otopsi: iki kolunun üst kısmında ölümden önce oluşmuş morluklar; önden, iki elle kavranmış.') },
  { id: 'f-sv-backwards', text: L('Post-mortem: she landed on her back; she went over the rail backwards.', 'Otopsi: sırtüstü düşmüş; korkuluğun üstünden geriye doğru gitmiş.') },
  { id: 'f-sv-coffee-stomach', text: L('Post-mortem: coffee in her stomach, drunk about an hour before death.', 'Otopsi: midesinde ölümden yaklaşık bir saat önce içilmiş kahve.') },
  { id: 'f-sv-tod', text: L('Post-mortem: death between 22:00 and midnight.', 'Otopsi: ölüm 22:00 ile gece yarısı arasında.') },
  { id: 'f-sv-pc-copy', time: '21:31', about: ['mats'], text: L('Office computer: a copy job under M. Saltvik’s login ran from 21:31 to 00:10.', 'Ofis bilgisayarı: M. Saltvik’in kullanıcı adıyla bir kopyalama işi 21:31’den 00:10’a kadar sürdü.') },
  { id: 'f-sv-pc-idle', text: L('Office computer: no key pressed and no mouse moved between 21:34 and 00:08.', 'Ofis bilgisayarı: 21:34 ile 00:08 arasında ne bir tuşa basılmış ne de fare oynatılmış.') },
  { id: 'f-sv-rec-calls', text: L('The heath recording: thrush calls overhead from 22:00, dozens a minute.', 'Fundalık kaydı: 22:00’den itibaren tepeden geçen ardıç ötüşleri, dakikada onlarcası.') },
  { id: 'f-sv-rec-latch', time: '22:38', text: L('The heath recording, 22:38: an iron latch, from the direction of the tower.', 'Fundalık kaydı, 22:38: kule yönünden bir demir mandal sesi.') },
  { id: 'f-sv-rec-thud', time: '22:46', text: L('The heath recording, 22:46: a cry from the tower, cut off, and a heavy fall.', 'Fundalık kaydı, 22:46: kule yönünden yarıda kesilen bir çığlık ve ağır bir düşüş sesi.') },
  { id: 'f-sv-rec-whisper', time: '22:46', text: L('The heath recording, 22:46, close to the microphone: a girl’s whisper, “What was that?”', 'Fundalık kaydı, 22:46, mikrofonun dibinde: bir kızın fısıltısı, “O neydi?”') },
  { id: 'f-sv-rec-latch2', time: '22:52', text: L('The heath recording, 22:52: the iron latch again.', 'Fundalık kaydı, 22:52: yine demir mandal.') },
  { id: 'f-sv-rec-quiet', time: '23:12', text: L('The heath recording: the last thrush call at 23:12; from 23:15 only rain and wind.', 'Fundalık kaydı: son ardıç ötüşü 23:12’de; 23:15’ten sonra yalnızca yağmur ve rüzgâr.') },
  { id: 'f-sv-track', time: '23:05', text: L('The boat’s plotter: it left the jetty at 23:05 and lay at the hospital quay from 23:44 to 04:40.', 'Teknenin rota cihazı: 23:05’te iskeleden ayrılmış, 23:44’ten 04:40’a kadar hastane rıhtımında durmuş.') },
  { id: 'f-sv-track-back', time: '05:25', text: L('The boat’s plotter: back at the Skarvøy jetty at 05:25.', 'Teknenin rota cihazı: 05:25’te Skarvøy iskelesine geri dönmüş.') },
  { id: 'f-sv-recovery', text: L('Ringing Centre: ring 4A1133, a peregrine ringed as a chick on Skarvøy in June 2025, read on a falconer’s bird in Abu Dhabi.', 'Halkalama Merkezi: Haziran 2025’te Skarvøy’de yavruyken halkalanan 4A1133 numaralı gökdoğan, Abu Dabi’de bir şahincinin kuşunda okunmuş.') },
  { id: 'f-sv-first-1993', text: L('Ringing Centre archive, 2 April 1993: the first bird ringed on Skarvøy that day was an eider.', 'Halkalama Merkezi arşivi, 2 Nisan 1993: o gün Skarvøy’de halkalanan ilk kuş bir pufla.') },
  { id: 'f-sv-first-2014', text: L('Ringing Centre archive, 14 May 2014: the first bird ringed on Skarvøy that day was a cuckoo.', 'Halkalama Merkezi arşivi, 14 Mayıs 2014: o gün Skarvøy’de halkalanan ilk kuş bir guguk kuşu.') },
  { id: 'f-sv-first-2019', text: L('Ringing Centre archive, 9 September 2019: the first bird ringed on Skarvøy that day was a wryneck.', 'Halkalama Merkezi arşivi, 9 Eylül 2019: o gün Skarvøy’de halkalanan ilk kuş bir boyunçeviren.') },
  { id: 'f-sv-mast-mats', time: '22:43', about: ['mats'], text: L('Phone company: M. Saltvik’s phone was on a call through the Skarvøy mast from 22:43 to 22:58.', 'Telefon şirketi: M. Saltvik’in telefonu 22:43’ten 22:58’e kadar Skarvøy baz istasyonu üzerinden görüşmedeydi.') },
  { id: 'f-sv-ring-worn', text: L('Ring 4A1135 is polished smooth inside and slightly oval: worn on a finger for more than a year.', '4A1135 numaralı halkanın içi parlayıp pürüzsüzleşmiş, hafifçe ovalleşmiş: bir yıldan uzun süre bir parmakta taşınmış.') },

  // ── what people said
  { id: 'f-sv-cards', about: ['jorunn', 'liv'], text: L('Jorunn and Liv played cribbage in the common room from about 23:25 until one.', 'Jorunn ile Liv yaklaşık 23:25’ten bire kadar ortak salonda krib oynadı.') },
  { id: 'f-sv-jorunn-key', about: ['jorunn', 'mats'], text: L('Jorunn says Rakel’s Cuckoo is Mats Saltvik: “he lays his eggs in other birds’ nests”.', 'Jorunn’a göre Rakel’in Guguk Kuşu Mats Saltvik: “yumurtasını başka kuşların yuvasına bırakıyor”.') },
  { id: 'f-sv-jorunn-coffee', time: '21:40', about: ['jorunn'], text: L('Jorunn admits she took Rakel her coffee on the gallery at 21:40 and came down at ten.', 'Jorunn, 21:40’ta Rakel’in kahvesini balkona götürdüğünü ve onda aşağı indiğini kabul ediyor.') },
  { id: 'f-sv-jorunn-knew', about: ['jorunn'], text: L('Jorunn knew the rule of Rakel’s notebooks, and that she herself was the Cuckoo.', 'Jorunn, Rakel’in defterlerinin kuralını da, Guguk Kuşu’nun kendisi olduğunu da biliyordu.') },
  { id: 'f-sv-jorunn-sold', about: ['jorunn'], text: L('Jorunn admits she sold the three peregrine chicks in July 2025 and paid the station’s bills with the money.', 'Jorunn, Temmuz 2025’te üç gökdoğan yavrusunu sattığını ve istasyonun borçlarını o parayla ödediğini kabul ediyor.') },
  { id: 'f-sv-heir', about: ['jorunn', 'p-rakel'], text: L('Rakel meant to hand the station over to Jorunn this winter.', 'Rakel bu kış istasyonu Jorunn’a devretmeyi düşünüyordu.') },
  { id: 'f-sv-donation', text: L('Last summer an anonymous donor paid for the station boat’s new engine.', 'Geçen yaz adı verilmeyen bir bağışçı istasyon teknesinin yeni motorunu ödedi.') },
  { id: 'f-sv-mats-copy', about: ['mats'], text: L('Mats admits he copied the station’s database to his own drive on Wednesday night.', 'Mats, çarşamba gecesi istasyonun veritabanını kendi diskine kopyaladığını kabul ediyor.') },
  { id: 'f-sv-mats-refused', about: ['mats', 'p-rakel'], text: L('Rakel refused Mats the station’s series for his paper and wrote to his dean.', 'Rakel, Mats’ın makalesi için istasyonun serisini vermeyi reddetti ve dekanına yazdı.') },
  { id: 'f-sv-mats-jetty', time: '22:43', about: ['mats'], text: L('Mats says he phoned his wife from the end of the jetty from about 22:43 to 22:58.', 'Mats, aşağı yukarı 22:43’ten 22:58’e kadar iskelenin ucundan karısını aradığını söylüyor.') },
  { id: 'f-sv-hut-empty', time: '22:40', about: ['mats'], text: L('At about 22:40 Mats passed the ringing hut: light on, door open, nobody inside.', 'Saat 22:40 sularında Mats halkalama kulübesinin önünden geçti: ışık yanıyor, kapı açık, içeride kimse yok.') },
  { id: 'f-sv-jetty-alone', about: ['mats'], text: L('While Mats stood at the end of the jetty, nobody else came down to it with a torch.', 'Mats iskelenin ucunda dururken oraya el feneriyle başka kimse inmedi.') },
  { id: 'f-sv-mats-wryneck', about: ['mats', 'p-rakel'], text: L('Rakel once called Mats “a wryneck”, the autumn he first came.', 'Rakel, Mats’ın ilk geldiği sonbahar ona bir keresinde “boyunçeviren” demişti.') },
  { id: 'f-sv-ring-finger', about: ['jorunn'], text: L('Since last summer Jorunn has worn a falcon ring on her little finger; since Thursday she has not.', 'Jorunn geçen yazdan beri serçe parmağında bir doğan halkası taşıyordu; perşembeden beri taşımıyor.') },
  { id: 'f-sv-arne-ward', time: '22:41', about: ['arne'], text: L('Arne admits the ward rang at 22:41 and he took the boat across alone to his dying wife.', 'Arne, servisin 22:41’de aradığını ve ölmek üzere olan karısına tekneyle tek başına geçtiğini kabul ediyor.') },
  { id: 'f-sv-mats-seen', time: '22:50', about: ['arne', 'mats'], text: L('At about 22:50 Arne saw Mats at the end of the jetty, holding his phone up into the wind.', 'Arne saat 22:50 sularında Mats’ı iskelenin ucunda, telefonunu rüzgâra doğru havaya kaldırmış hâlde gördü.') },
  { id: 'f-sv-climb-jv', about: ['arne', 'jorunn'], text: L('Every June Jorunn went down the north cliff on the rope with Rakel to ring the falcons.', 'Her haziran Jorunn doğanları halkalamak için Rakel’le birlikte iple kuzey yardan inerdi.') },
  { id: 'f-sv-liv-heath', time: '21:50', about: ['liv'], text: L('Liv admits she was out on the heath with her recorder from 21:50, against the station’s rules.', 'Liv, istasyonun kurallarına aykırı olarak 21:50’den itibaren kayıt cihazıyla fundalıkta olduğunu kabul ediyor.') },
  { id: 'f-sv-liv-2246', time: '22:46', about: ['liv'], text: L('At a quarter to eleven Liv heard a scream by the tower and something heavy hit the ground.', 'Liv on bire çeyrek kala kulenin oralarından bir çığlık, ardından yere ağır bir şeyin düştüğünü duydu.') },
  { id: 'f-sv-liv-promise', about: ['liv', 'jorunn'], text: L('When Liv ran in soaked at 23:25, Jorunn told her to say the wind had woken her.', 'Liv 23:25’te sırılsıklam içeri koştuğunda Jorunn ona rüzgârın uyandırdığını söylemesini tembihledi.') },
  { id: 'f-sv-hut-torch', time: '22:36', about: ['liv'], text: L('At about 22:36 Liv saw a torch leave the ringing hut and go along the boardwalk to the tower.', 'Liv saat 22:36 sularında bir el fenerinin halkalama kulübesinden çıkıp tahta yoldan kuleye gittiğini gördü.') },
];
