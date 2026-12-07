// SERVER-ONLY. Return to Sender — evidence (documents carry {{fact|phrase}} marks; {{?fact|phrase}} is an unmarked phrase
// that can still be tapped), lab work, recorded statements, contradictions, the v1 answer key and the night desk's hints.
//
// The case turns on a game played by post. Halvor answered every move from Gdańsk the day it came; his last card
// answers a move that is still sealed in an envelope on his mat, with the line his own notepad calls a blunder. So he
// never wrote it, and he died before he read Thursday's post. The card's postmark then says where it really started:
// at the post office counter, before the post office opened.
import type { CaseDefinition } from '../../engine/types.ts';
import { L } from '../text.ts';

export const evidence: CaseDefinition['evidence'] = [
  // ── held from the start
  {
    id: 'ev-rp-incident', code: 'R-01', name: L('First officer’s note', 'İlk gelen polisin notu', 'Notiz des ersten Beamten'), kind: 'document', role: 'supporting', reliability: 'reliable',
    foundAt: L('Station file', 'Emniyet dosyası', 'Akte der Wache'), relatedPeople: ['ingrid', 'p-halvor'],
    description: L('What the first officer found at number 14 and wrote down.', 'İlk gelen polisin 14 numarada bulduğu ve not ettiği şeyler.', 'Was der erste Beamte in Nummer 14 vorfand und notierte.'),
    body: [
      L('HALLSTEDT POLICE · first officer’s note · Friday 13 November, 08:40 · Reperbanen 14', 'HALLSTEDT EMNİYETİ · ilk gelen polisin notu · 13 Kasım Cuma, 08:40 · Reperbanen 14', 'POLIZEI HALLSTEDT · Notiz des ersten Beamten · Freitag, 13. November, 08:40 · Reperbanen 14'),
      L('Call 08:16. {{f-rp-found-0810|H. Tangen, 81, found on his study floor at 08:10 by his daughter, I. Tangen}}.', 'Çağrı 08:16. {{f-rp-found-0810|H. Tangen, 81, 08:10’da kızı I. Tangen tarafından çalışma odasının zemininde bulundu}}.', 'Anruf 08:16. {{f-rp-found-0810|H. Tangen, 81, um 08:10 von seiner Tochter I. Tangen auf dem Boden seines Arbeitszimmers gefunden}}.'),
      L('{{f-rp-lamp-on|Lamp on at the chess table. Stove cold.}} Front door locked; back door on the latch.', '{{f-rp-lamp-on|Satranç masasındaki lamba yanıyor. Soba soğuk.}} Ön kapı kilitli; arka kapı mandalda.', '{{f-rp-lamp-on|Lampe am Schachtisch an. Ofen kalt.}} Haustür abgeschlossen; Hintertür nur zugezogen.'),
      L('09:05 the postmaster, G. Fjell, rang: he has held back Mr Tangen’s card to Gdańsk for us, at the counter.', '09:05’te postane müdürü G. Fjell aradı: Tangen Bey’in Gdańsk’a yazdığı kartı bizim için ayırmış, gişede bekliyor.', '09:05 rief der Postmeister G. Fjell an: Er hat Herrn Tangens Karte nach Gdańsk für uns zurückgehalten, sie liegt am Schalter.'),
      L('— PC T. Haug', '— Polis Memuru T. Haug', '– POM T. Haug'),
    ],
  },
  {
    id: 'ev-rp-doctor', code: 'R-02', name: L('Duty doctor’s note', 'Nöbetçi hekimin notu', 'Notiz des Bereitschaftsarztes'), kind: 'document', role: 'supporting', reliability: 'reliable',
    foundAt: L('Reperbanen 14, 09:20', 'Reperbanen 14, 09:20', 'Reperbanen 14, 09:20'), relatedPeople: ['p-halvor'],
    description: L('The first look at him, on the study floor, before any post-mortem.', 'Otopsiden önce, çalışma odasının zemininde yapılan ilk inceleme.', 'Der erste Blick auf ihn, auf dem Boden des Arbeitszimmers, vor jeder Obduktion.'),
    body: [
      L('Duty doctor · H. Tangen · Friday 09:20 · his study', 'Nöbetçi hekim · H. Tangen · Cuma 09:20 · çalışma odası', 'Bereitschaftsarzt · H. Tangen · Freitag 09:20 · Arbeitszimmer'),
      L('{{f-rp-back-wound|A wound at the back of the head, lying against the top of the stove’s brass rail}}.', '{{f-rp-back-wound|Başın arkasında, sobanın pirinç korkuluğunun üst kenarına dayalı bir yara}}.', '{{f-rp-back-wound|Eine Wunde am Hinterkopf, auf der Oberkante der Messingstange des Ofens liegend}}.'),
      L('{{?f-rp-grip|On both upper arms, fresh bruises: four small ones outside, one inside}}. Old men bruise.', '{{?f-rp-grip|İki kolun üst kısmında taze morluklar: dışta dört küçük, içte bir tane}}. Yaşlı insan çabuk morarır.', '{{?f-rp-grip|An beiden Oberarmen frische Blutergüsse: außen vier kleine, innen einer}}. Alte Leute bekommen schnell blaue Flecken.'),
      L('{{f-rp-window|Room cold, stove out: dead between 10:00 and 22:00 on Thursday, I can’t say closer}}.', '{{f-rp-window|Oda soğuk, soba sönmüş: perşembe 10:00 ile 22:00 arası ölmüş, daha yakın bir şey diyemem}}.', '{{f-rp-window|Zimmer kalt, Ofen aus: tot zwischen 10:00 und 22:00 Uhr am Donnerstag, genauer kann ich es nicht sagen}}.'),
      L('A fall, at his age. Post-mortem only if you want one. — Dr K. Moe', 'Bu yaşta bir düşme. Otopsi ancak isterseniz. — Dr. K. Moe', 'Ein Sturz, in seinem Alter. Obduktion nur, wenn Sie eine wollen. – Dr. K. Moe'),
    ],
  },
  {
    id: 'ev-rp-bodil', code: 'R-03', name: L('Statement: Bodil Sand, number 9', 'İfade: Bodil Sand, 9 numara', 'Aussage: Bodil Sand, Nummer 9'), kind: 'testimony', role: 'misleading', reliability: 'questionable',
    foundAt: L('Taken at her kitchen table, Friday 09:40', 'Mutfak masasında alındı, cuma 09:40', 'Aufgenommen an ihrem Küchentisch, Freitag 09:40'), relatedPeople: ['p-bodil', 'sindre', 'p-halvor'],
    description: L('The neighbour across the lane, who sits at her window in the evenings.', 'Akşamları penceresinin önünde oturan, sokağın karşısındaki komşu.', 'Die Nachbarin von gegenüber, die abends an ihrem Fenster sitzt.'),
    body: [
      L('I sit at my window in the evenings. Halvor’s study is right across from me; I see his lamp.', 'Akşamları penceremin önünde otururum. Halvor’un çalışma odası tam karşımda; lambasını görürüm.', 'Abends sitze ich am Fenster. Halvors Arbeitszimmer liegt genau gegenüber; ich sehe seine Lampe.'),
      L(
        '{{f-rp-bodil-2140|At twenty to ten a young man went up his side path and let himself in at the back. The grandson, I think; he has a key}}.',
        '{{f-rp-bodil-2140|Ona yirmi kala genç bir adam yan patikadan yukarı çıktı, arka kapıdan anahtarıyla girdi. Torunu galiba; onda anahtar var}}.',
        '{{f-rp-bodil-2140|Um zwanzig vor zehn ging ein junger Mann seinen Seitenweg hinauf und schloss hinten auf. Der Enkel, glaube ich; der hat einen Schlüssel}}.',
      ),
      L('{{f-rp-bodil-2155|Ten minutes later he came out and went down to the corner, past the post box}}.', '{{f-rp-bodil-2155|On dakika sonra çıktı, posta kutusunun önünden geçip aşağıya, köşeye yürüdü}}.', '{{f-rp-bodil-2155|Zehn Minuten später kam er wieder heraus und ging hinunter zur Ecke, am Briefkasten vorbei}}.'),
      L('{{f-rp-bodil-2200|At ten I looked over again: the lamp on, and Halvor at his board, as always}}.', '{{f-rp-bodil-2200|Saat onda yine baktım: lamba yanıyordu, Halvor da her zamanki gibi tahtasının başındaydı}}.', '{{f-rp-bodil-2200|Um zehn habe ich wieder hinübergeschaut: Die Lampe brannte, und Halvor saß am Brett, wie immer}}.'),
      L('Gunnar from the post always stops at my gate for a word on Thursdays. Everybody here knows Gunnar.', 'Postaneden Gunnar perşembeleri hep kapımda durup iki laf eder. Burada Gunnar’ı tanımayan yoktur.', 'Gunnar von der Post hält donnerstags immer an meinem Tor für ein paar Worte. Hier kennt jeder Gunnar.'),
    ],
  },
  {
    id: 'ev-rp-ingrid1', code: 'R-04', name: L('Statement: Ingrid Tangen, daughter', 'İfade: Ingrid Tangen, kızı', 'Aussage: Ingrid Tangen, Tochter'), kind: 'testimony', role: 'misleading', reliability: 'questionable',
    foundAt: L('Taken in the kitchen at number 14, 08:55', '14 numaranın mutfağında alındı, 08:55', 'Aufgenommen in der Küche von Nummer 14, 08:55'), relatedPeople: ['ingrid', 'p-halvor'],
    description: L('The daughter who found him, a few minutes after.', 'Onu bulan kızı, birkaç dakika sonra.', 'Die Tochter, die ihn gefunden hat, ein paar Minuten danach.'),
    body: [
      L('{{f-rp-found-0810|I let myself in at ten past eight. He was on the floor by the stove}}.', '{{f-rp-found-0810|Sekizi on geçe kendi anahtarımla girdim. Sobanın dibinde, yerdeydi}}.', '{{f-rp-found-0810|Ich habe um zehn nach acht aufgeschlossen. Er lag auf dem Boden, beim Ofen}}.'),
      L(
        '{{?f-rp-ingrid-said|I rang him at eight last night, as I do every evening. He was tired. He said he’d post his card to Jerzy}}.',
        '{{?f-rp-ingrid-said|Dün akşam sekizde aradım, her akşam aradığım gibi. Yorgundu. Jerzy’ye kartını atacağını söyledi}}.',
        '{{?f-rp-ingrid-said|Ich habe ihn gestern Abend um acht angerufen, wie jeden Abend. Er war müde. Er sagte, er bringt noch seine Karte an Jerzy zum Kasten}}.',
      ),
      L('I should have come round. I didn’t come round.', 'Uğramam lazımdı. Uğramadım.', 'Ich hätte vorbeikommen sollen. Ich bin nicht vorbeigekommen.'),
    ],
  },

  // ── the study
  {
    id: 'ev-rp-fender', code: 'R-05', name: L('The stove rail', 'Soba korkuluğu', 'Die Ofenstange'), kind: 'physical', role: 'supporting', reliability: 'confirmed', locationId: 'loc-rp-study',
    foundAt: L('Round the stove in the study', 'Çalışma odasında, sobanın çevresi', 'Rund um den Ofen im Arbeitszimmer'), relatedPeople: ['p-halvor'],
    description: L('A knee-high brass rail on iron feet, round the front of the stove, for drying socks and keeping grandchildren back.', 'Sobanın önünü saran, demir ayaklar üstünde diz boyu pirinç bir korkuluk; çorap kurutmak ve torunları uzak tutmak için.', 'Eine kniehohe Messingstange auf eisernen Füßen vorn um den Ofen, zum Sockentrocknen und um die Enkel fernzuhalten.'),
  },
  {
    id: 'ev-rp-pad', code: 'R-06', name: L('Notepad by the board', 'Tahtanın yanındaki not defteri', 'Notizblock am Brett'), kind: 'document', role: 'decisive', reliability: 'confirmed', locationId: 'loc-rp-study',
    foundAt: L('The chess table', 'Satranç masası', 'Der Schachtisch'), relatedPeople: ['p-halvor'],
    description: L('A school exercise book of analysis, in green ink. The newest page is for Game 9.', 'Yeşil mürekkeple tutulmuş, analizlerle dolu bir okul defteri. En yeni sayfa 9. oyuna ait.', 'Ein Schulheft mit Analysen, in grüner Tinte. Die neueste Seite gehört zu Partie 9.'),
    body: [
      L('Game 9 · after 30. Qd3 · what will Jerzy do?', '9. oyun · 30. Vd3’ten sonra · Jerzy ne yapacak?', 'Partie 9 · nach 30. Dd3 · was wird Jerzy tun?'),
      L(
        '{{f-rp-pad-plan|If 30… Qd6: 31. Re1! — If 30… Nf4: 31. g3. NOT Re1?? (Nxe2+ and the rook goes)}}',
        '{{f-rp-pad-plan|30… Vd6 gelirse: 31. Ke1! — 30… Af4 gelirse: 31. g3. Ke1 DEĞİL?? (Axe2+ ve kale gider)}}',
        '{{f-rp-pad-plan|Auf 30… Dd6: 31. Te1! – Auf 30… Sf4: 31. g3. NICHT Te1?? (Sxe2+ und der Turm ist weg)}}',
      ),
      L('(The first line is underlined twice. Halvor expected the queen.)', '(İlk satırın altı iki kez çizilmiş. Halvor veziri bekliyordu.)', '(Die erste Zeile ist doppelt unterstrichen. Halvor rechnete mit der Dame.)'),
    ],
  },
  {
    id: 'ev-rp-gamebook', code: 'R-07', name: L('Game book: Game 9', 'Oyun defteri: 9. oyun', 'Partiebuch: Partie 9'), kind: 'document', role: 'supporting', reliability: 'confirmed', locationId: 'loc-rp-study',
    foundAt: L('Halvor’s desk', 'Halvor’un yazı masası', 'Halvors Schreibtisch'), relatedPeople: ['p-halvor', 'p-jerzy'],
    description: L('Every move of the game by post, with the day and minute each one came and the day each answer went.', 'Mektupla oynanan oyunun her hamlesi; her birinin geldiği gün ve dakika, her cevabın gittiği gün.', 'Jeder Zug der Fernpartie, mit Tag und Minute, an dem er ankam, und dem Tag, an dem die Antwort abging.'),
    body: [
      L('CORRESPONDENCE · Game 9 · H. Tangen (White) – J. Wolski (Black, Gdańsk) · begun 6 March 2025', 'MEKTUPLA SATRANÇ · 9. oyun · H. Tangen (Beyaz) – J. Wolski (Siyah, Gdańsk) · başlangıç 6 Mart 2025', 'FERNSCHACH · Partie 9 · H. Tangen (Weiß) – J. Wolski (Schwarz, Gdańsk) · begonnen 6. März 2025'),
      L('28… Rd8 · rec’d Thu 29.10 11:21 · 29. Nf3 sent 29.10', '28… Kd8 · alındı Per 29.10 11:21 · 29. Af3 gönderildi 29.10', '28… Td8 · erh. Do 29.10 11:21 · 29. Sf3 abg. 29.10'),
      L('29… Bc5 · rec’d Thu 5.11 11:18 · 30. Qd3 sent 5.11', '29… Fc5 · alındı Per 5.11 11:18 · 30. Vd3 gönderildi 5.11', '29… Lc5 · erh. Do 5.11 11:18 · 30. Dd3 abg. 5.11'),
      L('{{f-rp-thursdays|Every move from Gdańsk received on a Thursday, 11:16 to 11:24; every answer sent the same day}}', '{{f-rp-thursdays|Gdańsk’tan her hamle perşembe 11:16 ile 11:24 arasında alınmış; her cevap aynı gün gönderilmiş}}', '{{f-rp-thursdays|Jeder Zug aus Gdańsk an einem Donnerstag erhalten, 11:16 bis 11:24; jede Antwort am selben Tag abgesandt}}'),
      L('{{?f-rp-book-empty|30… ________ · rec’d ________ · 31. ________ sent ________}}', '{{?f-rp-book-empty|30… ________ · alındı ________ · 31. ________ gönderildi ________}}', '{{?f-rp-book-empty|30… ________ · erh. ________ · 31. ________ abg. ________}}'),
    ],
  },
  {
    id: 'ev-rp-carbon', code: 'R-08', name: L('Carbon copy: a letter to Oslo', 'Karbon kopya: Oslo’ya bir mektup', 'Durchschlag: ein Brief nach Oslo'), kind: 'document', role: 'supporting', reliability: 'confirmed', locationId: 'loc-rp-study',
    foundAt: L('Halvor’s locked desk drawer', 'Halvor’un kilitli çekmecesi', 'Halvors verschlossene Schreibtischschublade'), relatedPeople: ['p-halvor', 'p-bodil'],
    description: L('A faint blue carbon of a typed letter, one page, dated Wednesday.', 'Daktiloyla yazılmış bir mektubun soluk mavi karbon kopyası; tek sayfa, tarihi çarşamba.', 'Ein blasser blauer Durchschlag eines getippten Briefs, eine Seite, datiert auf Mittwoch.'),
    body: [
      L('To Posten Norge AS, Group Security, Oslo. Hallstedt, Wednesday 11 November.', 'Posten Norge AS, Güvenlik Birimi, Oslo’ya. Hallstedt, 11 Kasım Çarşamba.', 'An Posten Norge AS, Group Security, Oslo. Hallstedt, Mittwoch, 11. November.'),
      L(
        '{{f-rp-carbon|Since March three cards I sent with money in them have arrived empty, the last to my god-daughter Mia. I post everything at Reperbanen, and I believe they are opened there}}.',
        '{{f-rp-carbon|Marttan bu yana içine para koyduğum üç kart boş ulaştı; sonuncusu vaftiz kızım Mia’ya. Her şeyi Reperbanen’den gönderiyorum ve kartların orada açıldığına inanıyorum}}.',
        '{{f-rp-carbon|Seit März sind drei Karten, die ich mit Geld darin verschickt habe, leer angekommen, zuletzt an mein Patenkind Mia. Ich gebe alles am Reperbanen auf, und ich glaube, dass sie dort geöffnet werden}}.',
      ),
      L('I name no one. I have known everyone at that counter for forty years. — H. Tangen', 'Kimsenin adını vermiyorum. O gişedeki herkesi kırk yıldır tanırım. — H. Tangen', 'Ich nenne keinen Namen. Ich kenne jeden an diesem Schalter seit vierzig Jahren. – H. Tangen'),
    ],
  },

  // ── the hall and the kitchen
  {
    id: 'ev-rp-jletter', code: 'R-09', name: L('Jerzy’s letter, Thursday', 'Jerzy’nin mektubu, perşembe', 'Jerzys Brief, Donnerstag'), kind: 'document', role: 'decisive', reliability: 'confirmed', locationId: 'loc-rp-hall',
    foundAt: L('The hall mat, sealed', 'Holdeki paspas, kapalı', 'Die Fußmatte im Flur, verschlossen'), relatedPeople: ['p-jerzy', 'p-halvor'],
    description: L('Polish stamps, a Gdańsk postmark of Monday. Opened by you, with the first officer watching.', 'Polonya pulları, pazartesi tarihli bir Gdańsk damgası. İlk gelen polisin gözü önünde sen açtın.', 'Polnische Briefmarken, ein Poststempel aus Gdańsk vom Montag. Von Ihnen geöffnet, unter den Augen des ersten Beamten.'),
    body: [
      L('Gdańsk, Sunday 8 November. Dear Halvor,', 'Gdańsk, 8 Kasım Pazar. Sevgili Halvor,', 'Gdańsk, Sonntag, 8. November. Lieber Halvor,'),
      L('{{f-rp-nf4|30… Nf4}}. The knight goes for a walk, my friend. Mind your rook.', '{{f-rp-nf4|30… Af4}}. At biraz gezintiye çıkıyor dostum. Kalene dikkat et.', '{{f-rp-nf4|30… Sf4}}. Der Springer geht spazieren, mein Freund. Pass auf deinen Turm auf.'),
      L('My knee is better. Give my love to Ingrid. — Jerzy', 'Dizim daha iyi. Ingrid’e sevgilerimi ilet. — Jerzy', 'Meinem Knie geht es besser. Grüß Ingrid herzlich. – Jerzy'),
    ],
  },
  {
    id: 'ev-rp-handset', code: 'R-10', name: L('Halvor’s telephone', 'Halvor’un telefonu', 'Halvors Telefon'), kind: 'digital', role: 'supporting', reliability: 'confirmed', locationId: 'loc-rp-hall',
    foundAt: L('The hall table', 'Holdeki masa', 'Der Tisch im Flur'), relatedPeople: ['p-halvor'],
    description: L('A landline with a small screen. The phone company keeps the full list of calls.', 'Küçük ekranlı bir sabit hat. Bütün aramaların listesi telefon şirketinde.', 'Ein Festnetztelefon mit kleinem Display. Die vollständige Anrufliste hat die Telefongesellschaft.'),
  },
  {
    id: 'ev-rp-caddy', code: 'R-11', name: L('The tea caddy', 'Çay kutusu', 'Die Teedose'), kind: 'physical', role: 'misleading', reliability: 'confirmed', locationId: 'loc-rp-hall',
    foundAt: L('The kitchen shelf', 'Mutfak rafı', 'Das Küchenregal'), relatedPeople: [],
    description: L('A dented tin with a ship on the lid. Halvor kept his housekeeping money in it.', 'Kapağında gemi resmi olan, ezik bir teneke. Halvor ev harçlığını içinde tutardı.', 'Eine verbeulte Blechdose mit einem Schiff auf dem Deckel. Halvor bewahrte darin sein Haushaltsgeld auf.'),
  },

  // ── the post office
  {
    id: 'ev-rp-card', code: 'R-12', name: L('The card to Gdańsk', 'Gdańsk’a giden kart', 'Die Karte nach Gdańsk'), kind: 'document', role: 'decisive', reliability: 'questionable', locationId: 'loc-rp-post',
    foundAt: L('An envelope marked POLICE at the counter', 'Gişede üstüne POLİS yazılmış bir zarf', 'Ein Umschlag mit der Aufschrift POLIZEI am Schalter'), relatedPeople: ['p-halvor', 'p-jerzy', 'gunnar'],
    description: L('One of Halvor’s own postcards, the address and the stamp in his hand from before; the move and the dates in green ink.', 'Halvor’un kendi kartlarından biri; adresi ve pulu daha önce onun elinden çıkmış; hamle ve tarihler yeşil mürekkeple.', 'Eine von Halvors eigenen Postkarten, Adresse und Marke schon früher von seiner Hand; Zug und Daten in grüner Tinte.'),
    body: [
      L('To: J. Wolski, ul. Mariacka 12, Gdańsk, Poland', 'Alıcı: J. Wolski, ul. Mariacka 12, Gdańsk, Polonya', 'An: J. Wolski, ul. Mariacka 12, Gdańsk, Polen'),
      L('{{?f-rp-counter-stamp|Postmark, round: HALLSTEDT 3 · REPERBANEN · 13.11 · 07:52}}', '{{?f-rp-counter-stamp|Damga, yuvarlak: HALLSTEDT 3 · REPERBANEN · 13.11 · 07:52}}', '{{?f-rp-counter-stamp|Poststempel, rund: HALLSTEDT 3 · REPERBANEN · 13.11 · 07:52}}'),
      L('Game 9 · {{f-rp-card-dated|rec’d 12.11 · sent 12.11}}', '9. oyun · {{f-rp-card-dated|alındı 12.11 · gönderildi 12.11}}', 'Partie 9 · {{f-rp-card-dated|erh. 12.11 · abg. 12.11}}'),
      L('{{f-rp-card-re1|31. Re1}} — H.', '{{f-rp-card-re1|31. Ke1}} — H.', '{{f-rp-card-re1|31. Te1}} – H.'),
      L('Clipped to it: {{f-rp-gunnar-said|“Out of box R-14 at the 07:30 collection, Friday. Held back for the police. — G. Fjell, postmaster”}}', 'Üstüne iliştirilmiş: {{f-rp-gunnar-said|“Cuma 07:30 toplamasında R-14 kutusundan çıktı. Polis için ayrıldı. — G. Fjell, postane müdürü”}}', 'Daran geklemmt: {{f-rp-gunnar-said|„Aus Kasten R-14 bei der Leerung um 07:30, Freitag. Für die Polizei zurückgehalten. – G. Fjell, Postmeister“}}'),
    ],
  },
  {
    id: 'ev-rp-handheld', code: 'R-13', name: L('The round’s handheld', 'Dağıtımın el terminali', 'Der Handscanner der Runde'), kind: 'digital', role: 'supporting', reliability: 'confirmed', locationId: 'loc-rp-post',
    foundAt: L('Its cradle on the sorting table', 'Ayırma masasındaki yuvası', 'Seine Ladestation auf dem Sortiertisch'), relatedPeople: [],
    description: L('A grey scanner on a lanyard. It records every parcel, every signature and every box it opens; Posten keeps the data.', 'Boyun askılı gri bir okuyucu. Her paketi, her imzayı, açtığı her kutuyu kaydeder; veriyi Posten saklar.', 'Ein grauer Scanner an einem Umhängeband. Er erfasst jedes Paket, jede Unterschrift und jeden Kasten, den er öffnet; die Daten speichert Posten.'),
  },

  // ── the back room (search warrant)
  {
    id: 'ev-rp-complaint', code: 'R-14', name: L('Halvor’s letter to Oslo', 'Halvor’un Oslo’ya mektubu', 'Halvors Brief nach Oslo'), kind: 'document', role: 'decisive', reliability: 'confirmed', locationId: 'loc-rp-back',
    foundAt: L('The postmaster’s tray of undeliverables', 'Müdürün dağıtılamayan postalar tepsisi', 'Die Ablage des Postmeisters für Unzustellbares'), relatedPeople: ['p-halvor', 'gunnar'],
    description: L('A long white envelope, typed, with a stamp on it and no postmark. Opened by you, under the warrant.', 'Daktiloyla yazılmış uzun beyaz bir zarf; pulu var, damgası yok. Arama kararıyla sen açtın.', 'Ein langer weißer Umschlag, getippt, frankiert und ohne Poststempel. Von Ihnen geöffnet, mit Durchsuchungsbeschluss.'),
    body: [
      L('{{f-rp-letter-tray|Posten Norge AS, Group Security, Oslo · stamped · sealed · no postmark}}', '{{f-rp-letter-tray|Posten Norge AS, Güvenlik Birimi, Oslo · pullu · kapalı · damgasız}}', '{{f-rp-letter-tray|Posten Norge AS, Group Security, Oslo · frankiert · verschlossen · kein Poststempel}}'),
      L(
        'Inside, the top copy of the letter: {{f-rp-carbon|three cards with money arrived empty since March, the last to Mia; he posts everything at Reperbanen and believes they are opened there}}.',
        'İçinde mektubun asıl nüshası: {{f-rp-carbon|marttan bu yana içinde para olan üç kart boş ulaşmış, sonuncusu Mia’ya; her şeyi Reperbanen’den gönderiyor ve kartların orada açıldığına inanıyor}}.',
        'Darin das Original des Briefs: {{f-rp-carbon|seit März drei Karten mit Geld leer angekommen, zuletzt an Mia; er gibt alles am Reperbanen auf und glaubt, dass sie dort geöffnet werden}}.',
      ),
      L('“I name no one.”', '“Kimsenin adını vermiyorum.”', '„Ich nenne keinen Namen.“'),
    ],
  },
  {
    // granted when "Twenty minutes at number 14" is confirmed
    id: 'ev-rp-warrant', code: 'R-15', name: L('Search warrant: the post office back room', 'Arama kararı: postanenin arka odası', 'Durchsuchungsbeschluss: Hinterzimmer des Postamts'), kind: 'document', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Duty judge', 'Nöbetçi hâkim', 'Bereitschaftsrichter'), relatedPeople: ['gunnar'],
    description: L('Signed. The postmaster’s back room, his desk and his tray are open to you.', 'İmzalandı. Müdürün arka odası, masası ve tepsisi artık sana açık.', 'Unterschrieben. Das Hinterzimmer des Postmeisters, sein Schreibtisch und seine Ablage stehen Ihnen offen.'),
    body: [
      L('Granted: search of the back room of Reperbanen post office and the desk of the postmaster, G. Fjell.', 'Kabul edildi: Reperbanen postanesinin arka odasında ve postane müdürü G. Fjell’in masasında arama.', 'Angeordnet: Durchsuchung des Hinterzimmers im Postamt Reperbanen und des Schreibtischs des Postmeisters G. Fjell.'),
      L('— Duty judge, Hallstedt District Court', '— Nöbetçi hâkim, Hallstedt Asliye Ceza Mahkemesi', '– Bereitschaftsrichter, Amtsgericht Hallstedt'),
    ],
  },

  // ── from the lab
  {
    id: 'ev-rp-autopsy', code: 'R-16', name: L('Post-mortem report', 'Otopsi raporu', 'Obduktionsbericht'), kind: 'forensic', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Hallstedt mortuary', 'Hallstedt morgu', 'Rechtsmedizin Hallstedt'), relatedPeople: ['p-halvor'],
    description: L('The full examination, Friday afternoon.', 'Cuma öğleden sonra yapılan tam inceleme.', 'Die vollständige Untersuchung, Freitagnachmittag.'),
    body: [
      L('Post-mortem · H. Tangen · Friday 13 November', 'Otopsi · H. Tangen · 13 Kasım Cuma', 'Obduktion · H. Tangen · Freitag, 13. November'),
      L('{{f-rp-backwards|He went over backwards; the top edge of the brass rail made the wound}}.', '{{f-rp-backwards|Sırtüstü devrilmiş; yarayı pirinç korkuluğun üst kenarı açmış}}.', '{{f-rp-backwards|Er stürzte rückwärts; die Oberkante der Messingstange verursachte die Wunde}}.'),
      L('{{f-rp-grip-hands|The arm bruises are a grip: two hands, from in front, minutes before death}}.', '{{f-rp-grip-hands|Koldaki morluklar bir kavrama izi: iki el, karşıdan, ölümden birkaç dakika önce}}.', '{{f-rp-grip-hands|Die Blutergüsse an den Armen stammen von einem Griff: zwei Hände, von vorn, Minuten vor dem Tod}}.'),
      L('{{f-rp-stomach|Porridge in the stomach, eaten two to three hours before death. Nothing after it}}.', '{{f-rp-stomach|Midede yulaf lapası; ölümden iki üç saat önce yenmiş. Sonrasında hiçbir şey yok}}.', '{{f-rp-stomach|Haferbrei im Magen, zwei bis drei Stunden vor dem Tod gegessen. Danach nichts}}.'),
    ],
  },
  {
    id: 'ev-rp-phonelog', code: 'R-17', name: L('Phone company: Thursday’s calls', 'Telefon şirketi: perşembe aramaları', 'Telefongesellschaft: Anrufe vom Donnerstag'), kind: 'digital', role: 'decisive', reliability: 'confirmed',
    foundAt: L('Telenor, on the prosecutor’s request', 'Telenor, savcılığın talebiyle', 'Telenor, auf Antrag der Staatsanwaltschaft'), relatedPeople: ['p-halvor', 'ingrid'],
    description: L('Every call to and from Reperbanen 14 on Thursday 12 November.', '12 Kasım Perşembe günü Reperbanen 14’e gelen ve oradan yapılan bütün aramalar.', 'Jeder Anruf von und nach Reperbanen 14 am Donnerstag, dem 12. November.'),
    body: [
      L('TELENOR · line Reperbanen 14 · Thursday 12 November', 'TELENOR · Reperbanen 14 hattı · 12 Kasım Perşembe', 'TELENOR · Anschluss Reperbanen 14 · Donnerstag, 12. November'),
      L(
        '{{f-rp-call-1031|10:31 OUT → Hallstedt home care · 3 min · office note: “H. Tangen: helper not yet come”}}',
        '{{f-rp-call-1031|10:31 GİDEN → Hallstedt evde bakım · 3 dk · büro notu: “H. Tangen: yardımcı henüz gelmemiş”}}',
        '{{f-rp-call-1031|10:31 AUSGEHEND → Pflegedienst Hallstedt · 3 Min. · Büronotiz: „H. Tangen: Pflegerin noch nicht da“}}',
      ),
      L('{{f-rp-call-0sec|20:02 IN ← I. Tangen, mobile · rang out · 0 sec}}', '{{f-rp-call-0sec|20:02 GELEN ← I. Tangen, cep · çaldı, açılmadı · 0 sn}}', '{{f-rp-call-0sec|20:02 EINGEHEND ← I. Tangen, mobil · nicht angenommen · 0 Sek.}}'),
      L('No other calls.', 'Başka arama yok.', 'Keine weiteren Anrufe.'),
    ],
  },
  {
    id: 'ev-rp-jerzy', code: 'R-18', name: L('From Gdańsk: Halvor’s cards', 'Gdańsk’tan: Halvor’un kartları', 'Aus Gdańsk: Halvors Karten'), kind: 'photo', role: 'decisive', reliability: 'confirmed',
    foundAt: L('Photographed by the Gdańsk police for Jerzy Wolski', 'Gdańsk polisi Jerzy Wolski için fotoğrafladı', 'Von der Polizei in Gdańsk für Jerzy Wolski fotografiert'), relatedPeople: ['p-jerzy', 'p-halvor'],
    description: L('Sixty of Halvor’s cards from the shoebox in Jerzy’s flat, front and back, and a note in Jerzy’s careful English.', 'Jerzy’nin evindeki ayakkabı kutusundan Halvor’un altmış kartı, önlü arkalı; bir de Jerzy’nin özenli İngilizcesiyle bir not.', 'Sechzig von Halvors Karten aus dem Schuhkarton in Jerzys Wohnung, Vorder- und Rückseite, dazu eine Notiz in Jerzys sorgfältigem Englisch.'),
    body: [
      L('Gdańsk police · 60 postcards, H. Tangen to J. Wolski, 2020–2026, photographed both sides', 'Gdańsk polisi · H. Tangen’den J. Wolski’ye 60 kart, 2020–2026, iki yüzü fotoğraflandı', 'Polizei Gdańsk · 60 Postkarten, H. Tangen an J. Wolski, 2020–2026, beidseitig fotografiert'),
      L(
        '{{f-rp-jerzy-machine|Every one postmarked by machine, HALLSTEDT POSTSENTER, wavy lines — but one, 2 March 2020, counter stamp REPERBANEN: “Handed over the counter myself, on my birthday. — H.”}}',
        '{{f-rp-jerzy-machine|Hepsi makineyle damgalanmış, HALLSTEDT POSTSENTER, dalgalı çizgiler — yalnızca biri hariç: 2 Mart 2020, gişe damgası REPERBANEN: “Doğum günümde gişeye kendi elimle verdim. — H.”}}',
        '{{f-rp-jerzy-machine|Jede mit Maschinenstempel, HALLSTEDT POSTSENTER, Wellenlinien – bis auf eine, 2. März 2020, Tagesstempel REPERBANEN: „Selbst am Schalter abgegeben, an meinem Geburtstag. – H.“}}',
      ),
      L(
        'Jerzy: {{f-rp-jerzy-always|“Forty-one years, and every card answers the move I sent. Always my move. He never once answered a move I did not make.”}}',
        'Jerzy: {{f-rp-jerzy-always|“Kırk bir yıl, her kart benim gönderdiğim hamleye cevap verir. Hep benim hamleme. Yapmadığım bir hamleye bir kez bile cevap vermedi.”}}',
        'Jerzy: {{f-rp-jerzy-always|„Einundvierzig Jahre, und jede Karte antwortet auf den Zug, den ich geschickt habe. Immer auf meinen Zug. Nie hat er auf einen Zug geantwortet, den ich nicht gespielt habe.“}}',
      ),
    ],
  },
  {
    id: 'ev-rp-scanner', code: 'R-19', name: L('Posten: the round’s scans, Thursday', 'Posten: dağıtımın okumaları, perşembe', 'Posten: Scans der Runde, Donnerstag'), kind: 'digital', role: 'decisive', reliability: 'confirmed',
    foundAt: L('Posten Norge, on the prosecutor’s request', 'Posten Norge, savcılığın talebiyle', 'Posten Norge, auf Antrag der Staatsanwaltschaft'), relatedPeople: ['gunnar'],
    description: L('Every scan the Reperbanen handheld made on Thursday 12 November.', 'Reperbanen el terminalinin 12 Kasım Perşembe günü yaptığı bütün okumalar.', 'Jeder Scan des Handscanners vom Reperbanen am Donnerstag, dem 12. November.'),
    body: [
      L('POSTEN · handheld HL-3 · round Reperbanen · Thursday 12 November · user G. FJELL', 'POSTEN · el terminali HL-3 · Reperbanen dağıtımı · 12 Kasım Perşembe · kullanıcı G. FJELL', 'POSTEN · Handscanner HL-3 · Runde Reperbanen · Donnerstag, 12. November · Benutzer G. FJELL'),
      L('11:02 no. 2 letters · 11:05 no. 6 letters · {{f-rp-scan-1109|11:09 no. 10 parcel, signed}}', '11:02 2 no. mektup · 11:05 6 no. mektup · {{f-rp-scan-1109|11:09 10 no. paket, imzalı}}', '11:02 Nr. 2 Briefe · 11:05 Nr. 6 Briefe · {{f-rp-scan-1109|11:09 Nr. 10 Paket, quittiert}}'),
      L('{{f-rp-gap|Next scan: 11:34 no. 18 letters}}', '{{f-rp-gap|Sonraki okuma: 11:34 18 no. mektup}}', '{{f-rp-gap|Nächster Scan: 11:34 Nr. 18 Briefe}}'),
      L('{{f-rp-box-1141|11:41 BOX R-14 opened · scheduled 07:30 and 16:00}}', '{{f-rp-box-1141|11:41 R-14 KUTUSU açıldı · planlı saatler 07:30 ve 16:00}}', '{{f-rp-box-1141|11:41 KASTEN R-14 geöffnet · Leerung planmäßig 07:30 und 16:00}}'),
      L('16:02 BOX R-14 opened · 16:40 round closed', '16:02 R-14 KUTUSU açıldı · 16:40 dağıtım kapandı', '16:02 KASTEN R-14 geöffnet · 16:40 Runde abgeschlossen'),
    ],
  },

  // ── what people hand over
  {
    id: 'ev-rp-pawn', code: 'R-20', name: L('Pawn ticket, Sindre Tangen', 'Rehin fişi, Sindre Tangen', 'Pfandschein, Sindre Tangen'), kind: 'financial', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Sindre Tangen’s wallet, shown in interview', 'Sindre Tangen’in cüzdanı, görüşmede gösterildi', 'Sindre Tangens Brieftasche, im Verhör vorgelegt'), relatedPeople: ['sindre'],
    description: L('A pink ticket, and the shop’s camera times on the back in the owner’s biro.', 'Pembe bir fiş; arkasında dükkân sahibinin tükenmez kalemiyle yazdığı kamera saatleri.', 'Ein rosa Pfandschein, auf der Rückseite die Kamerazeiten des Ladens, mit Kuli vom Inhaber notiert.'),
    body: [
      L('HALLSTEDT PANT · Storgata 31 · ticket 4471 · Thursday 12 November', 'HALLSTEDT PANT · Storgata 31 · fiş 4471 · 12 Kasım Perşembe', 'HALLSTEDT PANT · Storgata 31 · Schein 4471 · Donnerstag, 12. November'),
      L('One laptop · 2 400 kroner · 90 days', 'Bir dizüstü bilgisayar · 2 400 kron · 90 gün', 'Ein Laptop · 2 400 Kronen · 90 Tage'),
      L('{{f-rp-pawn|On the back: “At my counter 10:50 to 11:31, camera 1. — O. Berg”}}', '{{f-rp-pawn|Arkasında: “10:50’den 11:31’e kadar tezgâhımda, 1 numaralı kamera. — O. Berg”}}', '{{f-rp-pawn|Auf der Rückseite: „An meinem Tresen 10:50 bis 11:31, Kamera 1. – O. Berg“}}'),
    ],
  },
  {
    id: 'ev-rp-ticket', code: 'R-21', name: L('Bus ticket, Derya Kaya', 'Otobüs bileti, Derya Kaya', 'Busfahrschein, Derya Kaya'), kind: 'digital', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Derya Kaya’s phone, shown in interview', 'Derya Kaya’nın telefonu, görüşmede gösterildi', 'Derya Kayas Handy, im Verhör vorgelegt'), relatedPeople: ['derya'],
    description: L('A ticket in the bus company’s app, with the stop and the minute it was scanned.', 'Otobüs şirketinin uygulamasında, okutulduğu durak ve dakikayla bir bilet.', 'Ein Fahrschein in der App der Busgesellschaft, mit Haltestelle und Minute des Scans.'),
    body: [
      L('HALLSTEDT TRAFIKK · single ticket · Thursday 12 November', 'HALLSTEDT TRAFIKK · tek biniş · 12 Kasım Perşembe', 'HALLSTEDT TRAFIKK · Einzelfahrschein · Donnerstag, 12. November'),
      L('{{f-rp-bus-1118|11:18 boarded line 3 · Reperbanen → Torget}}', '{{f-rp-bus-1118|11:18 biniş · 3 numaralı hat · Reperbanen → Torget}}', '{{f-rp-bus-1118|11:18 eingestiegen Linie 3 · Reperbanen → Torget}}'),
    ],
  },
  {
    id: 'ev-rp-appt', code: 'R-22', name: L('Hospital letter, Ingrid Tangen', 'Hastane mektubu, Ingrid Tangen', 'Klinikbrief, Ingrid Tangen'), kind: 'document', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Ingrid Tangen’s handbag, shown in interview', 'Ingrid Tangen’in çantası, görüşmede gösterildi', 'Ingrid Tangens Handtasche, im Verhör vorgelegt'), relatedPeople: ['ingrid'],
    description: L('An appointment letter, folded small, and a train ticket.', 'Küçük katlanmış bir randevu mektubu ve bir tren bileti.', 'Ein klein gefalteter Terminbrief und eine Zugfahrkarte.'),
    body: [
      L('SØRLANDET HOSPITAL, KRISTIANSAND · outpatients · Thursday 12 November, 09:30', 'SØRLANDET HASTANESİ, KRİSTİANSAND · poliklinik · 12 Kasım Perşembe, 09:30', 'SØRLANDET SYKEHUS, KRISTIANSAND · Ambulanz · Donnerstag, 12. November, 09:30'),
      L('{{f-rp-ingrid-krs|Seen 09:30, scan 11:00, results 16:15. Train 17:12 Kristiansand → Hallstedt}}', '{{f-rp-ingrid-krs|Muayene 09:30, tarama 11:00, sonuçlar 16:15. Tren 17:12 Kristiansand → Hallstedt}}', '{{f-rp-ingrid-krs|Aufnahme 09:30, Untersuchung 11:00, Befund 16:15. Zug 17:12 Kristiansand → Hallstedt}}'),
    ],
  },
  {
    // the night fork's long option: the Saturday round with the postmaster
    id: 'ev-rp-ride', code: 'R-23', name: L('The morning round, Saturday', 'Sabah dağıtımı, cumartesi', 'Die Morgenrunde, Samstag'), kind: 'testimony', role: 'supporting', reliability: 'reliable',
    foundAt: L('Reperbanen, Saturday 07:30', 'Reperbanen, cumartesi 07:30', 'Reperbanen, Samstag 07:30'), relatedPeople: ['gunnar', 'p-bodil'],
    description: L('What you saw and heard walking the lane beside the postmaster’s bike.', 'Postane müdürünün bisikletinin yanında sokakta yürürken gördüklerin ve duydukların.', 'Was Sie gesehen und gehört haben, als Sie neben dem Fahrrad des Postmeisters die Gasse entlanggingen.'),
    body: [
      L('07:30, the corner. He unlocks the red box with a key on his belt chain and empties it into a grey sack.', '07:30, köşe. Kırmızı kutuyu kemer zincirindeki bir anahtarla açıp gri bir çuvala boşaltıyor.', '07:30, die Ecke. Er schließt den roten Kasten mit einem Schlüssel an seiner Gürtelkette auf und leert ihn in einen grauen Sack.'),
      L('{{f-rp-box-key|“Only the office has a key to it, Detective. I do the box myself; always have.”}}', '{{f-rp-box-key|“Onun anahtarı yalnızca postanede var, Komiser. Kutuyu ben kendim boşaltırım; hep öyleydi.”}}', '{{f-rp-box-key|„Einen Schlüssel dafür hat nur das Amt. Den Kasten mache ich selbst; schon immer.“}}'),
      L(
        'At number 9 Bodil Sand is at her gate in a dressing gown. {{f-rp-bodil-nowave|“Thursday you went past me like I was a lamp post, Gunnar. First Thursday in years.”}}',
        '9 numarada Bodil Sand sabahlığıyla kapısında. {{f-rp-bodil-nowave|“Perşembe önümden sokak lambasıymışım gibi geçtin, Gunnar. Yıllardır ilk kez.”}}',
        'Bei Nummer 9 steht Bodil Sand im Morgenmantel an ihrem Tor. {{f-rp-bodil-nowave|„Am Donnerstag bist du an mir vorbei, als wär ich ein Laternenpfahl, Gunnar. Zum ersten Mal seit Jahren an einem Donnerstag.“}}',
      ),
      L('He laughs, squares the bundle in his hand on his knee, and rides on. He does not look at number 14.', 'Güler, elindeki mektup destesini dizinin üstünde hizalar ve bisikletle yoluna devam eder. 14 numaraya bakmaz.', 'Er lacht, stößt das Bündel in seiner Hand auf dem Knie gerade und fährt weiter. Nummer 14 sieht er nicht an.'),
    ],
  },
];

