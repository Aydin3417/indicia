// SERVER-ONLY. The Last Request — evidence (documents carry {{fact|phrase}} marks; {{?fact|phrase}} is an unmarked phrase
// that can still be tapped), lab work, recorded statements, contradictions, the v1 answer key and the night desk's hints.
//
// The case turns on whose tea it was. Everybody in the building had a reason to want Peder out of Night Requests' chair,
// and the flask stood by his microphone for an hour. But the poison was ground into the honey at the bottom, under the
// tea; the jar at home is laced all the way through; the flask was filled at half past five, before anyone knew Lise
// would lose her voice; and nobody in that house eats honey but Lise. It was never meant for Peder.
import type { CaseDefinition } from '../../engine/types.ts';
import { L } from '../text.ts';

export const evidence: CaseDefinition['evidence'] = [
  // ── held from the start
  {
    id: 'ev-lr-incident', code: 'K-01', name: L('First officer’s note', 'İlk gelen polisin notu'), kind: 'document', role: 'supporting', reliability: 'reliable',
    foundAt: L('Station file', 'Emniyet dosyası'), relatedPeople: ['oda', 'p-peder'],
    description: L('What the first officer found at Radio Hallstedt and wrote down.', 'İlk gelen polisin Radio Hallstedt’te bulduğu ve not ettiği şeyler.'),
    body: [
      L('HALLSTEDT POLICE · first officer’s note · Wednesday 21 October, 00:52 · Radio Hallstedt, Kaigata 4', 'HALLSTEDT EMNİYETİ · ilk gelen polisin notu · 21 Ekim Çarşamba, 00:52 · Radio Hallstedt, Kaigata Caddesi No: 4'),
      L('Ambulance called 00:27 by the night technician. {{f-lr-found|P. Solum, 62, found on the floor of Studio 2 at 00:25 by the technician, O. Lien}}. Pronounced dead 00:41.', 'Ambulans 00:27’de gece teknisyeni tarafından çağrıldı. {{f-lr-found|P. Solum, 62, 00:25’te teknisyen O. Lien tarafından 2 numaralı stüdyonun zemininde bulundu}}. Ölüm 00:41’de tespit edildi.'),
      L('{{f-lr-deadair|Listeners rang the station about the silence: nothing went out from 00:21 to 00:25}}. Then the emergency tape.', '{{f-lr-deadair|Dinleyiciler sessizlik yüzünden istasyonu aradı: 00:21’den 00:25’e kadar yayına hiçbir şey çıkmadı}}. Sonra acil durum bandı.'),
      L('Front door locked, quay door alarmed and shut. Nothing in the studio disturbed. A flask and a cup on the side table.', 'Ön kapı kilitli, rıhtım kapısı alarmlı ve kapalı. Stüdyoda dağınıklık yok. Yan sehpada bir termos ve bir fincan.'),
      L('— PC M. Holm', '— Polis Memuru M. Holm'),
    ],
  },
  {
    id: 'ev-lr-doctor', code: 'K-02', name: L('Duty doctor’s note', 'Nöbetçi hekimin notu'), kind: 'document', role: 'supporting', reliability: 'reliable',
    foundAt: L('Studio 2, 00:41', '2 numaralı stüdyo, 00:41'), relatedPeople: ['p-peder'],
    description: L('The first look at him, on the studio floor, before any post-mortem.', 'Otopsiden önce, stüdyonun zemininde yapılan ilk inceleme.'),
    body: [
      L('Duty doctor · P. Solum · Wednesday 00:41 · Studio 2', 'Nöbetçi hekim · P. Solum · Çarşamba 00:41 · 2 numaralı stüdyo'),
      L('{{f-lr-heart-meds|Known heart patient; on digoxin since 2019, his card says}}.', '{{f-lr-heart-meds|Bilinen kalp hastası; kartına göre 2019’dan beri digoksin kullanıyor}}.'),
      L('{{f-lr-sick|Sick into the wastepaper basket. The technician says his pulse was thirty-two when she got to him}}.', '{{f-lr-sick|Çöp sepetine kusmuş. Teknisyen, yanına vardığında nabzının otuz iki olduğunu söylüyor}}.'),
      L('No marks on him, nothing broken. A bad heart at sixty-two, at night, at work. Post-mortem only if you want one. — Dr A. Vik', 'Üstünde iz yok, kırık yok. Altmış iki yaşında, gece, iş başında kötü bir kalp. Otopsi ancak isterseniz. — Dr. A. Vik'),
    ],
  },
  {
    id: 'ev-lr-porterbook', code: 'K-03', name: L('The porter’s book', 'Kapıcının defteri'), kind: 'document', role: 'supporting', reliability: 'confirmed',
    foundAt: L('The porter’s lodge', 'Kapıcı kulübesi'), relatedPeople: ['p-ivar', 'p-peder', 'lise', 'torbjorn'],
    description: L('Ivar Sætre’s signing-in book for Tuesday night, in his square figures.', 'Ivar Sætre’nin salı gecesi giriş defteri; onun köşeli rakamlarıyla.'),
    body: [
      L('RADIO HALLSTEDT · night book · Tuesday 20 October · porter I. Sætre', 'RADIO HALLSTEDT · gece defteri · 20 Ekim Salı · kapıcı I. Sætre'),
      L('{{f-lr-door-locked|22:00 front door locked. Quay door alarmed, not opened all night}}.', '{{f-lr-door-locked|22:00 ön kapı kilitlendi. Rıhtım kapısı alarmlı, bütün gece açılmadı}}.'),
      L('22:07 P. Solum out. {{f-lr-called-back|22:08 P. Solum called back from the door: to do Night Requests for L. Aamodt (no voice)}}.', '22:07 P. Solum çıkış. {{f-lr-called-back|22:08 P. Solum kapıdan geri çağrıldı: L. Aamodt yerine Gece İstekleri’ne çıkacak (sesi yok)}}.'),
      L('{{f-lr-torbjorn-in|22:45 T. Aamodt in, to collect his wife}}.', '{{f-lr-torbjorn-in|22:45 T. Aamodt giriş, karısını almaya}}.'),
      L('{{f-lr-out-2258|22:58 L. Aamodt and T. Aamodt out}}.', '{{f-lr-out-2258|22:58 L. Aamodt ve T. Aamodt çıkış}}.'),
      L('Nobody else in or out until the ambulance, 00:33.', 'Ambulansa kadar, 00:33, başka kimse girip çıkmadı.'),
    ],
  },
  {
    id: 'ev-lr-oda1', code: 'K-04', name: L('Statement: Oda Lien, night technician', 'İfade: Oda Lien, gece teknisyeni'), kind: 'testimony', role: 'misleading', reliability: 'questionable',
    foundAt: L('Taken in the control room, 01:10', 'Reji odasında alındı, 01:10'), relatedPeople: ['oda', 'lise', 'kristoffer', 'p-peder'],
    description: L('The technician who drove the desk behind the glass, on the night she found him.', 'Camın ardında masayı süren teknisyen, onu bulduğu gece.'),
    body: [
      L('{{f-lr-voice-2205|At five past ten Lise tried her voice on the Studio 2 microphone. Nothing came out. Not even a croak}}.', '{{f-lr-voice-2205|Onu beş geçe Lise 2 numaralı stüdyonun mikrofonunda sesini denedi. Hiçbir şey çıkmadı. Bir hırıltı bile}}.'),
      L('{{f-lr-oda-flask|At a quarter past ten she put her tartan flask down by the microphone and went downstairs to wait}}.', '{{f-lr-oda-flask|Onu çeyrek geçe ekoseli termosunu mikrofonun yanına koydu ve beklemek için aşağı indi}}.'),
      L('{{?f-lr-oda-saw-kris|At ten to twelve, during the long record, Kristoffer from the newsroom went in to him. A minute, no more}}.', '{{?f-lr-oda-saw-kris|On ikiye on kala, uzun plak çalarken, haber odasından Kristoffer onun yanına girdi. Bir dakika, fazla değil}}.'),
      L('{{?f-lr-oda-said|I never left my desk. I had my eyes on him through the glass the whole show}}.', '{{?f-lr-oda-said|Masamdan hiç kalkmadım. Bütün yayın boyunca camın ardından gözüm üstündeydi}}.'),
      L('{{f-lr-found|At twenty-five past twelve I went through and he was on the floor}}.', '{{f-lr-found|Gece yarısını yirmi beş geçe içeri girdim; yerdeydi}}.'),
    ],
  },

  // ── Studio 2 and the control room
  {
    id: 'ev-lr-flask', code: 'K-05', name: L('The tartan flask', 'Ekoseli termos'), kind: 'physical', role: 'decisive', reliability: 'confirmed', locationId: 'loc-lr-studio',
    foundAt: L('The side table in Studio 2', '2 numaralı stüdyodaki yan sehpa'), relatedPeople: ['lise'],
    description: L('A red tartan flask with L.A. painted on the lid. A finger of honey tea left in it, and a thick sediment.', 'Kapağına L.A. yazılmış kırmızı ekoseli bir termos. İçinde bir parmak ballı çay ve kalın bir tortu kalmış.'),
  },
  {
    id: 'ev-lr-proglog', code: 'K-06', name: L('Programme log, Tuesday night', 'Yayın akışı, salı gecesi'), kind: 'document', role: 'supporting', reliability: 'confirmed', locationId: 'loc-lr-control',
    foundAt: L('The clipboard in the control room', 'Reji odasındaki pano'), relatedPeople: ['oda', 'p-peder'],
    description: L('Every record and every link of Night Requests, logged by the technician as it went out.', 'Gece İstekleri’nin her plağı ve her anonsu, yayına çıktıkça teknisyen tarafından kaydedilmiş.'),
    body: [
      L('NIGHT REQUESTS · Tue 20.10 · presenter P. Solum (for L. Aamodt) · tech O. Lien', 'GECE İSTEKLERİ · Sal 20.10 · sunucu P. Solum (L. Aamodt yerine) · teknik O. Lien'),
      L('23:05 open · 23:09 first request · 23:31 weather (K. Bye)', '23:05 açılış · 23:09 ilk istek · 23:31 hava durumu (K. Bye)'),
      L('{{f-lr-bolero|23:44 Ravel, Boléro (15’50) — to the news}}', '{{f-lr-bolero|23:44 Ravel, Boléro (15’50) — haberlere kadar}}'),
      L('00:00 NEWS (Studio 1) · 00:05 back · 00:06 link', '00:00 HABERLER (1 numaralı stüdyo) · 00:05 dönüş · 00:06 anons'),
      L('{{f-lr-lastreq|00:14 last request announced, record on}}. Next line, in another pen: 00:25 emergency tape', '{{f-lr-lastreq|00:14 son istek anons edildi, plak başladı}}. Sonraki satır başka bir kalemle: 00:25 acil durum bandı'),
    ],
  },
  {
    id: 'ev-lr-reel', code: 'K-07', name: L('The off-air reel', 'Yayın kaydı makarası'), kind: 'digital', role: 'supporting', reliability: 'confirmed', locationId: 'loc-lr-control',
    foundAt: L('The logging recorder in the control room', 'Reji odasındaki kayıt cihazı'), relatedPeople: ['p-peder'],
    description: L('Everything that went out on Tuesday night, at the slowest speed. It needs transcribing.', 'Salı gecesi yayına çıkan her şey, en yavaş hızda. Yazıya dökülmesi gerekiyor.'),
  },

  // ── the porter's lodge
  {
    id: 'ev-lr-switchlog', code: 'K-08', name: L('Switchboard sheet', 'Santral çizelgesi'), kind: 'document', role: 'supporting', reliability: 'confirmed', locationId: 'loc-lr-lodge',
    foundAt: L('Beside the switchboard', 'Santralin yanında'), relatedPeople: ['p-ivar', 'lise', 'torbjorn'],
    description: L('The porter writes down every call he puts through or takes, with the minute.', 'Kapıcı bağladığı ya da aldığı her aramayı dakikasıyla yazar.'),
    body: [
      L('SWITCHBOARD · Tue 20.10 – Wed 21.10 · I. Sætre', 'SANTRAL · Sal 20.10 – Çar 21.10 · I. Sætre'),
      L('{{f-lr-call-2210|22:10 OUT, from the lodge phone → Aamodt, Bakkevei 7. L.A., whispering: “Torbjørn. Come and get me.”}}', '{{f-lr-call-2210|22:10 GİDEN, kulübe telefonundan → Aamodt, Bakkevei 7. L.A. fısıltıyla: “Torbjørn. Gel beni al.”}}'),
      L('23:20 – 00:20 listeners’ requests, forty-one calls, put through to the studio desk.', '23:20 – 00:20 dinleyici istekleri, kırk bir arama, stüdyo masasına bağlandı.'),
      L('{{f-lr-call-0031|00:31 IN ← Aamodt, Bakkevei 7. L.A., whispering: “What’s happened? Ivar, what’s happened?”}}', '{{f-lr-call-0031|00:31 GELEN ← Aamodt, Bakkevei 7. L.A. fısıltıyla: “Ne oldu? Ivar, ne oldu?”}}'),
    ],
  },
  {
    id: 'ev-lr-pad', code: 'K-09', name: L('Note on the lodge pad', 'Kulübedeki bloknot notu'), kind: 'document', role: 'decisive', reliability: 'confirmed', locationId: 'loc-lr-lodge',
    foundAt: L('The porter’s desk', 'Kapıcı masası'), relatedPeople: ['lise', 'torbjorn'],
    description: L('The top sheet of the porter’s pad, in Lise Aamodt’s hand, left for her husband when he came.', 'Kapıcının bloknotunun en üst yaprağı; Lise Aamodt’un el yazısıyla, kocası gelince görsün diye bırakılmış.'),
    body: [
      L('{{f-lr-pad-note|Torbjørn — my coat and bag, office 3. Then home. L.}}', '{{f-lr-pad-note|Torbjørn — paltom ve çantam, 3 numaralı oda. Sonra eve. L.}}'),
      L('Underneath, in the porter’s pencil: “T.A. went up 22:46.”', 'Altında, kapıcının kurşunkalemiyle: “T.A. 22:46’da yukarı çıktı.”'),
    ],
  },

  // ── the newsroom
  {
    id: 'ev-lr-memo', code: 'K-10', name: L('Memo: the November schedule', 'Not: kasım yayın akışı'), kind: 'document', role: 'misleading', reliability: 'confirmed', locationId: 'loc-lr-news',
    foundAt: L('Lise Aamodt’s pigeonhole', 'Lise Aamodt’un personel gözü'), relatedPeople: ['lise', 'p-peder'],
    description: L('A typed memo from the station manager to the presenters, dated 13 October.', 'İstasyon müdüründen sunuculara, 13 Ekim tarihli, daktiloyla yazılmış bir not.'),
    body: [
      L('From the station manager · 13 October · to all presenters', 'İstasyon müdüründen · 13 Ekim · bütün sunuculara'),
      L('{{f-lr-memo|From 1 November Night Requests passes to Peder Solum. Lise Aamodt moves to weekend mornings}}. Thank you, Lise, for nineteen years.', '{{f-lr-memo|1 Kasım’dan itibaren Gece İstekleri Peder Solum’a geçiyor. Lise Aamodt hafta sonu sabahlarına geçiyor}}. On dokuz yıl için teşekkürler, Lise.'),
      L('In the corner, in blue biro: {{?f-lr-memo-seen|“seen — L.A. 14/10”}}', 'Köşede mavi tükenmez kalemle: {{?f-lr-memo-seen|“görüldü — L.A. 14/10”}}'),
    ],
  },
  {
    id: 'ev-lr-warning', code: 'K-11', name: L('Letter: a final warning', 'Mektup: son uyarı'), kind: 'document', role: 'misleading', reliability: 'confirmed', locationId: 'loc-lr-news',
    foundAt: L('Oda Lien’s pigeonhole', 'Oda Lien’in personel gözü'), relatedPeople: ['oda', 'p-peder'],
    description: L('A letter from the station manager to the night technician.', 'İstasyon müdüründen gece teknisyenine bir mektup.'),
    body: [
      L('To O. Lien · 12 October', 'O. Lien’e · 12 Ekim'),
      L('{{f-lr-warning|Following a complaint by P. Solum that you left the desk unattended during the news on 9 October, this is a final warning}}.', '{{f-lr-warning|P. Solum’un, 9 Ekim’de haberler sırasında masayı başında kimse olmadan bıraktığınıza dair şikâyeti üzerine, bu son uyarıdır}}.'),
      L('Any repeat will end your employment. — The station manager', 'Tekrarı hâlinde işinize son verilecektir. — İstasyon müdürü'),
    ],
  },

  // ── Peder's flat
  {
    id: 'ev-lr-pills', code: 'K-12', name: L('Peder’s heart tablets', 'Peder’in kalp hapları'), kind: 'physical', role: 'supporting', reliability: 'confirmed', locationId: 'loc-lr-flat',
    foundAt: L('His bathroom cabinet', 'Banyo dolabı'), relatedPeople: ['p-peder'],
    description: L('A brown chemist’s bottle with a typed label, dispensed in October.', 'Daktiloyla yazılmış etiketi olan kahverengi bir eczane şişesi; ekimde verilmiş.'),
    body: [
      L('HALLSTEDT APOTEK · P. Solum · digoxin 125 micrograms · one a day · 28 tablets · 1 October', 'HALLSTEDT ECZANESİ · P. Solum · digoksin 125 mikrogram · günde bir · 28 tablet · 1 Ekim'),
      L('{{f-lr-yellow-tabs|Inside: small yellow tablets, eight left. Twenty days gone, twenty taken}}.', '{{f-lr-yellow-tabs|İçinde: küçük sarı tabletler, sekiz tane kalmış. Yirmi gün geçmiş, yirmisi alınmış}}.'),
    ],
  },
  {
    id: 'ev-lr-diary', code: 'K-13', name: L('Peder’s desk diary', 'Peder’in masa ajandası'), kind: 'document', role: 'misleading', reliability: 'confirmed', locationId: 'loc-lr-flat',
    foundAt: L('The bureau in his flat', 'Dairesindeki yazı masası'), relatedPeople: ['p-peder', 'lise'],
    description: L('A week to a page, in fountain pen.', 'Her sayfası bir hafta; dolmakalemle.'),
    body: [
      L('Monday 19 · dentist 10:00 · news 18:00–22:00', 'Pazartesi 19 · dişçi 10:00 · haberler 18:00–22:00'),
      L('{{f-lr-diary|Tuesday 20 · L. furious about November. Can’t blame her. It wasn’t my idea}}.', '{{f-lr-diary|Salı 20 · L. kasım yüzünden çok öfkeli. Haksız değil. Benim fikrim değildi}}.'),
      L('Wednesday 21 · K.B.? Money. Be kind, but be firm.', 'Çarşamba 21 · K.B.? Para. Nazik ol ama kararlı ol.'),
    ],
  },

  // ── Bakkevei 7
  {
    id: 'ev-lr-jar', code: 'K-14', name: L('The honey jar', 'Bal kavanozu'), kind: 'physical', role: 'decisive', reliability: 'confirmed', locationId: 'loc-lr-house',
    foundAt: L('The kitchen shelf, Bakkevei 7', 'Mutfak rafı, Bakkevei 7'), relatedPeople: [],
    description: L('Heather honey from Torget Helsekost, a third gone, a luggage label tied round its neck.', 'Torget Helsekost’tan funda balı; üçte biri bitmiş, boynuna bir bagaj etiketi bağlı.'),
  },
  {
    id: 'ev-lr-oldjar', code: 'K-15', name: L('A jar in the bin', 'Çöpteki kavanoz'), kind: 'physical', role: 'supporting', reliability: 'confirmed', locationId: 'loc-lr-house',
    foundAt: L('The wheelie bin by the gate, Bakkevei 7', 'Bahçe kapısının yanındaki çöp kovası, Bakkevei 7'),
    relatedPeople: [],
    description: L('An older jar of the same honey in a bread bag, still a third full, the lid screwed on tight.', 'Aynı baldan daha eski bir kavanoz, bir ekmek poşetinin içinde; hâlâ üçte biri dolu, kapağı sıkıca vidalanmış.'),
    body: [
      L('{{f-lr-old-jar|Heather honey, the same shop’s label, a third of it left. Binned with the lid on}}.', '{{f-lr-old-jar|Funda balı, aynı dükkânın etiketi, üçte biri duruyor. Kapağı kapalı hâlde çöpe atılmış}}.'),
    ],
  },
  {
    id: 'ev-lr-receipt', code: 'K-16', name: L('Till receipt', 'Kasa fişi'), kind: 'financial', role: 'decisive', reliability: 'confirmed', locationId: 'loc-lr-house',
    foundAt: L('A work jacket on the hall pegs, Bakkevei 7', 'Holdeki askıda bir iş ceketi, Bakkevei 7'), relatedPeople: ['torbjorn'],
    description: L('Folded in four, under a reel of electrical tape.', 'Bir makara elektrik bandının altında, dörde katlanmış.'),
    body: [
      L('TORGET HELSEKOST · Torget 9 · Tuesday 20 October 2026', 'TORGET HELSEKOST · Torget 9 · 20 Ekim 2026 Salı'),
      L('{{f-lr-receipt|13:40 · 1 × heather honey 450 g · 149.00 · card ****7731 T. AAMODT}}', '{{f-lr-receipt|13:40 · 1 × funda balı 450 g · 149,00 · kart ****7731 T. AAMODT}}'),
    ],
  },
  {
    id: 'ev-lr-bottle', code: 'K-17', name: L('Gerd Aamodt’s tablet bottle', 'Gerd Aamodt’un hap şişesi'), kind: 'physical', role: 'decisive', reliability: 'confirmed', locationId: 'loc-lr-house',
    foundAt: L('A box marked MOR — BATHROOM in the garage', 'Garajda ANNEM — BANYO yazan bir kutu'), relatedPeople: ['p-gerd'],
    description: L('A chemist’s bottle, the lid off, with a typed label. Opened by you, under the warrant.', 'Kapağı açık, daktiloyla yazılmış etiketi olan bir eczane şişesi. Arama kararıyla sen açtın.'),
    body: [
      L('HALLSTEDT APOTEK · G. Aamodt · Bakkevei 7 · digoxin 62.5 micrograms (blue) · 100 tablets · 28 July', 'HALLSTEDT ECZANESİ · G. Aamodt · Bakkevei 7 · digoksin 62,5 mikrogram (mavi) · 100 tablet · 28 Temmuz'),
      L('{{f-lr-gerd-bottle|Empty. Inside the cap, a fleck of blue}}.', '{{f-lr-gerd-bottle|Boş. Kapağın içinde mavi bir zerre}}.'),
    ],
  },
  {
    // granted when "Meant for the voice" is confirmed
    id: 'ev-lr-warrant', code: 'K-18', name: L('Search warrant: Bakkevei 7', 'Arama kararı: Bakkevei 7'), kind: 'document', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Duty judge', 'Nöbetçi hâkim'), relatedPeople: ['torbjorn'],
    description: L('Signed. The garage and the outbuildings at Bakkevei 7 are open to you.', 'İmzalandı. Bakkevei 7’nin garajı ve müştemilatı artık sana açık.'),
    body: [
      L('Granted: search of the garage and outbuildings at Bakkevei 7, and the station’s personnel file on L. Aamodt.', 'Kabul edildi: Bakkevei 7’nin garajında ve müştemilatında arama ve istasyonun L. Aamodt’a ait personel dosyasının incelenmesi.'),
      L('— Duty judge, Hallstedt District Court', '— Nöbetçi hâkim, Hallstedt Asliye Ceza Mahkemesi'),
    ],
  },

  // ── from the lab
  {
    id: 'ev-lr-flaskreport', code: 'K-19', name: L('Toxicology: the flask', 'Toksikoloji: termos'), kind: 'forensic', role: 'decisive', reliability: 'confirmed',
    foundAt: L('Forensic laboratory, Bergen', 'Adli tıp laboratuvarı, Bergen'), relatedPeople: [],
    description: L('What was in the tartan flask, layer by layer.', 'Ekoseli termosun içinde ne olduğu, kat kat.'),
    body: [
      L('Toxicology · tartan flask, Studio 2 · 40 ml liquid, 12 g sediment', 'Toksikoloji · ekoseli termos, 2 numaralı stüdyo · 40 ml sıvı, 12 g tortu'),
      L('{{f-lr-digoxin|Digoxin present, in a quantity that would kill several adults}}.', '{{f-lr-digoxin|Digoksin var; birkaç yetişkini öldürecek miktarda}}.'),
      L('{{f-lr-sediment|Nearly all of it is in the honey at the bottom, ground fine and stirred in; the tea was poured over it afterwards}}.', '{{f-lr-sediment|Neredeyse tamamı dipteki balın içinde, ince ezilip karıştırılmış; çay sonradan üstüne dökülmüş}}.'),
      L('{{f-lr-blue-dye|The tablet fragments carry a blue dye}}.', '{{f-lr-blue-dye|Tablet kırıntılarında mavi bir boya var}}.'),
    ],
  },
  {
    id: 'ev-lr-autopsy', code: 'K-20', name: L('Post-mortem report', 'Otopsi raporu'), kind: 'forensic', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Hallstedt mortuary', 'Hallstedt morgu'), relatedPeople: ['p-peder'],
    description: L('The full examination, Wednesday afternoon.', 'Çarşamba öğleden sonra yapılan tam inceleme.'),
    body: [
      L('Post-mortem · P. Solum · Wednesday 21 October', 'Otopsi · P. Solum · 21 Ekim Çarşamba'),
      L('{{f-lr-blood|Digoxin in the blood at many times his daily dose, taken in over the last hour or so of his life}}.', '{{f-lr-blood|Kanda günlük dozunun kat kat üstünde digoksin; hayatının son bir saati içinde alınmış}}.'),
      L('Honey and lemon in the stomach. The heart stopped from the poison, not from its own disease.', 'Midede bal ve limon. Kalp kendi hastalığından değil, zehirden durmuş.'),
    ],
  },
  {
    id: 'ev-lr-tapelog', code: 'K-21', name: L('Transcript: the off-air reel', 'Döküm: yayın kaydı'), kind: 'digital', role: 'decisive', reliability: 'confirmed',
    foundAt: L('Transcribed by the records unit', 'Kayıt biriminde yazıya döküldü'), relatedPeople: ['p-peder', 'lise', 'torbjorn'],
    description: L('What the town heard on Tuesday night, word for word, with the minute.', 'Şehrin salı gecesi duyduğu her şey, kelimesi kelimesine, dakikasıyla.'),
    body: [
      L('OFF-AIR LOG · Night Requests · Tue 20.10 – Wed 21.10', 'YAYIN KAYDI · Gece İstekleri · Sal 20.10 – Çar 21.10'),
      L('23:05 P.S.: “Good evening, Hallstedt. Not the voice you were hoping for, I know.”', '23:05 P.S.: “İyi akşamlar, Hallstedt. Beklediğiniz ses değil, biliyorum.”'),
      L('{{f-lr-tape-lent|“Lise has lent me her famous honey tea, so I’ve no excuse.”}} {{f-lr-tape-torbjorn|“And her husband has just tried to steal it back. Not tonight, Torbjørn.”}} (Pouring.)', '{{f-lr-tape-lent|“Lise meşhur ballı çayını bana ödünç verdi, artık bahanem yok.”}} {{f-lr-tape-torbjorn|“Kocası da az önce onu geri çalmaya kalktı. Bu gece olmaz, Torbjørn.”}} (Çay dökülüyor.)'),
      L('{{f-lr-tape-yellow|00:06 P.S., slower: “Forgive me. The lights in here have all gone yellow. Must be the storm.”}}', '{{f-lr-tape-yellow|00:06 P.S., daha yavaş: “Kusura bakmayın. Buradaki ışıkların hepsi sarardı. Fırtınadandır.”}}'),
      L('00:14 P.S.: “The last request tonight is for Lise. Get well.” (Record.)', '00:14 P.S.: “Bu gecenin son isteği Lise için. Geçmiş olsun.” (Plak.)'),
      L('{{f-lr-deadair|00:21 the record ends. Silence until 00:25}}.', '{{f-lr-deadair|00:21 plak bitiyor. 00:25’e kadar sessizlik}}.'),
    ],
  },
  {
    id: 'ev-lr-pharmacy', code: 'K-22', name: L('Hallstedt Apotek: a dispensing record', 'Hallstedt Eczanesi: bir ilaç kaydı'), kind: 'document', role: 'decisive', reliability: 'confirmed',
    foundAt: L('Hallstedt Apotek, on the prosecutor’s request', 'Hallstedt Eczanesi, savcılığın talebiyle'), relatedPeople: ['p-gerd'],
    description: L('Who in Hallstedt was given blue digoxin this year, and what came back.', 'Bu yıl Hallstedt’te kime mavi digoksin verildiği ve ne iade edildiği.'),
    body: [
      L('HALLSTEDT APOTEK · digoxin 62.5 micrograms (blue tablet) · dispensed 2026', 'HALLSTEDT ECZANESİ · digoksin 62,5 mikrogram (mavi tablet) · 2026’da verilenler'),
      L('{{f-lr-gerd-rx|28 July · G. Aamodt, Bakkevei 7 · 100 tablets · patient deceased 11 August · not returned}}', '{{f-lr-gerd-rx|28 Temmuz · G. Aamodt, Bakkevei 7 · 100 tablet · hasta 11 Ağustos’ta vefat etti · iade edilmedi}}'),
      L('Two other patients this year; both still taking them.', 'Bu yıl iki hasta daha; ikisi de hâlâ kullanıyor.'),
    ],
  },
  {
    id: 'ev-lr-hrnote', code: 'K-23', name: L('Personnel file: a telephone note', 'Personel dosyası: bir telefon notu'), kind: 'document', role: 'decisive', reliability: 'confirmed',
    foundAt: L('Radio Hallstedt’s personnel office, under the warrant', 'Radio Hallstedt personel bürosu, arama kararıyla'), relatedPeople: ['torbjorn', 'lise'],
    description: L('A note clipped inside Lise Aamodt’s file, in the personnel officer’s hand.', 'Lise Aamodt’un dosyasının içine iliştirilmiş, personel memurunun el yazısıyla bir not.'),
    body: [
      L('{{f-lr-hr-enquiry|16 September, 14:10 · T. Aamodt (husband of L.A.) by phone: what does the station pay a spouse if an employee dies in service?}}', '{{f-lr-hr-enquiry|16 Eylül, 14:10 · T. Aamodt (L.A.’nın kocası) telefonla: bir çalışan görev başında ölürse istasyon eşine ne öder?}}'),
      L('{{f-lr-benefit|Told him: three years’ salary, to the spouse}}. He said thank you and rang off. Odd.', '{{f-lr-benefit|Söyledim: üç yıllık maaş, eşe}}. Teşekkür edip kapattı. Tuhaf.'),
    ],
  },

  // ── what people hand over
  {
    id: 'ev-lr-ent', code: 'K-24', name: L('Throat doctor’s note, Lise Aamodt', 'Kulak burun boğaz hekiminin notu, Lise Aamodt'), kind: 'document', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Lise Aamodt’s handbag, shown in interview', 'Lise Aamodt’un çantası, görüşmede gösterildi'), relatedPeople: ['lise'],
    description: L('A doctor’s note for her employer, folded small.', 'İşvereni için yazılmış, küçük katlanmış bir hekim notu.'),
    body: [
      L('Dr S. Rud, ear, nose and throat · Tuesday 20 October', 'Dr. S. Rud, kulak burun boğaz · 20 Ekim Salı'),
      L('{{f-lr-laryngitis|Seen 15:40. Acute laryngitis. Complete voice rest for three days}}.', '{{f-lr-laryngitis|Muayene 15:40. Akut larenjit. Üç gün tam ses istirahati}}.'),
      L('{{f-lr-whisper|Patient says she will do her show tonight “if I have to whisper it”. Advised against}}.', '{{f-lr-whisper|Hasta bu gece programını “fısıldayarak da olsa” yapacağını söylüyor. Yapmaması önerildi}}.'),
    ],
  },
  {
    // the night fork's long option: dawn on Bakkevei, Thursday, bin day
    id: 'ev-lr-bag', code: 'K-25', name: L('Bin day on Bakkevei', 'Bakkevei’de çöp günü'), kind: 'testimony', role: 'supporting', reliability: 'reliable',
    foundAt: L('Bakkevei, Thursday 06:30', 'Bakkevei, perşembe 06:30'), relatedPeople: ['torbjorn'],
    description: L('What you saw from an unmarked car at the bottom of the hill, and what the bin men gave you.', 'Yokuşun dibindeki plakasız bir arabadan gördüklerin ve çöpçülerin sana verdikleri.'),
    body: [
      L('06:30. Rain. The kitchen light comes on at number 7; one figure at the window, a man.', '06:30. Yağmur. 7 numaranın mutfak ışığı yanıyor; pencerede tek bir kişi, bir erkek.'),
      L('{{f-lr-mortar|06:50 the bin lorry stops. Torbjørn Aamodt comes out in his work jacket and hands a knotted carrier bag straight up to the crew. You stop the lorry at the corner. In the bag: a stone mortar and pestle, dusted blue, and a pair of rubber gloves}}.', '{{f-lr-mortar|06:50 çöp kamyonu duruyor. Torbjørn Aamodt iş ceketiyle çıkıp ağzı düğümlü bir naylon torbayı doğrudan ekibe uzatıyor. Kamyonu köşede durduruyorsun. Torbanın içinde: mavi tozlu taş bir havanla tokmağı ve bir çift lastik eldiven}}.'),
      L('He goes back in without looking down the hill.', 'Yokuşun aşağısına bakmadan içeri döner.'),
    ],
  },
];

