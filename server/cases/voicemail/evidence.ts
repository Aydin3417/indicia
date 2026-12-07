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
    id: 'ev-vm-sigrid', code: 'V-01', name: L('Statement: Sigrid Sundby, Elin’s mother', 'İfade: Sigrid Sundby, Elin’in annesi', 'Aussage: Sigrid Sundby, Elins Mutter'), kind: 'testimony', role: 'supporting', reliability: 'unverified',
    foundAt: L('Taken at Sundby House, 08:50', 'Sundby Konağı’nda alındı, 08:50', 'Aufgenommen im Haus Sundby, 08:50'), relatedPeople: ['p-sigrid', 'p-elin', 'maren', 'aksel', 'ida', 'henrik'],
    description: L('Woken with the news at eight, on her birthday dinner and the message.', 'Haberle sabah sekizde uyandırılmış; doğum günü yemeğini ve mesajı anlatıyor.', 'Um acht mit der Nachricht geweckt; über ihr Geburtstagsessen und die Sprachnachricht.'),
    body: [
      L(
        'Elin came last and {{f-vm-left-2145|left first, at a quarter to ten}}. I said, {{f-vm-ring-home|ring me when you’re home, the point road floods}}.',
        'Elin en son geldi, {{f-vm-left-2145|ilk o kalktı, ona çeyrek kala}}. {{f-vm-ring-home|Eve varınca ara, burnun yolunu su basar, dedim}}.',
        'Elin kam als Letzte und {{f-vm-left-2145|ging als Erste, um Viertel vor zehn}}. Ich sagte: {{f-vm-ring-home|Ruf an, wenn du zu Hause bist, die Straße zur Landzunge läuft voll}}.',
      ),
      L(
        '{{?f-vm-row|She and Aksel had words at the table; he went at a quarter past ten in that truck of his}}.',
        '{{?f-vm-row|Aksel’le masada atıştılar; Aksel de onu çeyrek geçe o kamyonetine binip gitti}}.',
        '{{?f-vm-row|Sie und Aksel gerieten bei Tisch aneinander; er fuhr um Viertel nach zehn mit diesem Pick-up von ihm los}}.',
      ),
      L(
        '{{?f-vm-henrik-went|Henrik went at half past eight to sit with the boats}}, and Ida at half past nine for her night on the radio.',
        '{{?f-vm-henrik-went|Henrik sekiz buçukta gemilerin başında beklemeye gitti}}, Ida da dokuz buçukta radyodaki gece programına.',
        '{{?f-vm-henrik-went|Henrik ging um halb neun, um bei den Schiffen zu wachen}}, und Ida um halb zehn zu ihrer Nachtsendung im Radio.',
      ),
      L(
        '{{?f-vm-maren-said-office|Maren went at five past ten to see to the boats. She said she’d be at the office half the night}}.',
        '{{?f-vm-maren-said-office|Maren onu beş geçe gemilere bakmaya gitti. Gecenin yarısı ofiste olacağım, dedi}}.',
        '{{?f-vm-maren-said-office|Maren ging um fünf nach zehn, nach den Schiffen sehen. Sie sagte, sie sei die halbe Nacht im Büro}}.',
      ),
      L(
        'At a quarter past eleven my phone buzzed. {{f-vm-msg-2314|Her voice: she was safe, she was home}}. I went to bed happy. I have played it forty times since.',
        'On biri çeyrek geçe telefonum titredi. {{f-vm-msg-2314|Onun sesi: iyiymiş, eve varmış}}. Mutlu mutlu yattım. O günden beri kırk kez dinledim.',
        'Um Viertel nach elf summte mein Handy. {{f-vm-msg-2314|Ihre Stimme: Alles gut, sie sei zu Hause}}. Ich bin glücklich ins Bett gegangen. Seitdem habe ich sie vierzigmal abgespielt.',
      ),
    ],
  },
  {
    // the message itself. Where a real audio clip would plug in later (see the header note).
    id: 'ev-vm-voicemail', code: 'V-02', name: L('Transcript: the 23:14 message', 'Döküm: 23:14 mesajı', 'Abschrift: die Nachricht von 23:14'), kind: 'digital', role: 'decisive', reliability: 'confirmed',
    foundAt: L('Copied from Sigrid Sundby’s phone, 08:20', 'Sigrid Sundby’nin telefonundan kopyalandı, 08:20', 'Kopiert vom Handy von Sigrid Sundby, 08:20'), relatedPeople: ['p-elin', 'p-sigrid'],
    description: L('A voice message typed up word for word, with what can be heard behind it. Nine seconds.', 'Kelimesi kelimesine yazıya geçirilmiş bir sesli mesaj; arkada duyulanlarla birlikte. Dokuz saniye.', 'Eine Sprachnachricht, Wort für Wort abgeschrieben, mit allem, was dahinter zu hören ist. Neun Sekunden.'),
    body: [
      L('Voice message · from Elin (mobile) to Mum · {{f-vm-msg-2314|Friday 6 November, 23:14}} · 0:09', 'Sesli mesaj · Elin’den (cep) Anneme · {{f-vm-msg-2314|6 Kasım Cuma, 23:14}} · 0:09', 'Sprachnachricht · von Elin (mobil) an Mama · {{f-vm-msg-2314|Freitag, 6. November, 23:14}} · 0:09'),
      L('“It’s me. I’m safe, I’m home.”', '“Benim. Eve vardım, iyiyim.”', '„Ich bin’s. Alles gut, ich bin zu Hause.“'),
      L('“Don’t wait up. Love you.”', '“Beni bekleme. Öptüm.”', '„Bleib nicht wach. Hab dich lieb.“'),
      L('{{f-vm-horn|[in the background: a ship’s horn, one long low blast]}}', '{{f-vm-horn|[arkada: bir gemi düdüğü; tek, uzun ve kalın]}}', '{{f-vm-horn|[im Hintergrund: ein Schiffshorn, ein langer, tiefer Ton]}}'),
      L('{{?f-vm-quiet|[otherwise quiet]}} — typed up by PC L. Aune', '{{?f-vm-quiet|[bunun dışında sessiz]}} — yazıya geçiren: Polis Memuru L. Aune', '{{?f-vm-quiet|[sonst still]}} – abgeschrieben von Polizeimeister L. Aune'),
    ],
  },
  {
    id: 'ev-vm-prelim', code: 'V-03', name: L('Duty doctor’s note', 'Nöbetçi hekimin notu', 'Notiz des Bereitschaftsarztes'), kind: 'document', role: 'supporting', reliability: 'reliable',
    foundAt: L('Skarnes Point, 08:15', 'Skarnes Burnu, 08:15', 'Landzunge Skarnes, 08:15'), relatedPeople: ['p-elin', 'aksel'],
    description: L('The first look at her, before the post-mortem.', 'Otopsiden önce yapılan ilk inceleme.', 'Die erste Untersuchung, vor der Obduktion.'),
    body: [
      L('Found 07:40 at the foot of the cottage stairs by Aksel Rindal (partner). Death certified 08:15.', '07:40’ta evin merdiveninin dibinde Aksel Rindal (sevgilisi) tarafından bulundu. Ölüm 08:15’te tespit edildi.', 'Um 07:40 von Aksel Rindal (Lebensgefährte) am Fuß der Treppe im Wärterhaus gefunden. Tod festgestellt um 08:15.'),
      L('{{f-vm-fall-look|Injuries consistent with a fall down a steep stair}}. No other marks seen at the scene.', '{{f-vm-fall-look|Yaralar dik bir merdivenden düşmeyle uyumlu}}. Olay yerinde başka iz görülmedi.', '{{f-vm-fall-look|Verletzungen passen zu einem Sturz auf einer steilen Treppe}}. Am Fundort keine weiteren Spuren.'),
      L('{{f-vm-window-wide|Time of death between 21:30 and 00:30}}. Full post-mortem to follow.', '{{f-vm-window-wide|Ölüm saati 21:30 ile 00:30 arası}}. Tam otopsi yapılacak.', '{{f-vm-window-wide|Todeszeitpunkt zwischen 21:30 und 00:30}}. Vollständige Obduktion folgt.'),
      L('Fitness watch (left wrist) and phone (found on the stairs) bagged for the station. — Dr A. Vahl', 'Akıllı saat (sol bilek) ve telefon (merdivende bulundu) emniyete gönderilmek üzere torbalandı. — Dr. A. Vahl', 'Fitnessuhr (linkes Handgelenk) und Handy (auf der Treppe gefunden) für das Präsidium eingetütet. – Dr. A. Vahl'),
    ],
  },
  {
    id: 'ev-vm-notice', code: 'V-04', name: L('Coastal authority notice', 'Kıyı idaresi duyurusu', 'Bekanntmachung der Küstenbehörde'), kind: 'document', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Desk sergeant’s tray', 'Nöbetçi amirin evrak sepeti', 'Ablage des Wachhabenden'), relatedPeople: [],
    description: L('The causeway closure, faxed to the station at six.', 'Geçidin kapanışı; sabah altıda emniyete fakslanmış.', 'Die Sperrung des Damms, um sechs ans Präsidium gefaxt.'),
    body: [
      L('HALLSTEDT COASTAL AUTHORITY · SKARNES CAUSEWAY', 'HALLSTEDT KIYI İDARESİ · SKARNES GEÇİDİ', 'KÜSTENBEHÖRDE HALLSTEDT · SKARNES-DAMM'),
      L('{{f-vm-closed-2320|Barrier lowered Friday 23:20 for the storm surge; raised Saturday 01:50}}.', '{{f-vm-closed-2320|Bariyer fırtına kabarması nedeniyle cuma 23:20’de indirildi; cumartesi 01:50’de kaldırıldı}}.', '{{f-vm-closed-2320|Schranke wegen Sturmflut gesenkt Freitag 23:20; geöffnet Samstag 01:50}}.'),
      L('The barrier log and the camera stills are kept at the hut for the police.', 'Bariyer kaydı ve kamera kareleri polis için kulübede saklanmaktadır.', 'Schrankenprotokoll und Kamerabilder liegen im Häuschen für die Polizei bereit.'),
    ],
  },
  {
    id: 'ev-vm-phone', code: 'V-05', name: L('Elin’s phone', 'Elin’in telefonu', 'Elins Handy'), kind: 'physical', role: 'supporting', reliability: 'confirmed', locationId: 'loc-vm-cottage',
    foundAt: L('Third step from the bottom', 'Alttan üçüncü basamak', 'Dritte Stufe von unten'), relatedPeople: ['p-elin'],
    description: L('A phone in a cork case, locked, battery at forty per cent.', 'Mantar kılıflı bir telefon; kilitli, şarjı yüzde kırk.', 'Ein Handy in einer Korkhülle, gesperrt, Akku bei vierzig Prozent.'),
  },
  {
    id: 'ev-vm-watch', code: 'V-06', name: L('Elin’s fitness watch', 'Elin’in akıllı saati', 'Elins Fitnessuhr'), kind: 'physical', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Her left wrist', 'Sol bileği', 'Ihr linkes Handgelenk'), relatedPeople: ['p-elin'],
    description: L('A plain black fitness watch that logs her pulse every minute.', 'Nabzını her dakika kaydeden sade, siyah bir akıllı saat.', 'Eine schlichte schwarze Fitnessuhr, die jede Minute ihren Puls aufzeichnet.'),
  },

  // ── from the lab
  {
    id: 'ev-vm-watchlog', code: 'V-07', name: L('Fitness watch: Friday night', 'Akıllı saat: cuma gecesi', 'Fitnessuhr: Freitagnacht'), kind: 'digital', role: 'decisive', reliability: 'confirmed',
    foundAt: L('Digital lab', 'Dijital laboratuvar', 'Digitallabor'), relatedPeople: ['p-elin'],
    description: L('Her pulse, minute by minute.', 'Nabzı, dakika dakika.', 'Ihr Puls, Minute für Minute.'),
    body: [
      L('Heart rate · E. Sundby · Friday 6 November', 'Nabız · E. Sundby · 6 Kasım Cuma', 'Herzfrequenz · E. Sundby · Freitag, 6. November'),
      L('21:45–22:16: 64–72, seated (driving)', '21:45–22:16: 64–72, oturur hâlde (araba kullanıyor)', '21:45–22:16: 64–72, sitzend (Autofahrt)'),
      L('{{f-vm-watch-spike|22:38–22:49: 118–132, no steps}}', '{{f-vm-watch-spike|22:38–22:49: 118–132, adım yok}}', '{{f-vm-watch-spike|22:38–22:49: 118–132, keine Schritte}}'),
      L('{{f-vm-watch-2250|22:50: last pulse}}', '{{f-vm-watch-2250|22:50: son nabız}}', '{{f-vm-watch-2250|22:50: letzter Puls}}'),
      L('22:51 onwards: no pulse; still on the wrist', '22:51’den sonra: nabız yok; saat hâlâ bilekte', 'Ab 22:51: kein Puls; Uhr weiter am Handgelenk'),
    ],
  },
  {
    id: 'ev-vm-extract', code: 'V-08', name: L('Elin’s phone: extraction report', 'Elin’in telefonu: inceleme raporu', 'Elins Handy: Auslesebericht'), kind: 'digital', role: 'decisive', reliability: 'confirmed',
    foundAt: L('Digital lab', 'Dijital laboratuvar', 'Digitallabor'), relatedPeople: ['p-elin', 'ida', 'aksel', 'p-sigrid'],
    description: L('What her phone did on Friday night.', 'Telefonunun cuma gecesi yaptıkları.', 'Was ihr Handy in der Freitagnacht tat.'),
    body: [
      L('Phone of E. Sundby · extraction · digital lab', 'E. Sundby’nin telefonu · inceleme · dijital laboratuvar', 'Handy von E. Sundby · Auslesung · Digitallabor'),
      L('22:16 joined home wifi. {{?f-vm-missed-aksel|22:33 and 22:47: missed calls from Aksel}}.', '22:16 ev ağına bağlandı. {{?f-vm-missed-aksel|22:33 ve 22:47: Aksel’den cevapsız arama}}.', '22:16 mit dem WLAN zu Hause verbunden. {{?f-vm-missed-aksel|22:33 und 22:47: verpasste Anrufe von Aksel}}.'),
      L('{{f-vm-unlock-2313|23:13 unlocked with the PIN}}.', '{{f-vm-unlock-2313|23:13 kilit şifreyle açıldı}}.', '{{f-vm-unlock-2313|23:13 mit PIN entsperrt}}.'),
      L(
        '{{f-vm-forwarded|23:14 voice note forwarded to “Mum”}}. {{f-vm-original-ida|Original: sent to Ida Moen, 16 October, 23:02, 0:09}}.',
        '{{f-vm-forwarded|23:14 sesli not “Annem” kişisine iletildi}}. {{f-vm-original-ida|Asıl not: Ida Moen’e gönderilmiş, 16 Ekim, 23:02, 0:09}}.',
        '{{f-vm-forwarded|23:14 Sprachnachricht an „Mama“ weitergeleitet}}. {{f-vm-original-ida|Original: gesendet an Ida Moen, 16. Oktober, 23:02, 0:09}}.',
      ),
      L('23:16 locked. {{?f-vm-still|Motion sensor: no movement from 23:16 until recovered}}.', '23:16 kilitlendi. {{?f-vm-still|Hareket sensörü: 23:16’dan bulunana kadar hareket yok}}.', '23:16 gesperrt. {{?f-vm-still|Bewegungssensor: keine Bewegung von 23:16 bis zur Sicherstellung}}.'),
    ],
  },
  {
    id: 'ev-vm-nightbook', code: 'V-09', name: L('Port officer’s night book', 'Liman memurunun gece defteri', 'Wachbuch des Hafenaufsehers'), kind: 'document', role: 'decisive', reliability: 'confirmed',
    foundAt: L('Harbour authority, sent on request', 'Liman idaresi; talep üzerine gönderildi', 'Hafenbehörde, auf Anfrage übersandt'), relatedPeople: ['maren', 'henrik', 'aksel', 'p-rune'],
    description: L('The harbour gate and everything else Rune Hals saw on Friday night.', 'Liman kapısı ve Rune Hals’ın cuma gecesi gördüğü her şey.', 'Das Hafentor und alles andere, was Rune Hals in der Freitagnacht sah.'),
    body: [
      L('PORT OFFICE · night book · R. Hals · Friday 6 November', 'LİMAN OFİSİ · gece defteri · R. Hals · 6 Kasım Cuma', 'HAFENAMT · Wachbuch · R. Hals · Freitag, 6. November'),
      L('{{f-vm-sl2-1748|17:48 gate IN: SL-2 (Sundby Line, H. Aas)}}. No exit before morning.', '{{f-vm-sl2-1748|17:48 kapı GİRİŞ: SL-2 (Sundby Hattı, H. Aas)}}. Sabaha kadar çıkış yok.', '{{f-vm-sl2-1748|17:48 Tor EIN: SL-2 (Reederei Sundby, H. Aas)}}. Keine Ausfahrt vor dem Morgen.'),
      L('21:40 the 23:00 to Ølund cancelled, storm (M. Sundby, by phone).', '21:40 23:00 Ølund seferi iptal, fırtına (M. Sundby, telefonla).', '21:40 Fähre 23:00 nach Ølund abgesagt, Sturm (M. Sundby, telefonisch).'),
      L(
        '{{f-vm-noanswer|22:35 Skarven stern line parted. Rang H. Aas 22:36, 22:41, 22:52: no answer}}.',
        '{{f-vm-noanswer|22:35 Skarven’in kıç palamarı koptu. H. Aas arandı 22:36, 22:41, 22:52: cevap yok}}.',
        '{{f-vm-noanswer|22:35 Achterleine Skarven gebrochen. H. Aas angerufen 22:36, 22:41, 22:52: keine Antwort}}.',
      ),
      L(
        '{{?f-vm-aksel-skipper|22:50 A. Rindal out of the Skipper, unsteady; drove off up the coast road}}. Not my business.',
        '{{?f-vm-aksel-skipper|22:50 A. Rindal Skipper’dan çıktı, sendeliyor; sahil yoluna sürdü}}. Beni ilgilendirmez.',
        '{{?f-vm-aksel-skipper|22:50 A. Rindal aus dem Skipper, unsicher auf den Beinen; Küstenstraße hinauf weggefahren}}. Nicht meine Sache.',
      ),
      L('{{f-vm-office-dark|23:00 round: Sundby Line office dark, locked}}.', '{{f-vm-office-dark|23:00 turu: Sundby Hattı ofisi karanlık, kilitli}}.', '{{f-vm-office-dark|23:00 Runde: Büro Reederei Sundby dunkel, verschlossen}}.'),
      L('{{f-vm-sl1-2352|23:52 gate IN: SL-1 (Sundby Line, M. Sundby)}}.', '{{f-vm-sl1-2352|23:52 kapı GİRİŞ: SL-1 (Sundby Hattı, M. Sundby)}}.', '{{f-vm-sl1-2352|23:52 Tor EIN: SL-1 (Reederei Sundby, M. Sundby)}}.'),
      L(
        '{{f-vm-wet-2355|23:55 M. Sundby on the quay, wet through; took charge of the Skarven}}. Says she has been in the office since ten.',
        '{{f-vm-wet-2355|23:55 M. Sundby rıhtımda, sırılsıklam; Skarven’in başına geçti}}. Saat ondan beri ofisteymiş.',
        '{{f-vm-wet-2355|23:55 M. Sundby auf dem Kai, durchnässt; übernimmt die Skarven}}. Sagt, sie sei seit zehn im Büro gewesen.',
      ),
      L('02:10 Skarven made fast. {{?f-vm-henrik-mess|06:40 H. Aas up from the Ølund’s mess}}.', '02:10 Skarven bağlandı. {{?f-vm-henrik-mess|06:40 H. Aas Ølund’un mürettebat salonundan çıktı}}.', '02:10 Skarven festgemacht. {{?f-vm-henrik-mess|06:40 H. Aas aus der Messe der Ølund herauf}}.'),
    ],
  },
  {
    id: 'ev-vm-autopsy', code: 'V-10', name: L('Post-mortem report', 'Otopsi raporu', 'Obduktionsbericht'), kind: 'forensic', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Hallstedt mortuary', 'Hallstedt morgu', 'Rechtsmedizin Hallstedt'), relatedPeople: ['p-elin'],
    description: L('The full examination, Saturday afternoon.', 'Cumartesi öğleden sonra yapılan tam inceleme.', 'Die vollständige Untersuchung, Samstagnachmittag.'),
    body: [
      L('Post-mortem · E. Sundby · Saturday 7 November, 15:00', 'Otopsi · E. Sundby · 7 Kasım Cumartesi, 15:00', 'Obduktion · E. Sundby · Samstag, 7. November, 15:00'),
      L('Cause of death: injuries from a fall down a stair.', 'Ölüm sebebi: merdivenden düşmeye bağlı yaralanmalar.', 'Todesursache: Verletzungen durch einen Treppensturz.'),
      L(
        '{{f-vm-grip|Right upper arm: four small round bruises and a thumb mark, made around the time of death}}.',
        '{{f-vm-grip|Sağ üst kol: dört küçük yuvarlak morluk ve bir başparmak izi; ölüm saatine yakın oluşmuş}}.',
        '{{f-vm-grip|Rechter Oberarm: vier kleine runde Blutergüsse und ein Daumenabdruck, entstanden um den Todeszeitpunkt}}.',
      ),
      L('{{?f-vm-sober|Blood alcohol: none}}.', '{{?f-vm-sober|Kanda alkol: yok}}.', '{{?f-vm-sober|Blutalkohol: keiner}}.'),
    ],
  },
  {
    id: 'ev-vm-printreport', code: 'V-11', name: L('Print comparison: her phone', 'İz karşılaştırması: telefonu', 'Abdruckvergleich: ihr Handy'), kind: 'forensic', role: 'decisive', reliability: 'confirmed',
    foundAt: L('Fingerprint bureau', 'Parmak izi bürosu', 'Daktyloskopie'), relatedPeople: ['maren', 'p-elin'],
    description: L('The last thumb on the screen, against the elimination prints taken on Sunday.', 'Ekrandaki son başparmak izi, pazar günü alınan karşılaştırma izleriyle karşılaştırıldı.', 'Der letzte Daumen auf dem Display, verglichen mit den am Sonntag genommenen Vergleichsabdrücken.'),
  },

  // ── the cottage
  {
    id: 'ev-vm-letter', code: 'V-13', name: L('Letter of intent: Nordvik Shipping', 'Niyet mektubu: Nordvik Denizcilik', 'Absichtserklärung: Nordvik Shipping'), kind: 'document', role: 'supporting', reliability: 'confirmed', locationId: 'loc-vm-cottage',
    foundAt: L('Elin’s desk', 'Elin’in masası', 'Elins Schreibtisch'), relatedPeople: ['p-elin'],
    description: L('Two pages on heavy paper, signed on the second.', 'Kalın kâğıda basılmış iki sayfa; ikincisi imzalı.', 'Zwei Seiten auf schwerem Papier, die zweite unterschrieben.'),
    body: [
      L('NORDVIK SHIPPING · letter of intent · 3 November', 'NORDVİK DENİZCİLİK · niyet mektubu · 3 Kasım', 'NORDVIK SHIPPING · Absichtserklärung · 3. November'),
      L(
        '{{f-vm-nordvik|E. Sundby sells her 60 % holding in Sundby Line to Nordvik Shipping. Signing: Monday 9 November, 10:00}}.',
        '{{f-vm-nordvik|E. Sundby, Sundby Hattı’ndaki %60 hissesini Nordvik Denizcilik’e satar. İmza: 9 Kasım Pazartesi, 10:00}}.',
        '{{f-vm-nordvik|E. Sundby verkauft ihren Anteil von 60 % an der Reederei Sundby an Nordvik Shipping. Unterzeichnung: Montag, 9. November, 10:00}}.',
      ),
      L('{{f-vm-md-out|Nordvik takes over the vessels and crews but not the present management}}.', '{{f-vm-md-out|Nordvik gemileri ve mürettebatı devralır, mevcut yönetimi devralmaz}}.', '{{f-vm-md-out|Nordvik übernimmt Schiffe und Besatzungen, nicht aber die jetzige Geschäftsführung}}.'),
      L('{{?f-vm-route-closes|The Ølund route closes on 31 March}}. Signed: E. Sundby.', '{{?f-vm-route-closes|Ølund hattı 31 Mart’ta kapanır}}. İmza: E. Sundby.', '{{?f-vm-route-closes|Die Ølund-Linie wird am 31. März eingestellt}}. Gezeichnet: E. Sundby.'),
    ],
  },
  {
    id: 'ev-vm-loan', code: 'V-14', name: L('Loan note', 'Borç senedi', 'Schuldschein'), kind: 'financial', role: 'misleading', reliability: 'confirmed', locationId: 'loc-vm-cottage',
    foundAt: L('Elin’s desk', 'Elin’in masası', 'Elins Schreibtisch'), relatedPeople: ['ida', 'p-elin'],
    description: L('A folded sheet of lined paper in two hands.', 'İki ayrı el yazısıyla katlanmış çizgili bir kâğıt.', 'Ein gefaltetes liniertes Blatt in zwei Handschriften.'),
    body: [
      L('I, Ida Moen, have borrowed €18,000 from Elin Sundby. 12 May.', 'Ben, Ida Moen, Elin Sundby’den 18.000 avro borç aldım. 12 Mayıs.', 'Ich, Ida Moen, habe mir von Elin Sundby 18.000 € geliehen. 12. Mai.'),
      L('{{f-vm-loan|To be paid back in full by 1 December}}.', '{{f-vm-loan|Borç 1 Aralık’a kadar tamamen ödenecektir}}.', '{{f-vm-loan|Vollständig zurückzuzahlen bis 1. Dezember}}.'),
      L('Signed I. Moen and E. Sundby. Under Elin’s name, a small drawn ferry.', 'İmza: I. Moen ve E. Sundby. Elin’in adının altında küçük bir feribot çizimi.', 'Unterschrieben I. Moen und E. Sundby. Unter Elins Namen eine kleine gezeichnete Fähre.'),
    ],
  },

  // ── the harbour
  {
    id: 'ev-vm-harbourlog', code: 'V-15', name: L('Harbour board: Friday’s departures', 'Liman panosu: cumanın kalkışları', 'Hafentafel: die Abfahrten vom Freitag'), kind: 'document', role: 'decisive', reliability: 'confirmed', locationId: 'loc-vm-harbour',
    foundAt: L('Harbour board', 'Liman panosu', 'Hafentafel'), relatedPeople: [],
    description: L('The harbour master’s chalk record of the night, copied by hand.', 'Liman başkanının o geceye dair tebeşir kaydı; elle kopyalandı.', 'Die Kreidenotizen des Hafenmeisters zu dieser Nacht, von Hand abgeschrieben.'),
    body: [
      L('HALLSTEDT HARBOUR · departures · Friday 6 November', 'HALLSTEDT LİMANI · kalkışlar · 6 Kasım Cuma', 'HAFEN HALLSTEDT · Abfahrten · Freitag, 6. November'),
      L('19:00 Hallstedt–Ølund, MS Ølund: sailed', '19:00 Hallstedt–Ølund, MS Ølund: kalktı', '19:00 Hallstedt–Ølund, MS Ølund: ausgelaufen'),
      L('{{f-vm-ferry-cancelled|23:00 Hallstedt–Ølund, MS Ølund: CANCELLED 21:40, storm}}', '{{f-vm-ferry-cancelled|23:00 Hallstedt–Ølund, MS Ølund: İPTAL 21:40, fırtına}}', '{{f-vm-ferry-cancelled|23:00 Hallstedt–Ølund, MS Ølund: ABGESAGT 21:40, Sturm}}'),
      L('{{f-vm-gale|Pier head, 23:00: wind gusting 28 m/s}}', '{{f-vm-gale|Mendirek başı, 23:00: rüzgâr hamleleri 28 m/sn}}', '{{f-vm-gale|Molenkopf, 23:00: Windböen 28 m/s}}'),
      L('Saturday 06:30 Hallstedt–Ølund: sailed', 'Cumartesi 06:30 Hallstedt–Ølund: kalktı', 'Samstag 06:30 Hallstedt–Ølund: ausgelaufen'),
    ],
  },
  {
    id: 'ev-vm-minutes', code: 'V-16', name: L('Board minutes, 16 October', 'Yönetim kurulu tutanağı, 16 Ekim', 'Vorstandsprotokoll, 16. Oktober'), kind: 'document', role: 'supporting', reliability: 'confirmed', locationId: 'loc-vm-harbour',
    foundAt: L('Board files, Sundby Line office', 'Yönetim kurulu dosyaları, Sundby Hattı ofisi', 'Vorstandsakten, Büro der Reederei Sundby'), relatedPeople: ['maren', 'henrik', 'p-elin', 'p-sigrid'],
    description: L('One page in a captain’s careful hand.', 'Bir kaptanın titiz el yazısıyla tek sayfa.', 'Eine Seite in der sorgfältigen Handschrift eines Kapitäns.'),
    body: [
      L('SUNDBY LINE · board · Friday 16 October, 19:00, harbour office', 'SUNDBY HATTI · yönetim kurulu · 16 Ekim Cuma, 19:00, liman ofisi', 'REEDEREI SUNDBY · Vorstand · Freitag, 16. Oktober, 19:00, Hafenbüro'),
      L('Present: S. Sundby (chair), M. Sundby (managing director), E. Sundby, H. Aas (minutes).', 'Katılanlar: S. Sundby (başkan), M. Sundby (genel müdür), E. Sundby, H. Aas (tutanak).', 'Anwesend: S. Sundby (Vorsitz), M. Sundby (Geschäftsführerin), E. Sundby, H. Aas (Protokoll).'),
      L('4. Nordvik approach. E. Sundby asks for time to think.', '4. Nordvik teklifi. E. Sundby düşünmek için zaman istiyor.', '4. Anfrage Nordvik. E. Sundby bittet um Bedenkzeit.'),
      L(
        '{{f-vm-board-drove|22:30 closed. E. Sundby driven home by M. Sundby}}. {{?f-vm-sailed-1610|Weather fair; the 23:00 sailed on time}}. — H. Aas',
        '{{f-vm-board-drove|22:30 kapanış. E. Sundby’yi eve M. Sundby götürdü}}. {{?f-vm-sailed-1610|Hava açık; 23:00 seferi vaktinde kalktı}}. — H. Aas',
        '{{f-vm-board-drove|22:30 Schluss der Sitzung. E. Sundby von M. Sundby nach Hause gefahren}}. {{?f-vm-sailed-1610|Wetter ruhig; Fähre 23:00 pünktlich ausgelaufen}}. – H. Aas',
      ),
    ],
  },

  // ── the causeway
  {
    id: 'ev-vm-barrierlog', code: 'V-17', name: L('Causeway barrier log', 'Geçit bariyer kaydı', 'Schrankenprotokoll Damm'), kind: 'document', role: 'supporting', reliability: 'confirmed', locationId: 'loc-vm-causeway',
    foundAt: L('The barrier hut', 'Bariyer kulübesi', 'Das Schrankenhäuschen'), relatedPeople: [],
    description: L('Every crossing of the causeway, by the barrier’s own loop in the road.', 'Geçitten her geçiş; bariyerin yola gömülü kendi sensörüyle.', 'Jede Fahrt über den Damm, erfasst von der Induktionsschleife der Schranke.'),
    body: [
      L('SKARNES CAUSEWAY · barrier log · 6–7 November', 'SKARNES GEÇİDİ · bariyer kaydı · 6–7 Kasım', 'SKARNES-DAMM · Schrankenprotokoll · 6.–7. November'),
      L('{{f-vm-elin-in|22:16 IN}}', '{{f-vm-elin-in|22:16 GİRİŞ}}', '{{f-vm-elin-in|22:16 EIN}}'),
      L('{{f-vm-in-2229|22:29 IN}}', '{{f-vm-in-2229|22:29 GİRİŞ}}', '{{f-vm-in-2229|22:29 EIN}}'),
      L('{{f-vm-out-2318|23:18 OUT}}', '{{f-vm-out-2318|23:18 ÇIKIŞ}}', '{{f-vm-out-2318|23:18 AUS}}'),
      L('{{f-vm-closed-2320|23:20 BARRIER DOWN (surge)}}', '{{f-vm-closed-2320|23:20 BARİYER İNDİ (kabarma)}}', '{{f-vm-closed-2320|23:20 SCHRANKE ZU (Sturmflut)}}'),
      L('{{f-vm-barrier-2331|23:31 VEHICLE AT BARRIER, no passage}}', '{{f-vm-barrier-2331|23:31 BARİYERDE ARAÇ, geçiş yok}}', '{{f-vm-barrier-2331|23:31 FAHRZEUG AN SCHRANKE, keine Durchfahrt}}'),
      L('01:50 BARRIER UP · 07:36 IN', '01:50 BARİYER KALKTI · 07:36 GİRİŞ', '01:50 SCHRANKE AUF · 07:36 EIN'),
    ],
  },
  {
    id: 'ev-vm-stills', code: 'V-18', name: L('Barrier camera stills', 'Bariyer kamerası kareleri', 'Standbilder der Schrankenkamera'), kind: 'photo', role: 'decisive', reliability: 'reliable', locationId: 'loc-vm-causeway',
    foundAt: L('The barrier hut', 'Bariyer kulübesi', 'Das Schrankenhäuschen'), relatedPeople: ['maren', 'henrik', 'aksel'],
    description: L('Six grainy frames printed for the police.', 'Polis için basılmış altı grenli kare.', 'Sechs körnige Bilder, für die Polizei ausgedruckt.'),
    body: [
      L('Barrier camera · stills for the police · rain on the lens, plates unreadable', 'Bariyer kamerası · polis için kareler · mercekte yağmur, plakalar okunmuyor', 'Schrankenkamera · Standbilder für die Polizei · Regen auf der Linse, Kennzeichen unlesbar'),
      L('22:16 a small red hatchback, towards the point', '22:16 küçük kırmızı bir hatchback, buruna doğru', '22:16 ein kleiner roter Kompaktwagen, Richtung Landzunge'),
      L('22:29 {{f-vm-emblem|a dark estate, a pale ship emblem on its front door}}, towards the point', '22:29 {{f-vm-emblem|koyu renk bir steyşın, ön kapısında soluk bir gemi amblemi}}, buruna doğru', '22:29 {{f-vm-emblem|ein dunkler Kombi, ein helles Schiffsemblem auf der Vordertür}}, Richtung Landzunge'),
      L('23:18 the same estate, towards town', '23:18 aynı steyşın, şehre doğru', '23:18 derselbe Kombi, Richtung Stadt'),
      L(
        '{{f-vm-pickup-2331|23:31–23:38 a pickup with a roof rack stops at the lowered barrier, waits, turns in three goes}}',
        '{{f-vm-pickup-2331|23:31–23:38 port bagajlı bir kamyonet inik bariyerde duruyor, bekliyor, üç manevrada dönüyor}}',
        '{{f-vm-pickup-2331|23:31–23:38 ein Pick-up mit Dachträger hält an der geschlossenen Schranke, wartet, wendet in drei Zügen}}',
      ),
      L('07:36 the same pickup, towards the point', '07:36 aynı kamyonet, buruna doğru', '07:36 derselbe Pick-up, Richtung Landzunge'),
    ],
  },

  // ── Sundby House
  {
    id: 'ev-vm-photo', code: 'V-19', name: L('Photograph: Maren at the piano', 'Fotoğraf: piyanonun başında Maren', 'Foto: Maren am Klavier'), kind: 'photo', role: 'supporting', reliability: 'confirmed', locationId: 'loc-vm-house',
    foundAt: L('Family photographs, Sundby House', 'Aile fotoğrafları, Sundby Konağı', 'Familienfotos, Haus Sundby'), relatedPeople: ['maren'],
    description: L('Maren at nineteen at a grand piano; a letter from the Copenhagen Conservatory tucked into the frame.', 'On dokuz yaşında Maren, kuyruklu bir piyanonun başında; çerçeveye Kopenhag Konservatuvarı’ndan bir mektup sıkıştırılmış.', 'Maren mit neunzehn an einem Flügel; im Rahmen steckt ein Brief des Konservatoriums in Kopenhagen.'),
  },

  // ── Hallstedt Radio
  {
    id: 'ev-vm-onair', code: 'V-20', name: L('Hallstedt Radio: on-air log', 'Hallstedt Radyosu: yayın kaydı', 'Radio Hallstedt: Sendeprotokoll'), kind: 'document', role: 'supporting', reliability: 'confirmed', locationId: 'loc-vm-radio',
    foundAt: L('Studio 2', '2 numaralı stüdyo', 'Studio 2'), relatedPeople: ['ida'],
    description: L('The producer’s log of who was live, and when.', 'Yapımcının kimin ne zaman canlı yayında olduğunu gösteren kaydı.', 'Das Protokoll der Redaktion: wer wann live war.'),
    body: [
      L('HALLSTEDT RADIO · on-air log · Friday night', 'HALLSTEDT RADYOSU · yayın kaydı · cuma gecesi', 'RADIO HALLSTEDT · Sendeprotokoll · Freitagnacht'),
      L('22:00 News and storm bulletin · I. Moen · live', '22:00 Haberler ve fırtına bülteni · I. Moen · canlı', '22:00 Nachrichten und Sturmmeldung · I. Moen · live'),
      L('{{f-vm-onair|22:30 · 23:00 · 23:30 Storm bulletins · I. Moen · live, studio 2}}', '{{f-vm-onair|22:30 · 23:00 · 23:30 Fırtına bültenleri · I. Moen · canlı, 2 numaralı stüdyo}}', '{{f-vm-onair|22:30 · 23:00 · 23:30 Sturmmeldungen · I. Moen · live, Studio 2}}'),
      L('00:00–02:00 Night Line · I. Moen · live', '00:00–02:00 Gece Hattı · I. Moen · canlı', '00:00–02:00 Nachttelefon · I. Moen · live'),
    ],
  },

  // ── what people hand over
  {
    id: 'ev-vm-receipt', code: 'V-21', name: L('Bar receipt: the Skipper', 'Bar fişi: Skipper', 'Kassenbon: der Skipper'), kind: 'financial', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Aksel Rindal’s jacket', 'Aksel Rindal’ın ceketi', 'Jacke von Aksel Rindal'), relatedPeople: ['aksel'],
    description: L('A damp card slip from the harbour bar.', 'Liman barından nemli bir kart fişi.', 'Ein feuchter Kartenbeleg aus der Hafenkneipe.'),
    body: [
      L('THE SKIPPER · harbour bar', 'THE SKIPPER · liman barı', 'THE SKIPPER · Hafenkneipe'),
      L('4 × lager · 2 × aquavit', '4 × bira · 2 × akvavit', '4 × Bier · 2 × Aquavit'),
      L('{{f-vm-bar-2248|Card payment 22:48}} · A. Rindal', '{{f-vm-bar-2248|Kartla ödeme 22:48}} · A. Rindal', '{{f-vm-bar-2248|Kartenzahlung 22:48}} · A. Rindal'),
    ],
  },
  {
    // the night fork's long option: an hour in Sigrid's kitchen
    id: 'ev-vm-sigrid2', code: 'V-22', name: L('Sigrid Sundby, Saturday night', 'Sigrid Sundby, cumartesi gecesi', 'Sigrid Sundby, Samstagnacht'), kind: 'testimony', role: 'supporting', reliability: 'unverified',
    foundAt: L('Her kitchen, past midnight', 'Mutfağında, gece yarısından sonra', 'Ihre Küche, nach Mitternacht'), relatedPeople: ['p-sigrid', 'maren', 'p-elin'],
    description: L('What she said while the message played on the table between you.', 'Mesaj aranızdaki masada çalarken söyledikleri.', 'Was sie sagte, während die Nachricht zwischen Ihnen auf dem Tisch lief.'),
    body: [
      L('{{f-vm-horn-olund|“That horn is the Ølund. Forty years I’ve heard her leave at eleven.”}}', '{{f-vm-horn-olund|“O düdük Ølund’un. Kırk yıldır her gece on birde kalkarken duyarım.”}}', '{{f-vm-horn-olund|„Das Horn ist die Ølund. Seit vierzig Jahren höre ich sie um elf auslaufen.“}}'),
      L('“There’s no wind on it. On Friday the windows rattled all night.”', '“İçinde hiç rüzgâr yok. Cuma gecesi camlar sabaha kadar zangırdadı.”', '„Da ist kein Wind drauf. Am Freitag haben die Fenster die ganze Nacht geklappert.“'),
      L(
        '{{f-vm-maren-pin|“Maren does all our phones. She chose Elin’s code: her father’s birthday.”}}',
        '{{f-vm-maren-pin|“Bütün telefonlarımızı Maren kurar. Elin’in şifresini de o seçti: babasının doğum günü.”}}',
        '{{f-vm-maren-pin|„Maren richtet uns allen die Handys ein. Elins Code hat sie ausgesucht: der Geburtstag ihres Vaters.“}}',
      ),
      L(
        '{{?f-vm-conservatory|“Maren had a place at the Conservatory in Copenhagen. Then her father died, and she stayed.”}}',
        '{{?f-vm-conservatory|“Maren Kopenhag’daki Konservatuvar’a kabul edilmişti. Sonra babası öldü, o da kaldı.”}}',
        '{{?f-vm-conservatory|„Maren hatte einen Platz am Konservatorium in Kopenhagen. Dann starb ihr Vater, und sie blieb.“}}',
      ),
    ],
  },
];

