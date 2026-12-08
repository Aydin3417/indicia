// SERVER-ONLY. First Snow — evidence (documents carry {{fact|phrase}} marks; {{?fact|phrase}} is an unmarked phrase
// that can still be tapped), lab work, recorded statements, contradictions, the v1 answer key and the night desk's hints.
//
// The case turns on what the snow did and did not record. The towel under it dates his last swim; the stove fed after
// it and the pier gate that nobody keyed in at say that whoever fed the stove never came along the pier — so the man
// who "came at a quarter past six" had never left.
import type { CaseDefinition } from '../../engine/types.ts';
import { L } from '../text.ts';

export const evidence: CaseDefinition['evidence'] = [
  // ── held from the start
  {
    id: 'ev-nb-incident', code: 'S-01', name: L('First officer’s note', 'İlk gelen polisin notu', 'Notiz des ersten Beamten'), kind: 'document', role: 'supporting', reliability: 'reliable',
    foundAt: L('Station file', 'Emniyet dosyası', 'Polizeiakte'), relatedPeople: ['p-varga', 'viggo'],
    description: L('Who was there when the police came, and what they said on the deck.', 'Polis geldiğinde orada kimin olduğu ve güvertede ne dedikleri.', 'Wer da war, als die Polizei kam, und was auf dem Deck gesagt wurde.'),
    body: [
      L('HALLSTEDT POLICE · first officer’s note · Friday 11 December, 06:58 · Nordbad, north pier', 'HALLSTEDT EMNİYETİ · ilk gelen polisin notu · 11 Aralık Cuma, 06:58 · Nordbad, kuzey iskelesi', 'POLIZEI HALLSTEDT · Notiz des ersten Beamten · Freitag, 11. Dezember, 06:58 · Nordbad, Nordsteg'),
      L(
        'Call 06:44. {{f-nb-found-0640|T. Brenna, 68, found in the sea at the ladder at 06:40 by I. Varga, member}}.',
        'Çağrı 06:44. {{f-nb-found-0640|T. Brenna, 68, 06:40’ta merdivende, denizde kulüp üyesi I. Varga tarafından bulundu}}.',
        'Anruf 06:44. {{f-nb-found-0640|T. Brenna, 68, um 06:40 von I. Varga, Mitglied, an der Leiter im Meer gefunden}}.',
      ),
      L(
        'V. Strand, sauna master, helped pull him onto the deck. {{?f-nb-viggo-said-0615|Says he came at a quarter past six to light the morning sauna}}.',
        'Sauna sorumlusu V. Strand onu güverteye çekmeye yardım etti. {{?f-nb-viggo-said-0615|Sabah saunasını yakmak için altıyı çeyrek geçe geldiğini söylüyor}}.',
        'V. Strand, Saunameister, half, ihn aufs Deck zu ziehen. {{?f-nb-viggo-said-0615|Gibt an, um Viertel nach sechs gekommen zu sein, um die Morgensauna anzuheizen}}.',
      ),
      L(
        'Photographs taken on arrival, 06:58–07:02; camera card sent to the digital lab. {{f-nb-trampled|07:05 ambulance crew on the pier: prints not preserved}}.',
        'Varışta fotoğraf çekildi, 06:58–07:02; hafıza kartı dijital laboratuvara gönderildi. {{f-nb-trampled|07:05 ambulans ekibi iskelede: izler korunamadı}}.',
        'Fotos bei Ankunft, 06:58–07:02; Speicherkarte ans Digitallabor. {{f-nb-trampled|07:05 Rettungsdienst auf dem Steg: Spuren nicht gesichert}}.',
      ),
      L('— PC T. Haug', '— Polis Memuru T. Haug', '– Polizeimeister T. Haug'),
    ],
  },
  {
    id: 'ev-nb-ilse', code: 'S-02', name: L('Statement: Ilse Varga, club member', 'İfade: Ilse Varga, kulüp üyesi', 'Aussage: Ilse Varga, Clubmitglied'), kind: 'testimony', role: 'supporting', reliability: 'unverified',
    foundAt: L('Taken in the club rooms, 07:30', 'Kulüp odalarında alındı, 07:30', 'Aufgenommen in den Clubräumen, 07:30'), relatedPeople: ['p-varga', 'p-tor', 'viggo'],
    description: L('The woman who found him, in her own exact words.', 'Onu bulan kadın, harfi harfine kendi sözleriyle.', 'Die Frau, die ihn fand, genau in ihren eigenen Worten.'),
    body: [
      L(
        'I swim at twenty to seven every morning; my doctor’s orders. {{f-nb-ilse-0638|I keyed in at the gate at 06:38}}. I always look at my watch.',
        'Doktorum öyle istediği için her sabah yediye yirmi kala yüzerim. {{f-nb-ilse-0638|Kapıya şifremi 06:38’de girdim}}. Saatime hep bakarım.',
        'Ich schwimme jeden Morgen um zwanzig vor sieben; ärztliche Anordnung. {{f-nb-ilse-0638|Ich habe um 06:38 meinen Code an der Pforte eingegeben}}. Ich sehe immer auf die Uhr.',
      ),
      L(
        '{{f-nb-found-0640|Tor was in the water at the foot of the ladder, face down, the gate shut above him}}.',
        '{{f-nb-found-0640|Tor merdivenin dibinde, suda, yüzüstüydü; üstündeki kapı kapalıydı}}.',
        '{{f-nb-found-0640|Tor lag unten an der Leiter im Wasser, mit dem Gesicht nach unten, die Pforte über ihm geschlossen}}.',
      ),
      L(
        'Viggo came out of the sauna in his vest and we pulled Tor up between us. He said he had only just got the stove going.',
        'Viggo atletiyle saunadan çıktı, Tor’u ikimiz yukarı çektik. Sobayı daha yeni yaktığını söyledi.',
        'Viggo kam im Unterhemd aus der Sauna, und wir haben Tor zu zweit hochgezogen. Er sagte, er habe den Ofen gerade erst angeheizt.',
      ),
      L(
        '{{?f-nb-sauna-80|At ten to seven I put my head into the sauna to warm my hands: eighty degrees on the thermometer}}. I wrote it down.',
        '{{?f-nb-sauna-80|Yediye on kala ellerimi ısıtmak için başımı saunaya uzattım: termometre seksen dereceydi}}. Not ettim.',
        '{{?f-nb-sauna-80|Um zehn vor sieben habe ich den Kopf in die Sauna gesteckt, um mir die Hände zu wärmen: achtzig Grad auf dem Thermometer}}. Ich habe es aufgeschrieben.',
      ),
      L('I write things down, Detective. Ask anyone in my courtyard.', 'Ben her şeyi not ederim, Komiser. Avludaki komşularıma sorun.', 'Ich schreibe alles auf. Fragen Sie jeden in meinem Hof.'),
    ],
  },
  {
    id: 'ev-nb-doctor', code: 'S-03', name: L('Duty doctor’s note', 'Nöbetçi hekimin notu', 'Notiz des Bereitschaftsarztes'), kind: 'document', role: 'supporting', reliability: 'reliable',
    foundAt: L('Nordbad deck, 07:20', 'Nordbad güvertesi, 07:20', 'Nordbad-Deck, 07:20'), relatedPeople: ['p-tor'],
    description: L('The first look at him, on the deck, before any post-mortem.', 'Otopsiden önce, güvertede yapılan ilk inceleme.', 'Der erste Blick auf ihn, auf dem Deck, vor jeder Obduktion.'),
    body: [
      L('Duty doctor · T. Brenna · Friday 07:20 · Nordbad deck', 'Nöbetçi hekim · T. Brenna · Cuma 07:20 · Nordbad güvertesi', 'Bereitschaftsarzt · T. Brenna · Freitag 07:20 · Nordbad-Deck'),
      L('{{f-nb-bruise|Behind the right ear, a curved bruise about three centimetres long, the skin broken}}.', '{{f-nb-bruise|Sağ kulağın arkasında yaklaşık üç santim uzunluğunda kavisli bir morluk; deri yarılmış}}.', '{{f-nb-bruise|Hinter dem rechten Ohr ein gebogenes Hämatom, etwa drei Zentimeter lang, die Haut aufgeplatzt}}.'),
      L(
        'Drowned, by the look of him; aquavit on his breath. {{f-nb-window|Time of death between 22:00 and 01:00: a four-degree sea makes it hard to say closer}}.',
        'Görünüşe bakılırsa boğulmuş; nefesi akvavit kokuyor. {{f-nb-window|Ölüm saati 22:00 ile 01:00 arası: dört derecelik deniz daha yakın bir tahmini zorlaştırıyor}}.',
        'Dem Anschein nach ertrunken; Aquavit im Atem. {{f-nb-window|Todeszeitpunkt zwischen 22:00 und 01:00: Bei vier Grad Wassertemperatur lässt er sich nicht enger fassen}}.',
      ),
      L('Could be the ladder. Post-mortem only if you want one. — Dr K. Moe', 'Merdivenden olabilir. Otopsi ancak isterseniz. — Dr. K. Moe', 'Kann die Leiter gewesen sein. Obduktion nur auf Ihren Wunsch. – Dr. K. Moe'),
    ],
  },
  {
    id: 'ev-nb-weather', code: 'S-04', name: L('Harbour weather station: the night', 'Liman meteoroloji istasyonu: gece', 'Wetterstation Hafen: die Nacht'), kind: 'document', role: 'decisive', reliability: 'confirmed',
    foundAt: L('Faxed by the harbourmaster, 07:50', 'Liman başkanlığı faksladı, 07:50', 'Vom Hafenmeister gefaxt, 07:50'), relatedPeople: [],
    description: L('The station’s own record of the first snow.', 'İstasyonun ilk kara dair kendi kaydı.', 'Die eigene Aufzeichnung der Station vom ersten Schnee.'),
    body: [
      L('HALLSTEDT HARBOUR · weather station · Thursday 10 / Friday 11 December', 'HALLSTEDT LİMANI · meteoroloji istasyonu · 10 Aralık Perşembe / 11 Aralık Cuma', 'HAFEN HALLSTEDT · Wetterstation · Donnerstag, 10. / Freitag, 11. Dezember'),
      L('Air −3 °C. Sea 4 °C. Wind north-east, light.', 'Hava −3 °C. Deniz 4 °C. Rüzgâr kuzeydoğu, hafif.', 'Luft −3 °C. Meer 4 °C. Wind Nordost, schwach.'),
      L('{{f-nb-snow-start|23:20 Snow begins, heavy. First snow of the winter}}.', '{{f-nb-snow-start|23:20 Kar başladı, yoğun. Kışın ilk karı}}.', '{{f-nb-snow-start|23:20 Schneefall setzt ein, stark. Erster Schnee des Winters}}.'),
      L('{{f-nb-snow-stop|00:50 Snow stops. Depth 4 cm. Clear with frost after; no further snow before noon}}.', '{{f-nb-snow-stop|00:50 Kar dindi. Kalınlık 4 cm. Ardından açık ve ayaz; öğleden önce yeni kar yok}}.', '{{f-nb-snow-stop|00:50 Schneefall endet. Höhe 4 cm. Danach klar und Frost; kein weiterer Schnee vor Mittag}}.'),
    ],
  },

  // ── the deck
  {
    id: 'ev-nb-gatelog', code: 'S-05', name: L('Ladder gate log, Thursday night', 'Merdiven kapısı kaydı, perşembe gecesi', 'Protokoll des Leitertors, Donnerstagnacht'), kind: 'document', role: 'decisive', reliability: 'confirmed', locationId: 'loc-nb-deck',
    foundAt: L('The printer box on the ladder gate', 'Merdiven kapısındaki yazıcı kutusu', 'Der Druckerkasten am Leitertor'), relatedPeople: ['p-tor', 'p-varga'],
    description: L('Fitted after 2009 so that nobody goes down the ladder unrecorded. It prints every opening.', '2009’dan sonra, kimse kayda geçmeden merdivenden inmesin diye takıldı. Her açılışı yazdırır.', 'Nach 2009 eingebaut, damit niemand ungezählt die Leiter hinuntersteigt. Sie druckt jede Öffnung aus.'),
    body: [
      L('LADDER GATE · Nordbad · fitted 2010 · from the deck by member code, from the sea by the handle; both logged', 'MERDİVEN KAPISI · Nordbad · 2010’da takıldı · güverteden üye şifresiyle, denizden kolla açılır; ikisi de kaydedilir', 'LEITERPFORTE · Nordbad · eingebaut 2010 · vom Deck mit Mitgliedscode, vom Meer mit dem Griff; beides wird protokolliert'),
      L('Thu 10 Dec · 20:12 #31 M. EK · 20:40 #22 H. SØRLI · 21:15 #01 T. BRENNA · 21:19 SEA SIDE', '10 Ara Per · 20:12 #31 M. EK · 20:40 #22 H. SØRLI · 21:15 #01 T. BRENNA · 21:19 DENİZ TARAFI', 'Do 10. Dez · 20:12 #31 M. EK · 20:40 #22 H. SØRLI · 21:15 #01 T. BRENNA · 21:19 SEESEITE'),
      L('{{f-nb-gate-2309|23:09 OPEN #01 T. BRENNA}}', '{{f-nb-gate-2309|23:09 AÇILDI #01 T. BRENNA}}', '{{f-nb-gate-2309|23:09 GEÖFFNET #01 T. BRENNA}}'),
      L('{{?f-nb-gate-never|Next opening: Fri 06:41 #14 I. VARGA}}', '{{?f-nb-gate-never|Sonraki açılış: Cum 06:41 #14 I. VARGA}}', '{{?f-nb-gate-never|Nächste Öffnung: Fr 06:41 #14 I. VARGA}}'),
    ],
  },
  {
    id: 'ev-nb-hook', code: 'S-06', name: L('The boat hook', 'Kanca', 'Der Bootshaken'), kind: 'physical', role: 'decisive', reliability: 'confirmed', locationId: 'loc-nb-deck',
    foundAt: L('The pegs by the ladder gate', 'Merdiven kapısının yanındaki çiviler', 'Die Haken neben dem Leitertor'), relatedPeople: [],
    description: L('Three metres of ash with an iron head: a hook and a point, for fishing out towels and tired swimmers.', 'Üç metrelik dişbudak bir sap ve demir bir baş: havluları ve yorulan yüzücüleri sudan çekmek için bir kanca ve bir uç.', 'Drei Meter Esche mit eisernem Kopf, Haken und Spitze: zum Herausfischen von Handtüchern und müden Schwimmern.'),
  },
  {
    id: 'ev-nb-thermo', code: 'S-07', name: L('Sauna thermometer', 'Sauna termometresi', 'Saunathermometer'), kind: 'digital', role: 'supporting', reliability: 'confirmed', locationId: 'loc-nb-deck',
    foundAt: L('Sauna wall', 'Sauna duvarı', 'Saunawand'), relatedPeople: [],
    description: L('A small connected thermometer. Its readings are kept in the club’s app; the treasurer has the login.', 'Ağa bağlı küçük bir termometre. Ölçümleri kulübün uygulamasında tutuluyor; şifresi saymanda.', 'Ein kleines vernetztes Thermometer. Die Messwerte liegen in der App des Clubs; den Zugang hat die Kassenwartin.'),
  },

  // ── the club rooms
  {
    id: 'ev-nb-book', code: 'S-08', name: L('Members’ book, Thursday', 'Üye defteri, perşembe', 'Mitgliederbuch, Donnerstag'), kind: 'document', role: 'supporting', reliability: 'confirmed', locationId: 'loc-nb-club',
    foundAt: L('The shelf by the club door', 'Kulüp kapısının yanındaki raf', 'Das Regal neben der Clubtür'), relatedPeople: ['viggo', 'henny', 'marit', 'p-tor'],
    description: L('Every member signs in and out, in pencil, on the day’s page.', 'Her üye o günün sayfasına kurşun kalemle giriş ve çıkışını yazar.', 'Jedes Mitglied trägt sich mit Bleistift auf der Tagesseite ein und aus.'),
    body: [
      L('NORDBAD · members’ book · Thursday 10 December · late swim 20:00–22:00', 'NORDBAD · üye defteri · 10 Aralık Perşembe · gece yüzüşü 20:00–22:00', 'NORDBAD · Mitgliederbuch · Donnerstag, 10. Dezember · Spätschwimmen 20:00–22:00'),
      L('In: 19:44 V. Strand (sauna) · 19:52 H. Sørli · 20:06 M. Ek · six more, all out by 21:40', 'Giriş: 19:44 V. Strand (sauna) · 19:52 H. Sørli · 20:06 M. Ek · altı kişi daha, hepsi 21:40’ta çıkmış', 'Ein: 19:44 V. Strand (Sauna) · 19:52 H. Sørli · 20:06 M. Ek · sechs weitere, alle bis 21:40 aus'),
      L('{{f-nb-henny-signout|21:50 out H. Sørli}} · {{f-nb-marit-signout|21:58 out M. Ek}}', '{{f-nb-henny-signout|21:50 çıkış H. Sørli}} · {{f-nb-marit-signout|21:58 çıkış M. Ek}}', '{{f-nb-henny-signout|21:50 aus H. Sørli}} · {{f-nb-marit-signout|21:58 aus M. Ek}}'),
      L('{{f-nb-viggo-signout|22:05 out V. Strand: stove banked}}', '{{f-nb-viggo-signout|22:05 çıkış V. Strand: soba küllendi}}', '{{f-nb-viggo-signout|22:05 aus V. Strand: Glut abgedeckt}}'),
      L('T.B. locks up.', 'Kapıyı T.B. kilitler.', 'T.B. schließt ab.'),
    ],
  },

  // ── the shore
  {
    id: 'ev-nb-keypad', code: 'S-09', name: L('Pier gate keypad', 'İskele kapısının tuş takımı', 'Tastenfeld des Stegtors'), kind: 'physical', role: 'supporting', reliability: 'confirmed', locationId: 'loc-nb-shore',
    foundAt: L('The gate at the root of the pier', 'İskelenin dibindeki kapı', 'Die Pforte am Anfang des Stegs'), relatedPeople: [],
    description: L('Photographed for the file. Every code entered here is kept by the lock company, Nordlås.', 'Dosya için fotoğrafı çekildi. Buraya girilen her şifre kilit firması Nordlås’ta saklanıyor.', 'Für die Akte fotografiert. Jeden hier eingegebenen Code speichert die Schließfirma Nordlås.'),
  },
  {
    id: 'ev-nb-barrier', code: 'S-10', name: L('Car park barrier log', 'Otopark bariyer kaydı', 'Protokoll der Parkplatzschranke'), kind: 'digital', role: 'misleading', reliability: 'confirmed', locationId: 'loc-nb-shore',
    foundAt: L('Harbour car park, the barrier camera', 'Liman otoparkı, bariyer kamerası', 'Hafenparkplatz, Schrankenkamera'), relatedPeople: ['henny'],
    description: L('The camera reads every plate in and out. Bicycles and the harbour’s service road are not logged.', 'Kamera giren çıkan her plakayı okuyor. Bisikletler ve limanın servis yolu kaydedilmiyor.', 'Die Kamera liest jedes Kennzeichen bei Ein- und Ausfahrt. Fahrräder und die Wirtschaftsstraße des Hafens werden nicht erfasst.'),
    body: [
      L('HARBOUR CAR PARK · barrier camera · Thursday 10 December', 'LİMAN OTOPARKI · bariyer kamerası · 10 Aralık Perşembe', 'HAFENPARKPLATZ · Schrankenkamera · Donnerstag, 10. Dezember'),
      L('{{f-nb-car-in|19:51 IN · HN 41 207 · season ticket H. SØRLI}}', '{{f-nb-car-in|19:51 GİRİŞ · HN 41 207 · abonman H. SØRLI}}', '{{f-nb-car-in|19:51 EIN · HN 41 207 · Dauerkarte H. SØRLI}}'),
      L('21:40–21:47 OUT · six cars', '21:40–21:47 ÇIKIŞ · altı araç', '21:40–21:47 AUS · sechs Wagen'),
      L('{{f-nb-car-2308|23:08 OUT · HN 41 207 · season ticket H. SØRLI}}', '{{f-nb-car-2308|23:08 ÇIKIŞ · HN 41 207 · abonman H. SØRLI}}', '{{f-nb-car-2308|23:08 AUS · HN 41 207 · Dauerkarte H. SØRLI}}'),
      L('Fri 06:58 IN · police · 07:09 IN · ambulance', 'Cum 06:58 GİRİŞ · polis · 07:09 GİRİŞ · ambulans', 'Fr 06:58 EIN · Polizei · 07:09 EIN · Rettungswagen'),
    ],
  },

  // ── the harbourmaster's office
  {
    id: 'ev-nb-camera', code: 'S-11', name: L('Harbour camera 3: the slipway', 'Liman kamerası 3: kızak', 'Hafenkamera 3: die Slipanlage'), kind: 'footage', role: 'supporting', reliability: 'confirmed', locationId: 'loc-nb-harbour',
    foundAt: L('Harbourmaster’s office', 'Liman başkanlığı ofisi', 'Büro des Hafenmeisters'), relatedPeople: [],
    description: L('The night recording of the camera that watches the slipway lamp.', 'Kızağın lambasına bakan kameranın gece kaydı.', 'Die Nachtaufnahme der Kamera, die auf die Lampe an der Slipanlage gerichtet ist.'),
    body: [
      L('HARBOUR CAMERA 3 · the slipway · Thursday 10 / Friday 11 December · night view', 'LİMAN KAMERASI 3 · kızak · 10 Aralık Perşembe / 11 Aralık Cuma · gece görüşü', 'HAFENKAMERA 3 · Slipanlage · Donnerstag, 10. / Freitag, 11. Dezember · Nachtsicht'),
      L('{{f-nb-slipway-swimmer|23:38 a swimmer in a red head torch walks down the slipway into the sea}}', '{{f-nb-slipway-swimmer|23:38 kırmızı kafa lambalı bir yüzücü kızaktan denize iniyor}}', '{{f-nb-slipway-swimmer|23:38 eine Person mit roter Stirnlampe geht die Slipanlage hinunter ins Meer}}'),
      L('{{f-nb-swimmer-out|00:06 the swimmer comes out, dresses on the bench and leaves towards Strandvei}}', '{{f-nb-swimmer-out|00:06 yüzücü sudan çıkıyor, bankta giyiniyor ve Strandvei’e doğru gidiyor}}', '{{f-nb-swimmer-out|00:06 die Person kommt heraus, zieht sich auf der Bank an und geht Richtung Strandvei}}'),
      L('The north pier is out of frame. 23:24–00:50 snow on the lens.', 'Kuzey iskelesi kadraj dışında. 23:24–00:50 arası mercekte kar.', 'Der Nordsteg liegt außerhalb des Bildes. 23:24–00:50 Schnee auf der Linse.'),
    ],
  },

  // ── the van (search warrant)
  {
    id: 'ev-nb-letter', code: 'S-12', name: L('Tor’s letter to Henny', 'Tor’un Henny’ye mektubu', 'Tors Brief an Henny'), kind: 'document', role: 'supporting', reliability: 'confirmed', locationId: 'loc-nb-van',
    foundAt: L('Glovebox of Viggo Strand’s van', 'Viggo Strand’ın minibüsünün torpidosu', 'Handschuhfach von Viggo Strands Transporter'), relatedPeople: ['p-tor', 'viggo', 'henny'],
    description: L('One sheet, folded twice, in Tor’s square capitals.', 'İki kez katlanmış tek bir yaprak; Tor’un köşeli büyük harfleriyle.', 'Ein Blatt, zweimal gefaltet, in Tors eckigen Großbuchstaben.'),
    body: [
      L('Henny — I have lied to you for seventeen years, and to the inquest, and to this town.', 'Henny — On yedi yıldır sana yalan söyledim; soruşturmaya da, bu şehre de.', 'Henny – ich habe dich siebzehn Jahre lang belogen, und die Untersuchung, und diese Stadt.'),
      L(
        '{{f-nb-letter-truth|I was not on the ladder the night Elias drowned. Viggo was. He was twenty-seven, he had been drinking in the sauna, and I covered for him}}.',
        '{{f-nb-letter-truth|Elias’ın boğulduğu gece merdivende ben yoktum. Viggo vardı. Yirmi yedi yaşındaydı, saunada içmişti; ben de onu korudum}}.',
        '{{f-nb-letter-truth|In der Nacht, als Elias ertrank, stand nicht ich an der Leiter. Es war Viggo. Er war siebenundzwanzig, er hatte in der Sauna getrunken, und ich habe ihn gedeckt}}.',
      ),
      L('He has paid for it every day since; you will see that too. On Sunday I will tell you to your face, and he will stand next to me. — Tor', 'O günden beri her gün bunun bedelini ödedi; sen de göreceksin. Pazar günü sana yüz yüze söyleyeceğim, o da yanımda duracak. — Tor', 'Er hat seitdem jeden Tag dafür bezahlt; auch das wirst du sehen. Am Sonntag sage ich es dir ins Gesicht, und er wird neben mir stehen. – Tor'),
    ],
  },

  // ── from the lab
  {
    id: 'ev-nb-autopsy', code: 'S-13', name: L('Post-mortem report', 'Otopsi raporu', 'Obduktionsbericht'), kind: 'forensic', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Hallstedt mortuary', 'Hallstedt morgu', 'Rechtsmedizin Hallstedt'), relatedPeople: ['p-tor'],
    description: L('The full examination, Friday afternoon.', 'Cuma öğleden sonra yapılan tam inceleme.', 'Die vollständige Untersuchung, Freitagnachmittag.'),
    body: [
      L('Post-mortem · T. Brenna · Friday 11 December', 'Otopsi · T. Brenna · 11 Aralık Cuma', 'Obduktion · T. Brenna · Freitag, 11. Dezember'),
      L('{{f-nb-drowned-alive|Cause of death: drowning; sea water in the lungs. He was alive when he went under}}.', '{{f-nb-drowned-alive|Ölüm sebebi: boğulma; akciğerlerde deniz suyu. Suya battığında yaşıyordu}}.', '{{f-nb-drowned-alive|Todesursache: Ertrinken; Meerwasser in der Lunge. Er lebte noch, als er unterging}}.'),
      L('{{f-nb-rust|Behind the right ear: a blow before death from a narrow curved edge; flakes of rust in the wound}}.', '{{f-nb-rust|Sağ kulağın arkası: ölümden önce dar ve kavisli bir kenarla vurulmuş; yarada pas kırıntıları}}.', '{{f-nb-rust|Hinter dem rechten Ohr: Schlag vor dem Tod mit einer schmalen, gebogenen Kante; Rostpartikel in der Wunde}}.'),
      L('{{f-nb-low-alcohol|Blood alcohol 0.2 per mille: one small glass}}. {{f-nb-tod|Death between 23:00 and 23:30}}.', '{{f-nb-low-alcohol|Kanda alkol binde 0,2: küçük bir kadeh}}. {{f-nb-tod|Ölüm 23:00 ile 23:30 arasında}}.', '{{f-nb-low-alcohol|Blutalkohol 0,2 Promille: ein kleines Glas}}. {{f-nb-tod|Tod zwischen 23:00 und 23:30}}.'),
    ],
  },
  {
    id: 'ev-nb-saunalog', code: 'S-14', name: L('Sauna thermometer: the night', 'Sauna termometresi: gece', 'Saunathermometer: die Nacht'), kind: 'digital', role: 'decisive', reliability: 'confirmed',
    foundAt: L('Nordbad app, exported by the treasurer', 'Nordbad uygulaması, saymanın aldığı döküm', 'Nordbad-App, von der Kassenwartin exportiert'), relatedPeople: [],
    description: L('A reading every ten minutes, all night.', 'Bütün gece boyunca on dakikada bir ölçüm.', 'Alle zehn Minuten ein Messwert, die ganze Nacht.'),
    body: [
      L('NORDBAD APP · sauna thermometer · Thursday 10 – Friday 11 December · every 10 minutes', 'NORDBAD UYGULAMASI · sauna termometresi · 10 Aralık Perşembe – 11 Aralık Cuma · 10 dakikada bir', 'NORDBAD-APP · Saunathermometer · Donnerstag, 10. – Freitag, 11. Dezember · alle 10 Minuten'),
      L('22:00 86 °C · 22:10 falling (stove banked) · 23:30 58 °C', '22:00 86 °C · 22:10 düşüyor (soba küllendi) · 23:30 58 °C', '22:00 86 °C · 22:10 fallend (Glut abgedeckt) · 23:30 58 °C'),
      L('{{f-nb-stove-fed|23:40 rising again: 58 °C → 79 °C by 00:20}}', '{{f-nb-stove-fed|23:40 yeniden yükseliyor: 00:20’ye kadar 58 °C → 79 °C}}', '{{f-nb-stove-fed|23:40 wieder steigend: 58 °C → 79 °C bis 00:20}}'),
      L('{{f-nb-fed-again|01:50 rising again · 04:20 rising again · never below 55 °C}}', '{{f-nb-fed-again|01:50 yeniden yükseliyor · 04:20 yeniden yükseliyor · hiç 55 °C’nin altına inmiyor}}', '{{f-nb-fed-again|01:50 wieder steigend · 04:20 wieder steigend · nie unter 55 °C}}'),
      L('06:10 rising again · 06:50 82 °C', '06:10 yeniden yükseliyor · 06:50 82 °C', '06:10 wieder steigend · 06:50 82 °C'),
    ],
  },
  {
    id: 'ev-nb-pierlog', code: 'S-15', name: L('Lock company: pier gate codes', 'Kilit firması: iskele kapısı şifreleri', 'Schließfirma: Codes des Stegtors'), kind: 'digital', role: 'decisive', reliability: 'confirmed',
    foundAt: L('Nordlås, on the prosecutor’s request', 'Nordlås, savcılığın talebiyle', 'Nordlås, auf Anforderung der Staatsanwaltschaft'), relatedPeople: ['viggo', 'henny', 'marit', 'p-varga'],
    description: L('Every code keyed in at the pier gate on Thursday night and Friday morning.', 'Perşembe gecesi ve cuma sabahı iskele kapısına girilen her şifre.', 'Jeder Code, der Donnerstagnacht und Freitagmorgen am Stegtor eingegeben wurde.'),
    body: [
      L('NORDLÅS · pier gate, Nordbad · codes entered · Thursday 10 – Friday 11 December', 'NORDLÅS · iskele kapısı, Nordbad · girilen şifreler · 10 Aralık Perşembe – 11 Aralık Cuma', 'NORDLÅS · Stegtor, Nordbad · eingegebene Codes · Donnerstag, 10. – Freitag, 11. Dezember'),
      L('19:44 #07 V. STRAND · 19:52 #22 H. SØRLI · 20:06 #31 M. EK · six more by 20:15', '19:44 #07 V. STRAND · 19:52 #22 H. SØRLI · 20:06 #31 M. EK · 20:15’e kadar altı kişi daha', '19:44 #07 V. STRAND · 19:52 #22 H. SØRLI · 20:06 #31 M. EK · sechs weitere bis 20:15'),
      L('22:00 night mode: from the shore by code only. Going out is not logged.', '22:00 gece modu: karadan yalnızca şifreyle. Çıkışlar kaydedilmez.', '22:00 Nachtmodus: von Land nur mit Code. Hinausgehen wird nicht protokolliert.'),
      L('{{f-nb-pier-none|No code entered between 20:15 and 06:38}}', '{{f-nb-pier-none|20:15 ile 06:38 arasında şifre girilmedi}}', '{{f-nb-pier-none|Zwischen 20:15 und 06:38 kein Code eingegeben}}'),
      L('{{f-nb-ilse-0638|06:38 #14 I. VARGA}} · 06:58 POLICE OVERRIDE', '{{f-nb-ilse-0638|06:38 #14 I. VARGA}} · 06:58 POLİS GEÇİŞİ', '{{f-nb-ilse-0638|06:38 #14 I. VARGA}} · 06:58 POLIZEIÖFFNUNG'),
    ],
  },
  {
    id: 'ev-nb-photos', code: 'S-16', name: L('First officer’s photographs', 'İlk gelen polisin fotoğrafları', 'Fotos des ersten Beamten'), kind: 'photo', role: 'decisive', reliability: 'confirmed',
    foundAt: L('Digital lab, from PC Haug’s camera', 'Dijital laboratuvar, Polis Memuru Haug’un fotoğraf makinesinden', 'Digitallabor, aus der Kamera von Polizeimeister Haug'), relatedPeople: ['viggo', 'p-varga'],
    description: L('Four frames taken in the first four minutes, before the ambulance crew came along the pier.', 'İlk dört dakikada, ambulans ekibi iskeleye gelmeden çekilmiş dört kare.', 'Vier Aufnahmen aus den ersten vier Minuten, bevor der Rettungsdienst über den Steg kam.'),
    body: [
      L('PC T. Haug · photographs on arrival · Friday 06:58–07:02', 'Polis Memuru T. Haug · varışta çekilen fotoğraflar · Cuma 06:58–07:02', 'Polizeimeister T. Haug · Fotos bei Ankunft · Freitag 06:58–07:02'),
      L('{{f-nb-one-line|06:58, the pier from the gate: one line of small prints in the snow, out and back. No other prints}}.', '{{f-nb-one-line|06:58, kapıdan iskele: karda tek sıra küçük iz, gidiş ve dönüş. Başka iz yok}}.', '{{f-nb-one-line|06:58, der Steg von der Pforte aus: eine einzige Reihe kleiner Abdrücke im Schnee, hin und zurück. Keine anderen Spuren}}.'),
      L('{{f-nb-van-snow|06:59, the staff space behind the bathhouse: a white van, STRAND RØR, under 4 cm of snow, no prints round it}}.', '{{f-nb-van-snow|06:59, sauna evinin arkasındaki personel park yeri: STRAND RØR yazılı beyaz bir minibüs, 4 cm karın altında, çevresinde iz yok}}.', '{{f-nb-van-snow|06:59, der Personalstellplatz hinter dem Badehaus: ein weißer Transporter, STRAND RØR, unter 4 cm Schnee, ringsum keine Spuren}}.'),
      L('07:01, the deck from the door: the sauna chimney smoking.', '07:01, kapıdan güverte: sauna bacası tütüyor.', '07:01, das Deck von der Tür aus: Der Saunaschornstein raucht.'),
    ],
  },
  {
    // granted when "The morning sauna" is confirmed
    id: 'ev-nb-warrant', code: 'S-17', name: L('Search warrant: Strand’s van', 'Arama kararı: Strand’ın minibüsü', 'Durchsuchungsbeschluss: Strands Transporter'), kind: 'document', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Duty judge', 'Nöbetçi hâkim', 'Bereitschaftsrichter'), relatedPeople: ['viggo'],
    description: L('Signed. The van and the yard are open to you.', 'İmzalandı. Minibüs de avlu da artık sana açık.', 'Unterschrieben. Transporter und Hof stehen Ihnen offen.'),
    body: [
      L('Granted: search of van HL 33 718 and the yard of V. Strand, Kirkegata 9.', 'Kabul edildi: V. Strand’ın HL 33 718 plakalı minibüsünde ve Kirkegata 9’daki avlusunda arama.', 'Bewilligt: Durchsuchung des Transporters HL 33 718 und des Hofes von V. Strand, Kirkegata 9.'),
      L('— Duty judge, Hallstedt District Court', '— Nöbetçi hâkim, Hallstedt Asliye Ceza Mahkemesi', '– Bereitschaftsrichter, Amtsgericht Hallstedt'),
    ],
  },

  // ── what people hand over
  {
    id: 'ev-nb-watch', code: 'S-18', name: L('Marit Ek’s watch export', 'Marit Ek’in saat dökümü', 'Uhrdaten von Marit Ek'), kind: 'digital', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Marit Ek’s phone, shown in interview', 'Marit Ek’in telefonu, görüşmede gösterildi', 'Marit Eks Telefon, im Verhör vorgezeigt'), relatedPeople: ['marit'],
    description: L('A sports watch logs where it is and what its wearer is doing.', 'Bir spor saati nerede olduğunu ve takan kişinin ne yaptığını kaydeder.', 'Eine Sportuhr zeichnet auf, wo sie ist und was ihr Träger gerade tut.'),
    body: [
      L('Watch export · M. Ek · Thursday 10 December', 'Saat dökümü · M. Ek · 10 Aralık Perşembe', 'Uhrexport · M. Ek · Donnerstag, 10. Dezember'),
      L('21:59–22:09 cycling · Nordbad → Strandvei 30', '21:59–22:09 bisiklet · Nordbad → Strandvei 30', '21:59–22:09 Radfahren · Nordbad → Strandvei 30'),
      L('{{f-nb-watch-home|22:09–23:31 at rest · Strandvei 30 (home)}}', '{{f-nb-watch-home|22:09–23:31 hareketsiz · Strandvei 30 (ev)}}', '{{f-nb-watch-home|22:09–23:31 in Ruhe · Strandvei 30 (Zuhause)}}'),
      L('{{f-nb-marit-swim|23:38–00:06 open-water swim · the slipway · 4 °C · 28 min}}', '{{f-nb-marit-swim|23:38–00:06 açık su yüzüşü · kızak · 4 °C · 28 dk}}', '{{f-nb-marit-swim|23:38–00:06 Freiwasserschwimmen · Slipanlage · 4 °C · 28 Min.}}'),
      L('00:31 home', '00:31 ev', '00:31 Zuhause'),
    ],
  },
  {
    // the night fork's long option: walking the pier at dawn with Ilse Varga
    id: 'ev-nb-ilse2', code: 'S-19', name: L('Ilse Varga, on the pier at dawn', 'Ilse Varga, şafakta iskelede', 'Ilse Varga, im Morgengrauen auf dem Steg'), kind: 'testimony', role: 'supporting', reliability: 'unverified',
    foundAt: L('North pier, Saturday 06:40', 'Kuzey iskelesi, cumartesi 06:40', 'Nordsteg, Samstag 06:40'), relatedPeople: ['p-varga'],
    description: L('What she remembered walking the pier again at the same minute.', 'Aynı dakikada iskelede yeniden yürürken hatırladıkları.', 'Was ihr einfiel, als sie zur selben Minute noch einmal über den Steg ging.'),
    body: [
      L('Twenty to seven again, Detective, and the same cold. I count my steps on the pier: two hundred and twelve to the door.', 'Yine yediye yirmi var, Komiser; aynı soğuk. İskelede adımlarımı sayarım: kapıya kadar iki yüz on iki.', 'Wieder zwanzig vor sieben, und dieselbe Kälte. Ich zähle meine Schritte auf dem Steg: zweihundertzwölf bis zur Tür.'),
      L(
        '{{f-nb-clean-pier|Yesterday the snow was clean the whole way. Not one print from the gate to the door. I spoiled it myself}}.',
        '{{f-nb-clean-pier|Dün kar baştan sona tertemizdi. Kapıdan sauna evine tek bir iz yoktu. Bozan ben oldum}}.',
        '{{f-nb-clean-pier|Gestern war der Schnee den ganzen Weg unberührt. Kein einziger Abdruck von der Pforte bis zur Tür. Zertreten habe ich ihn selbst}}.',
      ),
      L('And the chimney was smoking. I thought, Viggo’s early for once.', 'Bir de baca tütüyordu. Viggo bu sefer erkenci, diye düşündüm.', 'Und der Schornstein rauchte. Ich dachte: Viggo ist ausnahmsweise mal früh dran.'),
      // W41-D (P1 #6): the walk's own road to the fire: who could have seen that chimney in the night
      L('If you want to know whether it smoked in the night as well, ask the Ek girl. Banned or not, she swims off the slipway after dark, and you see the bathhouse end-on from there.', 'Gece de tütüp tütmediğini öğrenmek istiyorsanız Ek’lerin kızına sorun. Yasak olsun olmasın, karanlıkta kızaktan denize girer; oradan sauna evi tam karşıdan görünür.', 'Wenn Sie wissen wollen, ob er auch in der Nacht geraucht hat, fragen Sie das Ek-Mädchen. Verbot hin oder her, sie schwimmt nach Einbruch der Dunkelheit an der Slipanlage, und von dort sieht man die Stirnseite des Badehauses.'),
      L('(She takes a folded list from her glove and adds a line to it in pencil.) I hadn’t written that down. Now I have.', '(Eldiveninden katlanmış bir liste çıkarıp kurşun kalemle bir satır ekler.) Bunu yazmamıştım. Şimdi yazdım.', '(Sie zieht eine gefaltete Liste aus dem Handschuh und schreibt mit Bleistift eine Zeile dazu.) Das hatte ich nicht aufgeschrieben. Jetzt schon.'),
    ],
  },
];

