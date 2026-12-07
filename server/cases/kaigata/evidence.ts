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
    id: 'ev-lr-incident', code: 'K-01', name: L('First officer’s note', 'İlk gelen polisin notu', 'Vermerk des ersten Beamten'), kind: 'document', role: 'supporting', reliability: 'reliable',
    foundAt: L('Station file', 'Emniyet dosyası', 'Akte der Wache'), relatedPeople: ['oda', 'p-peder'],
    description: L('What the first officer found at Radio Hallstedt and wrote down.', 'İlk gelen polisin Radio Hallstedt’te bulduğu ve not ettiği şeyler.', 'Was der erste Beamte bei Radio Hallstedt vorfand und aufschrieb.'),
    body: [
      L('HALLSTEDT POLICE · first officer’s note · Wednesday 21 October, 00:52 · Radio Hallstedt, Kaigata 4', 'HALLSTEDT EMNİYETİ · ilk gelen polisin notu · 21 Ekim Çarşamba, 00:52 · Radio Hallstedt, Kaigata Caddesi No: 4', 'POLIZEI HALLSTEDT · Vermerk des ersten Beamten · Mittwoch, 21. Oktober, 00:52 · Funkhaus Kaigata 4, Radio Hallstedt'),
      L('Ambulance called 00:27 by the night technician. {{f-lr-found|P. Solum, 62, found on the floor of Studio 2 at 00:25 by the technician, O. Lien}}. Pronounced dead 00:41.', 'Ambulans 00:27’de gece teknisyeni tarafından çağrıldı. {{f-lr-found|P. Solum, 62, 00:25’te teknisyen O. Lien tarafından 2 numaralı stüdyonun zemininde bulundu}}. Ölüm 00:41’de tespit edildi.', 'Rettungswagen um 00:27 von der Nachttechnikerin gerufen. {{f-lr-found|P. Solum, 62, um 00:25 von der Technikerin O. Lien auf dem Boden von Studio 2 gefunden}}. Tod festgestellt 00:41.'),
      L('{{f-lr-deadair|Listeners rang the station about the silence: nothing went out from 00:21 to 00:25}}. Then the emergency tape.', '{{f-lr-deadair|Dinleyiciler sessizlik yüzünden istasyonu aradı: 00:21’den 00:25’e kadar yayına hiçbir şey çıkmadı}}. Sonra acil durum bandı.', '{{f-lr-deadair|Hörer riefen wegen der Stille beim Sender an: Von 00:21 bis 00:25 ging nichts raus}}. Dann das Notband.'),
      L('Front door locked, quay door alarmed and shut. Nothing in the studio disturbed. A flask and a cup on the side table.', 'Ön kapı kilitli, rıhtım kapısı alarmlı ve kapalı. Stüdyoda dağınıklık yok. Yan sehpada bir termos ve bir fincan.', 'Vordertür verschlossen, Kaitür alarmgesichert und zu. Im Studio nichts verändert. Eine Thermoskanne und eine Tasse auf dem Beistelltisch.'),
      L('— PC M. Holm', '— Polis Memuru M. Holm', '– POM M. Holm'),
    ],
  },
  {
    id: 'ev-lr-doctor', code: 'K-02', name: L('Duty doctor’s note', 'Nöbetçi hekimin notu', 'Vermerk des Bereitschaftsarztes'), kind: 'document', role: 'supporting', reliability: 'reliable',
    foundAt: L('Studio 2, 00:41', '2 numaralı stüdyo, 00:41', 'Studio 2, 00:41'), relatedPeople: ['p-peder'],
    description: L('The first look at him, on the studio floor, before any post-mortem.', 'Otopsiden önce, stüdyonun zemininde yapılan ilk inceleme.', 'Der erste Blick auf ihn, auf dem Studioboden, vor jeder Obduktion.'),
    body: [
      L('Duty doctor · P. Solum · Wednesday 00:41 · Studio 2', 'Nöbetçi hekim · P. Solum · Çarşamba 00:41 · 2 numaralı stüdyo', 'Bereitschaftsarzt · P. Solum · Mittwoch 00:41 · Studio 2'),
      L('{{f-lr-heart-meds|Known heart patient; on digoxin since 2019, his card says}}.', '{{f-lr-heart-meds|Bilinen kalp hastası; kartına göre 2019’dan beri digoksin kullanıyor}}.', '{{f-lr-heart-meds|Bekannter Herzpatient; laut Ausweis seit 2019 auf Digoxin}}.'),
      L('{{f-lr-sick|Sick into the wastepaper basket. The technician says his pulse was thirty-two when she got to him}}.', '{{f-lr-sick|Çöp sepetine kusmuş. Teknisyen, yanına vardığında nabzının otuz iki olduğunu söylüyor}}.', '{{f-lr-sick|In den Papierkorb erbrochen. Laut Technikerin lag sein Puls bei zweiunddreißig, als sie bei ihm war}}.'),
      L('No marks on him, nothing broken. A bad heart at sixty-two, at night, at work. Post-mortem only if you want one. — Dr A. Vik', 'Üstünde iz yok, kırık yok. Altmış iki yaşında, gece, iş başında kötü bir kalp. Otopsi ancak isterseniz. — Dr. A. Vik', 'Keine Spuren, nichts gebrochen. Ein krankes Herz mit zweiundsechzig, nachts, bei der Arbeit. Obduktion nur, wenn Sie eine wollen. – Dr. A. Vik'),
    ],
  },
  {
    id: 'ev-lr-porterbook', code: 'K-03', name: L('The porter’s book', 'Kapıcının defteri', 'Das Pförtnerbuch'), kind: 'document', role: 'supporting', reliability: 'confirmed',
    foundAt: L('The porter’s lodge', 'Kapıcı kulübesi', 'Die Pförtnerloge'), relatedPeople: ['p-ivar', 'p-peder', 'lise', 'torbjorn'],
    description: L('Ivar Sætre’s signing-in book for Tuesday night, in his square figures.', 'Ivar Sætre’nin salı gecesi giriş defteri; onun köşeli rakamlarıyla.', 'Ivar Sætres Anmeldebuch der Dienstagnacht, in seinen eckigen Ziffern.'),
    body: [
      L('RADIO HALLSTEDT · night book · Tuesday 20 October · porter I. Sætre', 'RADIO HALLSTEDT · gece defteri · 20 Ekim Salı · kapıcı I. Sætre', 'RADIO HALLSTEDT · Nachtbuch · Dienstag, 20. Oktober · Pförtner I. Sætre'),
      L('{{f-lr-door-locked|22:00 front door locked. Quay door alarmed, not opened all night}}.', '{{f-lr-door-locked|22:00 ön kapı kilitlendi. Rıhtım kapısı alarmlı, bütün gece açılmadı}}.', '{{f-lr-door-locked|22:00 Vordertür abgeschlossen. Kaitür alarmgesichert, die ganze Nacht nicht geöffnet}}.'),
      L('22:07 P. Solum out. {{f-lr-called-back|22:08 P. Solum called back from the door: to do Night Requests for L. Aamodt (no voice)}}.', '22:07 P. Solum çıkış. {{f-lr-called-back|22:08 P. Solum kapıdan geri çağrıldı: L. Aamodt yerine Gece İstekleri’ne çıkacak (sesi yok)}}.', '22:07 P. Solum raus. {{f-lr-called-back|22:08 P. Solum an der Tür zurückgerufen: macht Nachtwünsche für L. Aamodt (keine Stimme)}}.'),
      L('{{f-lr-torbjorn-in|22:45 T. Aamodt in, to collect his wife}}.', '{{f-lr-torbjorn-in|22:45 T. Aamodt giriş, karısını almaya}}.', '{{f-lr-torbjorn-in|22:45 T. Aamodt rein, holt seine Frau ab}}.'),
      L('{{f-lr-out-2258|22:58 L. Aamodt and T. Aamodt out}}.', '{{f-lr-out-2258|22:58 L. Aamodt ve T. Aamodt çıkış}}.', '{{f-lr-out-2258|22:58 L. Aamodt und T. Aamodt raus}}.'),
      L('Nobody else in or out until the ambulance, 00:33.', 'Ambulansa kadar, 00:33, başka kimse girip çıkmadı.', 'Sonst niemand rein oder raus bis zum Rettungswagen, 00:33.'),
    ],
  },
  {
    id: 'ev-lr-oda1', code: 'K-04', name: L('Statement: Oda Lien, night technician', 'İfade: Oda Lien, gece teknisyeni', 'Aussage: Oda Lien, Nachttechnikerin'), kind: 'testimony', role: 'misleading', reliability: 'unverified',
    foundAt: L('Taken in the control room, 01:10', 'Reji odasında alındı, 01:10', 'Aufgenommen im Regieraum, 01:10'), relatedPeople: ['oda', 'lise', 'kristoffer', 'p-peder'],
    description: L('The technician who drove the desk behind the glass, on the night she found him.', 'Camın ardında masayı süren teknisyen, onu bulduğu gece.', 'Die Technikerin, die hinter der Scheibe das Pult fuhr, in der Nacht, in der sie ihn fand.'),
    body: [
      L('{{f-lr-voice-2205|At five past ten Lise tried her voice on the Studio 2 microphone. Nothing came out. Not even a croak}}.', '{{f-lr-voice-2205|Onu beş geçe Lise 2 numaralı stüdyonun mikrofonunda sesini denedi. Hiçbir şey çıkmadı. Bir hırıltı bile}}.', '{{f-lr-voice-2205|Um fünf nach zehn hat Lise ihre Stimme am Mikro in Studio 2 probiert. Es kam nichts. Nicht mal ein Krächzen}}.'),
      L('{{f-lr-oda-flask|At a quarter past ten she put her tartan flask down by the microphone and went downstairs to wait}}.', '{{f-lr-oda-flask|Onu çeyrek geçe ekoseli termosunu mikrofonun yanına koydu ve beklemek için aşağı indi}}.', '{{f-lr-oda-flask|Um Viertel nach zehn hat sie ihre karierte Thermoskanne neben das Mikro gestellt und ist runter, um zu warten}}.'),
      L('{{?f-lr-oda-saw-kris|At ten to twelve, during the long record, Kristoffer from the newsroom went in to him. A minute, no more}}.', '{{?f-lr-oda-saw-kris|On ikiye on kala, uzun plak çalarken, haber odasından Kristoffer onun yanına girdi. Bir dakika, fazla değil}}.', '{{?f-lr-oda-saw-kris|Um zehn vor zwölf, während der langen Platte, ist Kristoffer aus der Redaktion zu ihm rein. Eine Minute, nicht mehr}}.'),
      L('{{?f-lr-oda-said|I never left my desk. I had my eyes on him through the glass the whole show}}.', '{{?f-lr-oda-said|Masamdan hiç kalkmadım. Bütün yayın boyunca camın ardından gözüm üstündeydi}}.', '{{?f-lr-oda-said|Ich war nie vom Pult weg. Ich hatte ihn die ganze Sendung durch die Scheibe im Blick}}.'),
      L('{{f-lr-found|At twenty-five past twelve I went through and he was on the floor}}.', '{{f-lr-found|Gece yarısını yirmi beş geçe içeri girdim; yerdeydi}}.', '{{f-lr-found|Um fünfundzwanzig nach zwölf bin ich rüber, und er lag auf dem Boden}}.'),
    ],
  },

  // ── Studio 2 and the control room
  {
    id: 'ev-lr-flask', code: 'K-05', name: L('The tartan flask', 'Ekoseli termos', 'Die karierte Thermoskanne'), kind: 'physical', role: 'decisive', reliability: 'confirmed', locationId: 'loc-lr-studio',
    foundAt: L('The side table in Studio 2', '2 numaralı stüdyodaki yan sehpa', 'Der Beistelltisch in Studio 2'), relatedPeople: ['lise'],
    description: L('A red tartan flask with L.A. painted on the lid. A finger of honey tea left in it, and a thick sediment.', 'Kapağına L.A. yazılmış kırmızı ekoseli bir termos. İçinde bir parmak ballı çay ve kalın bir tortu kalmış.', 'Eine rot karierte Thermoskanne, „L.A.“ auf den Deckel gemalt. Ein Fingerbreit Honigtee übrig und ein dicker Satz.'),
  },
  {
    id: 'ev-lr-proglog', code: 'K-06', name: L('Programme log, Tuesday night', 'Yayın akışı, salı gecesi', 'Sendeprotokoll, Dienstagnacht'), kind: 'document', role: 'supporting', reliability: 'confirmed', locationId: 'loc-lr-control',
    foundAt: L('The clipboard in the control room', 'Reji odasındaki pano', 'Das Klemmbrett im Regieraum'), relatedPeople: ['oda', 'p-peder'],
    description: L('Every record and every link of Night Requests, logged by the technician as it went out.', 'Gece İstekleri’nin her plağı ve her anonsu, yayına çıktıkça teknisyen tarafından kaydedilmiş.', 'Jede Platte und jede Moderation der Nachtwünsche, von der Technikerin beim Senden protokolliert.'),
    body: [
      L('NIGHT REQUESTS · Tue 20.10 · presenter P. Solum (for L. Aamodt) · tech O. Lien', 'GECE İSTEKLERİ · Sal 20.10 · sunucu P. Solum (L. Aamodt yerine) · teknik O. Lien', 'NACHTWÜNSCHE · Di 20.10. · Moderation P. Solum (für L. Aamodt) · Technik O. Lien'),
      L('23:05 open · 23:09 first request · 23:31 weather (K. Bye)', '23:05 açılış · 23:09 ilk istek · 23:31 hava durumu (K. Bye)', '23:05 Start · 23:09 erster Wunsch · 23:31 Wetter (K. Bye)'),
      L('{{f-lr-bolero|23:44 Ravel, Boléro (15’50) — to the news}}', '{{f-lr-bolero|23:44 Ravel, Boléro (15’50) — haberlere kadar}}', '{{f-lr-bolero|23:44 Ravel, Boléro (15’50) – bis zu den Nachrichten}}'),
      L('00:00 NEWS (Studio 1) · 00:05 back · 00:06 link', '00:00 HABERLER (1 numaralı stüdyo) · 00:05 dönüş · 00:06 anons', '00:00 NACHRICHTEN (Studio 1) · 00:05 zurück · 00:06 Moderation'),
      L('{{f-lr-lastreq|00:14 last request announced, record on}}. Next line, in another pen: 00:25 emergency tape', '{{f-lr-lastreq|00:14 son istek anons edildi, plak başladı}}. Sonraki satır başka bir kalemle: 00:25 acil durum bandı', '{{f-lr-lastreq|00:14 letzter Wunsch angesagt, Platte läuft}}. Nächste Zeile, mit anderem Stift: 00:25 Notband'),
    ],
  },
  {
    id: 'ev-lr-reel', code: 'K-07', name: L('The off-air reel', 'Yayın kaydı makarası', 'Das Mitschnittband'), kind: 'digital', role: 'supporting', reliability: 'confirmed', locationId: 'loc-lr-control',
    foundAt: L('The logging recorder in the control room', 'Reji odasındaki kayıt cihazı', 'Das Mitschnittgerät im Regieraum'), relatedPeople: ['p-peder'],
    description: L('Everything that went out on Tuesday night, at the slowest speed. It needs transcribing.', 'Salı gecesi yayına çıkan her şey, en yavaş hızda. Yazıya dökülmesi gerekiyor.', 'Alles, was in der Dienstagnacht gesendet wurde, auf langsamster Geschwindigkeit. Muss abgeschrieben werden.'),
  },

  // ── the porter's lodge
  {
    id: 'ev-lr-switchlog', code: 'K-08', name: L('Switchboard sheet', 'Santral çizelgesi', 'Vermittlungszettel'), kind: 'document', role: 'supporting', reliability: 'confirmed', locationId: 'loc-lr-lodge',
    foundAt: L('Beside the switchboard', 'Santralin yanında', 'Neben der Vermittlung'), relatedPeople: ['p-ivar', 'lise', 'torbjorn'],
    description: L('The porter writes down every call he puts through or takes, with the minute.', 'Kapıcı bağladığı ya da aldığı her aramayı dakikasıyla yazar.', 'Der Pförtner notiert jeden Anruf, den er durchstellt oder annimmt, auf die Minute.'),
    body: [
      L('SWITCHBOARD · Tue 20.10 – Wed 21.10 · I. Sætre', 'SANTRAL · Sal 20.10 – Çar 21.10 · I. Sætre', 'VERMITTLUNG · Di 20.10. – Mi 21.10. · I. Sætre'),
      L('{{f-lr-call-2210|22:10 OUT, from the lodge phone → Aamodt, Bakkevei 7. L.A., whispering: “Torbjørn. Come and get me.”}}', '{{f-lr-call-2210|22:10 GİDEN, kulübe telefonundan → Aamodt, Bakkevei 7. L.A. fısıltıyla: “Torbjørn. Gel beni al.”}}', '{{f-lr-call-2210|22:10 RAUS, vom Logentelefon → Aamodt, Bakkevei 7. L.A., flüsternd: „Torbjørn. Hol mich ab.“}}'),
      L('23:20 – 00:20 listeners’ requests, forty-one calls, put through to the studio desk.', '23:20 – 00:20 dinleyici istekleri, kırk bir arama, stüdyo masasına bağlandı.', '23:20 – 00:20 Hörerwünsche, einundvierzig Anrufe, ins Studio durchgestellt.'),
      L('{{f-lr-call-0031|00:31 IN ← Aamodt, Bakkevei 7. L.A., whispering: “What’s happened? Ivar, what’s happened?”}}', '{{f-lr-call-0031|00:31 GELEN ← Aamodt, Bakkevei 7. L.A. fısıltıyla: “Ne oldu? Ivar, ne oldu?”}}', '{{f-lr-call-0031|00:31 REIN ← Aamodt, Bakkevei 7. L.A., flüsternd: „Was ist passiert? Ivar, was ist passiert?“}}'),
    ],
  },
  {
    id: 'ev-lr-pad', code: 'K-09', name: L('Note on the lodge pad', 'Kulübedeki bloknot notu', 'Notiz auf dem Logenblock'), kind: 'document', role: 'decisive', reliability: 'confirmed', locationId: 'loc-lr-lodge',
    foundAt: L('The porter’s desk', 'Kapıcı masası', 'Der Pförtnertisch'), relatedPeople: ['lise', 'torbjorn'],
    description: L('The top sheet of the porter’s pad, in Lise Aamodt’s hand, left for her husband when he came.', 'Kapıcının bloknotunun en üst yaprağı; Lise Aamodt’un el yazısıyla, kocası gelince görsün diye bırakılmış.', 'Das oberste Blatt vom Block des Pförtners, in Lise Aamodts Schrift, für ihren Mann hinterlassen.'),
    body: [
      L('{{f-lr-pad-note|Torbjørn — my coat and bag, office 3. Then home. L.}}', '{{f-lr-pad-note|Torbjørn — paltom ve çantam, 3 numaralı oda. Sonra eve. L.}}', '{{f-lr-pad-note|Torbjørn – Mantel und Tasche, Büro 3. Dann nach Hause. L.}}'),
      L('Underneath, in the porter’s pencil: “T.A. went up 22:46.”', 'Altında, kapıcının kurşunkalemiyle: “T.A. 22:46’da yukarı çıktı.”', 'Darunter, mit dem Bleistift des Pförtners: „T.A. hoch 22:46.“'),
    ],
  },

  // ── the newsroom
  {
    id: 'ev-lr-memo', code: 'K-10', name: L('Memo: the November schedule', 'Not: kasım yayın akışı', 'Rundschreiben: der Novemberplan'), kind: 'document', role: 'misleading', reliability: 'confirmed', locationId: 'loc-lr-news',
    foundAt: L('Lise Aamodt’s pigeonhole', 'Lise Aamodt’un personel gözü', 'Lise Aamodts Postfach'), relatedPeople: ['lise', 'p-peder'],
    description: L('A typed memo from the station manager to the presenters, dated 13 October.', 'İstasyon müdüründen sunuculara, 13 Ekim tarihli, daktiloyla yazılmış bir not.', 'Ein getipptes Rundschreiben des Senderchefs an die Moderatoren, datiert 13. Oktober.'),
    body: [
      L('From the station manager · 13 October · to all presenters', 'İstasyon müdüründen · 13 Ekim · bütün sunuculara', 'Vom Senderchef · 13. Oktober · an alle Moderatoren'),
      L('{{f-lr-memo|From 1 November Night Requests passes to Peder Solum. Lise Aamodt moves to weekend mornings}}. Thank you, Lise, for nineteen years.', '{{f-lr-memo|1 Kasım’dan itibaren Gece İstekleri Peder Solum’a geçiyor. Lise Aamodt hafta sonu sabahlarına geçiyor}}. On dokuz yıl için teşekkürler, Lise.', '{{f-lr-memo|Ab 1. November gehen die Nachtwünsche an Peder Solum. Lise Aamodt wechselt zu den Wochenendmorgen}}. Danke, Lise, für neunzehn Jahre.'),
      L('In the corner, in blue biro: {{?f-lr-memo-seen|“seen — L.A. 14/10”}}', 'Köşede mavi tükenmez kalemle: {{?f-lr-memo-seen|“görüldü — L.A. 14/10”}}', 'In der Ecke, mit blauem Kuli: {{?f-lr-memo-seen|„gesehen – L.A. 14.10.“}}'),
    ],
  },
  {
    id: 'ev-lr-warning', code: 'K-11', name: L('Letter: a final warning', 'Mektup: son uyarı', 'Brief: eine letzte Abmahnung'), kind: 'document', role: 'misleading', reliability: 'confirmed', locationId: 'loc-lr-news',
    foundAt: L('Oda Lien’s pigeonhole', 'Oda Lien’in personel gözü', 'Oda Liens Postfach'), relatedPeople: ['oda', 'p-peder'],
    description: L('A letter from the station manager to the night technician.', 'İstasyon müdüründen gece teknisyenine bir mektup.', 'Ein Brief des Senderchefs an die Nachttechnikerin.'),
    body: [
      L('To O. Lien · 12 October', 'O. Lien’e · 12 Ekim', 'An O. Lien · 12. Oktober'),
      L('{{f-lr-warning|Following a complaint by P. Solum that you left the desk unattended during the news on 9 October, this is a final warning}}.', '{{f-lr-warning|P. Solum’un, 9 Ekim’de haberler sırasında masayı başında kimse olmadan bıraktığınıza dair şikâyeti üzerine, bu son uyarıdır}}.', '{{f-lr-warning|Nach einer Beschwerde von P. Solum, Sie hätten am 9. Oktober während der Nachrichten das Pult unbesetzt gelassen, erhalten Sie hiermit eine letzte Abmahnung}}.'),
      L('Any repeat will end your employment. — The station manager', 'Tekrarı hâlinde işinize son verilecektir. — İstasyon müdürü', 'Im Wiederholungsfall endet Ihr Arbeitsverhältnis. – Der Senderchef'),
    ],
  },

  // ── Peder's flat
  {
    id: 'ev-lr-pills', code: 'K-12', name: L('Peder’s heart tablets', 'Peder’in kalp hapları', 'Peders Herztabletten'), kind: 'physical', role: 'supporting', reliability: 'confirmed', locationId: 'loc-lr-flat',
    foundAt: L('His bathroom cabinet', 'Banyo dolabı', 'Sein Badezimmerschrank'), relatedPeople: ['p-peder'],
    description: L('A brown chemist’s bottle with a typed label, dispensed in October.', 'Daktiloyla yazılmış etiketi olan kahverengi bir eczane şişesi; ekimde verilmiş.', 'Eine braune Apothekenflasche mit getipptem Etikett, im Oktober ausgegeben.'),
    body: [
      L('HALLSTEDT APOTEK · P. Solum · digoxin 125 micrograms · one a day · 28 tablets · 1 October', 'HALLSTEDT ECZANESİ · P. Solum · digoksin 125 mikrogram · günde bir · 28 tablet · 1 Ekim', 'HALLSTEDT APOTEK · P. Solum · Digoxin 125 Mikrogramm · einmal täglich · 28 Tabletten · 1. Oktober'),
      L('{{f-lr-yellow-tabs|Inside: small yellow tablets, eight left. Twenty days gone, twenty taken}}.', '{{f-lr-yellow-tabs|İçinde: küçük sarı tabletler, sekiz tane kalmış. Yirmi gün geçmiş, yirmisi alınmış}}.', '{{f-lr-yellow-tabs|Darin: kleine gelbe Tabletten, noch acht. Zwanzig Tage vorbei, zwanzig genommen}}.'),
    ],
  },
  {
    id: 'ev-lr-diary', code: 'K-13', name: L('Peder’s desk diary', 'Peder’in masa ajandası', 'Peders Tischkalender'), kind: 'document', role: 'misleading', reliability: 'confirmed', locationId: 'loc-lr-flat',
    foundAt: L('The bureau in his flat', 'Dairesindeki yazı masası', 'Der Sekretär in seiner Wohnung'), relatedPeople: ['p-peder', 'lise'],
    description: L('A week to a page, in fountain pen.', 'Her sayfası bir hafta; dolmakalemle.', 'Eine Woche pro Seite, mit Füller.'),
    body: [
      L('Monday 19 · dentist 10:00 · news 18:00–22:00', 'Pazartesi 19 · dişçi 10:00 · haberler 18:00–22:00', 'Montag 19. · Zahnarzt 10:00 · Nachrichten 18:00–22:00'),
      L('{{f-lr-diary|Tuesday 20 · L. furious about November. Can’t blame her. It wasn’t my idea}}.', '{{f-lr-diary|Salı 20 · L. kasım yüzünden çok öfkeli. Haksız değil. Benim fikrim değildi}}.', '{{f-lr-diary|Dienstag 20. · L. wütend wegen November. Kann’s ihr nicht verübeln. War nicht meine Idee}}.'),
      L('Wednesday 21 · K.B.? Money. Be kind, but be firm.', 'Çarşamba 21 · K.B.? Para. Nazik ol ama kararlı ol.', 'Mittwoch 21. · K.B.? Geld. Freundlich, aber bestimmt.'),
    ],
  },

  // ── Bakkevei 7
  {
    id: 'ev-lr-jar', code: 'K-14', name: L('The honey jar', 'Bal kavanozu', 'Das Honigglas'), kind: 'physical', role: 'decisive', reliability: 'confirmed', locationId: 'loc-lr-house',
    foundAt: L('The kitchen shelf, Bakkevei 7', 'Mutfak rafı, Bakkevei 7', 'Das Küchenregal, Bakkevei 7'), relatedPeople: [],
    description: L('Heather honey from Torget Helsekost, a third gone, a luggage label tied round its neck.', 'Torget Helsekost’tan funda balı; üçte biri bitmiş, boynuna bir bagaj etiketi bağlı.', 'Heidehonig von Torget Helsekost, ein Drittel weg, ein Kofferanhänger um den Hals gebunden.'),
  },
  {
    id: 'ev-lr-oldjar', code: 'K-15', name: L('A jar in the bin', 'Çöpteki kavanoz', 'Ein Glas im Müll'), kind: 'physical', role: 'supporting', reliability: 'confirmed', locationId: 'loc-lr-house',
    foundAt: L('The wheelie bin by the gate, Bakkevei 7', 'Bahçe kapısının yanındaki çöp kovası, Bakkevei 7', 'Die Mülltonne am Tor, Bakkevei 7'),
    relatedPeople: [],
    description: L('An older jar of the same honey in a bread bag, still a third full, the lid screwed on tight.', 'Aynı baldan daha eski bir kavanoz, bir ekmek poşetinin içinde; hâlâ üçte biri dolu, kapağı sıkıca vidalanmış.', 'Ein älteres Glas desselben Honigs in einer Brottüte, noch zu einem Drittel voll, der Deckel fest zugeschraubt.'),
    body: [
      L('{{f-lr-old-jar|Heather honey, the same shop’s label, a third of it left. Binned with the lid on}}.', '{{f-lr-old-jar|Funda balı, aynı dükkânın etiketi, üçte biri duruyor. Kapağı kapalı hâlde çöpe atılmış}}.', '{{f-lr-old-jar|Heidehonig, dasselbe Ladenetikett, noch ein Drittel drin. Mit Deckel weggeworfen}}.'),
    ],
  },
  {
    id: 'ev-lr-receipt', code: 'K-16', name: L('Till receipt', 'Kasa fişi', 'Kassenbon'), kind: 'financial', role: 'decisive', reliability: 'confirmed', locationId: 'loc-lr-house',
    foundAt: L('A work jacket on the hall pegs, Bakkevei 7', 'Holdeki askıda bir iş ceketi, Bakkevei 7', 'Eine Arbeitsjacke an den Flurhaken, Bakkevei 7'), relatedPeople: ['torbjorn'],
    description: L('Folded in four, under a reel of electrical tape.', 'Bir makara elektrik bandının altında, dörde katlanmış.', 'Zweimal gefaltet, unter einer Rolle Isolierband.'),
    body: [
      L('TORGET HELSEKOST · Torget 9 · Tuesday 20 October 2026', 'TORGET HELSEKOST · Torget 9 · 20 Ekim 2026 Salı', 'TORGET HELSEKOST · Torget 9 · Dienstag, 20. Oktober 2026'),
      L('{{f-lr-receipt|13:40 · 1 × heather honey 450 g · 149.00 · card ****7731 T. AAMODT}}', '{{f-lr-receipt|13:40 · 1 × funda balı 450 g · 149,00 · kart ****7731 T. AAMODT}}', '{{f-lr-receipt|13:40 · 1 × Heidehonig 450 g · 149,00 · Karte ****7731 T. AAMODT}}'),
    ],
  },
  {
    id: 'ev-lr-bottle', code: 'K-17', name: L('Gerd Aamodt’s tablet bottle', 'Gerd Aamodt’un hap şişesi', 'Gerd Aamodts Tablettenflasche'), kind: 'physical', role: 'decisive', reliability: 'confirmed', locationId: 'loc-lr-house',
    foundAt: L('A box marked MOR — BATHROOM in the garage', 'Garajda ANNEM — BANYO yazan bir kutu', 'Ein Karton mit der Aufschrift MOR – BAD in der Garage'), relatedPeople: ['p-gerd'],
    description: L('A chemist’s bottle, the lid off, with a typed label. Opened by you, under the warrant.', 'Kapağı açık, daktiloyla yazılmış etiketi olan bir eczane şişesi. Arama kararıyla sen açtın.', 'Eine Apothekenflasche, der Deckel ab, mit getipptem Etikett. Von Ihnen geöffnet, mit Beschluss.'),
    body: [
      L('HALLSTEDT APOTEK · G. Aamodt · Bakkevei 7 · digoxin 62.5 micrograms (blue) · 100 tablets · 28 July', 'HALLSTEDT ECZANESİ · G. Aamodt · Bakkevei 7 · digoksin 62,5 mikrogram (mavi) · 100 tablet · 28 Temmuz', 'HALLSTEDT APOTEK · G. Aamodt · Bakkevei 7 · Digoxin 62,5 Mikrogramm (blau) · 100 Tabletten · 28. Juli'),
      L('{{f-lr-gerd-bottle|Empty. Inside the cap, a fleck of blue}}.', '{{f-lr-gerd-bottle|Boş. Kapağın içinde mavi bir zerre}}.', '{{f-lr-gerd-bottle|Leer. Innen im Deckel ein blauer Krümel}}.'),
    ],
  },
  {
    // granted when "Meant for the voice" is confirmed
    id: 'ev-lr-warrant', code: 'K-18', name: L('Search warrant: Bakkevei 7', 'Arama kararı: Bakkevei 7', 'Durchsuchungsbeschluss: Bakkevei 7'), kind: 'document', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Duty judge', 'Nöbetçi hâkim', 'Bereitschaftsrichter'), relatedPeople: ['torbjorn'],
    description: L('Signed. The garage and the outbuildings at Bakkevei 7 are open to you.', 'İmzalandı. Bakkevei 7’nin garajı ve müştemilatı artık sana açık.', 'Unterschrieben. Die Garage und die Nebengebäude in Bakkevei 7 stehen Ihnen offen.'),
    body: [
      L('Granted: search of the garage and outbuildings at Bakkevei 7, and the station’s personnel file on L. Aamodt.', 'Kabul edildi: Bakkevei 7’nin garajında ve müştemilatında arama ve istasyonun L. Aamodt’a ait personel dosyasının incelenmesi.', 'Genehmigt: Durchsuchung der Garage und der Nebengebäude in Bakkevei 7 sowie Herausgabe der Personalakte L. Aamodt beim Sender.'),
      L('— Duty judge, Hallstedt District Court', '— Nöbetçi hâkim, Hallstedt Asliye Ceza Mahkemesi', '– Bereitschaftsrichter, Amtsgericht Hallstedt'),
    ],
  },

  // ── from the lab
  {
    id: 'ev-lr-flaskreport', code: 'K-19', name: L('Toxicology: the flask', 'Toksikoloji: termos', 'Toxikologie: die Thermoskanne'), kind: 'forensic', role: 'decisive', reliability: 'confirmed',
    foundAt: L('Forensic laboratory, Bergen', 'Adli tıp laboratuvarı, Bergen', 'Rechtsmedizinisches Labor, Bergen'), relatedPeople: [],
    description: L('What was in the tartan flask, layer by layer.', 'Ekoseli termosun içinde ne olduğu, kat kat.', 'Was in der karierten Thermoskanne war, Schicht für Schicht.'),
    body: [
      L('Toxicology · tartan flask, Studio 2 · 40 ml liquid, 12 g sediment', 'Toksikoloji · ekoseli termos, 2 numaralı stüdyo · 40 ml sıvı, 12 g tortu', 'Toxikologie · karierte Thermoskanne, Studio 2 · 40 ml Flüssigkeit, 12 g Bodensatz'),
      L('{{f-lr-digoxin|Digoxin present, in a quantity that would kill several adults}}.', '{{f-lr-digoxin|Digoksin var; birkaç yetişkini öldürecek miktarda}}.', '{{f-lr-digoxin|Digoxin nachgewiesen, in einer Menge, die mehrere Erwachsene töten würde}}.'),
      L('{{f-lr-sediment|Nearly all of it is in the honey at the bottom, ground fine and stirred in; the tea was poured over it afterwards}}.', '{{f-lr-sediment|Neredeyse tamamı dipteki balın içinde, ince ezilip karıştırılmış; çay sonradan üstüne dökülmüş}}.', '{{f-lr-sediment|Fast alles steckt im Honig am Boden, fein zerrieben und eingerührt; der Tee wurde danach darübergegossen}}.'),
      L('{{f-lr-blue-dye|The tablet fragments carry a blue dye}}.', '{{f-lr-blue-dye|Tablet kırıntılarında mavi bir boya var}}.', '{{f-lr-blue-dye|Die Tablettenreste enthalten einen blauen Farbstoff}}.'),
    ],
  },
  {
    id: 'ev-lr-autopsy', code: 'K-20', name: L('Post-mortem report', 'Otopsi raporu', 'Obduktionsbericht'), kind: 'forensic', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Hallstedt mortuary', 'Hallstedt morgu', 'Leichenhalle Hallstedt'), relatedPeople: ['p-peder'],
    description: L('The full examination, Wednesday afternoon.', 'Çarşamba öğleden sonra yapılan tam inceleme.', 'Die vollständige Untersuchung, Mittwochnachmittag.'),
    body: [
      L('Post-mortem · P. Solum · Wednesday 21 October', 'Otopsi · P. Solum · 21 Ekim Çarşamba', 'Obduktion · P. Solum · Mittwoch, 21. Oktober'),
      L('{{f-lr-blood|Digoxin in the blood at many times his daily dose, taken in over the last hour or so of his life}}.', '{{f-lr-blood|Kanda günlük dozunun kat kat üstünde digoksin; hayatının son bir saati içinde alınmış}}.', '{{f-lr-blood|Digoxin im Blut, ein Vielfaches seiner Tagesdosis, aufgenommen etwa in der letzten Stunde seines Lebens}}.'),
      L('Honey and lemon in the stomach. The heart stopped from the poison, not from its own disease.', 'Midede bal ve limon. Kalp kendi hastalığından değil, zehirden durmuş.', 'Honig und Zitrone im Magen. Das Herz blieb wegen des Gifts stehen, nicht wegen seiner eigenen Krankheit.'),
    ],
  },
  {
    id: 'ev-lr-tapelog', code: 'K-21', name: L('Transcript: the off-air reel', 'Döküm: yayın kaydı', 'Abschrift: das Mitschnittband'), kind: 'digital', role: 'decisive', reliability: 'confirmed',
    foundAt: L('Transcribed by the records unit', 'Kayıt biriminde yazıya döküldü', 'Abgeschrieben vom Archiv'), relatedPeople: ['p-peder', 'lise', 'torbjorn'],
    description: L('What the town heard on Tuesday night, word for word, with the minute.', 'Şehrin salı gecesi duyduğu her şey, kelimesi kelimesine, dakikasıyla.', 'Was die Stadt in der Dienstagnacht hörte, Wort für Wort, mit Minute.'),
    body: [
      L('OFF-AIR LOG · Night Requests · Tue 20.10 – Wed 21.10', 'YAYIN KAYDI · Gece İstekleri · Sal 20.10 – Çar 21.10', 'SENDEMITSCHNITT · Nachtwünsche · Di 20.10. – Mi 21.10.'),
      L('23:05 P.S.: “Good evening, Hallstedt. Not the voice you were hoping for, I know.”', '23:05 P.S.: “İyi akşamlar, Hallstedt. Beklediğiniz ses değil, biliyorum.”', '23:05 P.S.: „Guten Abend, Hallstedt. Nicht die Stimme, auf die Sie gehofft haben, ich weiß.“'),
      L('{{f-lr-tape-lent|“Lise has lent me her famous honey tea, so I’ve no excuse.”}} {{f-lr-tape-torbjorn|“And her husband has just tried to steal it back. Not tonight, Torbjørn.”}} (Pouring.)', '{{f-lr-tape-lent|“Lise meşhur ballı çayını bana ödünç verdi, artık bahanem yok.”}} {{f-lr-tape-torbjorn|“Kocası da az önce onu geri çalmaya kalktı. Bu gece olmaz, Torbjørn.”}} (Çay dökülüyor.)', '{{f-lr-tape-lent|„Lise hat mir ihren berühmten Honigtee geliehen, ich habe also keine Ausrede.“}} {{f-lr-tape-torbjorn|„Und ihr Mann hat eben versucht, ihn zurückzuklauen. Heute nicht, Torbjørn.“}} (Eingießen.)'),
      L('{{f-lr-tape-yellow|00:06 P.S., slower: “Forgive me. The lights in here have all gone yellow. Must be the storm.”}}', '{{f-lr-tape-yellow|00:06 P.S., daha yavaş: “Kusura bakmayın. Buradaki ışıkların hepsi sarardı. Fırtınadandır.”}}', '{{f-lr-tape-yellow|00:06 P.S., langsamer: „Verzeihung. Die Lichter hier drin sind alle gelb geworden. Muss der Sturm sein.“}}'),
      L('00:14 P.S.: “The last request tonight is for Lise. Get well.” (Record.)', '00:14 P.S.: “Bu gecenin son isteği Lise için. Geçmiş olsun.” (Plak.)', '00:14 P.S.: „Der letzte Wunsch heute Nacht ist für Lise. Gute Besserung.“ (Platte.)'),
      L('{{f-lr-deadair|00:21 the record ends. Silence until 00:25}}.', '{{f-lr-deadair|00:21 plak bitiyor. 00:25’e kadar sessizlik}}.', '{{f-lr-deadair|00:21 die Platte endet. Stille bis 00:25}}.'),
    ],
  },
  {
    id: 'ev-lr-pharmacy', code: 'K-22', name: L('Hallstedt Apotek: a dispensing record', 'Hallstedt Eczanesi: bir ilaç kaydı', 'Hallstedt Apotek: ein Abgabenachweis'), kind: 'document', role: 'decisive', reliability: 'confirmed',
    foundAt: L('Hallstedt Apotek, on the prosecutor’s request', 'Hallstedt Eczanesi, savcılığın talebiyle', 'Hallstedt Apotek, auf Anfrage der Staatsanwältin'), relatedPeople: ['p-gerd'],
    description: L('Who in Hallstedt was given blue digoxin this year, and what came back.', 'Bu yıl Hallstedt’te kime mavi digoksin verildiği ve ne iade edildiği.', 'Wer in Hallstedt dieses Jahr blaues Digoxin bekam und was zurückkam.'),
    body: [
      L('HALLSTEDT APOTEK · digoxin 62.5 micrograms (blue tablet) · dispensed 2026', 'HALLSTEDT ECZANESİ · digoksin 62,5 mikrogram (mavi tablet) · 2026’da verilenler', 'HALLSTEDT APOTEK · Digoxin 62,5 Mikrogramm (blaue Tablette) · Abgaben 2026'),
      L('{{f-lr-gerd-rx|28 July · G. Aamodt, Bakkevei 7 · 100 tablets · patient deceased 11 August · not returned}}', '{{f-lr-gerd-rx|28 Temmuz · G. Aamodt, Bakkevei 7 · 100 tablet · hasta 11 Ağustos’ta vefat etti · iade edilmedi}}', '{{f-lr-gerd-rx|28. Juli · G. Aamodt, Bakkevei 7 · 100 Tabletten · Patientin verstorben 11. August · nicht zurückgegeben}}'),
      L('Two other patients this year; both still taking them.', 'Bu yıl iki hasta daha; ikisi de hâlâ kullanıyor.', 'Zwei weitere Patienten dieses Jahr; beide nehmen sie noch.'),
    ],
  },
  {
    id: 'ev-lr-hrnote', code: 'K-23', name: L('Personnel file: a telephone note', 'Personel dosyası: bir telefon notu', 'Personalakte: eine Telefonnotiz'), kind: 'document', role: 'decisive', reliability: 'confirmed',
    foundAt: L('Radio Hallstedt’s personnel office, under the warrant', 'Radio Hallstedt personel bürosu, arama kararıyla', 'Personalabteilung von Radio Hallstedt, mit Beschluss'), relatedPeople: ['torbjorn', 'lise'],
    description: L('A note clipped inside Lise Aamodt’s file, in the personnel officer’s hand.', 'Lise Aamodt’un dosyasının içine iliştirilmiş, personel memurunun el yazısıyla bir not.', 'Eine Notiz, in Lise Aamodts Akte geheftet, in der Schrift der Personalsachbearbeiterin.'),
    body: [
      L('{{f-lr-hr-enquiry|16 September, 14:10 · T. Aamodt (husband of L.A.) by phone: what does the station pay a spouse if an employee dies in service?}}', '{{f-lr-hr-enquiry|16 Eylül, 14:10 · T. Aamodt (L.A.’nın kocası) telefonla: bir çalışan görev başında ölürse istasyon eşine ne öder?}}', '{{f-lr-hr-enquiry|16. September, 14:10 · T. Aamodt (Ehemann von L.A.) telefonisch: Was zahlt der Sender dem Ehepartner, wenn eine Mitarbeiterin im Dienst stirbt?}}'),
      L('{{f-lr-benefit|Told him: three years’ salary, to the spouse}}. He said thank you and rang off. Odd.', '{{f-lr-benefit|Söyledim: üç yıllık maaş, eşe}}. Teşekkür edip kapattı. Tuhaf.', '{{f-lr-benefit|Auskunft: drei Jahresgehälter, an den Ehepartner}}. Er hat sich bedankt und aufgelegt. Seltsam.'),
    ],
  },

  // ── what people hand over
  {
    id: 'ev-lr-ent', code: 'K-24', name: L('Throat doctor’s note, Lise Aamodt', 'Kulak burun boğaz hekiminin notu, Lise Aamodt', 'Attest der HNO-Ärztin, Lise Aamodt'), kind: 'document', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Lise Aamodt’s handbag, shown in interview', 'Lise Aamodt’un çantası, görüşmede gösterildi', 'Lise Aamodts Handtasche, im Verhör vorgelegt'), relatedPeople: ['lise'],
    description: L('A doctor’s note for her employer, folded small.', 'İşvereni için yazılmış, küçük katlanmış bir hekim notu.', 'Ein Attest für den Arbeitgeber, klein gefaltet.'),
    body: [
      L('Dr S. Rud, ear, nose and throat · Tuesday 20 October', 'Dr. S. Rud, kulak burun boğaz · 20 Ekim Salı', 'Dr. S. Rud, Hals-Nasen-Ohren · Dienstag, 20. Oktober'),
      L('{{f-lr-laryngitis|Seen 15:40. Acute laryngitis. Complete voice rest for three days}}.', '{{f-lr-laryngitis|Muayene 15:40. Akut larenjit. Üç gün tam ses istirahati}}.', '{{f-lr-laryngitis|Untersucht 15:40. Akute Kehlkopfentzündung. Drei Tage absolute Stimmruhe}}.'),
      L('{{f-lr-whisper|Patient says she will do her show tonight “if I have to whisper it”. Advised against}}.', '{{f-lr-whisper|Hasta bu gece programını “fısıldayarak da olsa” yapacağını söylüyor. Yapmaması önerildi}}.', '{{f-lr-whisper|Patientin sagt, sie mache ihre Sendung heute Abend, „und wenn ich sie flüstern muss“. Abgeraten}}.'),
    ],
  },
  {
    // the night fork's long option: dawn on Bakkevei, Thursday, bin day
    id: 'ev-lr-bag', code: 'K-25', name: L('Bin day on Bakkevei', 'Bakkevei’de çöp günü', 'Mülltag in der Bakkevei'), kind: 'testimony', role: 'supporting', reliability: 'unverified',
    foundAt: L('Bakkevei, Thursday 06:30', 'Bakkevei, perşembe 06:30', 'Bakkevei, Donnerstag 06:30'), relatedPeople: ['torbjorn'],
    description: L('What you saw from an unmarked car at the bottom of the hill, and what the bin men gave you.', 'Yokuşun dibindeki plakasız bir arabadan gördüklerin ve çöpçülerin sana verdikleri.', 'Was Sie aus einem Zivilwagen unten am Hang sahen und was Ihnen die Müllmänner gaben.'),
    body: [
      L('06:30. Rain. The kitchen light comes on at number 7; one figure at the window, a man.', '06:30. Yağmur. 7 numaranın mutfak ışığı yanıyor; pencerede tek bir kişi, bir erkek.', '06:30. Regen. In Nummer 7 geht das Küchenlicht an; eine Gestalt am Fenster, ein Mann.'),
      L('{{f-lr-mortar|06:50 the bin lorry stops. Torbjørn Aamodt comes out in his work jacket and hands a knotted carrier bag straight up to the crew. You stop the lorry at the corner. In the bag: a stone mortar and pestle, dusted blue, and a pair of rubber gloves}}.', '{{f-lr-mortar|06:50 çöp kamyonu duruyor. Torbjørn Aamodt iş ceketiyle çıkıp ağzı düğümlü bir naylon torbayı doğrudan ekibe uzatıyor. Kamyonu köşede durduruyorsun. Torbanın içinde: mavi tozlu taş bir havanla tokmağı ve bir çift lastik eldiven}}.', '{{f-lr-mortar|06:50 hält der Müllwagen. Torbjørn Aamodt kommt in seiner Arbeitsjacke heraus und reicht der Besatzung eine zugeknotete Plastiktüte direkt hoch. Sie halten den Wagen an der Ecke an. In der Tüte: ein steinerner Mörser mit Stößel, blau bestäubt, und ein Paar Gummihandschuhe}}.'),
      L('He goes back in without looking down the hill.', 'Yokuşun aşağısına bakmadan içeri döner.', 'Er geht wieder hinein, ohne den Hang hinunterzusehen.'),
    ],
  },
];