export const analyses: CaseDefinition['analyses'] = [
  {
    id: 'a-lr-tape', evidenceId: 'ev-lr-reel', discipline: 'records', name: L('The off-air reel (transcript)', 'Yayın kaydı (döküm)'),
    result: [L('The records unit plays the night back at speed and types out every word that went out.', 'Kayıt birimi geceyi hızlı oynatıyor ve yayına çıkan her kelimeyi daktiloya döküyor.')],
    conclusion: L('The whole show, word for word.', 'Bütün program, kelimesi kelimesine.'),
    reveals: ['ev-lr-tapelog'],
    v2: { minutes: 120 },
  },
  {
    id: 'a-lr-flask', evidenceId: 'ev-lr-flask', discipline: 'toxicology', name: L('The flask (toxicology)', 'Termos (toksikoloji)'),
    lockedReason: L('Bergen runs toxicology only when the death is not a natural one.', 'Bergen, toksikolojiyi ancak ölüm doğal değilse yapıyor.'),
    result: [L('The liquid and the sediment tested separately, layer by layer.', 'Sıvı ve tortu ayrı ayrı, kat kat incelendi.')],
    conclusion: L('What was in the flask, and where in it.', 'Termosta ne olduğu ve nerede olduğu.'),
    reveals: ['ev-lr-flaskreport'],
    v2: { minutes: 360, locked: true },
  },
  {
    id: 'a-lr-autopsy', evidenceId: 'ev-lr-doctor', discipline: 'autopsy', name: L('Full post-mortem', 'Tam otopsi'),
    lockedReason: L('The coroner orders a full post-mortem only for a suspicious death.', 'Adli tıp tam otopsiyi yalnızca şüpheli bir ölümde ister.'),
    result: [L('The full examination, done on Wednesday afternoon.', 'Çarşamba öğleden sonra yapılan tam inceleme.')],
    conclusion: L('What stopped his heart, and when it went in.', 'Kalbini neyin durdurduğu ve ne zaman alındığı.'),
    reveals: ['ev-lr-autopsy'],
    v2: { minutes: 240, locked: true },
  },
  {
    id: 'a-lr-jar', evidenceId: 'ev-lr-jar', discipline: 'toxicology', name: L('The honey jar (toxicology)', 'Bal kavanozu (toksikoloji)'),
    lockedReason: L('Bergen tests a kitchen jar only when you can say why it matters.', 'Bergen bir mutfak kavanozunu ancak neden önemli olduğunu söyleyebildiğinde inceliyor.'),
    result: [L('Samples from the top, the middle and the bottom of the jar.', 'Kavanozun üstünden, ortasından ve dibinden örnekler.')],
    conclusion: L('The honey, top to bottom.', 'Bal, yukarıdan aşağıya.'),
    v2: { minutes: 240, locked: true, facts: ['f-lr-jar-dosed'] },
  },
  {
    id: 'a-lr-prints', evidenceId: 'ev-lr-flask', discipline: 'fingerprints', name: L('The flask (prints)', 'Termos (parmak izi)'),
    result: [L('The flask, the lid and the cup dusted; compared with the staff’s elimination prints.', 'Termos, kapak ve fincan tozlandı; personelden alınan karşılaştırma izleriyle kıyaslandı.')],
    conclusion: L('Who has held the flask.', 'Termosu kimlerin tuttuğu.'),
    v2: { minutes: 180, facts: ['f-lr-flask-prints'] },
  },
  {
    id: 'a-lr-pharmacy', evidenceId: 'ev-lr-flaskreport', discipline: 'records', name: L('Blue digoxin (the chemist’s records)', 'Mavi digoksin (eczane kayıtları)'),
    lockedReason: L('The chemist opens its records only when the prosecutor can say what is being looked for.', 'Eczane kayıtlarını ancak savcılık neyin arandığını söyleyebilirse açıyor.'),
    result: [L('Every blue 62.5-microgram digoxin prescription dispensed in Hallstedt this year.', 'Bu yıl Hallstedt’te verilen bütün mavi, 62,5 mikrogramlık digoksin reçeteleri.')],
    conclusion: L('Whose blue tablets were in the town.', 'Şehirdeki mavi hapların kime ait olduğu.'),
    reveals: ['ev-lr-pharmacy'],
    v2: { minutes: 180, locked: true },
  },
  {
    id: 'a-lr-hr', evidenceId: 'ev-lr-memo', discipline: 'records', name: L('Lise Aamodt’s personnel file', 'Lise Aamodt’un personel dosyası'),
    lockedReason: L('The station opens a presenter’s personnel file only under a warrant.', 'İstasyon bir sunucunun personel dosyasını ancak arama kararıyla açıyor.'),
    result: [L('The personnel office goes through Lise Aamodt’s file page by page.', 'Personel bürosu Lise Aamodt’un dosyasını sayfa sayfa inceliyor.')],
    conclusion: L('What the station was asked about her.', 'İstasyona onunla ilgili ne sorulduğu.'),
    reveals: ['ev-lr-hrnote'],
    v2: { minutes: 120, locked: true },
  },
];