export const analyses: CaseDefinition['analyses'] = [
  {
    id: 'a-vm-watch', evidenceId: 'ev-vm-watch', discipline: 'digital', name: L('Fitness watch (heart rate)', 'Akıllı saat (nabız)', 'Fitnessuhr (Herzfrequenz)'),
    result: [L('The watch’s own minute-by-minute pulse log for Friday night.', 'Saatin cuma gecesine ait dakika dakika nabız kaydı.', 'Das minütliche Pulsprotokoll der Uhr für die Freitagnacht.')],
    conclusion: L('The watch kept a record of her last hour.', 'Saat, onun son bir saatini kaydetmiş.', 'Die Uhr hat ihre letzte Stunde aufgezeichnet.'),
    reveals: ['ev-vm-watchlog'],
    v2: { minutes: 180 },
  },
  {
    id: 'a-vm-phone', evidenceId: 'ev-vm-phone', discipline: 'digital', name: L('Her phone (extraction)', 'Telefonu (veri inceleme)', 'Ihr Handy (Auslesung)'),
    lockedReason: L(
      'The operator unlocks a dead woman’s phone only for a criminal inquiry. Show that this was no accident.',
      'Operatör ölmüş bir kadının telefonunu ancak bir suç soruşturması için açar. Bunun kaza olmadığını göster.',
      'Der Netzbetreiber entsperrt das Handy einer Toten nur bei einem Strafverfahren. Zeigen Sie, dass es kein Unfall war.',
    ),
    result: [L('Calls, messages and the phone’s own activity log for Friday night.', 'Cuma gecesine ait aramalar, mesajlar ve telefonun kendi hareket kaydı.', 'Anrufe, Nachrichten und das eigene Aktivitätsprotokoll des Handys für die Freitagnacht.')],
    conclusion: L('Someone unlocked her phone at 23:13 and sent an old message on.', 'Biri 23:13’te telefonunun kilidini açıp eski bir mesajı iletmiş.', 'Jemand hat ihr Handy um 23:13 entsperrt und eine alte Nachricht weitergeschickt.'),
    reveals: ['ev-vm-extract'],
    v2: { minutes: 300, locked: true },
  },
  {
    id: 'a-vm-autopsy', evidenceId: 'ev-vm-prelim', discipline: 'autopsy', name: L('Full post-mortem', 'Tam otopsi', 'Vollständige Obduktion'),
    lockedReason: L('The coroner orders a full post-mortem only for a suspicious death.', 'Adli tıp tam otopsiyi yalnızca şüpheli bir ölümde ister.', 'Die Rechtsmedizin ordnet eine vollständige Obduktion nur bei einem verdächtigen Tod an.'),
    result: [L('The full examination, done on Saturday afternoon.', 'Cumartesi öğleden sonra yapılan tam inceleme.', 'Die vollständige Untersuchung, am Samstagnachmittag.')],
    conclusion: L('Someone gripped her arm hard around the time she died.', 'Öldüğü sıralarda biri kolunu sıkıca kavramış.', 'Jemand hat sie um ihren Todeszeitpunkt fest am Arm gepackt.'),
    reveals: ['ev-vm-autopsy'],
    v2: { minutes: 240, locked: true },
  },
  {
    id: 'a-vm-nightbook', evidenceId: 'ev-vm-stills', discipline: 'records', name: L('Harbour gate and night book', 'Liman kapısı ve gece defteri', 'Hafentor und Wachbuch'),
    lockedReason: L(
      'The harbour authority logs company cars at its gate. Ask for the book once you know whose car to look for.',
      'Liman idaresi şirket arabalarını kapısında kayda geçirir. Defteri, hangi arabayı aradığını bildiğinde iste.',
      'Die Hafenbehörde erfasst Firmenwagen am Tor. Fordern Sie das Buch an, sobald Sie wissen, wessen Wagen Sie suchen.',
    ),
    result: [L('The night port officer’s book for Friday, gate entries included.', 'Gece liman memurunun cuma defteri; kapı girişleri de içinde.', 'Das Wachbuch des Nachtaufsehers vom Freitag, mit den Toreinträgen.')],
    conclusion: L('The harbour knows where both company cars spent the night.', 'İki şirket arabasının geceyi nerede geçirdiğini liman biliyor.', 'Der Hafen weiß, wo beide Firmenwagen die Nacht verbrachten.'),
    reveals: ['ev-vm-nightbook'],
    v2: { minutes: 240, locked: true },
  },
  {
    id: 'a-vm-print', evidenceId: 'ev-vm-phone', discipline: 'fingerprints', name: L('Her phone (thumbprints)', 'Telefonu (başparmak izleri)', 'Ihr Handy (Daumenabdrücke)'),
    lockedReason: L('The bureau needs a name to compare the screen with.', 'Büronun ekrandaki izi karşılaştıracağı bir isme ihtiyacı var.', 'Die Daktyloskopie braucht einen Namen, um das Display damit zu vergleichen.'),
    result: [L('Twelve points of agreement between the last thumb on the screen and one set of elimination prints.', 'Ekrandaki son başparmak izi ile karşılaştırma izlerinden biri arasında on iki noktada uyum.', 'Zwölf übereinstimmende Merkmale zwischen dem letzten Daumen auf dem Display und einem Satz Vergleichsabdrücke.')],
    conclusion: L('The last thumb on her screen is Maren Sundby’s.', 'Ekrandaki son başparmak izi Maren Sundby’ye ait.', 'Der letzte Daumen auf ihrem Display ist der von Maren Sundby.'),
    reveals: ['ev-vm-printreport'],
    v2: { minutes: 180, locked: true, facts: ['f-vm-print-maren'] },
  },
  {
    // a night-fork job only (n1-vm-sigrid, the default option)
    id: 'a-vm-audio', evidenceId: 'ev-vm-voicemail', discipline: 'digital', name: L('The message (sound lab)', 'Mesaj (ses laboratuvarı)', 'Die Nachricht (Tonlabor)'),
    lockedReason: L('Only the night desk can fetch the file from Sigrid Sundby’s phone.', 'Dosyayı Sigrid Sundby’nin telefonundan ancak gece nöbeti alabilir.', 'Nur der Nachtdienst kann die Datei vom Handy von Sigrid Sundby holen.'),
    result: [L('The nine seconds, filtered and matched against the harbour’s own recordings of ship horns.', 'Dokuz saniye; süzgeçten geçirilip limanın kendi gemi düdüğü kayıtlarıyla karşılaştırıldı.', 'Die neun Sekunden, gefiltert und mit den Schiffshorn-Aufnahmen des Hafens abgeglichen.')],
    conclusion: L('The horn is the Ølund leaving harbour, and there is no wind on the recording.', 'Düdük, limandan çıkan Ølund’un; kayıtta da hiç rüzgâr yok.', 'Das Horn ist die Ølund beim Auslaufen, und auf der Aufnahme ist kein Wind.'),
    v2: { minutes: 180, locked: true, facts: ['f-vm-horn-olund'] },
  },
];