export const analyses: CaseDefinition['analyses'] = [
  {
    id: 'a-nb-autopsy', evidenceId: 'ev-nb-doctor', discipline: 'autopsy', name: L('Full post-mortem', 'Tam otopsi', 'Vollständige Obduktion'),
    lockedReason: L('The coroner orders a full post-mortem only for a suspicious death.', 'Adli tıp tam otopsiyi yalnızca şüpheli bir ölümde ister.', 'Die Rechtsmedizin ordnet eine vollständige Obduktion nur bei einem verdächtigen Tod an.'),
    result: [L('The full examination, done on Friday afternoon.', 'Cuma öğleden sonra yapılan tam inceleme.', 'Die vollständige Untersuchung, Freitagnachmittag.')],
    conclusion: L('He was struck before he drowned.', 'Boğulmadan önce vurulmuş.', 'Er wurde geschlagen, bevor er ertrank.'),
    reveals: ['ev-nb-autopsy'],
    v2: { minutes: 240, locked: true },
  },
  {
    id: 'a-nb-hook', evidenceId: 'ev-nb-hook', discipline: 'trace', name: L('The boat hook (trace)', 'Kanca (iz)', 'Der Bootshaken (Spuren)'),
    result: [L('The iron head and its hinge under the microscope; the shaft swabbed end to end.', 'Demir baş ve menteşesi mikroskop altında; sap baştan sona sürüntü örneğiyle tarandı.', 'Der Eisenkopf und sein Gelenk unter dem Mikroskop; der Schaft von einem Ende zum anderen abgestrichen.')],
    conclusion: L('The head was wiped, but not well enough.', 'Baş silinmiş, ama yeterince değil.', 'Der Kopf wurde abgewischt, aber nicht gründlich genug.'),
    v2: { minutes: 180, facts: ['f-nb-hook-hair'] },
  },
  {
    // the night fork's default option starts it; "Someone kept the fire" unlocks it for everyone else
    id: 'a-nb-sauna', evidenceId: 'ev-nb-thermo', discipline: 'digital', name: L('Sauna thermometer data', 'Sauna termometresi verisi', 'Daten des Saunathermometers'),
    lockedReason: L('The treasurer exports the app’s data only with a signed request.', 'Sayman uygulamanın verisini ancak imzalı bir talep olursa çıkarıyor.', 'Die Kassenwartin exportiert die App-Daten nur gegen eine unterschriebene Anforderung.'),
    result: [L('Every reading the sauna sent on Thursday night and Friday morning.', 'Saunanın perşembe gecesi ve cuma sabahı gönderdiği bütün ölçümler.', 'Jeder Messwert, den die Sauna Donnerstagnacht und Freitagmorgen gesendet hat.')],
    conclusion: L('The stove was fed all night.', 'Soba bütün gece beslenmiş.', 'Im Ofen wurde die ganze Nacht nachgelegt.'),
    reveals: ['ev-nb-saunalog'],
    v2: { minutes: 120, locked: true },
  },
  {
    // "Still in the car park" makes the prosecutor ask whether she came back: the lock company's log answers more
    id: 'a-nb-pier', evidenceId: 'ev-nb-keypad', discipline: 'records', name: L('Pier gate codes (lock company)', 'İskele kapısı şifreleri (kilit firması)', 'Codes des Stegtors (Schließfirma)'),
    lockedReason: L('The lock company hands over its log only on the prosecutor’s request.', 'Kilit firması kaydını ancak savcılık isterse veriyor.', 'Die Schließfirma gibt ihr Protokoll nur auf Anforderung der Staatsanwaltschaft heraus.'),
    result: [L('Every code keyed in at the pier gate from Thursday evening to Friday morning.', 'Perşembe akşamından cuma sabahına kadar iskele kapısına girilen her şifre.', 'Jeder Code, der von Donnerstagabend bis Freitagmorgen am Stegtor eingegeben wurde.')],
    conclusion: L('Nobody keyed in at the gate during the night.', 'Gece boyunca kapıya kimse şifre girmedi.', 'In der Nacht hat niemand an der Pforte einen Code eingegeben.'),
    reveals: ['ev-nb-pierlog'],
    v2: { minutes: 360, locked: true },
  },
  {
    id: 'a-nb-photos', evidenceId: 'ev-nb-incident', discipline: 'digital', name: L('First officer’s photographs', 'İlk gelen polisin fotoğrafları', 'Fotos des ersten Beamten'),
    lockedReason: L('The digital lab has a queue; it wants a reason to put a uniform’s snapshots first.', 'Dijital laboratuvarda sıra var; bir ekip memurunun fotoğraflarını öne almak için bir sebep istiyor.', 'Das Digitallabor hat eine Warteschlange; es will einen Grund, die Schnappschüsse eines Streifenbeamten vorzuziehen.'),
    result: [L('The four frames on PC Haug’s camera card, enlarged.', 'Polis Memuru Haug’un hafıza kartındaki dört kare, büyütülmüş.', 'Die vier Aufnahmen auf der Speicherkarte von Polizeimeister Haug, vergrößert.')],
    conclusion: L('The pier and the staff space, as they were before anyone walked there.', 'İskele ve personel park yeri, kimse yürümeden önceki hâliyle.', 'Der Steg und der Personalstellplatz, wie sie waren, bevor jemand dort ging.'),
    reveals: ['ev-nb-photos'],
    v2: { minutes: 120, locked: true },
  },
];

