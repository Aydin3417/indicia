// SERVER-ONLY. Cold cases #1–#5 (authored order = calendar order). EN and TR side by side; the Turkish is written for
// the scene, not translated (docs/VOICE_GUIDE.md): the narrator says "sen", people say "siz" and "Komiser".
// Each case: exactly one item breaks the claim; every other line is consistent with it.
import { B, type ColdCase } from '../types.ts';

export const florist: ColdCase = {
  id: 'cc-monday-roses',
  trick: 'closed',
  title: B('The Monday roses', 'Pazartesi gülleri', 'Die Montagsrosen'),
  premise: B(
    'On Monday evening someone left a dozen red roses on Greta Lund’s doorstep — the same evening her late husband’s pilot logbooks vanished from her garden shed. Tomas Brink says the roses were his, a spur-of-the-moment gift, and that he never went near the shed.',
    'Pazartesi akşamı biri Greta Lund’un kapısının önüne bir düzine kırmızı gül bırakmış. Aynı akşam rahmetli kocasının kılavuz kaptan defterleri bahçedeki kulübeden kaybolmuş. Tomas Brink güllerin kendisinden olduğunu, aklına öyle estiği için aldığını, kulübeye yaklaşmadığını söylüyor.',
    'Am Montagabend hat jemand ein Dutzend rote Rosen vor Greta Lunds Haustür gelegt – am selben Abend, an dem die Lotsenbücher ihres verstorbenen Mannes aus dem Gartenschuppen verschwanden. Tomas Brink sagt, die Rosen seien von ihm, ein spontanes Geschenk, und in die Nähe des Schuppens sei er nie gekommen.',
  ),
  document: {
    kind: 'notice',
    title: B('Vik’s Flowers — notice in the shop window', 'Vik Çiçekçilik — vitrindeki duyuru', 'Blumen Vik – Aushang im Schaufenster'),
    lines: [
      { id: 'd1', text: B('VIK’S FLOWERS · Strandvej 22 · a family shop since 1964', 'VİK ÇİÇEKÇİLİK · Strandvej 22 · 1964’ten beri aile dükkânı', 'BLUMEN VIK · Strandvej 22 · Familienbetrieb seit 1964') },
      { id: 'd2', text: B('Fresh cut flowers every morning, wreaths, wedding and funeral orders.', 'Her sabah taze kesme çiçek; çelenk, düğün ve cenaze siparişleri.', 'Jeden Morgen frische Schnittblumen, dazu Kränze, Bestellungen für Hochzeiten und Trauerfeiern.') },
      { id: 'd3', text: B('Opening hours: weekdays 09:00–18:00.', 'Çalışma saatleri: hafta içi 09:00–18:00.', 'Öffnungszeiten: unter der Woche 09:00–18:00.') },
      { id: 'd4', text: B('Saturday 09:00–16:00. Sunday 10:00–13:00, at the harbour market stall only.', 'Cumartesi 09:00–16:00. Pazar 10:00–13:00, yalnızca liman pazarındaki tezgâhta.', 'Samstag 09:00–16:00. Sonntag 10:00–13:00, nur am Stand auf dem Hafenmarkt.') },
      { id: 'd5', text: B('This week: red roses €3 a stem, white €3.50, a dozen red for €30.', 'Bu hafta: kırmızı gül tanesi 3 €, beyaz 3,50 €, bir düzine kırmızı 30 €.', 'Diese Woche: rote Rosen 3 € das Stück, weiße 3,50 €, ein Dutzend rote für 30 €.') },
      { id: 'd6', text: B('Monday: closed all day. Flowers wanted for a Monday must be collected on the Saturday before.', 'Pazartesi: bütün gün kapalı. Pazartesiye çiçek isteyen, bir önceki cumartesi gelip alsın.', 'Montag: ganztägig geschlossen. Blumen für einen Montag sind am Samstag davor abzuholen.') },
      { id: 'd7', text: B('Every bouquet wrapped in our brown paper, free of charge. Gift cards €1.', 'Her buket bizim kahverengi kâğıdımıza ücretsiz sarılır. Hediye kartı 1 €.', 'Jeder Strauß wird kostenlos in unser braunes Papier gewickelt. Grußkarten 1 €.') },
      { id: 'd8', text: B('Cards accepted over €5. Thank you for keeping Strandvej alive.', '5 € üzeri kart geçer. Strandvej’i yaşattığınız için teşekkürler.', 'Kartenzahlung über 5 €. Danke, dass Sie den Strandvej am Leben halten.') },
    ],
  },
  suspect: {
    name: 'Tomas Brink',
    role: B('retired harbour clerk, Greta’s neighbour', 'emekli liman memuru, Greta’nın komşusu', 'Hafenbeamter im Ruhestand, Gretas Nachbar'),
    claim: B(
      'I didn’t plan a thing, Detective. On Monday, around five, I walked past Vik’s on Strandvej, bought a dozen red roses on a whim and went straight to Greta’s. Left them on the step. Never touched the shed.',
      'Hiçbir şey planlamadım, Komiser. Pazartesi beşe doğru Strandvej’deki Vik’in önünden geçiyordum, içimden geldi, bir düzine kırmızı gül aldım, doğru Greta’ya gittim. Kapının önüne bıraktım. Kulübeye elimi bile sürmedim.',
      'Ich hab gar nichts geplant. Am Montag, so gegen fünf, kam ich auf dem Strandvej bei Vik vorbei, hab aus einer Laune heraus ein Dutzend rote Rosen gekauft und bin direkt zu Greta. Hab sie auf die Stufe gelegt. Den Schuppen hab ich nicht angerührt.',
    ),
  },
  records: [
    { id: 'r1', label: B('Greta Lund, statement', 'Greta Lund, ifade', 'Greta Lund, Aussage'), text: B('The bell rang a little after half past five. Nobody there, just the roses on the step in Vik’s brown paper.', 'Zil beş buçuğu biraz geçe çaldı. Kimse yoktu, kapının önünde Vik’in kahverengi kâğıdına sarılı güller duruyordu.', 'Kurz nach halb sechs hat es geklingelt. Niemand da, nur die Rosen auf der Stufe, in Viks braunem Papier.') },
    { id: 'r2', label: B('Bus card, line 4', 'Otobüs kartı, 4 numaralı hat', 'Buskarte, Linie 4'), text: B('T. Brink — boarded at Harbour Square 16:48, left the bus at Strandvej 16:57.', 'T. Brink — Liman Meydanı’ndan 16:48’de bindi, Strandvej’de 16:57’de indi.', 'T. Brink – eingestiegen am Hafenplatz 16:48, ausgestiegen am Strandvej 16:57.') },
    { id: 'r3', label: B('Neighbour across the road', 'Karşı komşu', 'Nachbar gegenüber'), text: B('I saw a man carrying flowers up Greta’s path. Grey coat. I didn’t see his face.', 'Greta’nın bahçe yolunda elinde çiçekle bir adam gördüm. Gri paltolu. Yüzünü görmedim.', 'Ich hab einen Mann mit Blumen Gretas Gartenweg hinaufgehen sehen. Grauer Mantel. Das Gesicht hab ich nicht gesehen.') },
  ],
  answer: 'd6',
  proof: {
    question: B('What does the window notice prove?', 'Vitrindeki duyuru neyi kanıtlıyor?', 'Was beweist der Aushang im Schaufenster?'),
    options: [
      { id: 'a', text: B('The roses were bought before Monday: the visit was planned.', 'Güller pazartesiden önce alınmış: ziyaret planlıymış.', 'Die Rosen wurden vor Montag gekauft: Der Besuch war geplant.') },
      { id: 'b', text: B('Brink never went to Greta’s house.', 'Brink Greta’nın evine hiç gitmedi.', 'Brink war nie bei Gretas Haus.') },
      { id: 'c', text: B('Somebody else bought the roses at Vik’s that evening.', 'O akşam Vik’ten gülleri başka biri aldı.', 'Jemand anderes hat an diesem Abend die Rosen bei Vik gekauft.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'Vik’s is closed all day on Mondays, so nobody bought roses there on Monday at five. Flowers for a Monday are collected on the Saturday. Brink’s “spur of the moment” stop is false: he had the roses two days earlier, and the visit was planned.',
    'Vik pazartesi günleri bütün gün kapalı; pazartesi beşte oradan kimse gül alamaz. Pazartesiye çiçek, cumartesiden alınır. Brink’in “aklıma estiği için” hikâyesi yalan: güller iki gün önceden elindeymiş, ziyaret planlıymış.',
    'Vik hat montags ganztägig geschlossen; am Montag um fünf hat dort niemand Rosen gekauft. Blumen für einen Montag holt man am Samstag ab. Brinks „spontaner“ Halt ist erfunden: Er hatte die Rosen schon zwei Tage vorher, der Besuch war geplant.',
  ),
};

export const storm: ColdCase = {
  id: 'cc-quiet-storm',
  trick: 'weather',
  title: B('The storm nobody else heard', 'Kimsenin duymadığı fırtına', 'Der Sturm, den sonst keiner hörte'),
  premise: B(
    'In the night someone smashed the window of the tobacconist on Strandvej and emptied the till. Rune Eklund, night watchman at the boatyard across the road, heard nothing. He hands you his watch log.',
    'Gece biri Strandvej’deki tütüncünün camını indirip kasayı boşaltmış. Yolun karşısındaki tersanenin gece bekçisi Rune Eklund hiçbir şey duymamış. Sana nöbet defterini uzatıyor.',
    'In der Nacht hat jemand die Scheibe des Tabakladens am Strandvej eingeschlagen und die Kasse geleert. Rune Eklund, Nachtwächter auf der Bootswerft gegenüber, hat nichts gehört. Er reicht Ihnen sein Wachbuch.',
  ),
  document: {
    kind: 'log',
    title: B('Norrhavn boatyard — watch log, R. Eklund', 'Norrhavn tersanesi — nöbet defteri, R. Eklund', 'Werft Norrhavn – Wachbuch, R. Eklund'),
    lines: [
      { id: 'd1', text: B('Night of 3–4 August. On duty 21:55. Gate locked, dog fed, lamps checked.', '3–4 Ağustos gecesi. Nöbete 21:55’te başladım. Kapı kilitli, köpek doyuruldu, lambalar kontrol edildi.', 'Nacht vom 3. auf den 4. August. Dienstbeginn 21:55. Tor abgeschlossen, Hund gefüttert, Lampen geprüft.') },
      { id: 'd2', text: B('23:10 — Round of the sheds. All quiet. First drops of rain.', '23:10 — Hangarları dolaştım. Her şey sakin. Yağmur çiselemeye başladı.', '23:10 – Runde um die Schuppen. Alles ruhig. Erste Regentropfen.') },
      { id: 'd3', text: B('00:30 — Heavy rain, thunder out over the sea. Stayed in the hut.', '00:30 — Sağanak, denizin üstünde gök gürlüyor. Kulübede kaldım.', '00:30 – Starkregen, Donner draußen über dem Meer. In der Hütte geblieben.') },
      { id: 'd4', text: B('01:45 — Storm still going, rain loud on the tin roof. Radio on for the shipping forecast.', '01:45 — Fırtına sürüyor, yağmur teneke çatıda gümbür gümbür. Denizcilik bültenini dinlemek için radyoyu açtım.', '01:45 – Sturm hält an, Regen laut auf dem Blechdach. Radio an für den Seewetterbericht.') },
      { id: 'd5', text: B('02:30 — Nothing to be seen on Strandvej. Did not go out.', '02:30 — Strandvej’de görünen bir şey yok. Dışarı çıkmadım.', '02:30 – Auf dem Strandvej nichts zu sehen. Nicht rausgegangen.') },
      { id: 'd6', text: B('03:20 — Round of the sheds. Puddles everywhere, the slipway awash.', '03:20 — Hangarları dolaştım. Her yer su birikintisi, kızak su içinde.', '03:20 – Runde um die Schuppen. Überall Pfützen, die Slipanlage unter Wasser.') },
      { id: 'd7', text: B('05:50 — Off duty. Keys handed to Lars. Nothing to report.', '05:50 — Nöbet bitti. Anahtarlar Lars’a teslim edildi. Bildirilecek bir şey yok.', '05:50 – Dienstende. Schlüssel an Lars übergeben. Keine Vorkommnisse.') },
    ],
  },
  suspect: {
    name: 'Rune Eklund',
    role: B('night watchman, Norrhavn boatyard', 'gece bekçisi, Norrhavn tersanesi', 'Nachtwächter, Werft Norrhavn'),
    claim: B(
      'It was a proper storm, Detective. Thunder half the night and rain hammering on my roof. You couldn’t hear yourself think. A window could go in across the road and nobody would hear it. It’s all in my log.',
      'Düpedüz fırtınaydı, Komiser. Gecenin yarısı gök gürledi, yağmur çatımı dövüp durdu. İnsan kendi sesini duyamıyordu. Karşıda bir cam inse kimse duymazdı. Hepsi defterimde yazılı.',
      'Das war ein richtiger Sturm. Die halbe Nacht Donner, und der Regen hat auf mein Dach getrommelt. Man konnte keinen klaren Gedanken fassen. Da drüben hätte eine Scheibe zu Bruch gehen können, keiner hätte es gehört. Steht alles in meinem Buch.',
    ),
  },
  records: [
    { id: 'r1', label: B('Hallstedt weather station', 'Hallstedt meteoroloji istasyonu', 'Wetterstation Hallstedt'), text: B('Night of 3–4 August: clear and calm until 02:00, then mist. Rain: 0.0 mm. Lightning detector: no strikes within 50 km.', '3–4 Ağustos gecesi: 02:00’ye kadar açık ve rüzgârsız, sonra pus. Yağış: 0,0 mm. Yıldırım dedektörü: 50 km içinde düşen yok.', 'Nacht vom 3. auf den 4. August: klar und windstill bis 02:00, danach Dunst. Niederschlag: 0,0 mm. Blitzortung: keine Einschläge im Umkreis von 50 km.') },
    { id: 'r2', label: B('Tobacconist, owner', 'Tütüncü, dükkân sahibi', 'Tabakladen, Inhaber'), text: B('Locked up at 22:00. The till drawer was lying on the pavement when I came at seven.', '22:00’de kapattım. Yedide geldiğimde kasa çekmecesi kaldırımda yatıyordu.', 'Um 22:00 Uhr abgeschlossen. Als ich um sieben kam, lag die Kassenschublade auf dem Gehweg.') },
    { id: 'r3', label: B('Lars, day watchman', 'Lars, gündüz bekçisi', 'Lars, Tagwächter'), text: B('Rune gave me the keys at ten to six like always. Said it had been a long night.', 'Rune anahtarları her zamanki gibi altıya on kala verdi. Uzun bir gece oldu, dedi.', 'Rune hat mir die Schlüssel wie immer um zehn vor sechs gegeben. Meinte, es sei eine lange Nacht gewesen.') },
    { id: 'r4', label: B('Neighbour, Strandvej 31', 'Komşu, Strandvej 31', 'Nachbar, Strandvej 31'), text: B('My dog barked once at about one o’clock, then went quiet.', 'Köpeğim saat bire doğru bir kere havladı, sonra sustu.', 'Mein Hund hat gegen eins einmal gebellt, dann war er still.') },
  ],
  answer: 'r1',
  proof: {
    question: B('What does this tell you about the watch log?', 'Bu, nöbet defteri hakkında sana ne söylüyor?', 'Was sagt Ihnen das über das Wachbuch?'),
    options: [
      { id: 'a', text: B('It describes a storm that never happened: it was not written as the night went by.', 'Hiç olmamış bir fırtınayı anlatıyor: gece boyunca tutulmuş bir defter değil.', 'Es beschreibt einen Sturm, den es nie gab: Es wurde nicht im Lauf der Nacht geschrieben.') },
      { id: 'b', text: B('Eklund broke the window himself.', 'Camı Eklund kendisi kırdı.', 'Eklund hat die Scheibe selbst eingeschlagen.') },
      { id: 'c', text: B('The thief came by boat.', 'Hırsız tekneyle geldi.', 'Der Dieb kam mit dem Boot.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'The weather station measured no rain at all and no lightning within 50 km: a clear, calm night. Eklund’s thunder, his rain on the roof and his flooded slipway are invented. The log was written afterwards to explain why he heard nothing — which means he has something to hide about that night, even if it does not yet prove he took the till.',
    'Meteoroloji istasyonu o gece tek damla yağmur, 50 km içinde tek yıldırım ölçmemiş: açık ve durgun bir gece. Eklund’un gök gürültüsü, çatıdaki yağmuru, su basan kızağı uydurma. Defter, neden hiçbir şey duymadığını açıklamak için sonradan yazılmış. Kasayı onun aldığını henüz kanıtlamaz, ama o gece hakkında sakladığı bir şey var.',
    'Die Wetterstation hat keinen Tropfen Regen gemessen und keinen Blitz im Umkreis von 50 km: eine klare, ruhige Nacht. Eklunds Donner, sein Regen auf dem Dach, seine überflutete Slipanlage sind erfunden. Das Buch wurde hinterher geschrieben, um zu erklären, warum er nichts gehört hat. Er verbirgt also etwas über diese Nacht – auch wenn das noch nicht beweist, dass er die Kasse genommen hat.',
  ),
};

export const wrist: ColdCase = {
  id: 'cc-wrong-wrist',
  trick: 'handedness',
  title: B('The plaster cast', 'Alçı', 'Der Gips'),
  premise: B(
    'Someone signed the harbour master’s name on a fuel docket and filled a private boat with 180 litres of the town’s diesel. The handwriting expert says the forger wrote with the right hand. Elin Strand, the clerk who keeps the dockets, says she could not have held the pen.',
    'Biri liman başkanının imzasını bir yakıt fişine atmış ve belediyenin 180 litre mazotunu özel bir tekneye doldurmuş. Yazı uzmanına göre sahtekâr sağ elle yazmış. Fişleri tutan memur Elin Strand kalemi tutamayacağını söylüyor.',
    'Jemand hat den Namen des Hafenmeisters unter einen Tankschein gesetzt und ein Privatboot mit 180 Litern Diesel der Stadt betankt. Laut Schriftgutachter schrieb der Fälscher mit der rechten Hand. Elin Strand, die Angestellte, die die Tankscheine führt, sagt, sie hätte den Stift gar nicht halten können.',
  ),
  document: {
    kind: 'report',
    title: B('Hallstedt Health Centre — emergency clinic note', 'Hallstedt Sağlık Merkezi — acil servis notu', 'Gesundheitszentrum Hallstedt – Bericht der Notaufnahme'),
    lines: [
      { id: 'd1', text: B('HALLSTEDT HEALTH CENTRE · Emergency clinic · Saturday 7 February', 'HALLSTEDT SAĞLIK MERKEZİ · Acil servis · 7 Şubat Cumartesi', 'GESUNDHEITSZENTRUM HALLSTEDT · Notaufnahme · Samstag, 7. Februar') },
      { id: 'd2', text: B('Patient: Elin Strand, born 1988, clerk at the harbour office.', 'Hasta: Elin Strand, 1988 doğumlu, liman idaresinde memur.', 'Patientin: Elin Strand, geb. 1988, Angestellte im Hafenamt.') },
      { id: 'd3', text: B('Arrived 11:20 after a fall on an icy step on Ostkai. Fell forward onto both hands.', 'Ostkai’de buzlu bir basamakta düştükten sonra 11:20’de geldi. İki elinin üstüne kapaklanmış.', 'Eingetroffen 11:20 nach Sturz auf einer vereisten Stufe am Ostkai. Nach vorn auf beide Hände gefallen.') },
      { id: 'd4', text: B('X-ray: simple fracture of the left wrist. Right hand: bruising only, full movement.', 'Röntgen: sol el bileğinde basit kırık. Sağ el: yalnızca morluk, hareket tam.', 'Röntgen: einfache Fraktur des linken Handgelenks. Rechte Hand: nur Prellung, voll beweglich.') },
      { id: 'd5', text: B('Treatment: plaster cast from knuckles to elbow, to stay on for four weeks.', 'Tedavi: parmak boğumlarından dirseğe kadar alçı; dört hafta kalacak.', 'Behandlung: Gipsverband von den Fingerknöcheln bis zum Ellbogen, Tragedauer vier Wochen.') },
      { id: 'd6', text: B('Fit for desk work. No lifting over 2 kg. No driving while in plaster.', 'Masa başı işe engel yok. 2 kg üzeri yük kaldırmasın. Alçı çıkana kadar araç kullanmasın.', 'Arbeitsfähig für den Schreibtisch. Nicht mehr als 2 kg heben. Kein Autofahren mit Gips.') },
      { id: 'd7', text: B('Pain relief prescribed. Cast check and new X-ray on Monday 9 March.', 'Ağrı kesici yazıldı. Alçı kontrolü ve yeni röntgen 9 Mart Pazartesi.', 'Schmerzmittel verordnet. Gipskontrolle und neues Röntgenbild am Montag, 9. März.') },
      { id: 'd8', text: B('Signed: Dr. Petra Holm, duty doctor.', 'İmza: Dr. Petra Holm, nöbetçi hekim.', 'Gez. Dr. Petra Holm, diensthabende Ärztin.') },
    ],
  },
  suspect: {
    name: 'Elin Strand',
    role: B('clerk, harbour office', 'memur, liman idaresi', 'Angestellte, Hafenamt'),
    claim: B(
      'Look at my arm, Detective. I fell on the ice on the Saturday and broke my right wrist. I haven’t held a pen in that hand since. I’ve been typing with one finger all week, ask anyone.',
      'Kolumun hâline bakın, Komiser. Cumartesi buzda düştüm, sağ bileğim kırıldı. O günden beri o elle kalem tutamıyorum. Bütün hafta klavyeye tek parmakla yazdım, kime isterseniz sorun.',
      'Sehen Sie sich meinen Arm an. Ich bin am Samstag auf dem Eis gestürzt und hab mir das rechte Handgelenk gebrochen. Seitdem hatte ich in der Hand keinen Stift mehr. Ich tippe die ganze Woche mit einem Finger, fragen Sie, wen Sie wollen.',
    ),
  },
  records: [
    { id: 'r1', label: B('Handwriting report', 'Yazı inceleme raporu', 'Schriftgutachten'), text: B('The signature “H. Brandt” was written right-handed, with firm pressure and a slant to the right.', '“H. Brandt” imzası sağ elle atılmış; bastırarak, sağa yatık.', 'Die Unterschrift „H. Brandt“ wurde mit der rechten Hand geschrieben, mit festem Druck und Neigung nach rechts.') },
    { id: 'r2', label: B('Colleague at the harbour office', 'Liman idaresinden iş arkadaşı', 'Kollege im Hafenamt'), text: B('Poor Elin’s been in plaster all week, typing with one finger. Took her ages.', 'Zavallı Elin bütün hafta alçıyla dolaştı, klavyede tek parmakla yazdı. Her iş saatler sürdü.', 'Die arme Elin hatte die ganze Woche Gips und hat mit einem Finger getippt. Hat ewig gedauert.') },
    { id: 'r3', label: B('Fuel docket', 'Yakıt fişi', 'Tankschein'), text: B('Diesel, 180 litres, berth 9. Signed “H. Brandt”, Wednesday 11 February, 16:40.', 'Mazot, 180 litre, 9 numaralı rıhtım. İmza “H. Brandt”, 11 Şubat Çarşamba, 16:40.', 'Diesel, 180 Liter, Liegeplatz 9. Unterschrieben „H. Brandt“, Mittwoch, 11. Februar, 16:40.') },
    { id: 'r4', label: B('Harbour office rota', 'Liman idaresi nöbet çizelgesi', 'Dienstplan Hafenamt'), text: B('E. Strand on duty Wednesday 11 February, 08:00–17:00. H. Brandt at a conference in Lindby.', 'E. Strand 11 Şubat Çarşamba 08:00–17:00 görevde. H. Brandt Lindby’de bir toplantıda.', 'E. Strand im Dienst Mittwoch, 11. Februar, 08:00–17:00. H. Brandt auf einer Tagung in Lindby.') },
  ],
  answer: 'd4',
  proof: {
    question: B('What does the clinic note prove?', 'Acil servis notu neyi kanıtlıyor?', 'Was beweist der Bericht der Notaufnahme?'),
    options: [
      { id: 'a', text: B('Her writing hand was free: the cast gives her no alibi.', 'Yazı yazdığı eli serbestti: alçı ona mazeret olmaz.', 'Ihre Schreibhand war frei: Der Gips ist kein Alibi.') },
      { id: 'b', text: B('She forged the signature.', 'İmzayı o taklit etti.', 'Sie hat die Unterschrift gefälscht.') },
      { id: 'c', text: B('The doctor mixed up the X-rays.', 'Doktor röntgenleri karıştırdı.', 'Die Ärztin hat die Röntgenbilder verwechselt.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'The cast is real, but it is on her left wrist. Her right hand was only bruised, with full movement. Strand says she cannot hold a pen in her right hand — the clinic says she can. That does not prove she signed the docket, but her reason why she could not have is gone.',
    'Alçı gerçek, ama sol bileğinde. Sağ elinde yalnızca morluk var, hareketi tam. Strand sağ elle kalem tutamadığını söylüyor; acil servis notu tutabildiğini söylüyor. Fişi onun imzaladığı kanıtlanmış olmuyor, ama “imkânsız” dediği şey artık imkânsız değil.',
    'Der Gips ist echt, aber er sitzt am linken Handgelenk. Die rechte Hand war nur geprellt und voll beweglich. Strand sagt, sie könne rechts keinen Stift halten – die Notaufnahme sagt, sie kann. Das beweist nicht, dass sie den Tankschein unterschrieben hat, aber ihr Grund, warum sie es nicht gewesen sein kann, ist dahin.',
  ),
};

export const train: ColdCase = {
  id: 'cc-sunday-train',
  trick: 'timetable',
  title: B('The 15:20 to Lindby', 'Lindby’ye 15:20 treni', 'Der Zug um 15:20 nach Lindby'),
  premise: B(
    'On Sunday afternoon a small oil painting disappeared from the Ek family’s summer house in Kroken, which stands empty in winter. The owner’s nephew, Mats Ek, has a key. He says he spent the afternoon at his mother’s in Lindby.',
    'Pazar öğleden sonra Ek ailesinin Kroken’deki yazlığından küçük bir yağlıboya tablo kaybolmuş. Ev kışın boş duruyor. Ev sahibinin yeğeni Mats Ek’in anahtarı var. Öğleden sonrayı Lindby’de annesinin yanında geçirdiğini söylüyor.',
    'Am Sonntagnachmittag verschwand ein kleines Ölgemälde aus dem Sommerhaus der Familie Ek in Kroken, das im Winter leer steht. Der Neffe des Besitzers, Mats Ek, hat einen Schlüssel. Er sagt, er habe den Nachmittag bei seiner Mutter in Lindby verbracht.',
  ),
  document: {
    kind: 'timetable',
    title: B('North Coast Line — winter timetable', 'Kuzey Kıyı Hattı — kış tarifesi', 'Nordküstenbahn – Winterfahrplan'),
    lines: [
      { id: 'd1', text: B('NORTH COAST LINE · Hallstedt – Kroken – Lindby · valid until 31 March', 'KUZEY KIYI HATTI · Hallstedt – Kroken – Lindby · 31 Mart’a kadar geçerli', 'NORDKÜSTENBAHN · Hallstedt – Kroken – Lindby · gültig bis 31. März') },
      { id: 'd2', text: B('Hallstedt dep. 07:20 · 09:20 · 11:20 · 13:20 · 15:20 · 17:20', 'Hallstedt kalkış 07:20 · 09:20 · 11:20 · 13:20 · 15:20 · 17:20', 'Hallstedt ab 07:20 · 09:20 · 11:20 · 13:20 · 15:20 · 17:20') },
      { id: 'd3', text: B('Kroken dep. 07:41 · 09:41 · 11:41 · 13:41 · 15:41 · 17:41', 'Kroken kalkış 07:41 · 09:41 · 11:41 · 13:41 · 15:41 · 17:41', 'Kroken ab 07:41 · 09:41 · 11:41 · 13:41 · 15:41 · 17:41') },
      { id: 'd4', text: B('Lindby arr. 08:05 · 10:05 · 12:05 · 14:05 · 16:05 · 18:05', 'Lindby varış 08:05 · 10:05 · 12:05 · 14:05 · 16:05 · 18:05', 'Lindby an 08:05 · 10:05 · 12:05 · 14:05 · 16:05 · 18:05') },
      { id: 'd5', text: B('Return: Lindby dep. 17:40 · 19:05 · 21:05, all stopping at Kroken.', 'Dönüş: Lindby kalkış 17:40 · 19:05 · 21:05; hepsi Kroken’de durur.', 'Rückfahrt: Lindby ab 17:40 · 19:05 · 21:05, alle mit Halt in Kroken.') },
      { id: 'd6', text: B('The 15:20 and the 17:20 from Hallstedt run Monday to Friday only.', 'Hallstedt’ten 15:20 ve 17:20 seferleri yalnızca pazartesiden cumaya kadar çalışır.', 'Die Züge um 15:20 und 17:20 ab Hallstedt verkehren nur montags bis freitags.') },
      { id: 'd7', text: B('Bicycles carried free outside the morning rush. Dogs on a lead welcome.', 'Sabah yoğunluğu dışında bisiklet ücretsiz taşınır. Tasmalı köpekler kabul edilir.', 'Fahrräder außerhalb des morgendlichen Berufsverkehrs kostenlos. Hunde an der Leine willkommen.') },
      { id: 'd8', text: B('Tickets from the machine on the platform; bought on board, €2 extra.', 'Bilet perondaki makineden alınır; trende alınırsa 2 € fazla ödenir.', 'Fahrkarten am Automaten auf dem Bahnsteig; im Zug gelöst 2 € Aufschlag.') },
    ],
  },
  suspect: {
    name: 'Mats Ek',
    role: B('nephew of the owner', 'ev sahibinin yeğeni', 'Neffe des Besitzers'),
    claim: B(
      'I took the twenty past three from Hallstedt to Lindby, Detective, same as every Sunday. Had coffee with my mother, came back on the five past seven. The train goes through Kroken, sure, but I never got off.',
      'Hallstedt’ten üçü yirmi geçe kalkan trene bindim, Komiser, her pazar olduğu gibi. Annemle kahve içtim, yediyi beş geçe kalkanla döndüm. Tren Kroken’den geçiyor, doğru, ama ben inmedim.',
      'Ich hab den Zug um zwanzig nach drei von Hallstedt nach Lindby genommen, wie jeden Sonntag. Kaffee bei meiner Mutter, zurück mit dem um fünf nach sieben. Der Zug fährt durch Kroken, klar, aber ausgestiegen bin ich nicht.',
    ),
  },
  records: [
    { id: 'r1', label: B('Mats’s mother, Lindby', 'Mats’ın annesi, Lindby', 'Mats’ Mutter, Lindby'), text: B('Mats came at about four, as he always does on a Sunday, and left before seven.', 'Mats her pazar olduğu gibi saat dörde doğru geldi, yediden önce gitti.', 'Mats kam gegen vier, wie immer sonntags, und ist vor sieben wieder gegangen.') },
    { id: 'r2', label: B('Ticket found in his coat', 'Paltosundan çıkan bilet', 'Fahrkarte aus seinem Mantel'), text: B('Hallstedt → Lindby, single, €6.40. Platform machine, Sunday 12 January, 15:08.', 'Hallstedt → Lindby, tek yön, 6,40 €. Peron makinesi, 12 Ocak Pazar, 15:08.', 'Hallstedt → Lindby, einfache Fahrt, 6,40 €. Bahnsteigautomat, Sonntag, 12. Januar, 15:08.') },
    { id: 'r3', label: B('Neighbour in Kroken', 'Kroken’deki komşu', 'Nachbar in Kroken'), text: B('A grey car stood by the Eks’ gate from about three to half past. I thought it was the family.', 'Ek’lerin kapısının önünde üçten üç buçuğa kadar gri bir araba durdu. Aileden biri sandım.', 'Von etwa drei bis halb vier stand ein grauer Wagen am Tor der Eks. Ich dachte, das ist die Familie.') },
  ],
  answer: 'd6',
  proof: {
    question: B('What does the timetable prove?', 'Tarife neyi kanıtlıyor?', 'Was beweist der Fahrplan?'),
    options: [
      { id: 'a', text: B('There was no 15:20 train that Sunday: the ticket alone puts him on no train.', 'O pazar 15:20 treni yoktu: bilet tek başına onu hiçbir trene bindirmez.', 'An diesem Sonntag fuhr kein Zug um 15:20: Die Fahrkarte allein setzt ihn in keinen Zug.') },
      { id: 'b', text: B('His mother is lying about the visit.', 'Annesi ziyaret konusunda yalan söylüyor.', 'Seine Mutter lügt über den Besuch.') },
      { id: 'c', text: B('He drove the grey car to Kroken.', 'Kroken’e gri arabayla gitti.', 'Er ist mit dem grauen Wagen nach Kroken gefahren.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'The 15:20 from Hallstedt runs Monday to Friday only, and Ek says he took it on a Sunday. A ticket bought at 15:08 shows he stood at a machine, not that a train came. How he really got to Lindby — and when — is the next question.',
    'Hallstedt’ten 15:20 seferi yalnızca hafta içi çalışıyor; Ek ise pazar günü bindiğini söylüyor. 15:08’de alınmış bilet makinenin önünde durduğunu gösterir, tren geldiğini değil. Lindby’ye gerçekte nasıl ve ne zaman gittiği bir sonraki soru.',
    'Der Zug um 15:20 ab Hallstedt fährt nur montags bis freitags, und Ek will ihn an einem Sonntag genommen haben. Eine um 15:08 gekaufte Fahrkarte zeigt, dass er an einem Automaten stand, nicht, dass ein Zug kam. Wie er wirklich nach Lindby kam – und wann –, ist die nächste Frage.',
  ),
};

export const card: ColdCase = {
  id: 'cc-no-card',
  trick: 'currency',
  title: B('Cash only', 'Sadece nakit', 'Nur bar'),
  premise: B(
    'The night the chandlery’s safe on Ostkai was forced, a crowbar and a pair of work gloves were bought at the all-night counter of the filling station next door. Deckhand Ivo Marsh admits he was there, but says he only bought cigarettes.',
    'Ostkai’deki gemi malzemecisinin kasasının zorlandığı gece, bitişikteki benzin istasyonunun gece tezgâhından bir levye ve bir çift iş eldiveni alınmış. Gemici Ivo Marsh orada olduğunu kabul ediyor, ama sadece sigara aldığını söylüyor.',
    'In der Nacht, in der der Tresor des Schiffsausrüsters am Ostkai aufgebrochen wurde, kaufte jemand an der Nachtkasse der Tankstelle nebenan ein Brecheisen und ein Paar Arbeitshandschuhe. Matrose Ivo Marsh gibt zu, dort gewesen zu sein, sagt aber, er habe nur Zigaretten gekauft.',
  ),
  document: {
    kind: 'log',
    title: B('Ostkai Fuel — night counter journal', 'Ostkai Akaryakıt — gece tezgâhı dökümü', 'Ostkai Tankstelle – Journal der Nachtkasse'),
    lines: [
      { id: 'd1', text: B('OSTKAI FUEL · Night counter · Tuesday 18 November · cashier B. Rask', 'OSTKAI AKARYAKIT · Gece tezgâhı · 18 Kasım Salı · kasiyer B. Rask', 'OSTKAI TANKSTELLE · Nachtkasse · Dienstag, 18. November · Kasse: B. Rask') },
      { id: 'd2', text: B('23:41 · Pump 2 · diesel 31.2 litres · €52.10 · card ****8812', '23:41 · 2 numaralı pompa · mazot 31,2 litre · 52,10 € · kart ****8812', '23:41 · Zapfsäule 2 · Diesel 31,2 Liter · 52,10 € · Karte ****8812') },
      { id: 'd3', text: B('23:52 · Cigarettes, one pack · €8.90 · cash, given €20.00, change €11.10', '23:52 · Sigara, bir paket · 8,90 € · nakit, verilen 20,00 €, para üstü 11,10 €', '23:52 · Zigaretten, eine Schachtel · 8,90 € · bar, gegeben 20,00 €, zurück 11,10 €') },
      { id: 'd4', text: B('23:58 · Crowbar 60 cm · €14.50 · work gloves · €6.00 · total €20.50', '23:58 · Levye 60 cm · 14,50 € · iş eldiveni · 6,00 € · toplam 20,50 €', '23:58 · Brecheisen 60 cm · 14,50 € · Arbeitshandschuhe · 6,00 € · Summe 20,50 €') },
      { id: 'd5', text: B('23:58 · Paid by card ****3307 · contactless, no PIN asked', '23:58 · Kartla ödendi ****3307 · temassız, şifre sorulmadı', '23:58 · Bezahlt mit Karte ****3307 · kontaktlos, keine PIN verlangt') },
      { id: 'd6', text: B('00:07 · Coffee, large · €2.80 · cash', '00:07 · Büyük boy kahve · 2,80 € · nakit', '00:07 · Kaffee, groß · 2,80 € · bar') },
      { id: 'd7', text: B('00:15 · Shift report printed. Camera over the counter still out of order.', '00:15 · Vardiya raporu basıldı. Tezgâhın üstündeki kamera hâlâ arızalı.', '00:15 · Schichtbericht gedruckt. Kamera über der Kasse weiterhin defekt.') },
    ],
  },
  suspect: {
    name: 'Ivo Marsh',
    role: B('deckhand on the coaster Ingrid', 'Ingrid koster gemisinde gemici', 'Matrose auf dem Küstenfrachter Ingrid'),
    claim: B(
      'Cigarettes, Detective, that’s all. Paid with a twenty and got my change. I don’t even have a bank card — they shut mine in April and I never went back for another.',
      'Sigara, Komiser, o kadar. Yirmilik verdim, para üstümü aldım. Banka kartım bile yok; nisanda kapattılar, bir daha da gidip yenisini çıkarmadım.',
      'Zigaretten, sonst nichts. Mit einem Zwanziger bezahlt und mein Wechselgeld genommen. Ich hab nicht mal eine Bankkarte – die haben sie mir im April gesperrt, und ich hab mir nie eine neue geholt.',
    ),
  },
  records: [
    { id: 'r1', label: B('Hallstedt Savings Bank', 'Hallstedt Tasarruf Bankası', 'Sparkasse Hallstedt'), text: B('Account holder I. Marsh. Old card blocked 14 April; replacement card ****3307 sent 2 June, in use since.', 'Hesap sahibi I. Marsh. Eski kart 14 Nisan’da bloke edildi; yerine ****3307 numaralı kart 2 Haziran’da gönderildi, o günden beri kullanılıyor.', 'Kontoinhaber I. Marsh. Alte Karte am 14. April gesperrt; Ersatzkarte ****3307 am 2. Juni verschickt, seitdem in Gebrauch.') },
    { id: 'r2', label: B('Cashier B. Rask', 'Kasiyer B. Rask', 'Kassierer B. Rask'), text: B('A man bought cigarettes, went out, and someone came back for the tools a few minutes later. Same sort of cap, I think.', 'Bir adam sigara aldı, çıktı; birkaç dakika sonra biri aletler için geri geldi. Aynı türden bir kasket vardı galiba.', 'Ein Mann hat Zigaretten gekauft, ist raus, und ein paar Minuten später kam jemand wegen des Werkzeugs zurück. Die gleiche Art Mütze, glaube ich.') },
    { id: 'r3', label: B('Chandlery owner', 'Gemi malzemecisinin sahibi', 'Inhaber des Schiffsausrüsters'), text: B('The safe door was levered open. About €900 and the spare keys of three boats are gone.', 'Kasanın kapağı levyeyle açılmış. 900 € kadar para ve üç teknenin yedek anahtarları gitmiş.', 'Die Tresortür wurde aufgehebelt. Etwa 900 € und die Ersatzschlüssel von drei Booten sind weg.') },
  ],
  answer: 'r1',
  proof: {
    question: B('What does the bank’s letter prove?', 'Bankanın yazısı neyi kanıtlıyor?', 'Was beweist das Schreiben der Bank?'),
    options: [
      { id: 'a', text: B('Marsh has a working card — the very card that paid for the crowbar.', 'Marsh’ın çalışan bir kartı var: levyeyi ödeyen kartın ta kendisi.', 'Marsh hat eine gültige Karte – genau die, mit der das Brecheisen bezahlt wurde.') },
      { id: 'b', text: B('Marsh never bought the cigarettes.', 'Marsh sigarayı hiç almadı.', 'Marsh hat die Zigaretten nie gekauft.') },
      { id: 'c', text: B('The cashier sold the tools to someone else.', 'Kasiyer aletleri başkasına sattı.', 'Der Kassierer hat das Werkzeug an jemand anderen verkauft.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'Marsh swears he has had no card since April. The bank sent him a new one in June: ****3307, in use ever since. That is the card that paid for the crowbar and the gloves six minutes after his cigarettes. He did not only buy cigarettes.',
    'Marsh nisandan beri kartı olmadığına yemin ediyor. Banka ona haziranda yenisini göndermiş: ****3307, o günden beri kullanılıyor. Sigaradan altı dakika sonra levyeyle eldiveni ödeyen kart da bu. Sadece sigara almamış.',
    'Marsh schwört, er habe seit April keine Karte. Die Bank hat ihm im Juni eine neue geschickt: ****3307, seitdem in Gebrauch. Mit genau dieser Karte wurden Brecheisen und Handschuhe bezahlt, sechs Minuten nach seinen Zigaretten. Er hat nicht nur Zigaretten gekauft.',
  ),
};