export const analyses: CaseDefinition['analyses'] = [
  {
    id: 'a-rp-autopsy', evidenceId: 'ev-rp-doctor', discipline: 'autopsy', name: L('Full post-mortem', 'Tam otopsi', 'Vollständige Obduktion'),
    lockedReason: L('The coroner orders a full post-mortem only for a suspicious death.', 'Adli tıp tam otopsiyi yalnızca şüpheli bir ölümde ister.', 'Die Rechtsmedizin ordnet eine vollständige Obduktion nur bei einem verdächtigen Tod an.'),
    result: [L('The full examination, done on Friday afternoon.', 'Cuma öğleden sonra yapılan tam inceleme.', 'Die vollständige Untersuchung, am Freitagnachmittag.')],
    conclusion: L('He was gripped by the arms and went over backwards.', 'Kollarından kavranmış ve sırtüstü devrilmiş.', 'Er wurde an den Armen gepackt und stürzte rückwärts.'),
    reveals: ['ev-rp-autopsy'],
    v2: { minutes: 240, locked: true },
  },
  {
    // "Before the post" makes the prosecutor ask the phone company for Thursday; the night fork's default starts it too
    id: 'a-rp-phone', evidenceId: 'ev-rp-handset', discipline: 'records', name: L('Thursday’s calls (phone company)', 'Perşembe aramaları (telefon şirketi)', 'Anrufe vom Donnerstag (Telefongesellschaft)'),
    lockedReason: L('The phone company releases a call list only on the prosecutor’s request.', 'Telefon şirketi arama listesini ancak savcılık isterse veriyor.', 'Die Telefongesellschaft gibt eine Anrufliste nur auf Antrag der Staatsanwaltschaft heraus.'),
    result: [L('Every call to and from number 14 on Thursday.', 'Perşembe günü 14 numaraya gelen ve oradan yapılan bütün aramalar.', 'Jeder Anruf von und nach Nummer 14 am Donnerstag.')],
    conclusion: L('Two calls on Thursday: one out in the morning, one in that nobody answered.', 'Perşembe iki arama: biri sabah giden, biri kimsenin açmadığı gelen.', 'Zwei Anrufe am Donnerstag: einer morgens hinaus, einer herein, den niemand annahm.'),
    reveals: ['ev-rp-phonelog'],
    v2: { minutes: 240, locked: true },
  },
  {
    id: 'a-rp-jerzy', evidenceId: 'ev-rp-card', discipline: 'records', name: L('Gdańsk: the cards Jerzy kept', 'Gdańsk: Jerzy’nin sakladığı kartlar', 'Gdańsk: die Karten, die Jerzy aufbewahrt hat'),
    lockedReason: L('Gdańsk will look only once you can say what is wrong with this card.', 'Gdańsk, ancak bu kartta neyin yanlış olduğunu söyleyebildiğinde bakacak.', 'Gdańsk sieht erst nach, wenn Sie sagen können, was an dieser Karte nicht stimmt.'),
    result: [L('The Gdańsk police photograph Jerzy Wolski’s shoebox of Halvor’s cards and take down a few words from him.', 'Gdańsk polisi Jerzy Wolski’nin Halvor kartlarıyla dolu ayakkabı kutusunu fotoğraflıyor ve ondan birkaç cümle alıyor.', 'Die Polizei in Gdańsk fotografiert Jerzy Wolskis Schuhkarton mit Halvors Karten und nimmt ein paar Sätze von ihm auf.')],
    conclusion: L('Sixty cards, and what Jerzy says about all of them.', 'Altmış kart ve Jerzy’nin hepsi hakkında söyledikleri.', 'Sechzig Karten und was Jerzy über alle sagt.'),
    reveals: ['ev-rp-jerzy'],
    v2: { minutes: 240, locked: true },
  },
  {
    id: 'a-rp-scanner', evidenceId: 'ev-rp-card', discipline: 'digital', name: L('The round’s scans (Posten)', 'Dağıtımın okumaları (Posten)', 'Scans der Runde (Posten)'),
    lockedReason: L('Posten hands over a round’s data only when the prosecutor names the office.', 'Posten bir dağıtımın verisini ancak savcılık postaneyi adıyla isterse veriyor.', 'Posten gibt die Daten einer Runde nur heraus, wenn die Staatsanwaltschaft das Amt benennt.'),
    result: [L('Every scan made on the Reperbanen round on Thursday.', 'Perşembe günü Reperbanen dağıtımında yapılan bütün okumalar.', 'Jeder Scan der Runde am Reperbanen am Donnerstag.')],
    conclusion: L('The round, minute by minute.', 'Dağıtım, dakika dakika.', 'Die Runde, Minute für Minute.'),
    reveals: ['ev-rp-scanner'],
    v2: { minutes: 120, locked: true },
  },
  {
    id: 'a-rp-prints', evidenceId: 'ev-rp-caddy', discipline: 'fingerprints', name: L('The tea caddy (prints)', 'Çay kutusu (parmak izi)', 'Die Teedose (Fingerabdrücke)'),
    result: [L('The lid and the sides dusted, compared with the family’s elimination prints taken on Friday.', 'Kapak ve yanlar tozlandı; cuma günü aileden alınan karşılaştırma izleriyle kıyaslandı.', 'Deckel und Seiten eingestäubt und mit den Vergleichsabdrücken der Familie vom Freitag abgeglichen.')],
    conclusion: L('Somebody opened it after Halvor did.', 'Halvor’dan sonra biri onu açmış.', 'Jemand hat sie nach Halvor geöffnet.'),
    v2: { minutes: 180, facts: ['f-rp-caddy-prints'] },
  },
  {
    id: 'a-rp-fender', evidenceId: 'ev-rp-fender', discipline: 'trace', name: L('The stove rail (trace)', 'Soba korkuluğu (iz)', 'Die Ofenstange (Spuren)'),
    result: [L('The rail’s top edge and its feet under the lens.', 'Korkuluğun üst kenarı ve ayakları büyüteç altında.', 'Oberkante und Füße der Stange unter der Lupe.')],
    conclusion: L('He struck it once, and did not slide along it.', 'Ona bir kez çarpmış ve üstünde kaymamış.', 'Er schlug einmal darauf auf und rutschte nicht daran entlang.'),
    v2: { minutes: 180, facts: ['f-rp-fender-trace'] },
  },
];