export const statements: CaseDefinition['statements'] = [
  { id: 's-nb-ilse', speakerId: 'p-varga', lane: 'ilse', time: '06:40', truthful: true, text: L('Ilse Varga: found Tor at the foot of the ladder at 06:40; Viggo came out of the sauna.', 'Ilse Varga: Tor’u 06:40’ta merdivenin dibinde buldu; Viggo saunadan çıktı.', 'Ilse Varga: fand Tor um 06:40 unten an der Leiter; Viggo kam aus der Sauna.') },

  { id: 's-nb-viggo-home', speakerId: 'viggo', lane: 'viggo', time: '22:05', truthful: false, text: L('Viggo: signed out at 22:05 and drove home.', 'Viggo: 22:05’te çıkışını yazıp eve gitti.', 'Viggo: trug sich um 22:05 aus und fuhr nach Hause.') },
  { id: 's-nb-viggo-slept', speakerId: 'viggo', lane: 'viggo', time: '23:00', truthful: false, text: L('Viggo: stayed to talk, then fell asleep in the sauna; never saw Tor go into the water.', 'Viggo: konuşmak için kaldı, sonra saunada uyuyakaldı; Tor’un denize girdiğini hiç görmedi.', 'Viggo: blieb zum Reden, schlief dann in der Sauna ein; sah Tor nicht ins Wasser gehen.') },
  { id: 's-nb-viggo-0615', speakerId: 'viggo', lane: 'viggo', time: '06:15', truthful: false, text: L('Viggo: came at 06:15 on Friday to light the morning sauna.', 'Viggo: cuma sabahı 06:15’te sabah saunasını yakmaya geldi.', 'Viggo: kam am Freitag um 06:15, um die Morgensauna anzuheizen.') },
  { id: 's-nb-viggo-2009', speakerId: 'viggo', lane: 'viggo', truthful: false, text: L('Viggo: Tor was on the ladder the night Elias drowned.', 'Viggo: Elias’ın boğulduğu gece merdivende Tor vardı.', 'Viggo: In der Nacht, als Elias ertrank, stand Tor an der Leiter.') },
  { id: 's-nb-viggo-confession', speakerId: 'viggo', lane: 'viggo', time: '23:14', truthful: true, text: L('Viggo: struck Tor with the boat hook as he came up the ladder, to keep 2009 buried.', 'Viggo: 2009’u gömülü tutmak için Tor’a merdivenden çıkarken kancayla vurdu.', 'Viggo: schlug Tor mit dem Bootshaken, als er die Leiter heraufkam, damit 2009 begraben bleibt.') },

  { id: 's-nb-henny-home', speakerId: 'henny', lane: 'henny', time: '21:50', truthful: false, text: L('Henny: signed out at 21:50 and drove straight home.', 'Henny: 21:50’de çıkışını yazıp doğruca eve gitti.', 'Henny: trug sich um 21:50 aus und fuhr direkt nach Hause.') },
  { id: 's-nb-henny-car', speakerId: 'henny', lane: 'henny', time: '21:52', truthful: true, text: L('Henny: sat in her car in the car park until 23:08; saw Tor on the deck at 23:05.', 'Henny: 23:08’e kadar otoparkta arabasında oturdu; 23:05’te Tor’u güvertede gördü.', 'Henny: saß bis 23:08 im Auto auf dem Parkplatz; sah Tor um 23:05 auf dem Deck.') },
  { id: 's-nb-henny-calm', speakerId: 'henny', lane: 'henny', truthful: false, text: L('Henny: she and Tor only talked about the memorial.', 'Henny: Tor’la yalnızca anma törenini konuştular.', 'Henny: Sie und Tor sprachen nur über die Gedenkfeier.') },
  { id: 's-nb-henny-row', speakerId: 'henny', lane: 'henny', time: '21:30', truthful: true, text: L('Henny: shouted at Tor in the office; he promised to tell her everything on Sunday.', 'Henny: ofiste Tor’a bağırdı; Tor pazar günü ona her şeyi anlatacağına söz verdi.', 'Henny: schrie Tor im Büro an; er versprach, ihr am Sonntag alles zu sagen.') },

  { id: 's-nb-marit-home', speakerId: 'marit', lane: 'marit', time: '21:58', truthful: false, text: L('Marit: cycled home at 21:58 and went to bed.', 'Marit: 21:58’de bisikletle eve gidip yattı.', 'Marit: fuhr um 21:58 mit dem Rad nach Hause und ging ins Bett.') },
  { id: 's-nb-marit-swim', speakerId: 'marit', lane: 'marit', time: '23:38', truthful: true, text: L('Marit: swam alone at the slipway from 23:38 to 00:06, against the ban.', 'Marit: yasağa rağmen 23:38’den 00:06’ya kadar kızakta tek başına yüzdü.', 'Marit: schwamm trotz des Verbots von 23:38 bis 00:06 allein an der Slipanlage.') },
];