export const statements: CaseDefinition['statements'] = [
  { id: 's-vm-sigrid', speakerId: 'p-sigrid', lane: 'sigrid', time: '23:14', truthful: true, text: L('Sigrid Sundby: Elin left the dinner at 21:45; at 23:14 her voice said she was safe and home.', 'Sigrid Sundby: Elin yemekten 21:45’te çıktı; 23:14’te sesi iyi olduğunu ve eve vardığını söyledi.', 'Sigrid Sundby: Elin verließ das Essen um 21:45; um 23:14 sagte ihre Stimme, sie sei sicher zu Hause.') },

  { id: 's-vm-maren-office', speakerId: 'maren', lane: 'maren', time: '22:10', truthful: false, text: L('Maren: at the Sundby Line office from 22:10 until two.', 'Maren: 22:10’dan ikiye kadar Sundby Hattı ofisindeydi.', 'Maren: von 22:10 bis zwei Uhr im Büro der Reederei Sundby.') },
  { id: 's-vm-maren-visit', speakerId: 'maren', lane: 'maren', time: '23:15', truthful: false, text: L('Maren: went out to the point first; Elin was alive when she left at a quarter past eleven.', 'Maren: önce buruna gitti; on biri çeyrek geçe çıktığında Elin sağdı.', 'Maren: fuhr zuerst auf die Landzunge; Elin lebte, als sie um Viertel nach elf ging.') },
  { id: 's-vm-maren-found', speakerId: 'maren', lane: 'maren', time: '22:50', truthful: false, text: L('Maren: Elin fell while she was in the bathroom; she panicked and drove away.', 'Maren: kendisi banyodayken Elin düştü; paniğe kapılıp gitti.', 'Maren: Elin stürzte, während sie im Bad war; sie geriet in Panik und fuhr weg.') },
  { id: 's-vm-maren-lastword', speakerId: 'maren', lane: 'maren', time: '23:14', truthful: false, text: L('Maren: the 23:14 message was the last thing Elin ever said.', 'Maren: 23:14 mesajı Elin’in söylediği son sözdü.', 'Maren: Die Nachricht von 23:14 war das Letzte, was Elin je sagte.') },
  { id: 's-vm-maren-nophone', speakerId: 'maren', lane: 'maren', truthful: false, text: L('Maren: does not know Elin’s code and has not touched her phone in years.', 'Maren: Elin’in şifresini bilmiyor, yıllardır telefonuna dokunmadı.', 'Maren: kennt Elins Code nicht und hat ihr Handy seit Jahren nicht angefasst.') },
  { id: 's-vm-maren-agreed', speakerId: 'maren', lane: 'maren', truthful: false, text: L('Maren: she and Elin agreed about the Nordvik sale; she would have signed beside her.', 'Maren: Nordvik satışında Elin’le aynı fikirdeydiler; o da yanında imza atacaktı.', 'Maren: Sie und Elin waren sich über den Verkauf an Nordvik einig; sie hätte neben ihr unterschrieben.') },
  { id: 's-vm-maren-confession', speakerId: 'maren', lane: 'maren', time: '22:50', truthful: true, text: L('Maren: took Elin by the arm at the top of the stairs, then sent the old message from her phone to make her alive at 23:14.', 'Maren: merdivenin başında Elin’i kolundan tuttu; sonra 23:14’te sağ görünsün diye eski mesajı onun telefonundan gönderdi.', 'Maren: packte Elin oben an der Treppe am Arm und schickte danach die alte Nachricht von deren Handy, damit Elin um 23:14 noch lebte.') },

  { id: 's-vm-aksel-home', speakerId: 'aksel', lane: 'aksel', truthful: false, text: L('Aksel: went home after the dinner and slept until morning.', 'Aksel: yemekten sonra eve gidip sabaha kadar uyudu.', 'Aksel: fuhr nach dem Essen nach Hause und schlief bis zum Morgen.') },
  { id: 's-vm-aksel-sober', speakerId: 'aksel', lane: 'aksel', time: '23:31', truthful: false, text: L('Aksel: drove out at half past eleven after one beer; the barrier was down.', 'Aksel: bir biradan sonra on bir buçukta yola çıktı; bariyer inikti.', 'Aksel: fuhr nach einem Bier um halb zwölf los; die Schranke war unten.') },
  { id: 's-vm-aksel-skipper', speakerId: 'aksel', lane: 'aksel', time: '22:48', truthful: true, text: L('Aksel: drank at the Skipper until 22:48, then drove drunk to the barrier.', 'Aksel: 22:48’e kadar Skipper’da içti, sonra sarhoş hâlde bariyere kadar sürdü.', 'Aksel: trank bis 22:48 im Skipper und fuhr dann betrunken bis zur Schranke.') },
  { id: 's-vm-aksel-norow', speakerId: 'aksel', lane: 'aksel', truthful: false, text: L('Aksel: he and Elin did not argue at dinner.', 'Aksel: yemekte Elin’le tartışmadılar.', 'Aksel: Er und Elin haben beim Essen nicht gestritten.') },
  { id: 's-vm-aksel-plan', speakerId: 'aksel', lane: 'aksel', time: '21:00', truthful: true, text: L('Aksel: at dinner Elin told him about Nordvik and Lisbon.', 'Aksel: yemekte Elin ona Nordvik’i ve Lizbon’u anlattı.', 'Aksel: Beim Essen erzählte Elin ihm von Nordvik und Lissabon.') },

  { id: 's-vm-ida-weeks', speakerId: 'ida', lane: 'ida', truthful: false, text: L('Ida: she and Elin had not talked for weeks.', 'Ida: Elin’le haftalardır konuşmamışlardı.', 'Ida: Sie und Elin hatten seit Wochen nicht miteinander geredet.') },
  { id: 's-vm-ida-loan', speakerId: 'ida', lane: 'ida', truthful: true, text: L('Ida: owes Elin €18,000, due on 1 December.', 'Ida: Elin’e 1 Aralık’ta ödenecek 18.000 avro borcu var.', 'Ida: schuldet Elin 18.000 €, fällig am 1. Dezember.') },
  { id: 's-vm-ida-onair', speakerId: 'ida', lane: 'ida', time: '22:00', truthful: true, text: L('Ida: on air, live, from 22:00 until 02:00.', 'Ida: 22:00’den 02:00’ye kadar canlı yayındaydı.', 'Ida: von 22:00 bis 02:00 live auf Sendung.') },
  { id: 's-vm-ida-nomsg', speakerId: 'ida', lane: 'ida', truthful: false, text: L('Ida: never got a message like that from Elin.', 'Ida: Elin’den hiç öyle bir mesaj almadı.', 'Ida: hat nie eine solche Nachricht von Elin bekommen.') },
  { id: 's-vm-ida-october', speakerId: 'ida', lane: 'ida', time: '23:02', truthful: true, text: L('Ida: on 16 October Maren held Elin’s phone and had her record the message twice.', 'Ida: 16 Ekim’de Maren, Elin’in telefonunu tuttu ve mesajı ona iki kez kaydettirdi.', 'Ida: Am 16. Oktober hielt Maren Elins Handy und ließ sie die Nachricht zweimal aufnehmen.') },

  { id: 's-vm-henrik-quay', speakerId: 'henrik', lane: 'henrik', truthful: false, text: L('Henrik: on the quay all night, seeing the boats through the storm.', 'Henrik: bütün gece rıhtımda, fırtınada gemilerin başındaydı.', 'Henrik: die ganze Nacht auf dem Kai, bei den Schiffen im Sturm.') },
  { id: 's-vm-henrik-asleep', speakerId: 'henrik', lane: 'henrik', time: '22:35', truthful: true, text: L('Henrik: asleep drunk in the Ølund’s mess; his car never left the harbour.', 'Henrik: Ølund’un mürettebat salonunda sarhoş uyuyordu; arabası limandan hiç çıkmadı.', 'Henrik: schlief betrunken in der Messe der Ølund; sein Wagen hat den Hafen nie verlassen.') },
  { id: 's-vm-henrik-october', speakerId: 'henrik', lane: 'henrik', time: '22:30', truthful: true, text: L('Henrik: after the board on 16 October, Maren drove Elin home.', 'Henrik: 16 Ekim’deki yönetim kurulundan sonra Elin’i eve Maren götürdü.', 'Henrik: Nach der Vorstandssitzung am 16. Oktober fuhr Maren Elin nach Hause.') },
];