export const statements: CaseDefinition['statements'] = [
  { id: 's-rp-ingrid-found', speakerId: 'ingrid', lane: 'ingrid', time: '08:10', truthful: true, text: L('Ingrid: let herself in at 08:10 on Friday and found her father by the stove.', 'Ingrid: cuma 08:10’da kendi anahtarıyla girdi ve babasını sobanın dibinde buldu.', 'Ingrid: schloss am Freitag um 08:10 Uhr auf und fand ihren Vater beim Ofen.') },
  { id: 's-rp-ingrid-call', speakerId: 'ingrid', lane: 'ingrid', time: '20:00', truthful: false, text: L('Ingrid: spoke to her father at eight on Thursday evening; he was well.', 'Ingrid: perşembe akşamı sekizde babasıyla konuştu; iyiydi.', 'Ingrid: sprach am Donnerstagabend um acht mit ihrem Vater; es ging ihm gut.') },
  { id: 's-rp-ingrid-krs', speakerId: 'ingrid', lane: 'ingrid', time: '20:02', truthful: true, text: L('Ingrid: was in Kristiansand all day; rang from the train at 20:02 and nobody answered.', 'Ingrid: bütün gün Kristiansand’daydı; 20:02’de trenden aradı, kimse açmadı.', 'Ingrid: war den ganzen Tag in Kristiansand; rief um 20:02 Uhr aus dem Zug an, niemand nahm ab.') },

  { id: 's-rp-gunnar-slot', speakerId: 'gunnar', lane: 'gunnar', time: '11:15', truthful: false, text: L('Gunnar: put Thursday’s post through number 14’s flap at 11:15 and rode on; never saw Halvor.', 'Gunnar: perşembe postasını 11:15’te 14 numaranın aralığından attı ve yoluna devam etti; Halvor’u hiç görmedi.', 'Gunnar: warf die Donnerstagspost um 11:15 Uhr durch den Schlitz von Nummer 14 und fuhr weiter; Halvor sah er nicht.') },
  { id: 's-rp-gunnar-hall', speakerId: 'gunnar', lane: 'gunnar', time: '11:15', truthful: false, text: L('Gunnar: Halvor called him into the hall for five minutes; he was standing when Gunnar left.', 'Gunnar: Halvor onu beş dakikalığına hole çağırdı; Gunnar çıkarken ayaktaydı.', 'Gunnar: Halvor rief ihn für fünf Minuten in den Flur; als Gunnar ging, stand er noch.') },
  { id: 's-rp-gunnar-box', speakerId: 'gunnar', lane: 'gunnar', time: '07:30', truthful: false, text: L('Gunnar: Halvor’s card to Gdańsk came out of box R-14 at 07:30 on Friday.', 'Gunnar: Halvor’un Gdańsk’a kartı cuma 07:30’da R-14 kutusundan çıktı.', 'Gunnar: Halvors Karte nach Gdańsk lag am Freitag um 07:30 Uhr in Kasten R-14.') },
  { id: 's-rp-gunnar-always', speakerId: 'gunnar', lane: 'gunnar', time: '07:52', truthful: false, text: L('Gunnar: has always stamped Halvor’s Gdańsk cards at his own counter.', 'Gunnar: Halvor’un Gdańsk kartlarını hep kendi gişesinde damgalamıştır.', 'Gunnar: hat Halvors Karten nach Gdańsk schon immer an seinem eigenen Schalter gestempelt.') },
  { id: 's-rp-gunnar-money', speakerId: 'gunnar', lane: 'gunnar', truthful: false, text: L('Gunnar: if money goes missing from cards, it goes missing somewhere else in the post.', 'Gunnar: kartlardan para eksiliyorsa, postanın başka bir yerinde eksiliyordur.', 'Gunnar: Wenn aus Karten Geld verschwindet, dann irgendwo anders bei der Post.') },
  { id: 's-rp-gunnar-took', speakerId: 'gunnar', lane: 'gunnar', truthful: true, text: L('Gunnar: has steamed open cards with money in them since 2020, for Solveig’s room.', 'Gunnar: Solveig’in odası için 2020’den beri içinde para olan kartları buharla açıyor.', 'Gunnar: dampft seit 2020 Karten mit Geld darin auf, für Solveigs Zimmer.') },
  { id: 's-rp-gunnar-confession', speakerId: 'gunnar', lane: 'gunnar', time: '11:20', truthful: true, text: L('Gunnar: gripped Halvor by the arms in the study; wrote the card and took back the letter to Oslo.', 'Gunnar: çalışma odasında Halvor’u kollarından tuttu; kartı yazdı ve Oslo’ya giden mektubu geri aldı.', 'Gunnar: packte Halvor im Arbeitszimmer an den Armen; schrieb die Karte und holte den Brief nach Oslo zurück.') },

  { id: 's-rp-sindre-club', speakerId: 'sindre', lane: 'sindre', time: '21:40', truthful: false, text: L('Sindre: was at the chess club on Thursday evening and never went near the house.', 'Sindre: perşembe akşamı satranç kulübündeydi, eve yaklaşmadı bile.', 'Sindre: war am Donnerstagabend im Schachklub und nicht einmal in der Nähe des Hauses.') },
  { id: 's-rp-sindre-in', speakerId: 'sindre', lane: 'sindre', time: '21:40', truthful: true, text: L('Sindre: let himself in at 21:40, took money from the caddy, called through the study door; no answer.', 'Sindre: 21:40’ta içeri girdi, çay kutusundan para aldı, çalışma odasının kapısından seslendi; cevap yok.', 'Sindre: schloss um 21:40 Uhr auf, nahm Geld aus der Teedose, rief durch die Tür des Arbeitszimmers; keine Antwort.') },
  { id: 's-rp-sindre-bed', speakerId: 'sindre', lane: 'sindre', time: '11:00', truthful: false, text: L('Sindre: was in bed until noon on Thursday.', 'Sindre: perşembe öğlene kadar yataktaydı.', 'Sindre: lag am Donnerstag bis Mittag im Bett.') },
  { id: 's-rp-sindre-pawn', speakerId: 'sindre', lane: 'sindre', time: '10:50', truthful: true, text: L('Sindre: was pawning his laptop on Storgata from 10:50 to 11:31.', 'Sindre: 10:50’den 11:31’e kadar Storgata’da dizüstü bilgisayarını rehin bırakıyordu.', 'Sindre: versetzte von 10:50 bis 11:31 Uhr in der Storgata seinen Laptop.') },

  { id: 's-rp-derya-log', speakerId: 'derya', lane: 'derya', time: '09:00', truthful: false, text: L('Derya: visited from 09:00 to 09:45 on Thursday; Halvor was well.', 'Derya: perşembe 09:00 ile 09:45 arasında ziyarete geldi; Halvor iyiydi.', 'Derya: war am Donnerstag von 09:00 bis 09:45 Uhr da; Halvor ging es gut.') },
  { id: 's-rp-derya-real', speakerId: 'derya', lane: 'derya', time: '10:45', truthful: true, text: L('Derya: came at 10:45; at 11:10 Halvor gave her a letter, posted at 11:12; bus at 11:18.', 'Derya: 10:45’te geldi; 11:10’da Halvor ona bir mektup verdi, 11:12’de postaladı; 11:18’de otobüse bindi.', 'Derya: kam um 10:45; um 11:10 gab Halvor ihr einen Brief, um 11:12 eingeworfen; Bus um 11:18 Uhr.') },
];