export const contradictions: CaseDefinition['contradictions'] = [
  { id: 'c-nb-0615', statementId: 's-nb-viggo-0615', evidenceId: 'ev-nb-pierlog', summary: L('Viggo says he came at 06:15. Nobody keyed in at the pier gate between 20:15 and 06:38.', 'Viggo 06:15’te geldiğini söylüyor. 20:15 ile 06:38 arasında iskele kapısına kimse şifre girmemiş.', 'Viggo sagt, er sei um 06:15 gekommen. Zwischen 20:15 und 06:38 hat niemand am Stegtor einen Code eingegeben.') },
  { id: 'c-nb-home', statementId: 's-nb-viggo-home', evidenceId: 'ev-nb-photos', summary: L('Viggo says he drove home at 22:05. At 06:59 his van stood behind the bathhouse under the night’s snow.', 'Viggo 22:05’te eve gittiğini söylüyor. 06:59’da minibüsü sauna evinin arkasında, gece yağan karın altında duruyordu.', 'Viggo sagt, er sei um 22:05 nach Hause gefahren. Um 06:59 stand sein Transporter hinter dem Badehaus, unter dem Schnee der Nacht.') },
  { id: 'c-nb-slept', statementId: 's-nb-viggo-slept', evidenceId: 'ev-nb-saunalog', summary: L('Viggo says he slept in the sauna. Someone fed its stove at 23:40, 01:50 and 04:20.', 'Viggo saunada uyuduğunu söylüyor. Biri sobayı 23:40’ta, 01:50’de ve 04:20’de beslemiş.', 'Viggo sagt, er habe in der Sauna geschlafen. Jemand hat um 23:40, 01:50 und 04:20 im Ofen nachgelegt.') },
  { id: 'c-nb-henny', statementId: 's-nb-henny-home', evidenceId: 'ev-nb-barrier', summary: L('Henny says she drove home at 21:50. Her car left the car park at 23:08.', 'Henny 21:50’de eve gittiğini söylüyor. Arabası otoparktan 23:08’de çıkmış.', 'Henny sagt, sie sei um 21:50 nach Hause gefahren. Ihr Wagen verließ den Parkplatz um 23:08.') },
  { id: 'c-nb-marit', statementId: 's-nb-marit-home', evidenceId: 'ev-nb-camera', summary: L('Marit says she went to bed after ten. At 23:38 a swimmer in a red head torch went in at the slipway.', 'Marit saat ondan sonra yattığını söylüyor. 23:38’de kırmızı kafa lambalı bir yüzücü kızaktan denize girmiş.', 'Marit sagt, sie sei nach zehn ins Bett gegangen. Um 23:38 ging jemand mit roter Stirnlampe an der Slipanlage ins Wasser.') },
];

