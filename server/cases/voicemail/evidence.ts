// SERVER-ONLY. The Voicemail — evidence (documents carry {{fact|phrase}} marks; {{?fact|phrase}} is an unmarked
// phrase that can still be tapped), lab work, recorded statements, contradictions, the v1 answer key and the desk
// sergeant's hints.
//
// Audio: there is no audio evidence type in the engine. The message is a transcript (`ev-vm-voicemail`) whose
// bracketed sound line is the tappable clue. A real clip can later hang off that item (an `audio` key on the
// evidence, played by the document view) without changing the facts; see docs/handoff/W11-F.md.
import type { CaseDefinition } from '../../engine/types.ts';
import { L } from '../text.ts';

export const evidence: CaseDefinition['evidence'] = [
  // ── held from the start
  {
    id: 'ev-vm-sigrid', code: 'V-01', name: L('Statement: Sigrid Sundby, Elin’s mother', 'İfade: Sigrid Sundby, Elin’in annesi'), kind: 'testimony', role: 'supporting', reliability: 'reliable',
    foundAt: L('Taken at Sundby House, 08:50', 'Sundby Konağı’nda alındı, 08:50'), relatedPeople: ['p-sigrid', 'p-elin', 'maren', 'aksel', 'ida', 'henrik'],
    description: L('Woken with the news at eight, on her birthday dinner and the message.', 'Haberle sabah sekizde uyandırılmış; doğum günü yemeğini ve mesajı anlatıyor.'),
    body: [
      L(
        'Elin came last and {{f-vm-left-2145|left first, at a quarter to ten}}. I said, {{f-vm-ring-home|ring me when you’re home, the point road floods}}.',
        'Elin en son geldi, {{f-vm-left-2145|ilk o kalktı, ona çeyrek kala}}. {{f-vm-ring-home|Eve varınca ara, burnun yolunu su basar, dedim}}.',
      ),
      L(
        '{{?f-vm-row|She and Aksel had words at the table; he went at a quarter past ten in that truck of his}}.',
        '{{?f-vm-row|Aksel’le masada atıştılar; Aksel de onu çeyrek geçe o kamyonetine binip gitti}}.',
      ),
      L(
        '{{?f-vm-henrik-went|Henrik went at half past eight to sit with the boats}}, and Ida at half past nine for her night on the radio.',
        '{{?f-vm-henrik-went|Henrik sekiz buçukta gemilerin başında beklemeye gitti}}, Ida da dokuz buçukta radyodaki gece programına.',
      ),
      L(
        '{{?f-vm-maren-said-office|Maren went at five past ten to see to the boats. She said she’d be at the office half the night}}.',
        '{{?f-vm-maren-said-office|Maren onu beş geçe gemilere bakmaya gitti. Gecenin yarısı ofiste olacağım, dedi}}.',
      ),
      L(
        'At a quarter past eleven my phone buzzed. {{f-vm-msg-2314|Her voice: she was safe, she was home}}. I went to bed happy. I have played it forty times since.',
        'On biri çeyrek geçe telefonum titredi. {{f-vm-msg-2314|Onun sesi: iyiymiş, eve varmış}}. Mutlu mutlu yattım. O günden beri kırk kez dinledim.',
      ),
    ],
  },
  {
    // the message itself. Where a real audio clip would plug in later (see the header note).
    id: 'ev-vm-voicemail', code: 'V-02', name: L('Transcript: the 23:14 message', 'Döküm: 23:14 mesajı'), kind: 'digital', role: 'decisive', reliability: 'confirmed',
    foundAt: L('Copied from Sigrid Sundby’s phone, 08:20', 'Sigrid Sundby’nin telefonundan kopyalandı, 08:20'), relatedPeople: ['p-elin', 'p-sigrid'],
    description: L('A voice message typed up word for word, with what can be heard behind it. Nine seconds.', 'Kelimesi kelimesine yazıya geçirilmiş bir sesli mesaj; arkada duyulanlarla birlikte. Dokuz saniye.'),
    body: [
      L('Voice message · from Elin (mobile) to Mum · {{f-vm-msg-2314|Friday 6 November, 23:14}} · 0:09', 'Sesli mesaj · Elin’den (cep) Anneme · {{f-vm-msg-2314|6 Kasım Cuma, 23:14}} · 0:09'),
      L('“It’s me. I’m safe, I’m home.”', '“Benim. Eve vardım, iyiyim.”'),
      L('“Don’t wait up. Love you.”', '“Beni bekleme. Öptüm.”'),
      L('{{f-vm-horn|[in the background: a ship’s horn, one long low blast]}}', '{{f-vm-horn|[arkada: bir gemi düdüğü; tek, uzun ve kalın]}}'),
      L('{{?f-vm-quiet|[otherwise quiet]}} — typed up by PC L. Aune', '{{?f-vm-quiet|[bunun dışında sessiz]}} — yazıya geçiren: Polis Memuru L. Aune'),
    ],
  },
  {
    id: 'ev-vm-prelim', code: 'V-03', name: L('Duty doctor’s note', 'Nöbetçi hekimin notu'), kind: 'document', role: 'supporting', reliability: 'reliable',
    foundAt: L('Skarnes Point, 08:15', 'Skarnes Burnu, 08:15'), relatedPeople: ['p-elin', 'aksel'],
    description: L('The first look at her, before the post-mortem.', 'Otopsiden önce yapılan ilk inceleme.'),
    body: [
      L('Found 07:40 at the foot of the cottage stairs by Aksel Rindal (partner). Death certified 08:15.', '07:40’ta evin merdiveninin dibinde Aksel Rindal (sevgilisi) tarafından bulundu. Ölüm 08:15’te tespit edildi.'),
      L('{{f-vm-fall-look|Injuries consistent with a fall down a steep stair}}. No other marks seen at the scene.', '{{f-vm-fall-look|Yaralar dik bir merdivenden düşmeyle uyumlu}}. Olay yerinde başka iz görülmedi.'),
      L('{{f-vm-window-wide|Time of death between 21:30 and 00:30}}. Full post-mortem to follow.', '{{f-vm-window-wide|Ölüm saati 21:30 ile 00:30 arası}}. Tam otopsi yapılacak.'),
      L('Fitness watch (left wrist) and phone (found on the stairs) bagged for the station. — Dr A. Vahl', 'Akıllı saat (sol bilek) ve telefon (merdivende bulundu) emniyete gönderilmek üzere torbalandı. — Dr. A. Vahl'),
    ],
  },
  {
    id: 'ev-vm-notice', code: 'V-04', name: L('Coastal authority notice', 'Kıyı idaresi duyurusu'), kind: 'document', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Desk sergeant’s tray', 'Nöbetçi amirin evrak sepeti'), relatedPeople: [],
    description: L('The causeway closure, faxed to the station at six.', 'Geçidin kapanışı; sabah altıda emniyete fakslanmış.'),
    body: [
      L('HALLSTEDT COASTAL AUTHORITY · SKARNES CAUSEWAY', 'HALLSTEDT KIYI İDARESİ · SKARNES GEÇİDİ'),
      L('{{f-vm-closed-2320|Barrier lowered Friday 23:20 for the storm surge; raised Saturday 01:50}}.', '{{f-vm-closed-2320|Bariyer fırtına kabarması nedeniyle cuma 23:20’de indirildi; cumartesi 01:50’de kaldırıldı}}.'),
      L('The barrier log and the camera stills are kept at the hut for the police.', 'Bariyer kaydı ve kamera kareleri polis için kulübede saklanmaktadır.'),
    ],
  },
  {
    id: 'ev-vm-phone', code: 'V-05', name: L('Elin’s phone', 'Elin’in telefonu'), kind: 'physical', role: 'supporting', reliability: 'confirmed', locationId: 'loc-vm-cottage',
    foundAt: L('Third step from the bottom', 'Alttan üçüncü basamak'), relatedPeople: ['p-elin'],
    description: L('A phone in a cork case, locked, battery at forty per cent.', 'Mantar kılıflı bir telefon; kilitli, şarjı yüzde kırk.'),
  },
  {
    id: 'ev-vm-watch', code: 'V-06', name: L('Elin’s fitness watch', 'Elin’in akıllı saati'), kind: 'physical', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Her left wrist', 'Sol bileği'), relatedPeople: ['p-elin'],
    description: L('A plain black fitness watch that logs her pulse every minute.', 'Nabzını her dakika kaydeden sade, siyah bir akıllı saat.'),
  },

  // ── from the lab
  {
    id: 'ev-vm-watchlog', code: 'V-07', name: L('Fitness watch: Friday night', 'Akıllı saat: cuma gecesi'), kind: 'digital', role: 'decisive', reliability: 'confirmed',
    foundAt: L('Digital lab', 'Dijital laboratuvar'), relatedPeople: ['p-elin'],
    description: L('Her pulse, minute by minute.', 'Nabzı, dakika dakika.'),
    body: [
      L('Heart rate · E. Sundby · Friday 6 November', 'Nabız · E. Sundby · 6 Kasım Cuma'),
      L('21:45–22:16: 64–72, seated (driving)', '21:45–22:16: 64–72, oturur hâlde (araba kullanıyor)'),
      L('{{f-vm-watch-spike|22:38–22:49: 118–132, no steps}}', '{{f-vm-watch-spike|22:38–22:49: 118–132, adım yok}}'),
      L('{{f-vm-watch-2250|22:50: last pulse}}', '{{f-vm-watch-2250|22:50: son nabız}}'),
      L('22:51 onwards: no pulse; still on the wrist', '22:51’den sonra: nabız yok; saat hâlâ bilekte'),
    ],
  },
  {
    id: 'ev-vm-extract', code: 'V-08', name: L('Elin’s phone: extraction report', 'Elin’in telefonu: inceleme raporu'), kind: 'digital', role: 'decisive', reliability: 'confirmed',
    foundAt: L('Digital lab', 'Dijital laboratuvar'), relatedPeople: ['p-elin', 'ida', 'aksel', 'p-sigrid'],
    description: L('What her phone did on Friday night.', 'Telefonunun cuma gecesi yaptıkları.'),
    body: [
      L('Phone of E. Sundby · extraction · digital lab', 'E. Sundby’nin telefonu · inceleme · dijital laboratuvar'),
      L('22:16 joined home wifi. {{?f-vm-missed-aksel|22:33 and 22:47: missed calls from Aksel}}.', '22:16 ev ağına bağlandı. {{?f-vm-missed-aksel|22:33 ve 22:47: Aksel’den cevapsız arama}}.'),
      L('{{f-vm-unlock-2313|23:13 unlocked with the PIN}}.', '{{f-vm-unlock-2313|23:13 kilit şifreyle açıldı}}.'),
      L(
        '{{f-vm-forwarded|23:14 voice note forwarded to “Mum”}}. {{f-vm-original-ida|Original: sent to Ida Moen, 16 October, 23:02, 0:09}}.',
        '{{f-vm-forwarded|23:14 sesli not “Annem” kişisine iletildi}}. {{f-vm-original-ida|Asıl not: Ida Moen’e gönderilmiş, 16 Ekim, 23:02, 0:09}}.',
      ),
      L('23:16 locked. {{?f-vm-still|Motion sensor: no movement from 23:16 until recovered}}.', '23:16 kilitlendi. {{?f-vm-still|Hareket sensörü: 23:16’dan bulunana kadar hareket yok}}.'),
    ],
  },
  {
    id: 'ev-vm-nightbook', code: 'V-09', name: L('Port officer’s night book', 'Liman memurunun gece defteri'), kind: 'document', role: 'decisive', reliability: 'confirmed',
    foundAt: L('Harbour authority, sent on request', 'Liman idaresi; talep üzerine gönderildi'), relatedPeople: ['maren', 'henrik', 'aksel', 'p-rune'],
    description: L('The harbour gate and everything else Rune Hals saw on Friday night.', 'Liman kapısı ve Rune Hals’ın cuma gecesi gördüğü her şey.'),
    body: [
      L('PORT OFFICE · night book · R. Hals · Friday 6 November', 'LİMAN OFİSİ · gece defteri · R. Hals · 6 Kasım Cuma'),
      L('{{f-vm-sl2-1748|17:48 gate IN: SL-2 (Sundby Line, H. Aas)}}. No exit before morning.', '{{f-vm-sl2-1748|17:48 kapı GİRİŞ: SL-2 (Sundby Hattı, H. Aas)}}. Sabaha kadar çıkış yok.'),
      L('21:40 the 23:00 to Ølund cancelled, storm (M. Sundby, by phone).', '21:40 23:00 Ølund seferi iptal, fırtına (M. Sundby, telefonla).'),
      L(
        '{{f-vm-noanswer|22:35 Skarven stern line parted. Rang H. Aas 22:36, 22:41, 22:52: no answer}}.',
        '{{f-vm-noanswer|22:35 Skarven’in kıç palamarı koptu. H. Aas arandı 22:36, 22:41, 22:52: cevap yok}}.',
      ),
      L(
        '{{?f-vm-aksel-skipper|22:50 A. Rindal out of the Skipper, unsteady; drove off up the coast road}}. Not my business.',
        '{{?f-vm-aksel-skipper|22:50 A. Rindal Skipper’dan çıktı, sendeliyor; sahil yoluna sürdü}}. Beni ilgilendirmez.',
      ),
      L('{{f-vm-office-dark|23:00 round: Sundby Line office dark, locked}}.', '{{f-vm-office-dark|23:00 turu: Sundby Hattı ofisi karanlık, kilitli}}.'),
      L('{{f-vm-sl1-2352|23:52 gate IN: SL-1 (Sundby Line, M. Sundby)}}.', '{{f-vm-sl1-2352|23:52 kapı GİRİŞ: SL-1 (Sundby Hattı, M. Sundby)}}.'),
      L(
        '{{f-vm-wet-2355|23:55 M. Sundby on the quay, wet through; took charge of the Skarven}}. Says she has been in the office since ten.',
        '{{f-vm-wet-2355|23:55 M. Sundby rıhtımda, sırılsıklam; Skarven’in başına geçti}}. Saat ondan beri ofisteymiş.',
      ),
      L('02:10 Skarven made fast. {{?f-vm-henrik-mess|06:40 H. Aas up from the Ølund’s mess}}.', '02:10 Skarven bağlandı. {{?f-vm-henrik-mess|06:40 H. Aas Ølund’un mürettebat salonundan çıktı}}.'),
    ],
  },
  {
    id: 'ev-vm-autopsy', code: 'V-10', name: L('Post-mortem report', 'Otopsi raporu'), kind: 'forensic', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Hallstedt mortuary', 'Hallstedt morgu'), relatedPeople: ['p-elin'],
    description: L('The full examination, Saturday afternoon.', 'Cumartesi öğleden sonra yapılan tam inceleme.'),
    body: [
      L('Post-mortem · E. Sundby · Saturday 7 November, 15:00', 'Otopsi · E. Sundby · 7 Kasım Cumartesi, 15:00'),
      L('Cause of death: injuries from a fall down a stair.', 'Ölüm sebebi: merdivenden düşmeye bağlı yaralanmalar.'),
      L(
        '{{f-vm-grip|Right upper arm: four small round bruises and a thumb mark, made around the time of death}}.',
        '{{f-vm-grip|Sağ üst kol: dört küçük yuvarlak morluk ve bir başparmak izi; ölüm saatine yakın oluşmuş}}.',
      ),
      L('{{?f-vm-sober|Blood alcohol: none}}.', '{{?f-vm-sober|Kanda alkol: yok}}.'),
    ],
  },
  {
    id: 'ev-vm-printreport', code: 'V-11', name: L('Print comparison: her phone', 'İz karşılaştırması: telefonu'), kind: 'forensic', role: 'decisive', reliability: 'confirmed',
    foundAt: L('Fingerprint bureau', 'Parmak izi bürosu'), relatedPeople: ['maren', 'p-elin'],
    description: L('The last thumb on the screen, against the elimination prints taken on Sunday.', 'Ekrandaki son başparmak izi, pazar günü alınan karşılaştırma izleriyle karşılaştırıldı.'),
  },

  // ── the cottage
  {
    id: 'ev-vm-letter', code: 'V-13', name: L('Letter of intent: Nordvik Shipping', 'Niyet mektubu: Nordvik Denizcilik'), kind: 'document', role: 'supporting', reliability: 'confirmed', locationId: 'loc-vm-cottage',
    foundAt: L('Elin’s desk', 'Elin’in masası'), relatedPeople: ['p-elin'],
    description: L('Two pages on heavy paper, signed on the second.', 'Kalın kâğıda basılmış iki sayfa; ikincisi imzalı.'),
    body: [
      L('NORDVIK SHIPPING · letter of intent · 3 November', 'NORDVİK DENİZCİLİK · niyet mektubu · 3 Kasım'),
      L(
        '{{f-vm-nordvik|E. Sundby sells her 60 % holding in Sundby Line to Nordvik Shipping. Signing: Monday 9 November, 10:00}}.',
        '{{f-vm-nordvik|E. Sundby, Sundby Hattı’ndaki %60 hissesini Nordvik Denizcilik’e satar. İmza: 9 Kasım Pazartesi, 10:00}}.',
      ),
      L('{{f-vm-md-out|Nordvik takes over the vessels and crews but not the present management}}.', '{{f-vm-md-out|Nordvik gemileri ve mürettebatı devralır, mevcut yönetimi devralmaz}}.'),
      L('{{?f-vm-route-closes|The Ølund route closes on 31 March}}. Signed: E. Sundby.', '{{?f-vm-route-closes|Ølund hattı 31 Mart’ta kapanır}}. İmza: E. Sundby.'),
    ],
  },
  {
    id: 'ev-vm-loan', code: 'V-14', name: L('Loan note', 'Borç senedi'), kind: 'financial', role: 'misleading', reliability: 'confirmed', locationId: 'loc-vm-cottage',
    foundAt: L('Elin’s desk', 'Elin’in masası'), relatedPeople: ['ida', 'p-elin'],
    description: L('A folded sheet of lined paper in two hands.', 'İki ayrı el yazısıyla katlanmış çizgili bir kâğıt.'),
    body: [
      L('I, Ida Moen, have borrowed €18,000 from Elin Sundby. 12 May.', 'Ben, Ida Moen, Elin Sundby’den 18.000 avro borç aldım. 12 Mayıs.'),
      L('{{f-vm-loan|To be paid back in full by 1 December}}.', '{{f-vm-loan|Borç 1 Aralık’a kadar tamamen ödenecektir}}.'),
      L('Signed I. Moen and E. Sundby. Under Elin’s name, a small drawn ferry.', 'İmza: I. Moen ve E. Sundby. Elin’in adının altında küçük bir feribot çizimi.'),
    ],
  },

  // ── the harbour
  {
    id: 'ev-vm-harbourlog', code: 'V-15', name: L('Harbour board: Friday’s departures', 'Liman panosu: cumanın kalkışları'), kind: 'document', role: 'decisive', reliability: 'confirmed', locationId: 'loc-vm-harbour',
    foundAt: L('Harbour board', 'Liman panosu'), relatedPeople: [],
    description: L('The harbour master’s chalk record of the night, copied by hand.', 'Liman başkanının o geceye dair tebeşir kaydı; elle kopyalandı.'),
    body: [
      L('HALLSTEDT HARBOUR · departures · Friday 6 November', 'HALLSTEDT LİMANI · kalkışlar · 6 Kasım Cuma'),
      L('19:00 Hallstedt–Ølund, MS Ølund: sailed', '19:00 Hallstedt–Ølund, MS Ølund: kalktı'),
      L('{{f-vm-ferry-cancelled|23:00 Hallstedt–Ølund, MS Ølund: CANCELLED 21:40, storm}}', '{{f-vm-ferry-cancelled|23:00 Hallstedt–Ølund, MS Ølund: İPTAL 21:40, fırtına}}'),
      L('{{f-vm-gale|Pier head, 23:00: wind gusting 28 m/s}}', '{{f-vm-gale|Mendirek başı, 23:00: rüzgâr hamleleri 28 m/sn}}'),
      L('Saturday 06:30 Hallstedt–Ølund: sailed', 'Cumartesi 06:30 Hallstedt–Ølund: kalktı'),
    ],
  },
  {
    id: 'ev-vm-minutes', code: 'V-16', name: L('Board minutes, 16 October', 'Yönetim kurulu tutanağı, 16 Ekim'), kind: 'document', role: 'supporting', reliability: 'confirmed', locationId: 'loc-vm-harbour',
    foundAt: L('Board files, Sundby Line office', 'Yönetim kurulu dosyaları, Sundby Hattı ofisi'), relatedPeople: ['maren', 'henrik', 'p-elin', 'p-sigrid'],
    description: L('One page in a captain’s careful hand.', 'Bir kaptanın titiz el yazısıyla tek sayfa.'),
    body: [
      L('SUNDBY LINE · board · Friday 16 October, 19:00, harbour office', 'SUNDBY HATTI · yönetim kurulu · 16 Ekim Cuma, 19:00, liman ofisi'),
      L('Present: S. Sundby (chair), M. Sundby (managing director), E. Sundby, H. Aas (minutes).', 'Katılanlar: S. Sundby (başkan), M. Sundby (genel müdür), E. Sundby, H. Aas (tutanak).'),
      L('4. Nordvik approach. E. Sundby asks for time to think.', '4. Nordvik teklifi. E. Sundby düşünmek için zaman istiyor.'),
      L(
        '{{f-vm-board-drove|22:30 closed. E. Sundby driven home by M. Sundby}}. {{?f-vm-sailed-1610|Weather fair; the 23:00 sailed on time}}. — H. Aas',
        '{{f-vm-board-drove|22:30 kapanış. E. Sundby’yi eve M. Sundby götürdü}}. {{?f-vm-sailed-1610|Hava açık; 23:00 seferi vaktinde kalktı}}. — H. Aas',
      ),
    ],
  },

  // ── the causeway
  {
    id: 'ev-vm-barrierlog', code: 'V-17', name: L('Causeway barrier log', 'Geçit bariyer kaydı'), kind: 'document', role: 'supporting', reliability: 'confirmed', locationId: 'loc-vm-causeway',
    foundAt: L('The barrier hut', 'Bariyer kulübesi'), relatedPeople: [],
    description: L('Every crossing of the causeway, by the barrier’s own loop in the road.', 'Geçitten her geçiş; bariyerin yola gömülü kendi sensörüyle.'),
    body: [
      L('SKARNES CAUSEWAY · barrier log · 6–7 November', 'SKARNES GEÇİDİ · bariyer kaydı · 6–7 Kasım'),
      L('{{f-vm-elin-in|22:16 IN}}', '{{f-vm-elin-in|22:16 GİRİŞ}}'),
      L('{{f-vm-in-2229|22:29 IN}}', '{{f-vm-in-2229|22:29 GİRİŞ}}'),
      L('{{f-vm-out-2318|23:18 OUT}}', '{{f-vm-out-2318|23:18 ÇIKIŞ}}'),
      L('{{f-vm-closed-2320|23:20 BARRIER DOWN (surge)}}', '{{f-vm-closed-2320|23:20 BARİYER İNDİ (kabarma)}}'),
      L('{{f-vm-barrier-2331|23:31 VEHICLE AT BARRIER, no passage}}', '{{f-vm-barrier-2331|23:31 BARİYERDE ARAÇ, geçiş yok}}'),
      L('01:50 BARRIER UP · 07:36 IN', '01:50 BARİYER KALKTI · 07:36 GİRİŞ'),
    ],
  },
  {
    id: 'ev-vm-stills', code: 'V-18', name: L('Barrier camera stills', 'Bariyer kamerası kareleri'), kind: 'photo', role: 'decisive', reliability: 'reliable', locationId: 'loc-vm-causeway',
    foundAt: L('The barrier hut', 'Bariyer kulübesi'), relatedPeople: ['maren', 'henrik', 'aksel'],
    description: L('Six grainy frames printed for the police.', 'Polis için basılmış altı grenli kare.'),
    body: [
      L('Barrier camera · stills for the police · rain on the lens, plates unreadable', 'Bariyer kamerası · polis için kareler · mercekte yağmur, plakalar okunmuyor'),
      L('22:16 a small red hatchback, towards the point', '22:16 küçük kırmızı bir hatchback, buruna doğru'),
      L('22:29 {{f-vm-emblem|a dark estate, a pale ship emblem on its front door}}, towards the point', '22:29 {{f-vm-emblem|koyu renk bir steyşın, ön kapısında soluk bir gemi amblemi}}, buruna doğru'),
      L('23:18 the same estate, towards town', '23:18 aynı steyşın, şehre doğru'),
      L(
        '{{f-vm-pickup-2331|23:31–23:38 a pickup with a roof rack stops at the lowered barrier, waits, turns in three goes}}',
        '{{f-vm-pickup-2331|23:31–23:38 port bagajlı bir kamyonet inik bariyerde duruyor, bekliyor, üç manevrada dönüyor}}',
      ),
      L('07:36 the same pickup, towards the point', '07:36 aynı kamyonet, buruna doğru'),
    ],
  },

  // ── Sundby House
  {
    id: 'ev-vm-photo', code: 'V-19', name: L('Photograph: Maren at the piano', 'Fotoğraf: piyanonun başında Maren'), kind: 'photo', role: 'supporting', reliability: 'confirmed', locationId: 'loc-vm-house',
    foundAt: L('Family photographs, Sundby House', 'Aile fotoğrafları, Sundby Konağı'), relatedPeople: ['maren'],
    description: L('Maren at nineteen at a grand piano; a letter from the Copenhagen Conservatory tucked into the frame.', 'On dokuz yaşında Maren, kuyruklu bir piyanonun başında; çerçeveye Kopenhag Konservatuvarı’ndan bir mektup sıkıştırılmış.'),
  },

  // ── Hallstedt Radio
  {
    id: 'ev-vm-onair', code: 'V-20', name: L('Hallstedt Radio: on-air log', 'Hallstedt Radyosu: yayın kaydı'), kind: 'document', role: 'supporting', reliability: 'confirmed', locationId: 'loc-vm-radio',
    foundAt: L('Studio 2', '2 numaralı stüdyo'), relatedPeople: ['ida'],
    description: L('The producer’s log of who was live, and when.', 'Yapımcının kimin ne zaman canlı yayında olduğunu gösteren kaydı.'),
    body: [
      L('HALLSTEDT RADIO · on-air log · Friday night', 'HALLSTEDT RADYOSU · yayın kaydı · cuma gecesi'),
      L('22:00 News and storm bulletin · I. Moen · live', '22:00 Haberler ve fırtına bülteni · I. Moen · canlı'),
      L('{{f-vm-onair|22:30 · 23:00 · 23:30 Storm bulletins · I. Moen · live, studio 2}}', '{{f-vm-onair|22:30 · 23:00 · 23:30 Fırtına bültenleri · I. Moen · canlı, 2 numaralı stüdyo}}'),
      L('00:00–02:00 Night Line · I. Moen · live', '00:00–02:00 Gece Hattı · I. Moen · canlı'),
    ],
  },

  // ── what people hand over
  {
    id: 'ev-vm-receipt', code: 'V-21', name: L('Bar receipt: the Skipper', 'Bar fişi: Skipper'), kind: 'financial', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Aksel Rindal’s jacket', 'Aksel Rindal’ın ceketi'), relatedPeople: ['aksel'],
    description: L('A damp card slip from the harbour bar.', 'Liman barından nemli bir kart fişi.'),
    body: [
      L('THE SKIPPER · harbour bar', 'THE SKIPPER · liman barı'),
      L('4 × lager · 2 × aquavit', '4 × bira · 2 × akvavit'),
      L('{{f-vm-bar-2248|Card payment 22:48}} · A. Rindal', '{{f-vm-bar-2248|Kartla ödeme 22:48}} · A. Rindal'),
    ],
  },
  {
    // the night fork's long option: an hour in Sigrid's kitchen
    id: 'ev-vm-sigrid2', code: 'V-22', name: L('Sigrid Sundby, Saturday night', 'Sigrid Sundby, cumartesi gecesi'), kind: 'testimony', role: 'supporting', reliability: 'reliable',
    foundAt: L('Her kitchen, past midnight', 'Mutfağında, gece yarısından sonra'), relatedPeople: ['p-sigrid', 'maren', 'p-elin'],
    description: L('What she said while the message played on the table between you.', 'Mesaj aranızdaki masada çalarken söyledikleri.'),
    body: [
      L('{{f-vm-horn-olund|“That horn is the Ølund. Forty years I’ve heard her leave at eleven.”}}', '{{f-vm-horn-olund|“O düdük Ølund’un. Kırk yıldır her gece on birde kalkarken duyarım.”}}'),
      L('“There’s no wind on it. On Friday the windows rattled all night.”', '“İçinde hiç rüzgâr yok. Cuma gecesi camlar sabaha kadar zangırdadı.”'),
      L(
        '{{f-vm-maren-pin|“Maren does all our phones. She chose Elin’s code: her father’s birthday.”}}',
        '{{f-vm-maren-pin|“Bütün telefonlarımızı Maren kurar. Elin’in şifresini de o seçti: babasının doğum günü.”}}',
      ),
      L(
        '{{?f-vm-conservatory|“Maren had a place at the Conservatory in Copenhagen. Then her father died, and she stayed.”}}',
        '{{?f-vm-conservatory|“Maren Kopenhag’daki Konservatuvar’a kabul edilmişti. Sonra babası öldü, o da kaldı.”}}',
      ),
    ],
  },
];