export const statements: CaseDefinition['statements'] = [
  { id: 's-lr-oda-found', speakerId: 'oda', lane: 'oda', time: '00:25', truthful: true, text: L('Oda: found Peder on the floor of Studio 2 at 00:25.', 'Oda: Peder’i 00:25’te 2 numaralı stüdyonun zemininde buldu.') },
  { id: 's-lr-oda-desk', speakerId: 'oda', lane: 'oda', time: '00:21', truthful: false, text: L('Oda: never left the desk during the show; watched him through the glass.', 'Oda: yayın boyunca masadan hiç kalkmadı; onu camın ardından izledi.') },
  { id: 's-lr-oda-stairs', speakerId: 'oda', lane: 'oda', time: '00:09', truthful: true, text: L('Oda: taped the talkback and went to the fire stairs from 00:09 to 00:24.', 'Oda: konuşma düğmesini bantlayıp 00:09’dan 00:24’e kadar yangın merdivenine çıktı.') },

  { id: 's-lr-lise-left', speakerId: 'lise', lane: 'lise', time: '22:15', truthful: false, text: L('Lise: left her flask in Studio 2 by mistake, in the upset.', 'Lise: telaşla termosunu 2 numaralı stüdyoda unuttu.') },
  { id: 's-lr-lise-gave', speakerId: 'lise', lane: 'lise', time: '22:15', truthful: true, text: L('Lise: gave Peder her flask at 22:15, made at home at 17:30.', 'Lise: evde 17:30’da hazırladığı termosu 22:15’te Peder’e verdi.') },
  { id: 's-lr-lise-memo', speakerId: 'lise', lane: 'lise', truthful: false, text: L('Lise: did not know about the November schedule until Tuesday night.', 'Lise: kasım yayın akışından salı gecesine kadar habersizdi.') },
  { id: 's-lr-lise-knew', speakerId: 'lise', lane: 'lise', time: '21:30', truthful: true, text: L('Lise: saw the memo on 14 October; told Peder “over my dead body” at 21:30.', 'Lise: notu 14 Ekim’de gördü; 21:30’da Peder’e “cesedimi çiğnemeden olmaz” dedi.') },

  { id: 's-lr-kris-never', speakerId: 'kristoffer', lane: 'kristoffer', time: '23:48', truthful: false, text: L('Kristoffer: never went into Studio 2 on Tuesday night.', 'Kristoffer: salı gecesi 2 numaralı stüdyoya hiç girmedi.') },
  { id: 's-lr-kris-went', speakerId: 'kristoffer', lane: 'kristoffer', time: '23:48', truthful: true, text: L('Kristoffer: went in at 23:48 about money; Peder was sick and sent him away.', 'Kristoffer: 23:48’de para için içeri girdi; Peder hastaydı ve onu gönderdi.') },
  { id: 's-lr-kris-newsroom', speakerId: 'kristoffer', lane: 'kristoffer', time: '00:10', truthful: false, text: L('Kristoffer: after the midnight news, was at his desk writing the morning bulletin.', 'Kristoffer: gece yarısı haberlerinden sonra masasında sabah bültenini yazıyordu.') },
  { id: 's-lr-kris-stairs', speakerId: 'kristoffer', lane: 'kristoffer', time: '00:10', truthful: true, text: L('Kristoffer: joined Oda on the fire stairs after the news, until 00:24.', 'Kristoffer: haberlerden sonra yangın merdiveninde Oda’nın yanına çıktı, 00:24’e kadar.') },
  { id: 's-lr-kris-nodebt', speakerId: 'kristoffer', lane: 'kristoffer', truthful: false, text: L('Kristoffer: owes nobody anything; got on well with Peder.', 'Kristoffer: kimseye borcu yok; Peder’le arası iyiydi.') },
  { id: 's-lr-kris-debt', speakerId: 'kristoffer', lane: 'kristoffer', truthful: true, text: L('Kristoffer: owes Peder thirty thousand kroner from the trotting track.', 'Kristoffer: koşu pistinden Peder’e otuz bin kron borçlu.') },

  { id: 's-lr-tor-lodge', speakerId: 'torbjorn', lane: 'torbjorn', time: '22:45', truthful: false, text: L('Torbjørn: waited at the lodge for his wife and never went upstairs.', 'Torbjørn: karısını kulübede bekledi, yukarı hiç çıkmadı.') },
  { id: 's-lr-tor-asked', speakerId: 'torbjorn', lane: 'torbjorn', time: '22:52', truthful: false, text: L('Torbjørn: Lise sent him upstairs to fetch her flask.', 'Torbjørn: Lise onu termosunu almaya yukarı gönderdi.') },
  { id: 's-lr-tor-never-bought', speakerId: 'torbjorn', lane: 'torbjorn', truthful: false, text: L('Torbjørn: never buys honey; Lise buys her own.', 'Torbjørn: hiç bal almaz; Lise kendi balını kendi alır.') },
  { id: 's-lr-tor-anyone', speakerId: 'torbjorn', lane: 'torbjorn', truthful: false, text: L('Torbjørn: the new jar was a kindness; anyone at the station could have got at the flask.', 'Torbjørn: yeni kavanoz bir incelikti; istasyonda termosa herkes ulaşabilirdi.') },
  { id: 's-lr-tor-returned', speakerId: 'torbjorn', lane: 'torbjorn', truthful: false, text: L('Torbjørn: took his mother’s tablets back to the chemist after she died.', 'Torbjørn: annesi ölünce haplarını eczaneye geri götürdü.') },
  { id: 's-lr-tor-happy', speakerId: 'torbjorn', lane: 'torbjorn', truthful: false, text: L('Torbjørn: his marriage is a good one; twenty-two years.', 'Torbjørn: evliliği iyi; yirmi iki yıl.') },
  { id: 's-lr-tor-confession', speakerId: 'torbjorn', lane: 'torbjorn', time: '13:40', truthful: true, text: L('Torbjørn: bought the honey, ground his mother’s tablets into it for Lise, and let Peder drink it.', 'Torbjørn: balı aldı, annesinin haplarını Lise için içine ezdi ve Peder’in onu içmesine göz yumdu.') },
];