export const contradictions: CaseDefinition['contradictions'] = [
  { id: 'c-rp-ingrid', statementId: 's-rp-ingrid-call', evidenceId: 'ev-rp-phonelog', summary: L('Ingrid says she spoke to her father at eight. Her call at 20:02 rang out unanswered.', 'Ingrid babasıyla sekizde konuştuğunu söylüyor. 20:02’deki araması açılmadan çalıp durmuş.', 'Ingrid sagt, sie habe um acht mit ihrem Vater gesprochen. Ihr Anruf um 20:02 Uhr klingelte ins Leere.') },
  { id: 'c-rp-derya', statementId: 's-rp-derya-log', evidenceId: 'ev-rp-phonelog', summary: L('Derya’s log says 09:00 to 09:45. At 10:31 Halvor rang her office: she had not come yet.', 'Derya’nın kaydında 09:00–09:45 yazıyor. 10:31’de Halvor bürosunu aramış: henüz gelmemiş.', 'Deryas Protokoll sagt 09:00 bis 09:45. Um 10:31 Uhr rief Halvor in ihrem Büro an: Sie war noch nicht gekommen.') },
  { id: 'c-rp-sindre', statementId: 's-rp-sindre-club', evidenceId: 'ev-rp-bodil', summary: L('Sindre says he was at the club. At 21:40 the neighbour saw him let himself in at the back.', 'Sindre kulüpte olduğunu söylüyor. 21:40’ta komşu onun arka kapıdan girdiğini görmüş.', 'Sindre sagt, er sei im Klub gewesen. Um 21:40 Uhr sah die Nachbarin ihn hinten aufschließen.') },
  { id: 'c-rp-box', statementId: 's-rp-gunnar-box', evidenceId: 'ev-rp-jletter', summary: L('The postmaster says Halvor’s card came out of the box. It answers a move that was still sealed on Halvor’s mat.', 'Müdür, Halvor’un kartının kutudan çıktığını söylüyor. Kart, Halvor’un paspasında hâlâ kapalı duran bir hamleye cevap veriyor.', 'Der Postmeister sagt, Halvors Karte habe im Kasten gelegen. Sie antwortet auf einen Zug, der noch verschlossen auf Halvors Fußmatte lag.') },
  { id: 'c-rp-slot', statementId: 's-rp-gunnar-slot', evidenceId: 'ev-rp-scanner', summary: L('The postmaster says he dropped the post and rode on. His handheld scanned nothing for twenty-five minutes after number 10.', 'Müdür postayı atıp yoluna devam ettiğini söylüyor. El terminali 10 numaradan sonra yirmi beş dakika hiçbir şey okutmamış.', 'Der Postmeister sagt, er habe die Post eingeworfen und sei weitergefahren. Sein Handscanner erfasste nach Nummer 10 fünfundzwanzig Minuten lang nichts.') },
];