export const analyses: CaseDefinition['analyses'] = [
  {
    id: 'a-lr-tape', evidenceId: 'ev-lr-reel', discipline: 'records', name: L('The off-air reel (transcript)', 'Yayın kaydı (döküm)', 'Das Mitschnittband (Abschrift)'),
    result: [L('The records unit plays the night back at speed and types out every word that went out.', 'Kayıt birimi geceyi hızlı oynatıyor ve yayına çıkan her kelimeyi daktiloya döküyor.', 'Das Archiv spielt die Nacht im Schnelllauf ab und tippt jedes gesendete Wort ab.')],
    conclusion: L('The whole show, word for word.', 'Bütün program, kelimesi kelimesine.', 'Die ganze Sendung, Wort für Wort.'),
    reveals: ['ev-lr-tapelog'],
    v2: { minutes: 120 },
  },
  {
    id: 'a-lr-flask', evidenceId: 'ev-lr-flask', discipline: 'toxicology', name: L('The flask (toxicology)', 'Termos (toksikoloji)', 'Die Thermoskanne (Toxikologie)'),
    lockedReason: L('Bergen runs toxicology only when the death is not a natural one.', 'Bergen, toksikolojiyi ancak ölüm doğal değilse yapıyor.', 'Bergen untersucht nur, wenn der Tod kein natürlicher ist.'),
    result: [L('The liquid and the sediment tested separately, layer by layer.', 'Sıvı ve tortu ayrı ayrı, kat kat incelendi.', 'Flüssigkeit und Bodensatz getrennt untersucht, Schicht für Schicht.')],
    conclusion: L('What was in the flask, and where in it.', 'Termosta ne olduğu ve nerede olduğu.', 'Was in der Thermoskanne war und wo darin.'),
    reveals: ['ev-lr-flaskreport'],
    v2: { minutes: 360, locked: true },
  },
  {
    id: 'a-lr-autopsy', evidenceId: 'ev-lr-doctor', discipline: 'autopsy', name: L('Full post-mortem', 'Tam otopsi', 'Vollständige Obduktion'),
    lockedReason: L('The coroner orders a full post-mortem only for a suspicious death.', 'Adli tıp tam otopsiyi yalnızca şüpheli bir ölümde ister.', 'Eine vollständige Obduktion wird nur bei einem verdächtigen Tod angeordnet.'),
    result: [L('The full examination, done on Wednesday afternoon.', 'Çarşamba öğleden sonra yapılan tam inceleme.', 'Die vollständige Untersuchung, am Mittwochnachmittag durchgeführt.')],
    conclusion: L('What stopped his heart, and when it went in.', 'Kalbini neyin durdurduğu ve ne zaman alındığı.', 'Was sein Herz anhielt und wann es in ihn gelangte.'),
    reveals: ['ev-lr-autopsy'],
    v2: { minutes: 240, locked: true },
  },
  {
    id: 'a-lr-jar', evidenceId: 'ev-lr-jar', discipline: 'toxicology', name: L('The honey jar (toxicology)', 'Bal kavanozu (toksikoloji)', 'Das Honigglas (Toxikologie)'),
    lockedReason: L('Bergen tests a kitchen jar only when you can say why it matters.', 'Bergen bir mutfak kavanozunu ancak neden önemli olduğunu söyleyebildiğinde inceliyor.', 'Bergen untersucht ein Küchenglas nur, wenn Sie sagen können, warum es zählt.'),
    result: [L('Samples from the top, the middle and the bottom of the jar.', 'Kavanozun üstünden, ortasından ve dibinden örnekler.', 'Proben von oben, aus der Mitte und vom Boden des Glases.')],
    conclusion: L('The honey, top to bottom.', 'Bal, yukarıdan aşağıya.', 'Der Honig, von oben bis unten.'),
    v2: { minutes: 240, locked: true, facts: ['f-lr-jar-dosed'] },
  },
  {
    id: 'a-lr-prints', evidenceId: 'ev-lr-flask', discipline: 'fingerprints', name: L('The flask (prints)', 'Termos (parmak izi)', 'Die Thermoskanne (Fingerabdrücke)'),
    result: [L('The flask, the lid and the cup dusted; compared with the staff’s elimination prints.', 'Termos, kapak ve fincan tozlandı; personelden alınan karşılaştırma izleriyle kıyaslandı.', 'Thermoskanne, Deckel und Tasse eingestäubt; abgeglichen mit den Vergleichsabdrücken der Belegschaft.')],
    conclusion: L('Who has held the flask.', 'Termosu kimlerin tuttuğu.', 'Wer die Thermoskanne in der Hand hatte.'),
    v2: { minutes: 180, facts: ['f-lr-flask-prints'] },
  },
  {
    id: 'a-lr-pharmacy', evidenceId: 'ev-lr-flaskreport', discipline: 'records', name: L('Blue digoxin (the chemist’s records)', 'Mavi digoksin (eczane kayıtları)', 'Blaues Digoxin (Apothekenunterlagen)'),
    lockedReason: L('The chemist opens its records only when the prosecutor can say what is being looked for.', 'Eczane kayıtlarını ancak savcılık neyin arandığını söyleyebilirse açıyor.', 'Die Apotheke öffnet ihre Unterlagen nur, wenn die Staatsanwältin sagen kann, wonach gesucht wird.'),
    result: [L('Every blue 62.5-microgram digoxin prescription dispensed in Hallstedt this year.', 'Bu yıl Hallstedt’te verilen bütün mavi, 62,5 mikrogramlık digoksin reçeteleri.', 'Jedes Rezept über blaues Digoxin 62,5 Mikrogramm, das dieses Jahr in Hallstedt ausgegeben wurde.')],
    conclusion: L('Whose blue tablets were in the town.', 'Şehirdeki mavi hapların kime ait olduğu.', 'Wessen blaue Tabletten in der Stadt waren.'),
    reveals: ['ev-lr-pharmacy'],
    v2: { minutes: 180, locked: true },
  },
  {
    id: 'a-lr-hr', evidenceId: 'ev-lr-memo', discipline: 'records', name: L('Lise Aamodt’s personnel file', 'Lise Aamodt’un personel dosyası', 'Lise Aamodts Personalakte'),
    lockedReason: L('The station opens a presenter’s personnel file only under a warrant.', 'İstasyon bir sunucunun personel dosyasını ancak arama kararıyla açıyor.', 'Der Sender öffnet die Personalakte einer Moderatorin nur mit Beschluss.'),
    result: [L('The personnel office goes through Lise Aamodt’s file page by page.', 'Personel bürosu Lise Aamodt’un dosyasını sayfa sayfa inceliyor.', 'Die Personalabteilung geht Lise Aamodts Akte Seite für Seite durch.')],
    conclusion: L('What the station was asked about her.', 'İstasyona onunla ilgili ne sorulduğu.', 'Was man den Sender über sie gefragt hat.'),
    reveals: ['ev-lr-hrnote'],
    v2: { minutes: 120, locked: true },
  },
];