export const contradictions: CaseDefinition['contradictions'] = [
  { id: 'c-vm-office', statementId: 's-vm-maren-office', evidenceId: 'ev-vm-nightbook', summary: L('Maren says she was at the office from ten past ten. Her car came through the harbour gate at 23:52, and the office was dark at 23:00.', 'Maren saat onu on geçeden beri ofiste olduğunu söylüyor. Arabası liman kapısından 23:52’de girmiş, ofis de 23:00’te karanlıkmış.', 'Maren sagt, sie sei ab zehn nach zehn im Büro gewesen. Ihr Wagen kam um 23:52 durch das Hafentor, und um 23:00 war das Büro dunkel.') },
  { id: 'c-vm-alive', statementId: 's-vm-maren-visit', evidenceId: 'ev-vm-watchlog', summary: L('Maren says Elin was alive when she left at a quarter past eleven. Elin’s watch recorded her last pulse at 22:50.', 'Maren on biri çeyrek geçe çıktığında Elin’in sağ olduğunu söylüyor. Elin’in saati son nabzını 22:50’de kaydetmiş.', 'Maren sagt, Elin habe gelebt, als sie um Viertel nach elf ging. Elins Uhr zeichnete den letzten Puls um 22:50 auf.') },
  { id: 'c-vm-lastword', statementId: 's-vm-maren-lastword', evidenceId: 'ev-vm-extract', summary: L('Maren calls the 23:14 message Elin’s last words. It was a three-week-old note, forwarded from her phone.', 'Maren 23:14 mesajını Elin’in son sözleri sayıyor. Oysa telefonundan iletilmiş, üç haftalık bir nottu.', 'Maren nennt die Nachricht von 23:14 Elins letzte Worte. Es war eine drei Wochen alte Sprachnachricht, von ihrem Handy weitergeleitet.') },
  { id: 'c-vm-nophone', statementId: 's-vm-maren-nophone', evidenceId: 'ev-vm-printreport', summary: L('Maren says she has not touched Elin’s phone in years. Hers is the last thumb on its screen.', 'Maren yıllardır Elin’in telefonuna dokunmadığını söylüyor. Ekrandaki son başparmak izi onun.', 'Maren sagt, sie habe Elins Handy seit Jahren nicht angefasst. Der letzte Daumen auf dem Display ist ihrer.') },
  { id: 'c-vm-aksel', statementId: 's-vm-aksel-home', evidenceId: 'ev-vm-barrierlog', summary: L('Aksel says he slept at home all night. A vehicle sat at the causeway barrier at 23:31.', 'Aksel bütün gece evde uyuduğunu söylüyor. 23:31’de geçit bariyerinde bir araç beklemiş.', 'Aksel sagt, er habe die ganze Nacht zu Hause geschlafen. Um 23:31 stand ein Fahrzeug an der Schranke zum Damm.') },
  { id: 'c-vm-henrik', statementId: 's-vm-henrik-quay', evidenceId: 'ev-vm-nightbook', summary: L('Henrik says he was on the quay all night. The port office rang him three times when the Skarven’s line parted, and nobody answered.', 'Henrik bütün gece rıhtımda olduğunu söylüyor. Skarven’in palamarı kopunca liman ofisi onu üç kez aramış; açan olmamış.', 'Henrik sagt, er sei die ganze Nacht auf dem Kai gewesen. Als die Leine der Skarven brach, rief ihn das Hafenamt dreimal an, und niemand ging ran.') },
  { id: 'c-vm-ida', statementId: 's-vm-ida-nomsg', evidenceId: 'ev-vm-extract', summary: L('Ida says Elin never sent her such a message. The phone sent it to her on 16 October.', 'Ida, Elin’in ona öyle bir mesaj göndermediğini söylüyor. Telefon onu 16 Ekim’de Ida’ya göndermiş.', 'Ida sagt, Elin habe ihr nie eine solche Nachricht geschickt. Das Handy hat sie ihr am 16. Oktober geschickt.') },
];