export const analyses: CaseDefinition['analyses'] = [
  {
    id: 'a-vm-watch', evidenceId: 'ev-vm-watch', discipline: 'digital', name: L('Fitness watch (heart rate)', 'Akıllı saat (nabız)'),
    result: [L('The watch’s own minute-by-minute pulse log for Friday night.', 'Saatin cuma gecesine ait dakika dakika nabız kaydı.')],
    conclusion: L('The watch kept a record of her last hour.', 'Saat, onun son bir saatini kaydetmiş.'),
    reveals: ['ev-vm-watchlog'],
    v2: { minutes: 180 },
  },
  {
    id: 'a-vm-phone', evidenceId: 'ev-vm-phone', discipline: 'digital', name: L('Her phone (extraction)', 'Telefonu (veri inceleme)'),
    lockedReason: L(
      'The operator unlocks a dead woman’s phone only for a criminal inquiry. Show that this was no accident.',
      'Operatör ölmüş bir kadının telefonunu ancak bir suç soruşturması için açar. Bunun kaza olmadığını göster.',
    ),
    result: [L('Calls, messages and the phone’s own activity log for Friday night.', 'Cuma gecesine ait aramalar, mesajlar ve telefonun kendi hareket kaydı.')],
    conclusion: L('Someone unlocked her phone at 23:13 and sent an old message on.', 'Biri 23:13’te telefonunun kilidini açıp eski bir mesajı iletmiş.'),
    reveals: ['ev-vm-extract'],
    v2: { minutes: 300, locked: true },
  },
  {
    id: 'a-vm-autopsy', evidenceId: 'ev-vm-prelim', discipline: 'autopsy', name: L('Full post-mortem', 'Tam otopsi'),
    lockedReason: L('The coroner orders a full post-mortem only for a suspicious death.', 'Adli tıp tam otopsiyi yalnızca şüpheli bir ölümde ister.'),
    result: [L('The full examination, done on Saturday afternoon.', 'Cumartesi öğleden sonra yapılan tam inceleme.')],
    conclusion: L('Someone gripped her arm hard around the time she died.', 'Öldüğü sıralarda biri kolunu sıkıca kavramış.'),
    reveals: ['ev-vm-autopsy'],
    v2: { minutes: 240, locked: true },
  },
  {
    id: 'a-vm-nightbook', evidenceId: 'ev-vm-stills', discipline: 'records', name: L('Harbour gate and night book', 'Liman kapısı ve gece defteri'),
    lockedReason: L(
      'The harbour authority logs company cars at its gate. Ask for the book once you know whose car to look for.',
      'Liman idaresi şirket arabalarını kapısında kayda geçirir. Defteri, hangi arabayı aradığını bildiğinde iste.',
    ),
    result: [L('The night port officer’s book for Friday, gate entries included.', 'Gece liman memurunun cuma defteri; kapı girişleri de içinde.')],
    conclusion: L('The harbour knows where both company cars spent the night.', 'İki şirket arabasının geceyi nerede geçirdiğini liman biliyor.'),
    reveals: ['ev-vm-nightbook'],
    v2: { minutes: 240, locked: true },
  },
  {
    id: 'a-vm-print', evidenceId: 'ev-vm-phone', discipline: 'fingerprints', name: L('Her phone (thumbprints)', 'Telefonu (başparmak izleri)'),
    lockedReason: L('The bureau needs a name to compare the screen with.', 'Büronun ekrandaki izi karşılaştıracağı bir isme ihtiyacı var.'),
    result: [L('Twelve points of agreement between the last thumb on the screen and one set of elimination prints.', 'Ekrandaki son başparmak izi ile karşılaştırma izlerinden biri arasında on iki noktada uyum.')],
    conclusion: L('The last thumb on her screen is Maren Sundby’s.', 'Ekrandaki son başparmak izi Maren Sundby’ye ait.'),
    reveals: ['ev-vm-printreport'],
    v2: { minutes: 180, locked: true, facts: ['f-vm-print-maren'] },
  },
  {
    // a night-fork job only (n1-vm-sigrid, the default option)
    id: 'a-vm-audio', evidenceId: 'ev-vm-voicemail', discipline: 'digital', name: L('The message (sound lab)', 'Mesaj (ses laboratuvarı)'),
    lockedReason: L('Only the night desk can fetch the file from Sigrid Sundby’s phone.', 'Dosyayı Sigrid Sundby’nin telefonundan ancak gece nöbeti alabilir.'),
    result: [L('The nine seconds, filtered and matched against the harbour’s own recordings of ship horns.', 'Dokuz saniye; süzgeçten geçirilip limanın kendi gemi düdüğü kayıtlarıyla karşılaştırıldı.')],
    conclusion: L('The horn is the Ølund leaving harbour, and there is no wind on the recording.', 'Düdük, limandan çıkan Ølund’un; kayıtta da hiç rüzgâr yok.'),
    v2: { minutes: 180, locked: true, facts: ['f-vm-horn-olund'] },
  },
];