export const statements: CaseDefinition['statements'] = [
  { id: 's-lr-oda-found', speakerId: 'oda', lane: 'oda', time: '00:25', truthful: true, text: L('Oda: found Peder on the floor of Studio 2 at 00:25.', 'Oda: Peder’i 00:25’te 2 numaralı stüdyonun zemininde buldu.', 'Oda: fand Peder um 00:25 auf dem Boden von Studio 2.') },
  { id: 's-lr-oda-desk', speakerId: 'oda', lane: 'oda', time: '00:21', truthful: false, text: L('Oda: never left the desk during the show; watched him through the glass.', 'Oda: yayın boyunca masadan hiç kalkmadı; onu camın ardından izledi.', 'Oda: nie vom Pult weg während der Sendung; hatte ihn durch die Scheibe im Blick.') },
  { id: 's-lr-oda-stairs', speakerId: 'oda', lane: 'oda', time: '00:09', truthful: true, text: L('Oda: taped the talkback and went to the fire stairs from 00:09 to 00:24.', 'Oda: konuşma düğmesini bantlayıp 00:09’dan 00:24’e kadar yangın merdivenine çıktı.', 'Oda: klebte die Sprechtaste fest und war von 00:09 bis 00:24 auf der Feuertreppe.') },

  { id: 's-lr-lise-left', speakerId: 'lise', lane: 'lise', time: '22:15', truthful: false, text: L('Lise: left her flask in Studio 2 by mistake, in the upset.', 'Lise: telaşla termosunu 2 numaralı stüdyoda unuttu.', 'Lise: ließ ihre Thermoskanne in der Aufregung versehentlich in Studio 2 stehen.') },
  { id: 's-lr-lise-gave', speakerId: 'lise', lane: 'lise', time: '22:15', truthful: true, text: L('Lise: gave Peder her flask at 22:15, made at home at 17:30.', 'Lise: evde 17:30’da hazırladığı termosu 22:15’te Peder’e verdi.', 'Lise: gab Peder um 22:15 ihre Thermoskanne, zu Hause um 17:30 gemacht.') },
  { id: 's-lr-lise-memo', speakerId: 'lise', lane: 'lise', truthful: false, text: L('Lise: did not know about the November schedule until Tuesday night.', 'Lise: kasım yayın akışından salı gecesine kadar habersizdi.', 'Lise: wusste bis Dienstagnacht nichts vom Novemberplan.') },
  { id: 's-lr-lise-knew', speakerId: 'lise', lane: 'lise', time: '21:30', truthful: true, text: L('Lise: saw the memo on 14 October; told Peder “over my dead body” at 21:30.', 'Lise: notu 14 Ekim’de gördü; 21:30’da Peder’e “cesedimi çiğnemeden olmaz” dedi.', 'Lise: sah das Rundschreiben am 14. Oktober; sagte Peder um 21:30 „nur über meine Leiche“.') },

  { id: 's-lr-kris-never', speakerId: 'kristoffer', lane: 'kristoffer', time: '23:48', truthful: false, text: L('Kristoffer: never went into Studio 2 on Tuesday night.', 'Kristoffer: salı gecesi 2 numaralı stüdyoya hiç girmedi.', 'Kristoffer: war in der Dienstagnacht nie in Studio 2.') },
  { id: 's-lr-kris-went', speakerId: 'kristoffer', lane: 'kristoffer', time: '23:48', truthful: true, text: L('Kristoffer: went in at 23:48 about money; Peder was sick and sent him away.', 'Kristoffer: 23:48’de para için içeri girdi; Peder hastaydı ve onu gönderdi.', 'Kristoffer: ging um 23:48 wegen Geld hinein; Peder war übel, er schickte ihn weg.') },
  { id: 's-lr-kris-newsroom', speakerId: 'kristoffer', lane: 'kristoffer', time: '00:10', truthful: false, text: L('Kristoffer: after the midnight news, was at his desk writing the morning bulletin.', 'Kristoffer: gece yarısı haberlerinden sonra masasında sabah bültenini yazıyordu.', 'Kristoffer: saß nach den Nachrichten um Mitternacht am Schreibtisch und schrieb die Frühnachrichten.') },
  { id: 's-lr-kris-stairs', speakerId: 'kristoffer', lane: 'kristoffer', time: '00:10', truthful: true, text: L('Kristoffer: joined Oda on the fire stairs after the news, until 00:24.', 'Kristoffer: haberlerden sonra yangın merdiveninde Oda’nın yanına çıktı, 00:24’e kadar.', 'Kristoffer: ging nach den Nachrichten zu Oda auf die Feuertreppe, bis 00:24.') },
  { id: 's-lr-kris-nodebt', speakerId: 'kristoffer', lane: 'kristoffer', truthful: false, text: L('Kristoffer: owes nobody anything; got on well with Peder.', 'Kristoffer: kimseye borcu yok; Peder’le arası iyiydi.', 'Kristoffer: schuldet niemandem etwas; kam gut mit Peder aus.') },
  { id: 's-lr-kris-debt', speakerId: 'kristoffer', lane: 'kristoffer', truthful: true, text: L('Kristoffer: owes Peder thirty thousand kroner from the trotting track.', 'Kristoffer: koşu pistinden Peder’e otuz bin kron borçlu.', 'Kristoffer: schuldet Peder dreißigtausend Kronen von der Trabrennbahn.') },

  { id: 's-lr-tor-lodge', speakerId: 'torbjorn', lane: 'torbjorn', time: '22:45', truthful: false, text: L('Torbjørn: waited at the lodge for his wife and never went upstairs.', 'Torbjørn: karısını kulübede bekledi, yukarı hiç çıkmadı.', 'Torbjørn: wartete in der Loge auf seine Frau und ging nie nach oben.') },
  { id: 's-lr-tor-asked', speakerId: 'torbjorn', lane: 'torbjorn', time: '22:52', truthful: false, text: L('Torbjørn: Lise sent him upstairs to fetch her flask.', 'Torbjørn: Lise onu termosunu almaya yukarı gönderdi.', 'Torbjørn: Lise schickte ihn hoch, um ihre Thermoskanne zu holen.') },
  { id: 's-lr-tor-never-bought', speakerId: 'torbjorn', lane: 'torbjorn', truthful: false, text: L('Torbjørn: never buys honey; Lise buys her own.', 'Torbjørn: hiç bal almaz; Lise kendi balını kendi alır.', 'Torbjørn: kauft nie Honig; Lise kauft ihren selbst.') },
  { id: 's-lr-tor-anyone', speakerId: 'torbjorn', lane: 'torbjorn', truthful: false, text: L('Torbjørn: the new jar was a kindness; anyone at the station could have got at the flask.', 'Torbjørn: yeni kavanoz bir incelikti; istasyonda termosa herkes ulaşabilirdi.', 'Torbjørn: das neue Glas war eine Gefälligkeit; an die Thermoskanne kam jeder im Sender heran.') },
  { id: 's-lr-tor-returned', speakerId: 'torbjorn', lane: 'torbjorn', truthful: false, text: L('Torbjørn: took his mother’s tablets back to the chemist after she died.', 'Torbjørn: annesi ölünce haplarını eczaneye geri götürdü.', 'Torbjørn: brachte die Tabletten seiner Mutter nach ihrem Tod in die Apotheke zurück.') },
  { id: 's-lr-tor-happy', speakerId: 'torbjorn', lane: 'torbjorn', truthful: false, text: L('Torbjørn: his marriage is a good one; twenty-two years.', 'Torbjørn: evliliği iyi; yirmi iki yıl.', 'Torbjørn: seine Ehe ist gut; zweiundzwanzig Jahre.') },
  { id: 's-lr-tor-confession', speakerId: 'torbjorn', lane: 'torbjorn', time: '13:40', truthful: true, text: L('Torbjørn: bought the honey, ground his mother’s tablets into it for Lise, and let Peder drink it.', 'Torbjørn: balı aldı, annesinin haplarını Lise için içine ezdi ve Peder’in onu içmesine göz yumdu.', 'Torbjørn: kaufte den Honig, rieb die Tabletten seiner Mutter für Lise hinein und ließ Peder davon trinken.') },
];