export const contradictions: CaseDefinition['contradictions'] = [
  { id: 'c-lr-oda', statementId: 's-lr-oda-desk', evidenceId: 'ev-lr-incident', summary: L('Oda says she never left the desk. Four minutes of silence went out before anyone found him.', 'Oda masadan hiç kalkmadığını söylüyor. Biri onu bulana kadar dört dakika sessizlik yayına çıktı.') },
  { id: 'c-lr-kris', statementId: 's-lr-kris-never', evidenceId: 'ev-lr-oda1', summary: L('Kristoffer says he never went into Studio 2. The technician watched him go in at ten to twelve.', 'Kristoffer 2 numaralı stüdyoya hiç girmediğini söylüyor. Teknisyen onun on ikiye on kala içeri girdiğini gördü.') },
  { id: 'c-lr-lise', statementId: 's-lr-lise-left', evidenceId: 'ev-lr-tapelog', summary: L('Lise says she left her flask by mistake. On air Peder thanked her for lending it.', 'Lise termosunu unuttuğunu söylüyor. Peder yayında onu ödünç verdiği için ona teşekkür etti.') },
  { id: 'c-lr-memo', statementId: 's-lr-lise-memo', evidenceId: 'ev-lr-memo', summary: L('Lise says she didn’t know about November. Her copy of the memo is initialled “seen” a week ago.', 'Lise kasımdan habersiz olduğunu söylüyor. Notun ona ait kopyasında bir hafta önce atılmış “görüldü” parafı var.') },
  { id: 'c-lr-tor-lodge', statementId: 's-lr-tor-lodge', evidenceId: 'ev-lr-tapelog', summary: L('Torbjørn says he never went upstairs. On air Peder said he had just been at the door asking for the flask.', 'Torbjørn yukarı hiç çıkmadığını söylüyor. Peder yayında onun az önce kapıda termosu istediğini söyledi.') },
  { id: 'c-lr-tor-honey', statementId: 's-lr-tor-never-bought', evidenceId: 'ev-lr-receipt', summary: L('Torbjørn says he never buys honey. His card paid for a jar on Tuesday at 13:40.', 'Torbjørn hiç bal almadığını söylüyor. Salı 13:40’ta bir kavanozun parasını onun kartı ödedi.') },
  { id: 'c-lr-tor-pills', statementId: 's-lr-tor-returned', evidenceId: 'ev-lr-pharmacy', summary: L('Torbjørn says he took his mother’s tablets back. The chemist never got them.', 'Torbjørn annesinin haplarını geri götürdüğünü söylüyor. Eczaneye hiç ulaşmamış.') },
];