export const accusation: CaseDefinition['accusation'] = {
  motives: [
    { id: 'm-nb-2009', text: L('To keep 2009 buried: on Sunday Tor would have told the boy’s mother who was really on the ladder', '2009’u gömülü tutmak: pazar günü Tor, çocuğun annesine merdivende aslında kimin olduğunu söyleyecekti', 'Damit 2009 begraben bleibt: Am Sonntag hätte Tor der Mutter des Jungen gesagt, wer wirklich an der Leiter stand') },
    { id: 'm-nb-revenge', text: L('Revenge for a son who drowned at that ladder', 'O merdivende boğulan bir oğlun intikamı', 'Rache für einen Sohn, der an dieser Leiter ertrank') },
    { id: 'm-nb-ban', text: L('A grudge over a ban on night swimming', 'Gece yüzüşü yasağı yüzünden duyulan kin', 'Groll über ein Verbot, nachts zu schwimmen') },
  ],
  methods: [
    { id: 'x-nb-hook', text: L('Struck with the boat hook as he came up the ladder, and left to drown', 'Merdivenden çıkarken kancayla vuruldu ve boğulmaya bırakıldı', 'Mit dem Bootshaken geschlagen, als er die Leiter heraufkam, und dem Ertrinken überlassen') },
    { id: 'x-nb-slip', text: L('Slipped on the iced ladder after aquavit', 'Akvavitten sonra buzlu merdivende kaydı', 'Nach dem Aquavit auf der vereisten Leiter ausgerutscht') },
    { id: 'x-nb-pushed', text: L('Pushed off the deck in the dark', 'Karanlıkta güverteden itildi', 'Im Dunkeln vom Deck gestoßen') },
  ],
  windows: [
    { id: 'w-nb-2309', text: L('23:09 – 23:20', '23:09 – 23:20', '23:09 – 23:20') },
    { id: 'w-nb-2150', text: L('21:50 – 22:05', '21:50 – 22:05', '21:50 – 22:05') },
    { id: 'w-nb-0050', text: L('After the snow stopped (00:50)', 'Kar dindikten sonra (00:50)', 'Nachdem der Schnee aufgehört hatte (00:50)') },
  ],
  correctWindowId: 'w-nb-2309',
  decisiveEvidence: ['ev-nb-gatelog', 'ev-nb-weather', 'ev-nb-saunalog', 'ev-nb-pierlog', 'ev-nb-photos', 'ev-nb-hook'],
  clearing: { henny: ['ev-nb-barrier', 'ev-nb-pierlog'], marit: ['ev-nb-camera', 'ev-nb-watch'], viggo: [] },
  keyContradictions: ['c-nb-0615', 'c-nb-home'],
  weights: { culprit: 30, motive: 15, method: 10, window: 10, evidence: 20, contradictions: 5, alternatives: 10 },
};