export const statements: CaseDefinition['statements'] = [
  { id: 's-vm-sigrid', speakerId: 'p-sigrid', lane: 'sigrid', time: '23:14', truthful: true, text: L('Sigrid Sundby: Elin left the dinner at 21:45; at 23:14 her voice said she was safe and home.', 'Sigrid Sundby: Elin yemekten 21:45’te çıktı; 23:14’te sesi iyi olduğunu ve eve vardığını söyledi.') },

  { id: 's-vm-maren-office', speakerId: 'maren', lane: 'maren', time: '22:10', truthful: false, text: L('Maren: at the Sundby Line office from 22:10 until two.', 'Maren: 22:10’dan ikiye kadar Sundby Hattı ofisindeydi.') },
  { id: 's-vm-maren-visit', speakerId: 'maren', lane: 'maren', time: '23:15', truthful: false, text: L('Maren: went out to the point first; Elin was alive when she left at a quarter past eleven.', 'Maren: önce buruna gitti; on biri çeyrek geçe çıktığında Elin sağdı.') },
  { id: 's-vm-maren-found', speakerId: 'maren', lane: 'maren', time: '22:50', truthful: false, text: L('Maren: Elin fell while she was in the bathroom; she panicked and drove away.', 'Maren: kendisi banyodayken Elin düştü; paniğe kapılıp gitti.') },
  { id: 's-vm-maren-lastword', speakerId: 'maren', lane: 'maren', time: '23:14', truthful: false, text: L('Maren: the 23:14 message was the last thing Elin ever said.', 'Maren: 23:14 mesajı Elin’in söylediği son sözdü.') },
  { id: 's-vm-maren-nophone', speakerId: 'maren', lane: 'maren', truthful: false, text: L('Maren: does not know Elin’s code and has not touched her phone in years.', 'Maren: Elin’in şifresini bilmiyor, yıllardır telefonuna dokunmadı.') },
  { id: 's-vm-maren-agreed', speakerId: 'maren', lane: 'maren', truthful: false, text: L('Maren: she and Elin agreed about the Nordvik sale; she would have signed beside her.', 'Maren: Nordvik satışında Elin’le aynı fikirdeydiler; o da yanında imza atacaktı.') },
  { id: 's-vm-maren-confession', speakerId: 'maren', lane: 'maren', time: '22:50', truthful: true, text: L('Maren: took Elin by the arm at the top of the stairs, then sent the old message from her phone to make her alive at 23:14.', 'Maren: merdivenin başında Elin’i kolundan tuttu; sonra 23:14’te sağ görünsün diye eski mesajı onun telefonundan gönderdi.') },

  { id: 's-vm-aksel-home', speakerId: 'aksel', lane: 'aksel', truthful: false, text: L('Aksel: went home after the dinner and slept until morning.', 'Aksel: yemekten sonra eve gidip sabaha kadar uyudu.') },
  { id: 's-vm-aksel-sober', speakerId: 'aksel', lane: 'aksel', time: '23:31', truthful: false, text: L('Aksel: drove out at half past eleven after one beer; the barrier was down.', 'Aksel: bir biradan sonra on bir buçukta yola çıktı; bariyer inikti.') },
  { id: 's-vm-aksel-skipper', speakerId: 'aksel', lane: 'aksel', time: '22:48', truthful: true, text: L('Aksel: drank at the Skipper until 22:48, then drove drunk to the barrier.', 'Aksel: 22:48’e kadar Skipper’da içti, sonra sarhoş hâlde bariyere kadar sürdü.') },
  { id: 's-vm-aksel-norow', speakerId: 'aksel', lane: 'aksel', truthful: false, text: L('Aksel: he and Elin did not argue at dinner.', 'Aksel: yemekte Elin’le tartışmadılar.') },
  { id: 's-vm-aksel-plan', speakerId: 'aksel', lane: 'aksel', time: '21:00', truthful: true, text: L('Aksel: at dinner Elin told him about Nordvik and Lisbon.', 'Aksel: yemekte Elin ona Nordvik’i ve Lizbon’u anlattı.') },

  { id: 's-vm-ida-weeks', speakerId: 'ida', lane: 'ida', truthful: false, text: L('Ida: she and Elin had not talked for weeks.', 'Ida: Elin’le haftalardır konuşmamışlardı.') },
  { id: 's-vm-ida-loan', speakerId: 'ida', lane: 'ida', truthful: true, text: L('Ida: owes Elin €18,000, due on 1 December.', 'Ida: Elin’e 1 Aralık’ta ödenecek 18.000 avro borcu var.') },
  { id: 's-vm-ida-onair', speakerId: 'ida', lane: 'ida', time: '22:00', truthful: true, text: L('Ida: on air, live, from 22:00 until 02:00.', 'Ida: 22:00’den 02:00’ye kadar canlı yayındaydı.') },
  { id: 's-vm-ida-nomsg', speakerId: 'ida', lane: 'ida', truthful: false, text: L('Ida: never got a message like that from Elin.', 'Ida: Elin’den hiç öyle bir mesaj almadı.') },
  { id: 's-vm-ida-october', speakerId: 'ida', lane: 'ida', time: '23:02', truthful: true, text: L('Ida: on 16 October Maren held Elin’s phone and had her record the message twice.', 'Ida: 16 Ekim’de Maren, Elin’in telefonunu tuttu ve mesajı ona iki kez kaydettirdi.') },

  { id: 's-vm-henrik-quay', speakerId: 'henrik', lane: 'henrik', truthful: false, text: L('Henrik: on the quay all night, seeing the boats through the storm.', 'Henrik: bütün gece rıhtımda, fırtınada gemilerin başındaydı.') },
  { id: 's-vm-henrik-asleep', speakerId: 'henrik', lane: 'henrik', time: '22:35', truthful: true, text: L('Henrik: asleep drunk in the Ølund’s mess; his car never left the harbour.', 'Henrik: Ølund’un mürettebat salonunda sarhoş uyuyordu; arabası limandan hiç çıkmadı.') },
  { id: 's-vm-henrik-october', speakerId: 'henrik', lane: 'henrik', time: '22:30', truthful: true, text: L('Henrik: after the board on 16 October, Maren drove Elin home.', 'Henrik: 16 Ekim’deki yönetim kurulundan sonra Elin’i eve Maren götürdü.') },
];