export const accusation: CaseDefinition['accusation'] = {
  motives: [
    { id: 'm-rp-theft', text: L('To stop Halvor’s letter reaching Oslo: six years of money stolen from birthday cards', 'Halvor’un mektubunun Oslo’ya ulaşmasını önlemek: doğum günü kartlarından altı yılda çalınan para', 'Um zu verhindern, dass Halvors Brief Oslo erreicht: sechs Jahre Geld, gestohlen aus Geburtstagskarten') },
    { id: 'm-rp-debt', text: L('Debts, and a grandfather who said no', 'Borçlar ve hayır diyen bir dede', 'Schulden und ein Großvater, der Nein sagte') },
    { id: 'm-rp-job', text: L('Fear of a complaint about a carer’s hours', 'Bir bakıcının saatleri hakkında şikâyet korkusu', 'Angst vor einer Beschwerde über die Zeiten einer Pflegerin') },
  ],
  methods: [
    { id: 'x-rp-shoved', text: L('Gripped by both arms and pushed over backwards onto the stove rail', 'İki kolundan kavranıp sırtüstü soba korkuluğunun üstüne itildi', 'An beiden Armen gepackt und rückwärts auf die Ofenstange gestoßen') },
    { id: 'x-rp-fall', text: L('Tripped on the rug and fell against the stove', 'Halıya takılıp sobanın üstüne düştü', 'Über den Teppich gestolpert und gegen den Ofen gefallen') },
    { id: 'x-rp-struck', text: L('Struck from behind with the poker', 'Arkadan maşayla vuruldu', 'Von hinten mit dem Schürhaken erschlagen') },
  ],
  windows: [
    { id: 'w-rp-1110', text: L('Thursday 11:10 – 11:34', 'Perşembe 11:10 – 11:34', 'Donnerstag 11:10 – 11:34') },
    { id: 'w-rp-0900', text: L('Thursday 09:00 – 09:45', 'Perşembe 09:00 – 09:45', 'Donnerstag 09:00 – 09:45') },
    { id: 'w-rp-2140', text: L('Thursday 21:40 – 22:00', 'Perşembe 21:40 – 22:00', 'Donnerstag 21:40 – 22:00') },
  ],
  correctWindowId: 'w-rp-1110',
  decisiveEvidence: ['ev-rp-jletter', 'ev-rp-pad', 'ev-rp-card', 'ev-rp-jerzy', 'ev-rp-scanner', 'ev-rp-complaint', 'ev-rp-phonelog'],
  clearing: { sindre: ['ev-rp-pawn'], derya: ['ev-rp-ticket', 'ev-rp-phonelog'], ingrid: ['ev-rp-appt', 'ev-rp-phonelog'], gunnar: [] },
  keyContradictions: ['c-rp-box', 'c-rp-slot'],
  weights: { culprit: 30, motive: 15, method: 10, window: 10, evidence: 20, contradictions: 5, alternatives: 10 },
};