export const accusation: CaseDefinition['accusation'] = {
  motives: [
    { id: 'm-lr-house', text: L('To be rid of a wife who wanted a divorce: her house, and three years of her salary', 'Boşanmak isteyen bir karıdan kurtulmak: onun evi ve üç yıllık maaşı') },
    { id: 'm-lr-show', text: L('To keep Night Requests from the man who was taking it', 'Gece İstekleri’ni onu elinden alan adama bırakmamak') },
    { id: 'm-lr-debt', text: L('To be rid of a thirty-thousand-kroner debt', 'Otuz bin kronluk bir borçtan kurtulmak') },
    { id: 'm-lr-warning', text: L('Revenge for a final warning', 'Bir son uyarının intikamı') },
  ],
  methods: [
    { id: 'x-lr-honey', text: L('Heart tablets ground into the honey at home, meant for Lise; it reached Peder in her flask', 'Evde bala ezilen kalp hapları, Lise içindi; onun termosuyla Peder’e ulaştı') },
    { id: 'x-lr-studio', text: L('A powder tipped into the flask in Studio 2 during the show', 'Yayın sırasında 2 numaralı stüdyoda termosa dökülen bir toz') },
    { id: 'x-lr-heart', text: L('His own tablets, doubled up in his pill box', 'Kendi hapları, ilaç kutusunda çift doz') },
  ],
  windows: [
    { id: 'w-lr-tue', text: L('Tuesday 13:40 – 17:30, at Bakkevei 7', 'Salı 13:40 – 17:30, Bakkevei 7’de') },
    { id: 'w-lr-show', text: L('Tuesday 23:44 – 23:50, in Studio 2', 'Salı 23:44 – 23:50, 2 numaralı stüdyoda') },
    { id: 'w-lr-2215', text: L('Tuesday 22:15 – 22:52, in Studio 2', 'Salı 22:15 – 22:52, 2 numaralı stüdyoda') },
  ],
  correctWindowId: 'w-lr-tue',
  decisiveEvidence: ['ev-lr-flask', 'ev-lr-flaskreport', 'ev-lr-jar', 'ev-lr-receipt', 'ev-lr-bottle', 'ev-lr-pharmacy', 'ev-lr-pad', 'ev-lr-tapelog', 'ev-lr-hrnote'],
  clearing: { lise: ['ev-lr-ent', 'ev-lr-flaskreport'], oda: ['ev-lr-tapelog'], kristoffer: ['ev-lr-flaskreport', 'ev-lr-proglog'], torbjorn: [] },
  keyContradictions: ['c-lr-tor-honey', 'c-lr-tor-pills'],
  weights: { culprit: 30, motive: 15, method: 10, window: 10, evidence: 20, contradictions: 5, alternatives: 10 },
};