export const contradictions: CaseDefinition['contradictions'] = [
  { id: 'c-vm-office', statementId: 's-vm-maren-office', evidenceId: 'ev-vm-nightbook', summary: L('Maren says she was at the office from ten past ten. Her car came through the harbour gate at 23:52, and the office was dark at 23:00.', 'Maren saat onu on geçeden beri ofiste olduğunu söylüyor. Arabası liman kapısından 23:52’de girmiş, ofis de 23:00’te karanlıkmış.') },
  { id: 'c-vm-alive', statementId: 's-vm-maren-visit', evidenceId: 'ev-vm-watchlog', summary: L('Maren says Elin was alive when she left at a quarter past eleven. Elin’s watch recorded her last pulse at 22:50.', 'Maren on biri çeyrek geçe çıktığında Elin’in sağ olduğunu söylüyor. Elin’in saati son nabzını 22:50’de kaydetmiş.') },
  { id: 'c-vm-lastword', statementId: 's-vm-maren-lastword', evidenceId: 'ev-vm-extract', summary: L('Maren calls the 23:14 message Elin’s last words. It was a three-week-old note, forwarded from her phone.', 'Maren 23:14 mesajını Elin’in son sözleri sayıyor. Oysa telefonundan iletilmiş, üç haftalık bir nottu.') },
  { id: 'c-vm-nophone', statementId: 's-vm-maren-nophone', evidenceId: 'ev-vm-printreport', summary: L('Maren says she has not touched Elin’s phone in years. Hers is the last thumb on its screen.', 'Maren yıllardır Elin’in telefonuna dokunmadığını söylüyor. Ekrandaki son başparmak izi onun.') },
  { id: 'c-vm-aksel', statementId: 's-vm-aksel-home', evidenceId: 'ev-vm-barrierlog', summary: L('Aksel says he slept at home all night. A vehicle sat at the causeway barrier at 23:31.', 'Aksel bütün gece evde uyuduğunu söylüyor. 23:31’de geçit bariyerinde bir araç beklemiş.') },
  { id: 'c-vm-henrik', statementId: 's-vm-henrik-quay', evidenceId: 'ev-vm-nightbook', summary: L('Henrik says he was on the quay all night. The port office rang him three times when the Skarven’s line parted, and nobody answered.', 'Henrik bütün gece rıhtımda olduğunu söylüyor. Skarven’in palamarı kopunca liman ofisi onu üç kez aramış; açan olmamış.') },
  { id: 'c-vm-ida', statementId: 's-vm-ida-nomsg', evidenceId: 'ev-vm-extract', summary: L('Ida says Elin never sent her such a message. The phone sent it to her on 16 October.', 'Ida, Elin’in ona öyle bir mesaj göndermediğini söylüyor. Telefon onu 16 Ekim’de Ida’ya göndermiş.') },
];