export const accusation: CaseDefinition['accusation'] = {
  motives: [
    { id: 'm-vm-left', text: L('Elin was selling the line and leaving: the end of the life Maren gave hers up for', 'Elin hattı satıp gidiyordu: Maren’in uğruna kendi hayatından vazgeçtiği hayatın sonu', 'Elin verkaufte die Reederei und ging fort: das Ende des Lebens, für das Maren ihr eigenes aufgegeben hatte') },
    { id: 'm-vm-money', text: L('Money: Elin’s shares and the cottage', 'Para: Elin’in hisseleri ve evi', 'Geld: Elins Anteile und das Wärterhaus') },
    { id: 'm-vm-debt', text: L('To be rid of a debt', 'Bir borçtan kurtulmak', 'Eine Schuld loswerden') },
  ],
  methods: [
    { id: 'x-vm-push', text: L('Pushed down the stairs; an old voice note forwarded from her phone to keep her alive until 23:14', 'Merdivenden itildi; 23:14’e kadar sağ görünsün diye telefonundan eski bir sesli not iletildi', 'Die Treppe hinuntergestoßen; eine alte Sprachnachricht von ihrem Handy weitergeleitet, damit sie bis 23:14 noch lebte') },
    { id: 'x-vm-trip', text: L('Tripped on the runner and fell alone', 'Yolluğa takılıp tek başına düştü', 'Über den Läufer gestolpert und allein gestürzt') },
    { id: 'x-vm-struck', text: L('Struck in the kitchen and carried to the stairs', 'Mutfakta vurulup merdivene taşındı', 'In der Küche niedergeschlagen und zur Treppe getragen') },
  ],
  windows: [
    { id: 'w-vm-2229', text: L('22:29 – 23:18', '22:29 – 23:18', '22:29 – 23:18') },
    { id: 'w-vm-2314', text: L('After 23:14', '23:14’ten sonra', 'Nach 23:14') },
    { id: 'w-vm-2331', text: L('23:31 – 23:38', '23:31 – 23:38', '23:31 – 23:38') },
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
    text: L('Start at the top of the stairs. A trip leaves one kind of mess; a hand leaves another.', 'Merdivenin başından başla. Takılıp düşmek bir tür iz bırakır, bir el başka bir tür.', 'Fangen Sie oben an der Treppe an. Ein Stolpern hinterlässt eine Art Unordnung, eine Hand eine andere.'),
  },
  {
    id: 'vm-h2', requires: { deductions: ['d-vm-fall'] }, until: { deductions: ['d-vm-voice'] },
    text: L('Read the message again: not her words, what is behind them. Then ask the harbour what sailed that night.', 'Mesajı bir daha oku: sözlerini değil, arkasındakini. Sonra limana o gece neyin kalktığını sor.', 'Lesen Sie die Nachricht noch einmal: nicht ihre Worte, sondern was dahinter ist. Dann fragen Sie den Hafen, was in jener Nacht ausgelaufen ist.'),
  },
  {
    id: 'vm-h3', requires: { deductions: ['d-vm-voice'] }, until: { deductions: ['d-vm-estate'] },
    text: L('Somebody else drove out to the point. The causeway keeps a log and a camera.', 'Buruna başka biri de gitti. Geçidin bir kaydı ve bir kamerası var.', 'Noch jemand ist auf die Landzunge gefahren. Am Damm gibt es ein Protokoll und eine Kamera.'),
  },
  {
    id: 'vm-h4', requires: { facts: ['f-vm-original-ida'] }, until: { deductions: ['d-vm-recorded'] },
    text: L('The message was made on 16 October. Who was with Elin at her door that night?', 'Mesaj 16 Ekim’de kaydedilmiş. O gece Elin’in kapısında yanında kim vardı?', 'Die Nachricht wurde am 16. Oktober aufgenommen. Wer stand in jener Nacht mit Elin an ihrer Tür?'),
  },
  {
    id: 'vm-h5',
    text: L('Every story about Friday night can be checked against the causeway, the harbour or her phone.', 'Cuma gecesine dair her hikâye geçitle, limanla ya da telefonuyla sınanabilir.', 'Jede Geschichte über die Freitagnacht lässt sich am Damm, am Hafen oder an ihrem Handy überprüfen.'),
  },
];