export const hints: CaseDefinition['hints'] = [
  {
    id: 'rp-h1', until: { deductions: ['d-rp-pushed'] },
    text: L('Start at the stove. A man who trips falls one way; look at where the wound is and at what the doctor noticed on his arms.', 'Sobadan başla. Ayağı takılan adam bir yöne düşer; yaranın nerede olduğuna ve hekimin kollarında ne gördüğüne bak.', 'Fangen Sie beim Ofen an. Wer stolpert, fällt in eine Richtung; sehen Sie sich an, wo die Wunde ist und was der Arzt an seinen Armen bemerkt hat.'),
  },
  {
    id: 'rp-h2', requires: { deductions: ['d-rp-pushed'] }, until: { deductions: ['d-rp-reply'] },
    text: L('A game by post is a conversation. Read what Gdańsk sent on Thursday, and what the card says back to it.', 'Mektupla satranç bir konuşmadır. Gdańsk’ın perşembe ne gönderdiğini ve kartın ona ne cevap verdiğini oku.', 'Eine Fernpartie ist ein Gespräch. Lesen Sie, was Gdańsk am Donnerstag geschickt hat und was die Karte darauf antwortet.'),
  },
  {
    id: 'rp-h3', requires: { deductions: ['d-rp-reply'] }, until: { deductions: ['d-rp-morning'] },
    text: L('He answered every move the day it came. When did Thursday’s come, and how far did it get?', 'Her hamleye geldiği gün cevap verirdi. Perşembe günkü ne zaman geldi ve ne kadar ilerleyebildi?', 'Er beantwortete jeden Zug am Tag, an dem er kam. Wann kam der vom Donnerstag, und wie weit ist er gekommen?'),
  },
  {
    id: 'rp-h4', requires: { deductions: ['d-rp-morning'] }, until: { deductions: ['d-rp-stamp'] },
    text: L('Somebody wanted the card seen. Ask Gdańsk what his cards usually look like, then look at this one’s postmark.', 'Biri kartın görülmesini istedi. Gdańsk’a kartlarının genelde neye benzediğini sor, sonra bu kartın damgasına bak.', 'Jemand wollte, dass die Karte gesehen wird. Fragen Sie in Gdańsk nach, wie seine Karten sonst aussehen, dann sehen Sie sich den Stempel dieser an.'),
  },
  {
    id: 'rp-h5', requires: { deductions: ['d-rp-stamp'] }, until: { deductions: ['d-rp-sender'] },
    text: L('Who was last at number 14 while he was alive, and who came next? The round keeps its own clock.', 'Halvor hayattayken 14 numaraya en son kim geldi, sonra kim geldi? Dağıtımın da kendi saati var.', 'Wer war als Letzter bei Nummer 14, solange er lebte, und wer kam danach? Die Runde hat ihre eigene Uhr.'),
  },
  {
    id: 'rp-h6',
    text: L('Every Thursday story can be checked against something that kept time: the game book, the phone, the bus, the box, the handheld.', 'Perşembeye dair her hikâye saati tutan bir şeyle sınanabilir: oyun defteri, telefon, otobüs, kutu, el terminali.', 'Jede Donnerstagsgeschichte lässt sich an etwas prüfen, das die Zeit festhielt: Partiebuch, Telefon, Bus, Kasten, Handscanner.'),
  },
];