export const hints: CaseDefinition['hints'] = [
  {
    id: 'lr-h1', until: { deductions: ['d-lr-poisoned'] },
    text: L('Start with the man, not the room. What does his own leaflet warn about, and what was there in his pill box and his basket?', 'Odadan değil, adamdan başla. Kendi prospektüsü neye karşı uyarıyor; ilaç kutusunda ve sepetinde ne vardı?'),
  },
  {
    id: 'lr-h2', requires: { deductions: ['d-lr-poisoned'] }, until: { deductions: ['d-lr-flask'] },
    text: L('Everything he swallowed that night came out of one flask. Whose is it, and how did it reach his microphone?', 'O gece yuttuğu her şey tek bir termostan çıktı. Kimin termosu ve onun mikrofonuna nasıl geldi?'),
  },
  {
    id: 'lr-h3', requires: { deductions: ['d-lr-flask'] }, until: { deductions: ['d-lr-honey'] },
    text: L('The lab can tell you where in the flask the poison sat. Poured in last, or stirred in first?', 'Laboratuvar zehrin termosun neresinde durduğunu söyleyebilir. En son mu döküldü, en başta mı karıştırıldı?'),
  },
  {
    id: 'lr-h4', requires: { deductions: ['d-lr-honey'] }, until: { deductions: ['d-lr-target'] },
    text: L('When was the flask filled, and when did anyone know Peder would be on air? Ask who eats that honey.', 'Termos ne zaman dolduruldu, Peder’in yayına çıkacağı ne zaman belli oldu? O baldan kimin yediğini sor.'),
  },
  {
    id: 'lr-h5', requires: { deductions: ['d-lr-target'] }, until: { deductions: ['d-lr-blue'] },
    text: L('His tablets are yellow. The ones in the honey were blue. Who in that house had blue ones?', 'Onun hapları sarı. Baldakiler maviydi. O evde kimin mavi hapları vardı?'),
  },
  {
    id: 'lr-h6',
    text: L('Everyone in the building had a reason to want Peder out of that chair. Ask who wanted the voice out of it.', 'Binadaki herkesin Peder’i o koltuktan kaldırmak için bir sebebi vardı. O sesi koltuktan kimin kaldırmak istediğini sor.'),
  },
];