export const contradictions: CaseDefinition['contradictions'] = [
  { id: 'c-lr-oda', statementId: 's-lr-oda-desk', evidenceId: 'ev-lr-incident', summary: L('Oda says she never left the desk. Four minutes of silence went out before anyone found him.', 'Oda masadan hiç kalkmadığını söylüyor. Biri onu bulana kadar dört dakika sessizlik yayına çıktı.', 'Oda sagt, sie war nie vom Pult weg. Vier Minuten Stille gingen raus, bevor ihn jemand fand.') },
  { id: 'c-lr-kris', statementId: 's-lr-kris-never', evidenceId: 'ev-lr-oda1', summary: L('Kristoffer says he never went into Studio 2. The technician watched him go in at ten to twelve.', 'Kristoffer 2 numaralı stüdyoya hiç girmediğini söylüyor. Teknisyen onun on ikiye on kala içeri girdiğini gördü.', 'Kristoffer sagt, er war nie in Studio 2. Die Technikerin sah ihn um zehn vor zwölf hineingehen.') },
  { id: 'c-lr-lise', statementId: 's-lr-lise-left', evidenceId: 'ev-lr-tapelog', summary: L('Lise says she left her flask by mistake. On air Peder thanked her for lending it.', 'Lise termosunu unuttuğunu söylüyor. Peder yayında onu ödünç verdiği için ona teşekkür etti.', 'Lise sagt, sie habe ihre Thermoskanne vergessen. Auf Sendung dankte Peder ihr fürs Leihen.') },
  { id: 'c-lr-memo', statementId: 's-lr-lise-memo', evidenceId: 'ev-lr-memo', summary: L('Lise says she didn’t know about November. Her copy of the memo is initialled “seen” a week ago.', 'Lise kasımdan habersiz olduğunu söylüyor. Notun ona ait kopyasında bir hafta önce atılmış “görüldü” parafı var.', 'Lise sagt, sie wusste nichts vom November. Ihr Exemplar des Rundschreibens ist vor einer Woche mit „gesehen“ abgezeichnet.') },
  { id: 'c-lr-tor-lodge', statementId: 's-lr-tor-lodge', evidenceId: 'ev-lr-tapelog', summary: L('Torbjørn says he never went upstairs. On air Peder said he had just been at the door asking for the flask.', 'Torbjørn yukarı hiç çıkmadığını söylüyor. Peder yayında onun az önce kapıda termosu istediğini söyledi.', 'Torbjørn sagt, er war nie oben. Auf Sendung sagte Peder, er sei eben an der Tür gewesen und habe die Thermoskanne verlangt.') },
  { id: 'c-lr-tor-honey', statementId: 's-lr-tor-never-bought', evidenceId: 'ev-lr-receipt', summary: L('Torbjørn says he never buys honey. His card paid for a jar on Tuesday at 13:40.', 'Torbjørn hiç bal almadığını söylüyor. Salı 13:40’ta bir kavanozun parasını onun kartı ödedi.', 'Torbjørn sagt, er kaufe nie Honig. Seine Karte zahlte am Dienstag um 13:40 Uhr ein Glas.') },
  { id: 'c-lr-tor-pills', statementId: 's-lr-tor-returned', evidenceId: 'ev-lr-pharmacy', summary: L('Torbjørn says he took his mother’s tablets back. The chemist never got them.', 'Torbjørn annesinin haplarını geri götürdüğünü söylüyor. Eczaneye hiç ulaşmamış.', 'Torbjørn sagt, er habe die Tabletten seiner Mutter zurückgebracht. Die Apotheke hat sie nie bekommen.') },
];