export const accusation: CaseDefinition['accusation'] = {
  motives: [
    { id: 'm-vm-left', text: L('Elin was selling the line and leaving: the end of the life Maren gave hers up for', 'Elin hattı satıp gidiyordu: Maren’in uğruna kendi hayatından vazgeçtiği hayatın sonu') },
    { id: 'm-vm-money', text: L('Money: Elin’s shares and the cottage', 'Para: Elin’in hisseleri ve evi') },
    { id: 'm-vm-debt', text: L('To be rid of a debt', 'Bir borçtan kurtulmak') },
  ],
  methods: [
    { id: 'x-vm-push', text: L('Pushed down the stairs; an old voice note forwarded from her phone to keep her alive until 23:14', 'Merdivenden itildi; 23:14’e kadar sağ görünsün diye telefonundan eski bir sesli not iletildi') },
    { id: 'x-vm-trip', text: L('Tripped on the runner and fell alone', 'Yolluğa takılıp tek başına düştü') },
    { id: 'x-vm-struck', text: L('Struck in the kitchen and carried to the stairs', 'Mutfakta vurulup merdivene taşındı') },
  ],
  windows: [
    { id: 'w-vm-2229', text: L('22:29 – 23:18', '22:29 – 23:18') },
    { id: 'w-vm-2314', text: L('After 23:14', '23:14’ten sonra') },
    { id: 'w-vm-2331', text: L('23:31 – 23:38', '23:31 – 23:38') },
  ],
  correctWindowId: 'w-vm-2229',
  decisiveEvidence: ['ev-vm-voicemail', 'ev-vm-harbourlog', 'ev-vm-watchlog', 'ev-vm-extract', 'ev-vm-nightbook', 'ev-vm-printreport', 'ev-vm-stills'],
  clearing: { aksel: ['ev-vm-receipt', 'ev-vm-nightbook'], ida: ['ev-vm-onair'], henrik: ['ev-vm-nightbook'], maren: [] },
  keyContradictions: ['c-vm-office', 'c-vm-alive', 'c-vm-lastword'],
  weights: { culprit: 30, motive: 15, method: 10, window: 10, evidence: 20, contradictions: 5, alternatives: 10 },
};