export const hints: CaseDefinition['hints'] = [
  {
    id: 'nb-h1', until: { deductions: ['d-nb-blow'] },
    text: L('Go out on the deck. A ladder leaves one kind of mark; the things that hang beside it can say who handled them last.', 'Güverteye çık. Bir merdiven bir tür iz bırakır; yanında asılı duran şeyler de en son kimin ellediğini söyleyebilir.', 'Gehen Sie raus aufs Deck. Eine Leiter hinterlässt eine Art Spur; was daneben hängt, kann verraten, wer es zuletzt in der Hand hatte.'),
  },
  {
    id: 'nb-h2', requires: { deductions: ['d-nb-blow'] }, until: { deductions: ['d-nb-time'] },
    text: L('The snow fell at a known minute. Look for what it covered, and for the gate that writes down who went down the ladder.', 'Kar belli bir dakikada yağmaya başladı. Neyi örttüğüne bak; merdivenden kimin indiğini yazan kapıya da.', 'Der Schnee fiel ab einer bekannten Minute. Sehen Sie nach, was er zugedeckt hat – und nach der Pforte, die aufschreibt, wer die Leiter hinunterging.'),
  },
  {
    id: 'nb-h3', requires: { deductions: ['d-nb-time'] }, until: { deductions: ['d-nb-fire'] },
    text: L('He never came back up. Ask the sauna what happened in it after that.', 'Bir daha hiç yukarı çıkmadı. Ondan sonra saunada ne olduğunu saunanın kendisine sor.', 'Er kam nie wieder herauf. Fragen Sie die Sauna, was danach in ihr geschah.'),
  },
  {
    id: 'nb-h4', requires: { deductions: ['d-nb-fire'] }, until: { deductions: ['d-nb-nobody'] },
    text: L('Someone kept the fire going. A pier under fresh snow is a long way to walk without being seen.', 'Biri ateşi yanık tuttu. Taze kar yağmış bir iskele, görünmeden yürümek için uzun bir yoldur.', 'Jemand hat das Feuer am Brennen gehalten. Ein Steg unter frischem Schnee ist ein langer Weg, wenn man nicht gesehen werden will.'),
  },
  {
    id: 'nb-h5', requires: { deductions: ['d-nb-nobody'] }, until: { deductions: ['d-nb-morning'] },
    text: L('Somebody said they came in the morning. Coming in leaves a mark too.', 'Biri sabah geldiğini söyledi. Gelmek de iz bırakır.', 'Jemand sagt, er sei am Morgen gekommen. Auch Kommen hinterlässt Spuren.'),
  },
  {
    id: 'nb-h6',
    text: L('Every story about Thursday night can be checked against something that kept count: the members’ book, the two gates, the barrier, the snow.', 'Perşembe gecesine dair her hikâye bir sayım tutan şeyle sınanabilir: üye defteri, iki kapı, bariyer, kar.', 'Jede Geschichte über die Donnerstagnacht lässt sich an etwas prüfen, das mitgezählt hat: am Mitgliederbuch, an den beiden Pforten, an der Schranke, am Schnee.'),
  },
];