export const accusation: CaseDefinition['accusation'] = {
  motives: [
    { id: 'm-lr-house', text: L('To be rid of a wife who wanted a divorce: her house, and three years of her salary', 'Boşanmak isteyen bir karıdan kurtulmak: onun evi ve üç yıllık maaşı', 'Eine Frau loswerden, die die Scheidung wollte: ihr Haus und drei ihrer Jahresgehälter') },
    { id: 'm-lr-show', text: L('To keep Night Requests from the man who was taking it', 'Gece İstekleri’ni onu elinden alan adama bırakmamak', 'Die Nachtwünsche vor dem Mann retten, der sie übernahm') },
    { id: 'm-lr-debt', text: L('To be rid of a thirty-thousand-kroner debt', 'Otuz bin kronluk bir borçtan kurtulmak', 'Dreißigtausend Kronen Schulden loswerden') },
    { id: 'm-lr-warning', text: L('Revenge for a final warning', 'Bir son uyarının intikamı', 'Rache für eine letzte Abmahnung') },
  ],
  methods: [
    { id: 'x-lr-honey', text: L('Heart tablets ground into the honey at home, meant for Lise; it reached Peder in her flask', 'Evde bala ezilen kalp hapları, Lise içindi; onun termosuyla Peder’e ulaştı', 'Herztabletten, zu Hause in den Honig gerieben, gedacht für Lise; in ihrer Thermoskanne kamen sie zu Peder') },
    { id: 'x-lr-studio', text: L('A powder tipped into the flask in Studio 2 during the show', 'Yayın sırasında 2 numaralı stüdyoda termosa dökülen bir toz', 'Ein Pulver, während der Sendung in Studio 2 in die Thermoskanne gekippt') },
    { id: 'x-lr-heart', text: L('His own tablets, doubled up in his pill box', 'Kendi hapları, ilaç kutusunda çift doz', 'Seine eigenen Tabletten, doppelt in seiner Tablettendose') },
  ],
  windows: [
    { id: 'w-lr-tue', text: L('Tuesday 13:40 – 17:30, at Bakkevei 7', 'Salı 13:40 – 17:30, Bakkevei 7’de', 'Dienstag 13:40 – 17:30, in Bakkevei 7') },
    { id: 'w-lr-show', text: L('Tuesday 23:44 – 23:50, in Studio 2', 'Salı 23:44 – 23:50, 2 numaralı stüdyoda', 'Dienstag 23:44 – 23:50, in Studio 2') },
    { id: 'w-lr-2215', text: L('Tuesday 22:15 – 22:52, in Studio 2', 'Salı 22:15 – 22:52, 2 numaralı stüdyoda', 'Dienstag 22:15 – 22:52, in Studio 2') },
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
    text: L('Start with the man, not the room. What does his own leaflet warn about, and what was there in his pill box and his basket?', 'Odadan değil, adamdan başla. Kendi prospektüsü neye karşı uyarıyor; ilaç kutusunda ve sepetinde ne vardı?', 'Fangen Sie beim Mann an, nicht beim Raum. Wovor warnt sein eigener Beipackzettel, und was lag in seiner Tablettendose und in seinem Korb?'),
  },
  {
    id: 'lr-h2', requires: { deductions: ['d-lr-poisoned'] }, until: { deductions: ['d-lr-flask'] },
    text: L('Everything he swallowed that night came out of one flask. Whose is it, and how did it reach his microphone?', 'O gece yuttuğu her şey tek bir termostan çıktı. Kimin termosu ve onun mikrofonuna nasıl geldi?', 'Alles, was er in dieser Nacht geschluckt hat, kam aus einer Thermoskanne. Wem gehört sie, und wie kam sie an sein Mikrofon?'),
  },
  {
    id: 'lr-h3', requires: { deductions: ['d-lr-flask'] }, until: { deductions: ['d-lr-honey'] },
    text: L('The lab can tell you where in the flask the poison sat. Poured in last, or stirred in first?', 'Laboratuvar zehrin termosun neresinde durduğunu söyleyebilir. En son mu döküldü, en başta mı karıştırıldı?', 'Das Labor kann Ihnen sagen, wo in der Thermoskanne das Gift saß. Zuletzt hineingegossen oder zuerst eingerührt?'),
  },
  {
    id: 'lr-h4', requires: { deductions: ['d-lr-honey'] }, until: { deductions: ['d-lr-target'] },
    text: L('When was the flask filled, and when did anyone know Peder would be on air? Ask who eats that honey.', 'Termos ne zaman dolduruldu, Peder’in yayına çıkacağı ne zaman belli oldu? O baldan kimin yediğini sor.', 'Wann wurde die Thermoskanne gefüllt, und wann wusste irgendwer, dass Peder auf Sendung gehen würde? Fragen Sie, wer diesen Honig isst.'),
  },
  {
    id: 'lr-h5', requires: { deductions: ['d-lr-target'] }, until: { deductions: ['d-lr-blue'] },
    text: L('His tablets are yellow. The ones in the honey were blue. Who in that house had blue ones?', 'Onun hapları sarı. Baldakiler maviydi. O evde kimin mavi hapları vardı?', 'Seine Tabletten sind gelb. Die im Honig waren blau. Wer in diesem Haus hatte blaue?'),
  },
  {
    id: 'lr-h6',
    text: L('Everyone in the building had a reason to want Peder out of that chair. Ask who wanted the voice out of it.', 'Binadaki herkesin Peder’i o koltuktan kaldırmak için bir sebebi vardı. O sesi koltuktan kimin kaldırmak istediğini sor.', 'Jeder im Gebäude hatte einen Grund, Peder von diesem Stuhl wegzuwünschen. Fragen Sie, wer die Stimme davon weghaben wollte.'),
  },
];