export const hints: CaseDefinition['hints'] = [
  {
    id: 'vm-h1', until: { deductions: ['d-vm-fall'] },
    text: L('Start at the top of the stairs. A trip leaves one kind of mess; a hand leaves another.', 'Merdivenin başından başla. Takılıp düşmek bir tür iz bırakır, bir el başka bir tür.'),
  },
  {
    id: 'vm-h2', requires: { deductions: ['d-vm-fall'] }, until: { deductions: ['d-vm-voice'] },
    text: L('Read the message again: not her words, what is behind them. Then ask the harbour what sailed that night.', 'Mesajı bir daha oku: sözlerini değil, arkasındakini. Sonra limana o gece neyin kalktığını sor.'),
  },
  {
    id: 'vm-h3', requires: { deductions: ['d-vm-voice'] }, until: { deductions: ['d-vm-estate'] },
    text: L('Somebody else drove out to the point. The causeway keeps a log and a camera.', 'Buruna başka biri de gitti. Geçidin bir kaydı ve bir kamerası var.'),
  },
  {
    id: 'vm-h4', requires: { facts: ['f-vm-original-ida'] }, until: { deductions: ['d-vm-recorded'] },
    text: L('The message was made on 16 October. Who was with Elin at her door that night?', 'Mesaj 16 Ekim’de kaydedilmiş. O gece Elin’in kapısında yanında kim vardı?'),
  },
  {
    id: 'vm-h5',
    text: L('Every story about Friday night can be checked against the causeway, the harbour or her phone.', 'Cuma gecesine dair her hikâye geçitle, limanla ya da telefonuyla sınanabilir.'),
  },
];
