// SERVER-ONLY. Cold cases #31–#45. See batch1.ts for the rules.
import { B, type ColdCase } from '../types.ts';

export const coinsOnly: ColdCase = {
  id: 'cc-coins-only',
  trick: 'currency',
  title: B('Paid by card', 'Kartla ödedim', 'Mit Karte bezahlt'),
  premise: B(
    'At five past two on Friday a woman’s handbag was snatched on Market Square. The thief ran down the steps towards Ostkai. Torben Kvist, who was seen near the car park, says that at that moment he was at the parking machine, paying by card.',
    'Cuma günü ikiyi beş geçe Market Meydanı’nda bir kadının çantası kapılmış. Hırsız merdivenlerden Ostkai’ye doğru koşmuş. Otoparkın yakınında görülen Torben Kvist, o sırada park makinesinin başında kartla ödeme yaptığını söylüyor.',
    'Am Freitag um fünf nach zwei wurde einer Frau auf dem Marktplatz die Handtasche entrissen. Der Dieb rannte die Treppe hinunter zum Ostkai. Torben Kvist, der in der Nähe des Parkplatzes gesehen wurde, sagt, er habe in diesem Moment am Parkautomaten gestanden und mit Karte bezahlt.',
  ),
  document: {
    kind: 'notice',
    title: B('Ostkai car park — board by the machine', 'Ostkai otoparkı — makinenin yanındaki pano', 'Parkplatz Ostkai – Tafel neben dem Automaten'),
    lines: [
      { id: 'd1', text: B('OSTKAI CAR PARK · Pay and display · Hallstedt council', 'OSTKAI OTOPARKI · Öde ve camına koy · Hallstedt belediyesi', 'PARKPLATZ OSTKAI · Parkschein ziehen und auslegen · Stadt Hallstedt') },
      { id: 'd2', text: B('Charges Monday to Saturday, 08:00–18:00: €1.20 an hour, 4 hours at most.', 'Ücretli: pazartesi–cumartesi 08:00–18:00, saati 1,20 €, en çok 4 saat.', 'Gebührenpflichtig Montag bis Samstag, 08:00–18:00: 1,20 € pro Stunde, höchstens 4 Stunden.') },
      { id: 'd3', text: B('Sundays and public holidays free.', 'Pazar ve resmî tatillerde ücretsiz.', 'An Sonn- und Feiertagen kostenlos.') },
      { id: 'd4', text: B('Card reader out of order since 2 March. Coins only until further notice; no change given.', 'Kart okuyucu 2 Mart’tan beri arızalı. Yeni bir duyuruya kadar yalnızca bozuk para; para üstü verilmez.', 'Kartenleser seit 2. März außer Betrieb. Bis auf Weiteres nur Münzen; kein Wechselgeld.') },
      { id: 'd5', text: B('Tickets must be shown face up on the dashboard.', 'Bilet, yazılı yüzü yukarıda olacak şekilde ön camın altına konmalı.', 'Parkschein gut sichtbar, Vorderseite nach oben, hinter die Windschutzscheibe legen.') },
      { id: 'd6', text: B('No ticket: €40 fine, halved if paid within 7 days.', 'Biletsiz araca 40 € ceza; 7 gün içinde ödenirse yarısı.', 'Ohne Parkschein: 40 € Bußgeld, die Hälfte bei Zahlung innerhalb von 7 Tagen.') },
      { id: 'd7', text: B('Steps to Market Square at the north end, 300 m from this machine.', 'Market Meydanı’na çıkan merdiven kuzey uçta, bu makineden 300 m uzakta.', 'Treppe zum Marktplatz am Nordende, 300 m von diesem Automaten.') },
      { id: 'd8', text: B('The machine is emptied on Mondays and Thursdays. Questions about fines go to the town hall.', 'Makine pazartesi ve perşembe günleri boşaltılır. Cezalarla ilgili sorular belediyeye.', 'Der Automat wird montags und donnerstags geleert. Fragen zu Bußgeldern an das Rathaus.') },
    ],
  },
  suspect: {
    name: 'Torben Kvist',
    role: B('driver, seen near the car park', 'sürücü, otoparkın yakınında görülmüş', 'Autofahrer, in der Nähe des Parkplatzes gesehen'),
    claim: B(
      'At two o’clock I was at the Ostkai machine, Detective, paying with my bank card — the thing took ages to read it. Then I walked back to the car. I never went up to the square.',
      'Saat ikide Ostkai’deki makinenin başındaydım, Komiser, banka kartımla ödüyordum; makine kartı okuyana kadar yaş geçti. Sonra arabaya döndüm. Meydana hiç çıkmadım.',
      'Um zwei stand ich am Automaten am Ostkai und hab mit meiner Bankkarte bezahlt – das Ding hat ewig gebraucht, bis es die Karte gelesen hatte. Dann bin ich zurück zum Auto. Zum Platz rauf bin ich gar nicht.',
    ),
  },
  records: [
    { id: 'r1', label: B('Parking warden', 'Park görevlisi', 'Politesse'), text: B('Friday 6 March, 14:30: car HX-4412 (T. Kvist) shows a valid ticket, 13:58 to 16:00.', '6 Mart Cuma, 14:30: HX-4412 plakalı araçta (T. Kvist) geçerli bilet var, 13:58’den 16:00’ya.', 'Freitag, 6. März, 14:30: Wagen HX-4412 (T. Kvist) mit gültigem Parkschein, 13:58 bis 16:00.') },
    { id: 'r2', label: B('The woman robbed', 'Çantası çalınan kadın', 'Die bestohlene Frau'), text: B('A man in a green cap pulled the bag off my shoulder and ran for the steps.', 'Yeşil kasketli bir adam çantayı omzumdan çekip merdivenlere koştu.', 'Ein Mann mit grüner Mütze hat mir die Tasche von der Schulter gerissen und ist zur Treppe gerannt.') },
    { id: 'r3', label: B('Café on Market Square', 'Market Meydanı’ndaki kafe', 'Café am Marktplatz'), text: B('I saw the bag go at about five past two. He ran down the steps towards the car park.', 'Çantanın gittiğini ikiyi beş geçe gibi gördüm. Adam merdivenlerden otoparka doğru koştu.', 'Ich hab gesehen, wie die Tasche wegkam, so gegen fünf nach zwei. Er ist die Treppe runter zum Parkplatz gerannt.') },
  ],
  answer: 'd4',
  proof: {
    question: B('What does the board prove?', 'Pano neyi kanıtlıyor?', 'Was beweist die Tafel?'),
    options: [
      { id: 'a', text: B('Nobody paid by card at that machine: Kvist’s two o’clock is invented.', 'O makinede kimse kartla ödeyemezdi: Kvist’in saat ikisi uydurma.', 'An diesem Automaten konnte niemand mit Karte zahlen: Kvists zwei Uhr ist erfunden.') },
      { id: 'b', text: B('Kvist parked without a ticket.', 'Kvist biletsiz park etti.', 'Kvist hat ohne Parkschein geparkt.') },
      { id: 'c', text: B('The thief was the man in the green cap.', 'Hırsız yeşil kasketli adamdı.', 'Der Dieb war der Mann mit der grünen Mütze.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'The card reader had been out of order since 2 March: coins only. Nobody stood at that machine waiting for it to read a card. Kvist’s ticket was bought at 13:58, with coins, before the theft — and his account of where he was at two o’clock is made up.',
    'Kart okuyucu 2 Mart’tan beri arızalıydı: yalnızca bozuk para. O makinenin başında kartının okunmasını bekleyen olamaz. Kvist’in bileti hırsızlıktan önce, 13:58’de, bozuk parayla alınmış. Saat iki için kendine verdiği yer uydurma.',
    'Der Kartenleser war seit dem 2. März außer Betrieb: nur Münzen. Niemand stand an diesem Automaten und wartete darauf, dass er eine Karte liest. Kvists Parkschein wurde um 13:58 gekauft, mit Münzen, vor dem Diebstahl – und seine Angabe, wo er um zwei Uhr war, ist erfunden.',
  ),
};

export const drainedPool: ColdCase = {
  id: 'cc-drained-pool',
  trick: 'closed',
  title: B('Lengths on Tuesday', 'Salı akşamı kulaç', 'Bahnen am Dienstag'),
  premise: B(
    'On Tuesday evening, between six and seven, someone forced the offering box in the harbour chapel and took about €200. Verger Folke Aronsen has a key to the chapel. He says he was swimming lengths at the public baths at the time.',
    'Salı akşamı altıyla yedi arasında biri liman şapelindeki bağış kutusunu zorlayıp 200 € kadar almış. Şapelin anahtarı zangoç Folke Aronsen’de de var. O saatte halk havuzunda kulaç attığını söylüyor.',
    'Am Dienstagabend zwischen sechs und sieben brach jemand den Opferstock in der Hafenkapelle auf und nahm etwa 200 € mit. Küster Folke Aronsen hat einen Schlüssel zur Kapelle. Er sagt, er sei zu der Zeit im Hallenbad seine Bahnen geschwommen.',
  ),
  document: {
    kind: 'notice',
    title: B('Hallstedt public baths — opening times', 'Hallstedt halk havuzu — çalışma saatleri', 'Hallenbad Hallstedt – Öffnungszeiten'),
    lines: [
      { id: 'd1', text: B('HALLSTEDT PUBLIC BATHS · Ostkai · Opening times, autumn', 'HALLSTEDT HALK HAVUZU · Ostkai · Sonbahar çalışma saatleri', 'STÄDTISCHES HALLENBAD HALLSTEDT · Ostkai · Öffnungszeiten Herbst') },
      { id: 'd2', text: B('Monday to Friday 06:30–08:30 and 16:00–21:00. Saturday 09:00–17:00. Sunday closed.', 'Pazartesi–cuma 06:30–08:30 ve 16:00–21:00. Cumartesi 09:00–17:00. Pazar kapalı.', 'Montag bis Freitag 06:30–08:30 und 16:00–21:00. Samstag 09:00–17:00. Sonntag geschlossen.') },
      { id: 'd3', text: B('Week 45 (3–9 November): main pool closed and drained for retiling. Sauna and gym open as usual.', '45. hafta (3–9 Kasım): ana havuz fayans yenileme nedeniyle kapalı, suyu boşaltıldı. Sauna ve spor salonu her zamanki gibi açık.', 'Woche 45 (3.–9. November): Hauptbecken wegen neuer Fliesen geschlossen und abgelassen. Sauna und Fitnessraum wie gewohnt geöffnet.') },
      { id: 'd4', text: B('Lane swimming on Tuesdays and Thursdays, 18:00–19:30.', 'Kulvar yüzmesi salı ve perşembe 18:00–19:30.', 'Bahnenschwimmen dienstags und donnerstags, 18:00–19:30.') },
      { id: 'd5', text: B('Adult swim €5.50; ten-swim card €45. Lockers take a €1 coin.', 'Yetişkin girişi 5,50 €; on girişlik kart 45 €. Dolaplar 1 €’luk bozuk parayla çalışır.', 'Erwachsene 5,50 €; Zehnerkarte 45 €. Schließfächer nur mit 1-€-Münze.') },
      { id: 'd6', text: B('Children’s swimming lessons on Saturday mornings; book at the desk.', 'Çocuklara yüzme dersi cumartesi sabahları; kayıt danışmada.', 'Schwimmkurse für Kinder samstagvormittags; Anmeldung an der Kasse.') },
      { id: 'd7', text: B('Lost property kept at the desk for 30 days.', 'Kayıp eşyalar danışmada 30 gün saklanır.', 'Fundsachen werden 30 Tage an der Kasse aufbewahrt.') },
      { id: 'd8', text: B('Gym members may use the showers and lockers at any time. Towels for hire at the desk, €2.', 'Spor salonu üyeleri duşları ve dolapları her zaman kullanabilir. Danışmada havlu kiralanır, 2 €.', 'Mitglieder des Fitnessraums dürfen Duschen und Schließfächer jederzeit nutzen. Handtücher an der Kasse zu leihen, 2 €.') },
    ],
  },
  suspect: {
    name: 'Folke Aronsen',
    role: B('verger, harbour chapel', 'zangoç, liman şapeli', 'Küster, Hafenkapelle'),
    claim: B(
      'On Tuesday evening I was swimming my lengths at the baths, Detective, six till seven, same as every week. The chapel was locked when I left it at half past five.',
      'Salı akşamı havuzda kulaç atıyordum, Komiser, altıdan yediye, her hafta olduğu gibi. Beş buçukta çıktığımda şapel kilitliydi.',
      'Am Dienstagabend bin ich im Hallenbad meine Bahnen geschwommen, von sechs bis sieben, wie jede Woche. Die Kapelle war abgeschlossen, als ich um halb sechs gegangen bin.',
    ),
  },
  records: [
    { id: 'r1', label: B('Baths, desk log', 'Havuz, danışma kaydı', 'Hallenbad, Kassenbuch'), text: B('Tuesday 4 November: ten-swim card no. 118 (F. Aronsen) stamped at 17:58.', '4 Kasım Salı: 118 numaralı on girişlik kart (F. Aronsen) 17:58’de damgalandı.', 'Dienstag, 4. November: Zehnerkarte Nr. 118 (F. Aronsen) um 17:58 abgestempelt.') },
    { id: 'r2', label: B('Chapel warden', 'Şapel görevlisi', 'Kapellenwart'), text: B('Box found forced at 19:30. About €200 gone, by the weekly count.', 'Kutu 19:30’da zorlanmış bulundu. Haftalık sayıma göre 200 € kadar eksik.', 'Opferstock um 19:30 aufgebrochen vorgefunden. Laut Wochenzählung fehlen etwa 200 €.') },
    { id: 'r3', label: B('Chapel organist', 'Şapelin orgcusu', 'Organist der Kapelle'), text: B('Folke and I are the only ones with keys. I was in Lindby all day.', 'Anahtar yalnızca bende ve Folke’de var. Ben bütün gün Lindby’deydim.', 'Nur Folke und ich haben Schlüssel. Ich war den ganzen Tag in Lindby.') },
  ],
  answer: 'd3',
  proof: {
    question: B('What does the baths’ notice prove?', 'Havuzun duyurusu neyi kanıtlıyor?', 'Was beweist der Aushang des Hallenbads?'),
    options: [
      { id: 'a', text: B('Aronsen swam no lengths that Tuesday: his hour is unaccounted for.', 'Aronsen o salı kulaç atmadı: o bir saatin hesabı yok.', 'Aronsen ist an diesem Dienstag keine Bahnen geschwommen: Für die Stunde fehlt jede Erklärung.') },
      { id: 'b', text: B('Aronsen was never at the baths.', 'Aronsen havuza hiç gitmedi.', 'Aronsen war nie im Hallenbad.') },
      { id: 'c', text: B('The organist took the money.', 'Parayı orgcu aldı.', 'Der Organist hat das Geld genommen.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'Tuesday 4 November fell in week 45, when the main pool was closed and drained for retiling. Aronsen’s card was stamped at the desk at 17:58, so he did go in — but nobody swam lengths in an empty pool. Where he spent the hour between six and seven, he has not said.',
    '4 Kasım Salı 45. haftaya denk geliyor; o hafta ana havuz fayans için kapalı, suyu da boşaltılmıştı. Aronsen’in kartı 17:58’de danışmada damgalanmış, yani içeri girmiş. Ama boş havuzda kimse kulaç atamaz. Altıyla yedi arasındaki o bir saati nerede geçirdiğini söylemedi.',
    'Dienstag, der 4. November, fiel in Woche 45, als das Hauptbecken wegen neuer Fliesen geschlossen und abgelassen war. Aronsens Karte wurde um 17:58 an der Kasse abgestempelt, er ist also hineingegangen – aber in einem leeren Becken schwimmt niemand Bahnen. Wo er die Stunde zwischen sechs und sieben verbracht hat, sagt er nicht.',
  ),
};

export const postponedMatch: ColdCase = {
  id: 'cc-postponed-match',
  trick: 'sound',
  title: B('The winner in the last minute', 'Son dakika golü', 'Das Siegtor in letzter Minute'),
  premise: B(
    'On Wednesday evening a cyclist was knocked down on the coast road; the driver did not stop. She has a broken collarbone and will mend. Stig Borg’s car has a fresh dent in the bumper. He says he spent the evening at home with the radio on.',
    'Çarşamba akşamı sahil yolunda bir bisikletliye araba çarpmış; sürücü durmamış. Kadının köprücük kemiği kırık, iyileşecek. Stig Borg’un arabasının tamponunda yeni bir göçük var. Borg akşamı evde radyo dinleyerek geçirdiğini söylüyor.',
    'Am Mittwochabend wurde auf der Küstenstraße eine Radfahrerin angefahren; der Fahrer hielt nicht an. Sie hat ein gebrochenes Schlüsselbein und wird wieder gesund. Stig Borgs Wagen hat eine frische Delle in der Stoßstange. Er sagt, er habe den Abend zu Hause verbracht, das Radio an.',
  ),
  document: {
    kind: 'timetable',
    title: B('Radio Nord — evening listings', 'Radyo Nord — akşam yayın akışı', 'Radio Nord – Abendprogramm'),
    lines: [
      { id: 'd1', text: B('RADIO NORD · Wednesday 22 October · evening listings', 'RADYO NORD · 22 Ekim Çarşamba · akşam yayın akışı', 'RADIO NORD · Mittwoch, 22. Oktober · Abendprogramm') },
      { id: 'd2', text: B('18:00 News and the shipping forecast.', '18:00 Haberler ve denizcilik bülteni.', '18:00 Nachrichten und Seewetterbericht.') },
      { id: 'd3', text: B('18:30 Harbour Voices: the fish auction, past and present.', '18:30 Liman Sesleri: balık mezadının dünü ve bugünü.', '18:30 Hafenstimmen: die Fischauktion, früher und heute.') },
      { id: 'd4', text: B('18:55 Weather for the coast and the islands.', '18:55 Kıyı ve adalar için hava durumu.', '18:55 Wetter für die Küste und die Inseln.') },
      { id: 'd5', text: B('19:00 Football: Hallstedt v Lindby is postponed, the pitch is waterlogged. Music until 21:00 instead, no commentary.', '19:00 Futbol: Hallstedt–Lindby maçı, saha su altında kaldığı için ertelendi. Onun yerine 21:00’e kadar müzik; anlatım yok.', '19:00 Fußball: Hallstedt gegen Lindby ist verlegt, der Platz steht unter Wasser. Stattdessen Musik bis 21:00, ohne Reportage.') },
      { id: 'd6', text: B('21:00 News. 21:15 Late jazz from Bio Nord’s café.', '21:00 Haberler. 21:15 Bio Nord kafesinden gece cazı.', '21:00 Nachrichten. 21:15 Später Jazz aus dem Café des Bio Nord.') },
      { id: 'd7', text: B('Saturday 25 October, 15:00: Hallstedt v Lindby, live, with full commentary.', '25 Ekim Cumartesi, 15:00: Hallstedt–Lindby, canlı ve tam anlatımlı.', 'Samstag, 25. Oktober, 15:00: Hallstedt gegen Lindby, live, mit voller Reportage.') },
      { id: 'd8', text: B('Radio Nord broadcasts on 98.4 FM along the whole coast, from Lindby out to the islands.', 'Radyo Nord, Lindby’den adalara kadar bütün kıyı boyunca 98,4 FM’de yayında.', 'Radio Nord sendet auf 98,4 FM an der ganzen Küste, von Lindby bis hinaus zu den Inseln.') },
    ],
  },
  suspect: {
    name: 'Stig Borg',
    role: B('car owner, Kroken Road', 'araç sahibi, Kroken Yolu', 'Fahrzeughalter, Krokenweg'),
    claim: B(
      'I was home all evening with the radio on, Detective — Hallstedt against Lindby. I remember the winner in the last minute, about twenty to nine; I nearly fell off my chair. The dent’s from a post in the supermarket car park, weeks ago.',
      'Bütün akşam evdeydim, Komiser, radyo açıktı: Hallstedt–Lindby. Son dakika golünü hatırlıyorum, dokuza yirmi kala gibiydi; az kalsın sandalyeden düşüyordum. Göçük haftalar önce süpermarketin otoparkındaki direkten.',
      'Ich war den ganzen Abend zu Hause, das Radio lief – Hallstedt gegen Lindby. Ich weiß noch, das Siegtor in letzter Minute, so gegen zwanzig vor neun; ich wär fast vom Stuhl gefallen. Die Delle ist von einem Pfosten auf dem Supermarktparkplatz, vor Wochen.',
    ),
  },
  records: [
    { id: 'r1', label: B('The cyclist', 'Bisikletli', 'Die Radfahrerin'), text: B('A dark estate car came up fast behind me just after half past seven. It didn’t even slow down.', 'Yedi buçuğu biraz geçe koyu renk bir station wagon arkamdan hızla geldi. Yavaşlamadı bile.', 'Kurz nach halb acht kam ein dunkler Kombi schnell von hinten. Der hat nicht mal gebremst.') },
    { id: 'r2', label: B('Garage, Ostkai', 'Tamirhane, Ostkai', 'Werkstatt, Ostkai'), text: B('Stig Borg booked his car in for a bumper repair on Thursday morning. Urgent, he said.', 'Stig Borg perşembe sabahı arabasını tampon tamiri için yazdırdı. Acil, dedi.', 'Stig Borg hat seinen Wagen für Donnerstagmorgen zur Reparatur der Stoßstange angemeldet. Dringend, sagte er.') },
    { id: 'r3', label: B('Neighbour', 'Komşu', 'Nachbar'), text: B('Stig lives alone and has that radio on all day. You can hear it through the wall.', 'Stig yalnız yaşar, o radyo bütün gün açıktır. Duvardan duyulur.', 'Stig lebt allein, und bei ihm läuft den ganzen Tag das Radio. Man hört es durch die Wand.') },
  ],
  answer: 'd5',
  proof: {
    question: B('What does the listing prove?', 'Yayın akışı neyi kanıtlıyor?', 'Was beweist das Programm?'),
    options: [
      { id: 'a', text: B('There was no match on the radio: his evening at home is a story.', 'Radyoda maç yoktu: evde geçirdiği akşam uydurma.', 'Im Radio lief kein Spiel: Sein Abend zu Hause ist eine Geschichte.') },
      { id: 'b', text: B('Borg listened to a different station.', 'Borg başka bir istasyon dinledi.', 'Borg hat einen anderen Sender gehört.') },
      { id: 'c', text: B('Borg was driving the car that hit her.', 'Kadına çarpan arabayı Borg kullanıyordu.', 'Borg fuhr den Wagen, der sie angefahren hat.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'The match was postponed: Radio Nord played music from seven to nine, with no commentary. There was no last-minute winner to hear at twenty to nine. Borg’s evening by the radio is built on a game that was not played that night — it was played on Saturday, after he told his story.',
    'Maç ertelenmişti: Radyo Nord yediden dokuza anlatımsız müzik çaldı. Dokuza yirmi kala duyulacak bir son dakika golü yoktu. Borg’un radyo başındaki akşamı o akşam oynanmamış bir maçın üstüne kurulu. Maç cumartesi oynandı, yani o bu hikâyeyi anlattıktan sonra.',
    'Das Spiel war verlegt: Radio Nord spielte von sieben bis neun Musik, ohne Reportage. Um zwanzig vor neun gab es kein Siegtor in letzter Minute zu hören. Borgs Abend am Radio stützt sich auf ein Spiel, das an diesem Abend nicht stattfand – es wurde am Samstag gespielt, nachdem er seine Geschichte erzählt hatte.',
  ),
};

export const redSticker: ColdCase = {
  id: 'cc-red-sticker',
  trick: 'time',
  title: B('The parcel on the step', 'Basamaktaki paket', 'Das Paket auf der Stufe'),
  premise: B(
    'A new camera, delivered to Arne Toft’s front door on Kroken Road, was gone when he came home. His neighbour, Emma Strid, says it was still on his step when she left for work, so whoever took it came later in the day.',
    'Kroken Yolu’nda Arne Toft’un kapısına bırakılan yeni fotoğraf makinesi, Toft eve döndüğünde yerinde yokmuş. Komşusu Emma Strid, işe çıkarken paketin hâlâ basamakta durduğunu, yani alanın günün ilerleyen saatinde geldiğini söylüyor.',
    'Eine neue Kamera, an Arne Tofts Haustür im Krokenweg geliefert, war weg, als er nach Hause kam. Seine Nachbarin Emma Strid sagt, das Paket habe noch auf seiner Stufe gelegen, als sie zur Arbeit ging – wer es mitnahm, kam also später am Tag.',
  ),
  document: {
    kind: 'log',
    title: B('Nordpost parcels — tracking record', 'Nordpost kargo — takip kaydı', 'Nordpost Pakete – Sendungsverfolgung'),
    lines: [
      { id: 'd1', text: B('NORDPOST PARCELS · Tracking 7741 0092 · to A. Toft, Kroken Road 12', 'NORDPOST KARGO · Takip 7741 0092 · alıcı A. Toft, Kroken Yolu 12', 'NORDPOST PAKETE · Sendung 7741 0092 · an A. Toft, Krokenweg 12') },
      { id: 'd2', text: B('Monday 17 November, 06:05 — sorted at the Lindby depot.', '17 Kasım Pazartesi, 06:05 — Lindby deposunda ayrıştırıldı.', 'Montag, 17. November, 06:05 – im Depot Lindby sortiert.') },
      { id: 'd3', text: B('07:30 — loaded onto van 14, driver S. Berg.', '07:30 — 14 numaralı araca yüklendi, şoför S. Berg.', '07:30 – in Wagen 14 geladen, Fahrerin S. Berg.') },
      { id: 'd4', text: B('09:42 — delivered, left at the front door as the customer asked. Photo taken.', '09:42 — teslim edildi, müşterinin isteği üzerine kapının önüne bırakıldı. Fotoğraf çekildi.', '09:42 – zugestellt, wie vom Kunden gewünscht vor der Haustür abgelegt. Foto gemacht.') },
      { id: 'd5', text: B('Parcel: 2.4 kg, red FRAGILE sticker on two sides.', 'Paket: 2,4 kg, iki yüzünde kırmızı KIRILACAK etiketi.', 'Paket: 2,4 kg, roter Aufkleber ZERBRECHLICH auf zwei Seiten.') },
      { id: 'd6', text: B('Insured value €1,150. No signature needed.', 'Sigortalı değer 1.150 €. İmza gerekmiyor.', 'Versicherter Wert 1.150 €. Keine Unterschrift nötig.') },
      { id: 'd7', text: B('18:20 — customer reports the parcel missing.', '18:20 — müşteri paketin kayıp olduğunu bildirdi.', '18:20 – Kunde meldet das Paket als fehlend.') },
      { id: 'd8', text: B('A parcel left at the door is the customer’s responsibility once the delivery photo has been taken.', 'Kapıya bırakılan paket, teslim fotoğrafı çekildikten sonra müşterinin sorumluluğundadır.', 'Ein vor der Tür abgelegtes Paket liegt in der Verantwortung des Kunden, sobald das Zustellfoto gemacht ist.') },
    ],
  },
  suspect: {
    name: 'Emma Strid',
    role: B('neighbour, Kroken Road 14', 'komşu, Kroken Yolu 14', 'Nachbarin, Krokenweg 14'),
    claim: B(
      'I saw it on his step when I left for work, Detective — quarter past eight, big red sticker, I nearly tripped over it. So it went after that. Anyone could have walked by during the day.',
      'İşe çıkarken basamağında gördüm, Komiser; sekizi çeyrek geçiyordu, kocaman kırmızı etiketli, az kalsın takılıp düşüyordum. Demek ki ondan sonra gitti. Gün içinde yoldan geçen herkes alabilirdi.',
      'Ich hab es auf seiner Stufe gesehen, als ich zur Arbeit bin – Viertel nach acht, großer roter Aufkleber, ich bin fast drübergestolpert. Also ist es danach weggekommen. Tagsüber kann jeder vorbeigekommen sein.',
    ),
  },
  records: [
    { id: 'r1', label: B('Sanna Berg, driver', 'Sanna Berg, şoför', 'Sanna Berg, Fahrerin'), text: B('I put it by his door with the sticker facing out. The road was empty.', 'Kapısının yanına koydum, etiketi dışa bakıyordu. Yol bomboştu.', 'Ich hab es neben seine Tür gestellt, den Aufkleber nach außen. Die Straße war leer.') },
    { id: 'r2', label: B('Arne Toft', 'Arne Toft', 'Arne Toft'), text: B('Emma’s asked about that camera since I told her I’d ordered it. She knew it was coming Monday.', 'Sipariş ettiğimi söylediğimden beri Emma o makineyi soruyor. Pazartesi geleceğini biliyordu.', 'Emma fragt nach der Kamera, seit ich ihr erzählt hab, dass ich sie bestellt habe. Sie wusste, dass sie am Montag kommt.') },
    { id: 'r3', label: B('School crossing warden', 'Okul geçidi görevlisi', 'Schülerlotse'), text: B('A woman in a blue coat came out of the Tofts’ gate at about ten. I didn’t see her face.', 'Saat ona doğru Toft’ların bahçe kapısından mavi paltolu bir kadın çıktı. Yüzünü görmedim.', 'Gegen zehn kam eine Frau im blauen Mantel aus dem Gartentor der Tofts. Ihr Gesicht hab ich nicht gesehen.') },
  ],
  answer: 'd4',
  proof: {
    question: B('What does the tracking record prove?', 'Takip kaydı neyi kanıtlıyor?', 'Was beweist die Sendungsverfolgung?'),
    options: [
      { id: 'a', text: B('Strid could not have seen the parcel at 08:15: it was not there yet.', 'Strid paketi 08:15’te göremezdi: paket henüz orada değildi.', 'Strid kann das Paket um 08:15 nicht gesehen haben: Es war noch nicht da.') },
      { id: 'b', text: B('The driver kept the parcel.', 'Paketi şoför aldı.', 'Die Fahrerin hat das Paket behalten.') },
      { id: 'c', text: B('Toft hid the parcel himself.', 'Paketi Toft kendisi sakladı.', 'Toft hat das Paket selbst versteckt.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'The parcel was left at the door at 09:42. At quarter past eight it was still on a van. Strid describes a parcel she could not have seen when she says she saw it — red sticker and all — to push the theft later into the day. She knew what it looked like, and she knew it was coming.',
    'Paket kapıya 09:42’de bırakılmış. Sekizi çeyrek geçe hâlâ araçtaydı. Strid, gördüğünü söylediği saatte göremeyeceği bir paketi kırmızı etiketine kadar anlatıyor; hırsızlığı günün ilerleyen saatlerine itmek için. Paketin neye benzediğini biliyordu, geleceğini de biliyordu.',
    'Das Paket wurde um 09:42 vor die Tür gelegt. Um Viertel nach acht lag es noch im Wagen. Strid beschreibt ein Paket, das sie zur genannten Zeit nicht gesehen haben kann – samt rotem Aufkleber –, um den Diebstahl später in den Tag zu schieben. Sie wusste, wie es aussah, und sie wusste, dass es kommt.',
  ),
};

export const highRoof: ColdCase = {
  id: 'cc-high-roof',
  trick: 'capacity',
  title: B('Parked underground', 'Yeraltı otoparkı', 'In der Tiefgarage'),
  premise: B(
    'On Saturday night twenty sacks of builder’s rubble and an old bathtub were dumped in the car park of the Måsnes reserve. Builder Johan Tveit had taken out a bathroom that day. He says his van spent the night under Harbour Square.',
    'Cumartesi gecesi Måsnes korusunun otoparkına yirmi çuval moloz ve eski bir küvet dökülmüş. İnşaatçı Johan Tveit o gün bir banyo söküyordu. Minibüsünün geceyi Liman Meydanı’nın altında geçirdiğini söylüyor.',
    'Samstagnacht wurden zwanzig Säcke Bauschutt und eine alte Badewanne auf dem Parkplatz des Naturschutzgebiets Måsnes abgeladen. Bauunternehmer Johan Tveit hatte an dem Tag ein Bad herausgerissen. Er sagt, sein Transporter habe die Nacht unter dem Hafenplatz verbracht.',
  ),
  document: {
    kind: 'notice',
    title: B('Harbour Square car park — rules at the entrance', 'Liman Meydanı otoparkı — giriş kuralları', 'Tiefgarage Hafenplatz – Regeln an der Einfahrt'),
    lines: [
      { id: 'd1', text: B('HARBOUR SQUARE CAR PARK · Underground · 220 spaces · open 24 hours', 'LİMAN MEYDANI OTOPARKI · Yeraltı · 220 araçlık · 24 saat açık', 'TIEFGARAGE HAFENPLATZ · 220 Stellplätze · 24 Stunden geöffnet') },
      { id: 'd2', text: B('Maximum vehicle height 2.10 m. A height bar hangs before the barrier; taller vehicles cannot enter.', 'Azami araç yüksekliği 2,10 m. Bariyerden önce yükseklik çubuğu asılı; daha yüksek araçlar giremez.', 'Maximale Fahrzeughöhe 2,10 m. Vor der Schranke hängt ein Höhenbalken; höhere Fahrzeuge kommen nicht hinein.') },
      { id: 'd3', text: B('Take a ticket at the barrier. €2 an hour, €12 for 24 hours.', 'Bileti bariyerden alın. Saati 2 €, 24 saat 12 €.', 'Ticket an der Schranke ziehen. 2 € pro Stunde, 12 € für 24 Stunden.') },
      { id: 'd4', text: B('Pay at the machine by the lifts before you return to your vehicle.', 'Aracınıza dönmeden önce asansörlerin yanındaki makinede ödeyin.', 'Vor der Rückkehr zum Fahrzeug am Automaten bei den Aufzügen bezahlen.') },
      { id: 'd5', text: B('No trailers. Vehicles over 3,500 kg not allowed.', 'Römork giremez. 3.500 kg üstü araçlar alınmaz.', 'Keine Anhänger. Fahrzeuge über 3.500 kg nicht zugelassen.') },
      { id: 'd6', text: B('Lost tickets are charged at the 24-hour rate.', 'Kayıp bilet 24 saatlik ücretten hesaplanır.', 'Verlorene Tickets werden zum 24-Stunden-Tarif berechnet.') },
      { id: 'd7', text: B('Lifts to Harbour Square and Strandvej. Toilets on level 1.', 'Asansörler Liman Meydanı’na ve Strandvej’e çıkar. Tuvaletler 1. katta.', 'Aufzüge zum Hafenplatz und zum Strandvej. Toiletten auf Ebene 1.') },
    ],
  },
  suspect: {
    name: 'Johan Tveit',
    role: B('builder, Kroken', 'inşaatçı, Kroken', 'Bauunternehmer, Kroken'),
    claim: B(
      'Saturday night the van was under Harbour Square, Detective, bottom level. It’s the high-roof one — two and a half metres, I can stand up inside it — so I keep it somewhere dry. I’ve got the ticket.',
      'Cumartesi gecesi minibüs Liman Meydanı’nın altındaydı, Komiser, en alt katta. Yüksek tavanlı olanı; iki buçuk metre, içinde ayakta durabiliyorum. O yüzden kuru bir yerde tutarım. Bileti de bende.',
      'Samstagnacht stand der Transporter unter dem Hafenplatz, unterste Ebene. Es ist der mit Hochdach – zweieinhalb Meter, ich kann drin aufrecht stehen –, deshalb stell ich ihn ins Trockene. Das Ticket hab ich.',
    ),
  },
  records: [
    { id: 'r1', label: B('Ticket from Tveit’s wallet', 'Tveit’in cüzdanından çıkan bilet', 'Ticket aus Tveits Brieftasche'), text: B('Harbour Square car park, ticket 55120: in Saturday 19:02, paid Sunday 08:40, €12.', 'Liman Meydanı otoparkı, bilet 55120: giriş cumartesi 19:02, ödeme pazar 08:40, 12 €.', 'Tiefgarage Hafenplatz, Ticket 55120: Einfahrt Samstag 19:02, bezahlt Sonntag 08:40, 12 €.') },
    { id: 'r2', label: B('Reserve warden', 'Koru bekçisi', 'Aufseher, Naturschutzgebiet'), text: B('Sunday 07:00: twenty sacks and a bathtub by the gate. Tyre marks of a heavy van.', 'Pazar 07:00: kapının yanında yirmi çuval ve bir küvet. Ağır bir minibüsün lastik izleri.', 'Sonntag 07:00: zwanzig Säcke und eine Badewanne am Tor. Reifenspuren eines schweren Transporters.') },
    { id: 'r3', label: B('Tveit’s client', 'Tveit’in müşterisi', 'Tveits Auftraggeber'), text: B('Johan took the old bathroom out on Saturday. He said he’d take the rubble to the tip.', 'Johan cumartesi eski banyoyu söktü. Molozu çöplüğe götüreceğini söyledi.', 'Johan hat am Samstag das alte Bad herausgerissen. Er sagte, er bringt den Schutt zur Deponie.') },
  ],
  answer: 'd2',
  proof: {
    question: B('What does the car park board prove?', 'Otopark panosu neyi kanıtlıyor?', 'Was beweist die Tafel der Tiefgarage?'),
    options: [
      { id: 'a', text: B('His van could not have spent the night there: the ticket proves nothing.', 'Minibüsü geceyi orada geçiremezdi: bilet hiçbir şey kanıtlamaz.', 'Sein Transporter kann die Nacht nicht dort verbracht haben: Das Ticket beweist nichts.') },
      { id: 'b', text: B('Tveit parked a different car there.', 'Tveit oraya başka bir araba park etti.', 'Tveit hat dort einen anderen Wagen geparkt.') },
      { id: 'c', text: B('The reserve warden saw his van.', 'Koru bekçisi onun minibüsünü gördü.', 'Der Aufseher hat seinen Transporter gesehen.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'The car park takes nothing taller than 2.10 m, and Tveit boasts that his van is two and a half metres high. It never got past the height bar. A ticket shows someone pressed a button at the barrier; it does not put a 2.5-metre van underground while twenty sacks went to Måsnes.',
    'Otopark 2,10 m’den yüksek aracı almıyor; Tveit ise minibüsünün iki buçuk metre olmasıyla övünüyor. Minibüs yükseklik çubuğunu geçemezdi. Bilet, birinin bariyerde düğmeye bastığını gösterir; yirmi çuval Måsnes’e giderken iki buçuk metrelik bir minibüsü yerin altına koymaz.',
    'Die Tiefgarage nimmt nichts auf, was höher als 2,10 m ist, und Tveit prahlt damit, dass sein Transporter zweieinhalb Meter hoch ist. Er kam nie am Höhenbalken vorbei. Ein Ticket zeigt nur, dass jemand an der Schranke einen Knopf gedrückt hat; es stellt keinen 2,5-Meter-Transporter unter die Erde, während zwanzig Säcke nach Måsnes gingen.',
  ),
};

export const muralSelfie: ColdCase = {
  id: 'cc-mural-selfie',
  trick: 'photo',
  title: B('At the lighthouse', 'Fenerin önünde', 'Am Leuchtturm'),
  premise: B(
    'On Saturday afternoon, between two and four, the cash box went from the scout hut by Harbour Square. Scout leader Ronja Elv has a key. She says she spent the whole afternoon on Kolholm, and sends a photo of herself at the lighthouse.',
    'Cumartesi öğleden sonra, ikiyle dört arasında, Liman Meydanı’nın yanındaki izci kulübesinden para kutusu kaybolmuş. İzci lideri Ronja Elv’in anahtarı var. Bütün öğleden sonrayı Kolholm’da geçirdiğini söylüyor ve fenerin önünde çekilmiş bir fotoğrafını gönderiyor.',
    'Am Samstagnachmittag, zwischen zwei und vier, verschwand die Geldkassette aus der Pfadfinderhütte am Hafenplatz. Pfadfinderleiterin Ronja Elv hat einen Schlüssel. Sie sagt, sie sei den ganzen Nachmittag auf Kolholm gewesen, und schickt ein Foto von sich am Leuchtturm.',
  ),
  document: {
    kind: 'report',
    title: B('Photo from R. Elv’s phone — file details', 'R. Elv’in telefonundaki fotoğraf — dosya bilgileri', 'Foto von R. Elvs Handy – Dateiangaben'),
    lines: [
      { id: 'd1', text: B('Photo IMG_2231 from R. Elv’s phone. File details printed by Constable O. Viken.', 'R. Elv’in telefonundan IMG_2231 numaralı fotoğraf. Dosya bilgilerini polis memuru O. Viken yazdırdı.', 'Foto IMG_2231 von R. Elvs Handy. Dateiangaben ausgedruckt von Polizeimeister O. Viken.') },
      { id: 'd2', text: B('Picture: a woman smiling, sea behind her, a white lighthouse on the left.', 'Görüntü: gülümseyen bir kadın, arkasında deniz, solda beyaz bir fener.', 'Bild: eine lächelnde Frau, hinter ihr das Meer, links ein weißer Leuchtturm.') },
      { id: 'd3', text: B('Date taken: Saturday 14 June, 15:22.', 'Çekim tarihi: 14 Haziran Cumartesi, 15:22.', 'Aufnahmedatum: Samstag, 14. Juni, 15:22.') },
      { id: 'd4', text: B('Camera: rear lens. No filter. Not edited.', 'Kamera: arka lens. Filtre yok. Düzenlenmemiş.', 'Kamera: Rückkamera. Kein Filter. Nicht bearbeitet.') },
      { id: 'd5', text: B('Place saved by the phone with the picture: Harbour Square, Hallstedt, 30 m from the scout hut.', 'Telefonun fotoğrafla kaydettiği yer: Liman Meydanı, Hallstedt; izci kulübesine 30 m.', 'Vom Handy mit dem Bild gespeicherter Ort: Hafenplatz, Hallstedt, 30 m von der Pfadfinderhütte.') },
      { id: 'd6', text: B('The phone saves the place with every photo; the setting has not been changed this year.', 'Telefon her fotoğrafla yeri de kaydediyor; bu ayar bu yıl hiç değiştirilmemiş.', 'Das Handy speichert zu jedem Foto den Ort; die Einstellung wurde dieses Jahr nicht geändert.') },
      { id: 'd7', text: B('Sent to us by email on Monday, at our request. File size 3.1 MB.', 'İsteğimiz üzerine pazartesi e-postayla gönderildi. Dosya boyutu 3,1 MB.', 'Am Montag auf unsere Bitte per E-Mail geschickt. Dateigröße 3,1 MB.') },
    ],
  },
  suspect: {
    name: 'Ronja Elv',
    role: B('scout leader', 'izci lideri', 'Pfadfinderleiterin'),
    claim: B(
      'I was on Kolholm the whole afternoon, Detective. That photo’s me at the lighthouse at twenty past three — you can see the sea behind me. I didn’t come back to town till the evening.',
      'Bütün öğleden sonra Kolholm’daydım, Komiser. O fotoğrafta üçü yirmi geçe fenerin önündeyim; arkamda denizi görüyorsunuz. Şehre ancak akşam döndüm.',
      'Ich war den ganzen Nachmittag auf Kolholm. Auf dem Foto bin ich am Leuchtturm, zwanzig nach drei – Sie sehen ja das Meer hinter mir. In die Stadt bin ich erst am Abend zurück.',
    ),
  },
  records: [
    { id: 'r1', label: B('Harbour café', 'Liman kafesi', 'Hafencafé'), text: B('People take pictures in front of our wall all day. It’s a big painting of the sea.', 'Duvarımızın önünde bütün gün fotoğraf çekiliyor. Kocaman bir deniz resmi var.', 'Vor unserer Wand fotografieren sich den ganzen Tag Leute. Da ist ein großes Gemälde vom Meer.') },
    { id: 'r2', label: B('Scout treasurer', 'İzcilerin saymanı', 'Kassenwart der Pfadfinder'), text: B('The cash box held €340. It was there at two and gone at four.', 'Kutuda 340 € vardı. İkide yerindeydi, dörtte yoktu.', 'In der Kassette waren 340 €. Um zwei war sie da, um vier war sie weg.') },
    { id: 'r3', label: B('Scout group', 'İzci grubu', 'Pfadfindergruppe'), text: B('Four leaders have keys to the hut. Ronja is one of them.', 'Kulübenin anahtarı dört liderde var. Ronja da onlardan biri.', 'Vier Leiter haben Schlüssel zur Hütte. Ronja gehört dazu.') },
  ],
  answer: 'd5',
  proof: {
    question: B('What do the file details prove?', 'Dosya bilgileri neyi kanıtlıyor?', 'Was beweisen die Dateiangaben?'),
    options: [
      { id: 'a', text: B('At 15:22 she was on Harbour Square, beside the hut, not on Kolholm.', '15:22’de Kolholm’da değil, Liman Meydanı’nda, kulübenin yanındaydı.', 'Um 15:22 war sie am Hafenplatz, neben der Hütte, nicht auf Kolholm.') },
      { id: 'b', text: B('Someone else took the photo with her phone.', 'Fotoğrafı onun telefonuyla başkası çekti.', 'Jemand anders hat das Foto mit ihrem Handy gemacht.') },
      { id: 'c', text: B('The photo was edited.', 'Fotoğraf düzenlenmiş.', 'Das Foto wurde bearbeitet.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'Her own phone saved where the picture was taken: Harbour Square, 30 metres from the scout hut, at 15:22 — inside the two hours in which the cash box vanished. The “lighthouse” and the sea behind her are the painting on the harbour café’s wall. She was in town all along.',
    'Kendi telefonu fotoğrafın nerede çekildiğini kaydetmiş: Liman Meydanı, izci kulübesine 30 metre, saat 15:22; para kutusunun kaybolduğu iki saatin içinde. Arkasındaki “fener” ve deniz, liman kafesinin duvarındaki resim. Başından beri şehirdeymiş.',
    'Ihr eigenes Handy hat gespeichert, wo das Bild entstand: Hafenplatz, 30 Meter von der Pfadfinderhütte, um 15:22 – mitten in den zwei Stunden, in denen die Kassette verschwand. Der „Leuchtturm“ und das Meer hinter ihr sind das Gemälde an der Wand des Hafencafés. Sie war die ganze Zeit in der Stadt.',
  ),
};

export const halsted: ColdCase = {
  id: 'cc-halsted',
  trick: 'language',
  title: B('The letter in capitals', 'Büyük harfli mektup', 'Der Brief in Großbuchstaben'),
  premise: B(
    'The new owner of the harbour café has had an unsigned letter pushed through her door, threatening her if she does not close by Easter. Vera Grytten ran the old kiosk on that corner for twenty years until the council gave the lease to the café.',
    'Liman kafesinin yeni sahibinin kapısının altından, paskalyaya kadar kapatmazsa onu tehdit eden imzasız bir mektup atılmış. Vera Grytten, belediye kirayı kafeye verene kadar o köşedeki eski büfeyi yirmi yıl işletmişti.',
    'Die neue Besitzerin des Hafencafés hat einen anonymen Brief durch den Türschlitz bekommen: Man droht ihr, falls sie nicht bis Ostern schließt. Vera Grytten führte zwanzig Jahre lang den alten Kiosk an dieser Ecke, bis die Stadt die Pacht an das Café vergab.',
  ),
  document: {
    kind: 'letter',
    title: B('The unsigned letter', 'İmzasız mektup', 'Der anonyme Brief'),
    lines: [
      { id: 'd1', text: B('To the woman who runs the harbour café. Pushed through the door on Tuesday 17 February, no stamp.', 'Liman kafesini işleten kadına. 17 Şubat Salı günü kapının altından atıldı, pul yok.', 'An die Frau, die das Hafencafé führt. Am Dienstag, dem 17. Februar, durch die Tür geschoben, keine Briefmarke.') },
      { id: 'd2', text: B('EVERYONE IN HALSTED KNOWS WHAT YOU PUT IN YOUR FISH SOUP.', 'HALSTED’DE HERKES BALIK ÇORBANA NE KATTIĞINI BİLİYOR.', 'IN HALSTED WEISS JEDER, WAS DU IN DEINE FISCHSUPPE TUST.') },
      { id: 'd3', text: B('YOU TOOK A CORNER THAT WAS OURS LONG BEFORE YOU CAME.', 'SEN GELMEDEN ÇOK ÖNCE BİZİM OLAN BİR KÖŞEYİ ALDIN.', 'DU HAST DIR EINE ECKE GENOMMEN, DIE UNS GEHÖRTE, LANGE BEVOR DU KAMST.') },
      { id: 'd4', text: B('THE COUNCIL WILL HEAR ABOUT IT, AND SO WILL THE PAPER.', 'BELEDİYE DE DUYACAK, GAZETE DE.', 'DIE STADT WIRD DAVON HÖREN, UND DIE ZEITUNG AUCH.') },
      { id: 'd5', text: B('CLOSE BY EASTER OR THE WHOLE OF HALSTED WILL KNOW YOUR NAME.', 'PASKALYAYA KADAR KAPAT, YOKSA BÜTÜN HALSTED ADINI ÖĞRENİR.', 'MACH BIS OSTERN ZU, ODER GANZ HALSTED KENNT DEINEN NAMEN.') },
      { id: 'd6', text: B('No name. Blue capitals on squared paper torn from a pad. Folded in four.', 'İsim yok. Bir bloknottan koparılmış kareli kâğıda mavi büyük harfler. Dörde katlanmış.', 'Kein Name. Blaue Großbuchstaben auf kariertem Papier, von einem Block gerissen. Zweimal gefaltet.') },
      { id: 'd7', text: B('A second letter like it arrived on 24 February; the same paper and the same pen.', '24 Şubat’ta aynısından ikinci bir mektup geldi; aynı kâğıt, aynı kalem.', 'Am 24. Februar kam ein zweiter Brief dieser Art; dasselbe Papier, derselbe Stift.') },
    ],
  },
  suspect: {
    name: 'Vera Grytten',
    role: B('ran the corner kiosk for twenty years', 'köşedeki büfeyi yirmi yıl işletti', 'führte zwanzig Jahre den Eckkiosk'),
    claim: B(
      'I don’t write letters, Detective. Not to her, not to the council, not to anybody — never have. I said my piece to her face in January, and that was the end of it.',
      'Ben mektup yazmam, Komiser. Ne ona, ne belediyeye, ne başka birine; hiç yazmadım. Ocakta söyleyeceğimi yüzüne söyledim, orada bitti.',
      'Ich schreibe keine Briefe. Nicht an sie, nicht an die Stadt, an niemanden – hab ich nie. Ich hab ihr im Januar ins Gesicht gesagt, was ich zu sagen hatte, und damit war es erledigt.',
    ),
  },
  records: [
    { id: 'r1', label: B('Café owner', 'Kafe sahibi', 'Besitzerin des Cafés'), text: B('Vera had the kiosk on this corner for twenty years. The council gave me the lease in January.', 'Vera bu köşedeki büfeyi yirmi yıl işletti. Belediye kirayı ocakta bana verdi.', 'Vera hatte den Kiosk an dieser Ecke zwanzig Jahre lang. Die Stadt hat mir im Januar die Pacht gegeben.') },
    { id: 'r2', label: B('Council post book', 'Belediye gelen evrak defteri', 'Posteingangsbuch der Stadt'), text: B('Received 3 February: a handwritten complaint about gulls on the fish hall roof, signed V. Grytten. Spells the town “Halsted” throughout.', '3 Şubat’ta geldi: balık halinin çatısındaki martılar hakkında el yazısı bir şikâyet, imza V. Grytten. Kentin adını baştan sona “Halsted” diye yazıyor.', 'Eingang 3. Februar: handschriftliche Beschwerde über Möwen auf dem Dach der Fischhalle, unterschrieben V. Grytten. Schreibt den Ort durchweg „Halsted“.') },
    { id: 'r3', label: B('Newsagent, Strandvej', 'Gazete bayii, Strandvej', 'Zeitungsladen, Strandvej'), text: B('Squared pads like that? We sell a dozen a week. So does the kiosk at the bus station.', 'Öyle kareli bloknot mu? Haftada bir düzine satarız. Otogardaki büfe de satar.', 'Solche karierten Blöcke? Davon verkaufen wir ein Dutzend die Woche. Der Kiosk am Busbahnhof auch.') },
  ],
  answer: 'r2',
  proof: {
    question: B('What does the council’s post book prove?', 'Belediyenin evrak defteri neyi kanıtlıyor?', 'Was beweist das Posteingangsbuch der Stadt?'),
    options: [
      { id: 'a', text: B('Grytten does write letters — and misspells the town just as the unsigned one does.', 'Grytten mektup yazıyor; üstelik kentin adını imzasız mektuptaki gibi yanlış yazıyor.', 'Grytten schreibt sehr wohl Briefe – und verschreibt den Ortsnamen genau wie der anonyme Brief.') },
      { id: 'b', text: B('The café owner wrote the letter herself.', 'Mektubu kafe sahibi kendisi yazdı.', 'Die Café-Besitzerin hat den Brief selbst geschrieben.') },
      { id: 'c', text: B('The council leaked the complaint.', 'Şikâyeti belediye sızdırdı.', 'Die Stadt hat die Beschwerde weitergegeben.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'Grytten says she has never written to anyone, the council included. The council’s own post book holds a letter from her, two weeks before the first threat — and it spells the town “Halsted”, the same slip that runs through the unsigned letter. Not proof of the threats yet, but her “never” is gone.',
    'Grytten belediye dahil kimseye hiç yazmadığını söylüyor. Belediyenin kendi evrak defterinde, ilk tehditten iki hafta önce ondan gelmiş bir mektup var. Üstelik kentin adını “Halsted” diye yazıyor; imzasız mektupta baştan sona geçen aynı hata. Tehditleri henüz kanıtlamaz, ama “hiç yazmadım” lafının artık bir hükmü yok.',
    'Grytten sagt, sie habe nie jemandem geschrieben, auch der Stadt nicht. Im Posteingangsbuch der Stadt liegt ein Brief von ihr, zwei Wochen vor der ersten Drohung – und darin steht „Halsted“, derselbe Fehler, der sich durch den anonymen Brief zieht. Noch kein Beweis für die Drohungen, aber ihr „nie“ ist hin.',
  ),
};

export const firstWages: ColdCase = {
  id: 'cc-first-wages',
  trick: 'age',
  title: B('Bought with my first wages', 'İlk maaşımla aldım', 'Von meinem ersten Lohn gekauft'),
  premise: B(
    'In August the old wooden boat Ellida vanished from the shed of the Kroken boat museum. She has turned up in Tor Hagen’s boathouse, fresh paint and all. Hagen says the boat is his and always was.',
    'Ağustosta eski ahşap tekne Ellida, Kroken tekne müzesinin hangarından kaybolmuştu. Şimdi Tor Hagen’in kayıkhanesinde çıktı, üstelik yeni boyanmış. Hagen teknenin kendisine ait olduğunu, hep de öyle olduğunu söylüyor.',
    'Im August verschwand das alte Holzboot Ellida aus dem Schuppen des Bootsmuseums Kroken. Jetzt ist es in Tor Hagens Bootshaus aufgetaucht, frisch gestrichen. Hagen sagt, das Boot gehöre ihm und habe ihm immer gehört.',
  ),
  document: {
    kind: 'report',
    title: B('Hallstedt boat register — entry for Ellida', 'Hallstedt tekne sicili — Ellida kaydı', 'Bootsregister Hallstedt – Eintrag Ellida'),
    lines: [
      { id: 'd1', text: B('HALLSTEDT BOAT REGISTER · Entry 0331 · wooden motor boat Ellida', 'HALLSTEDT TEKNE SİCİLİ · Kayıt 0331 · ahşap motorlu tekne Ellida', 'BOOTSREGISTER HALLSTEDT · Eintrag 0331 · Holzmotorboot Ellida') },
      { id: 'd2', text: B('Built 1961 at the Norrhavn yard. Larch on oak, 7.2 m.', '1961’de Norrhavn tersanesinde yapıldı. Meşe üstüne karaçam, 7,2 m.', 'Gebaut 1961 auf der Werft Norrhavn. Lärche auf Eiche, 7,2 m.') },
      { id: 'd3', text: B('Owner 1961–1984: Johan Myr, fisherman, Kroken.', '1961–1984 sahibi: Johan Myr, balıkçı, Kroken.', 'Eigner 1961–1984: Johan Myr, Fischer, Kroken.') },
      { id: 'd4', text: B('1984: sold by J. Myr. The buyer never registered the change.', '1984: J. Myr tarafından satıldı. Alıcı değişikliği hiç tescil ettirmedi.', '1984: von J. Myr verkauft. Der Käufer hat den Wechsel nie eintragen lassen.') },
      { id: 'd5', text: B('2019: boat given to the Kroken boat museum by an estate. Papers attached.', '2019: tekne bir terekeden Kroken tekne müzesine bağışlandı. Belgeler ekte.', '2019: Boot aus einem Nachlass dem Bootsmuseum Kroken geschenkt. Unterlagen anbei.') },
      { id: 'd6', text: B('Reported stolen from the museum shed by the curator, 2 September.', '2 Eylül’de küratör tarafından müze hangarından çalındığı bildirildi.', 'Am 2. September vom Kurator als aus dem Museumsschuppen gestohlen gemeldet.') },
      { id: 'd7', text: B('Marks: brass plate on the transom reading ELLIDA 1961; a cracked oarlock on the port side.', 'Ayırt edici işaretler: kıçta ELLIDA 1961 yazılı pirinç levha; iskele tarafında çatlak bir ıskarmoz.', 'Merkmale: Messingschild am Spiegel mit der Aufschrift ELLIDA 1961; eine gesprungene Dolle an Backbord.') },
      { id: 'd8', text: B('Hull surveyed by the museum in 2020: sound, repainted white.', 'Gövde 2020’de müze tarafından incelendi: sağlam, beyaza boyandı.', 'Rumpf 2020 vom Museum begutachtet: gesund, weiß neu gestrichen.') },
    ],
  },
  suspect: {
    name: 'Tor Hagen',
    role: B('owner of the boathouse, Kroken', 'kayıkhane sahibi, Kroken', 'Besitzer des Bootshauses, Kroken'),
    claim: B(
      'That boat’s mine, Detective. I bought the Ellida off old Myr in 1984 and paid for her with my first wages from the fish hall. I lent her out years ago, and now I’ve taken back what’s mine.',
      'O tekne benim, Komiser. Ellida’yı 1984’te ihtiyar Myr’den aldım, parasını balık halinden aldığım ilk maaşımla ödedim. Yıllar önce ödünç verdim, şimdi de malımı geri aldım.',
      'Das Boot gehört mir. Ich hab die Ellida 1984 dem alten Myr abgekauft und mit meinem ersten Lohn aus der Fischhalle bezahlt. Ich hab sie vor Jahren verliehen, und jetzt hab ich mir zurückgeholt, was mir gehört.',
    ),
  },
  records: [
    { id: 'r1', label: B('Population register', 'Nüfus kaydı', 'Melderegister'), text: B('Tor Hagen, born 11 May 1979, Kroken. Employed at the fish hall since 1997.', 'Tor Hagen, 11 Mayıs 1979 doğumlu, Kroken. 1997’den beri balık halinde çalışıyor.', 'Tor Hagen, geboren am 11. Mai 1979, Kroken. Seit 1997 in der Fischhalle beschäftigt.') },
    { id: 'r2', label: B('Museum curator', 'Müze küratörü', 'Kurator des Museums'), text: B('The Ellida came to us in 2019. She vanished from the shed in August.', 'Ellida bize 2019’da geldi. Ağustosta hangardan kayboldu.', 'Die Ellida kam 2019 zu uns. Im August verschwand sie aus dem Schuppen.') },
    { id: 'r3', label: B('Neighbour, Kroken', 'Komşu, Kroken', 'Nachbar, Kroken'), text: B('Tor’s had a wooden boat in that boathouse since the end of August. Painted her blue.', 'Ağustos sonundan beri Tor’un kayıkhanesinde ahşap bir tekne var. Maviye boyadı.', 'Tor hat seit Ende August ein Holzboot in seinem Bootshaus. Hat es blau gestrichen.') },
  ],
  answer: 'r1',
  proof: {
    question: B('What does the population register prove?', 'Nüfus kaydı neyi kanıtlıyor?', 'Was beweist das Melderegister?'),
    options: [
      { id: 'a', text: B('Hagen did not buy the boat with his wages in 1984: he was five.', 'Hagen 1984’te tekneyi maaşıyla almadı: beş yaşındaydı.', 'Hagen hat das Boot 1984 nicht von seinem Lohn gekauft: Er war fünf.') },
      { id: 'b', text: B('Hagen’s father bought the boat.', 'Tekneyi Hagen’in babası aldı.', 'Hagens Vater hat das Boot gekauft.') },
      { id: 'c', text: B('The museum’s papers are forged.', 'Müzenin belgeleri sahte.', 'Die Unterlagen des Museums sind gefälscht.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'Hagen was born in May 1979. In 1984 he was five years old, and he started at the fish hall in 1997. No five-year-old bought a boat with his first wages. Whoever bought the Ellida from Myr, it was not Tor Hagen.',
    'Hagen 1979 mayısında doğmuş. 1984’te beş yaşındaydı; balık halinde de 1997’de çalışmaya başlamış. Beş yaşında bir çocuk ilk maaşıyla tekne almaz. Ellida’yı Myr’den kim aldıysa, o Tor Hagen değil.',
    'Hagen wurde im Mai 1979 geboren. 1984 war er fünf Jahre alt, und in der Fischhalle fing er 1997 an. Kein Fünfjähriger kauft von seinem ersten Lohn ein Boot. Wer auch immer die Ellida von Myr gekauft hat – Tor Hagen war es nicht.',
  ),
};

export const cliffBeach: ColdCase = {
  id: 'cc-cliff-beach',
  trick: 'tide',
  title: B('Under the cliffs', 'Falezlerin dibinde', 'Unter den Klippen'),
  premise: B(
    'On Sunday morning someone got into the Måsnes bird hide and smashed all six nest boxes. Ebbe Sorensen, who wanted the hide moved off his family’s land, says he walked past it along the beach at about ten and all was well.',
    'Pazar sabahı biri Måsnes kuş gözlem kulübesine girip altı yuvalığın hepsini kırmış. Kulübenin ailesinin arazisinden kaldırılmasını isteyen Ebbe Sorensen, saat ona doğru sahil boyunca önünden geçtiğini, her şeyin yolunda olduğunu söylüyor.',
    'Am Sonntagmorgen drang jemand in die Beobachtungshütte des Vogelvereins in Måsnes ein und zertrümmerte alle sechs Nistkästen. Ebbe Sorensen, der die Hütte vom Land seiner Familie weghaben wollte, sagt, er sei gegen zehn am Strand entlang daran vorbeigegangen, und alles sei in Ordnung gewesen.',
  ),
  document: {
    kind: 'log',
    title: B('Måsnes bird club — hide log book', 'Måsnes kuş kulübü — gözlem kulübesi defteri', 'Vogelverein Måsnes – Hüttenbuch'),
    lines: [
      { id: 'd1', text: B('MÅSNES BIRD CLUB · Hide log · Sunday 3 May', 'MÅSNES KUŞ KULÜBÜ · Kulübe defteri · 3 Mayıs Pazar', 'VOGELVEREIN MÅSNES · Hüttenbuch · Sonntag, 3. Mai') },
      { id: 'd2', text: B('06:40 Hide opened. 14 eiders on the water, 2 oystercatchers on the rocks. — S. Berg', '06:40 Kulübe açıldı. Suda 14 pufla, kayalarda 2 poyraz kuşu. — S. Berg', '06:40 Hütte geöffnet. 14 Eiderenten auf dem Wasser, 2 Austernfischer auf den Felsen. – S. Berg') },
      { id: 'd3', text: B('07:50 Nest boxes 1 to 6 checked: all in place, 3 with eggs.', '07:50 1’den 6’ya yuvalıklar kontrol edildi: hepsi yerinde, 3’ünde yumurta var.', '07:50 Nistkästen 1 bis 6 kontrolliert: alle an ihrem Platz, 3 mit Eiern.') },
      { id: 'd4', text: B('08:15 Left by the top path for breakfast in Kroken. Hide door shut, not locked.', '08:15 Kahvaltı için üst yoldan Kroken’e gittim. Kulübenin kapısı kapalı, kilitli değil.', '08:15 Über den oberen Weg zum Frühstück nach Kroken. Hüttentür zu, nicht abgeschlossen.') },
      { id: 'd5', text: B('11:55 Back by the top path. Door open, boxes 1 to 6 smashed on the floor.', '11:55 Üst yoldan döndüm. Kapı açık, 1’den 6’ya yuvalıklar yerde paramparça.', '11:55 Über den oberen Weg zurück. Tür offen, Kästen 1 bis 6 zertrümmert auf dem Boden.') },
      { id: 'd6', text: B('Boot prints in the wet sand below the hide, heading towards Kroken.', 'Kulübenin altındaki ıslak kumda Kroken yönüne giden bot izleri.', 'Stiefelabdrücke im nassen Sand unterhalb der Hütte, Richtung Kroken.') },
      { id: 'd7', text: B('12:05 Rang Constable Viken. Took photographs of the prints.', '12:05 polis memuru Viken’i aradım. İzlerin fotoğraflarını çektim.', '12:05 Polizeimeister Viken angerufen. Die Abdrücke fotografiert.') },
    ],
  },
  suspect: {
    name: 'Ebbe Sorensen',
    role: B('landowner, Måsnes', 'arazi sahibi, Måsnes', 'Grundbesitzer, Måsnes'),
    claim: B(
      'I walked along the beach under the cliffs at about ten, Detective, Kroken to the hide and back. The door was shut and everything was quiet. Whoever did it came after me.',
      'Saat ona doğru falezlerin dibindeki kumsalda yürüdüm, Komiser; Kroken’den kulübeye, oradan geri. Kapı kapalıydı, her şey sessizdi. Bunu kim yaptıysa benden sonra gelmiş.',
      'Ich bin gegen zehn unten am Strand unter den Klippen gegangen, von Kroken zur Hütte und zurück. Die Tür war zu, alles ruhig. Wer das war, kam nach mir.',
    ),
  },
  records: [
    { id: 'r1', label: B('Ebbe’s sister', 'Ebbe’nin kız kardeşi', 'Ebbes Schwester'), text: B('Ebbe came home at about half past twelve with sand on his boots.', 'Ebbe on iki buçuk gibi eve geldi, botları kum içindeydi.', 'Ebbe kam gegen halb eins nach Hause, mit Sand an den Stiefeln.') },
    { id: 'r2', label: B('Harbour office, tide table', 'Liman idaresi, gelgit tablosu', 'Hafenamt, Gezeitentabelle'), text: B('Sunday 3 May: high water 10:15. The beach under the Måsnes cliffs is under water from 08:30 to 12:00.', '3 Mayıs Pazar: yüksek su 10:15. Måsnes falezlerinin altındaki kumsal 08:30’dan 12:00’ye kadar su altında.', 'Sonntag, 3. Mai: Hochwasser 10:15. Der Strand unter den Klippen von Måsnes steht von 08:30 bis 12:00 unter Wasser.') },
    { id: 'r3', label: B('Bird club chair', 'Kuş kulübü başkanı', 'Vorsitzender des Vogelvereins'), text: B('Ebbe asked us in March to move the hide. We said no.', 'Ebbe martta kulübeyi taşımamızı istedi. Hayır dedik.', 'Ebbe hat uns im März gebeten, die Hütte zu versetzen. Wir haben abgelehnt.') },
  ],
  answer: 'r2',
  proof: {
    question: B('What does the tide table prove?', 'Gelgit tablosu neyi kanıtlıyor?', 'Was beweist die Gezeitentabelle?'),
    options: [
      { id: 'a', text: B('Nobody walked the beach at ten: Sorensen’s walk is invented.', 'Saat onda kimse kumsalda yürüyemezdi: Sorensen’in yürüyüşü uydurma.', 'Um zehn ist niemand am Strand gegangen: Sorensens Spaziergang ist erfunden.') },
      { id: 'b', text: B('The bird watcher came back early.', 'Kuş gözlemcisi erken döndü.', 'Der Vogelbeobachter kam früher zurück.') },
      { id: 'c', text: B('The prints are older than the damage.', 'İzler hasardan daha eski.', 'Die Abdrücke sind älter als die Zerstörung.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'At ten the beach under the cliffs was under water, from half past eight until noon. Sorensen did not walk past the hide then. The boot prints in the wet sand were made once the sea went back, after twelve — and he came home at about half past twelve with sand on his boots.',
    'Saat onda falezlerin altındaki kumsal, sekiz buçuktan öğlene kadar su altındaydı. Sorensen o saatte kulübenin önünden geçmiş olamaz. Islak kumdaki bot izleri deniz çekildikten sonra, on ikiden sonra çıkmış. O da on iki buçuk gibi eve botları kum içinde dönmüş.',
    'Um zehn stand der Strand unter den Klippen unter Wasser, von halb neun bis Mittag. Sorensen ist dort nicht an der Hütte vorbeigegangen. Die Stiefelabdrücke im nassen Sand entstanden, als das Meer zurückgegangen war, nach zwölf – und er kam gegen halb eins mit Sand an den Stiefeln nach Hause.',
  ),
};

export const fobThree: ColdCase = {
  id: 'cc-fob-three',
  trick: 'access',
  title: B('The lost fob', 'Kayıp kumanda', 'Der verschwundene Chip'),
  premise: B(
    'In the night the cabin of a yacht at the Norrhavn marina was forced and its chartplotter and radio taken. Jakob Hedlund was sacked from the marina office in June. He says he has not been back since, and that his car never left his drive that night.',
    'Gece Norrhavn marinasındaki bir yatın kamarası zorlanmış; seyir ekranı ve telsizi götürülmüş. Jakob Hedlund haziranda marina ofisinden kovulmuştu. O günden beri marinaya hiç gitmediğini, arabasının o gece evinin önünden hiç kıpırdamadığını söylüyor.',
    'In der Nacht wurde in der Marina Norrhavn die Kajüte einer Jacht aufgebrochen; Kartenplotter und Funkgerät sind weg. Jakob Hedlund wurde im Juni aus dem Marinabüro entlassen. Er sagt, er sei seitdem nicht mehr dort gewesen, und sein Auto habe in jener Nacht seine Einfahrt nie verlassen.',
  ),
  document: {
    kind: 'log',
    title: B('Norrhavn marina — gate barrier log', 'Norrhavn marinası — bariyer kaydı', 'Marina Norrhavn – Schrankenprotokoll'),
    lines: [
      { id: 'd1', text: B('NORRHAVN MARINA · Gate barrier log · night of 8–9 August', 'NORRHAVN MARİNASI · Bariyer kaydı · 8–9 Ağustos gecesi', 'MARINA NORRHAVN · Schrankenprotokoll · Nacht vom 8. auf den 9. August') },
      { id: 'd2', text: B('The barrier reads number plates. Members’ plates open it; anyone else needs a fob or the office.', 'Bariyer plaka okur. Üye plakaları kapıyı açar; diğerleri için kumanda ya da ofis gerekir.', 'Die Schranke liest Kennzeichen. Kennzeichen von Mitgliedern öffnen sie; alle anderen brauchen einen Schlüsselchip oder das Büro.') },
      { id: 'd3', text: B('22:41 · HX-1022 · member, berth 31 · in', '22:41 · HX-1022 · üye, 31 numaralı yer · giriş', '22:41 · HX-1022 · Mitglied, Liegeplatz 31 · Einfahrt') },
      { id: 'd4', text: B('23:05 · HX-1022 · member, berth 31 · out', '23:05 · HX-1022 · üye, 31 numaralı yer · çıkış', '23:05 · HX-1022 · Mitglied, Liegeplatz 31 · Ausfahrt') },
      { id: 'd5', text: B('01:52 · HX-6640 (J. Hedlund, former staff) · not a member · opened by fob 3 · in', '01:52 · HX-6640 (J. Hedlund, eski personel) · üye değil · 3 numaralı kumandayla açıldı · giriş', '01:52 · HX-6640 (J. Hedlund, ehem. Personal) · kein Mitglied · geöffnet mit Chip 3 · Einfahrt') },
      { id: 'd6', text: B('02:31 · HX-6640 · opened by fob 3 · out', '02:31 · HX-6640 · 3 numaralı kumandayla açıldı · çıkış', '02:31 · HX-6640 · geöffnet mit Chip 3 · Ausfahrt') },
      { id: 'd7', text: B('Fob 3: staff fob, marked missing when the office was handed over in June.', '3 numaralı kumanda: personel kumandası, haziranda ofis devredilirken kayıp yazıldı.', 'Chip 3: Personalchip, bei der Übergabe des Büros im Juni als verschwunden vermerkt.') },
    ],
  },
  suspect: {
    name: 'Jakob Hedlund',
    role: B('former marina office clerk', 'marina ofisinin eski memuru', 'früher im Marinabüro angestellt'),
    claim: B(
      'I haven’t set foot in that marina since they sacked me in June, Detective. My car was on my drive all night, and I was in bed. They can keep their marina.',
      'Beni haziranda kovduklarından beri o marinaya adımımı atmadım, Komiser. Arabam bütün gece evin önündeydi, ben de yataktaydım. Marinaları kendilerine kalsın.',
      'Seit die mich im Juni rausgeworfen haben, hab ich keinen Fuß mehr in diese Marina gesetzt. Mein Auto stand die ganze Nacht in meiner Einfahrt, und ich lag im Bett. Die können ihre Marina behalten.',
    ),
  },
  records: [
    { id: 'r1', label: B('Yacht owner, berth 18', 'Yat sahibi, 18 numaralı yer', 'Jachteigner, Liegeplatz 18'), text: B('Chartplotter and radio gone, the cabin lock levered off. It was all fine on Friday.', 'Seyir ekranı ve telsiz gitmiş, kamara kilidi sökülmüş. Cuma günü her şey yerindeydi.', 'Kartenplotter und Funkgerät weg, das Kajütenschloss aufgehebelt. Am Freitag war noch alles in Ordnung.') },
    { id: 'r2', label: B('Marina manager', 'Marina müdürü', 'Leiter der Marina'), text: B('Jakob left in June after a row about his overtime. He knew every boat on the pontoons.', 'Jakob haziranda fazla mesai yüzünden çıkan bir kavgadan sonra ayrıldı. İskelelerdeki her tekneyi tanırdı.', 'Jakob ist im Juni nach einem Streit um seine Überstunden gegangen. Er kannte jedes Boot an den Stegen.') },
    { id: 'r3', label: B('Neighbour of Hedlund', 'Hedlund’un komşusu', 'Hedlunds Nachbar'), text: B('I go to bed at eleven. I didn’t look out after that.', 'On birde yatarım. Ondan sonra dışarı bakmadım.', 'Ich geh um elf ins Bett. Danach hab ich nicht mehr rausgeschaut.') },
  ],
  answer: 'd5',
  proof: {
    question: B('What does the barrier log prove?', 'Bariyer kaydı neyi kanıtlıyor?', 'Was beweist das Schrankenprotokoll?'),
    options: [
      { id: 'a', text: B('Hedlund’s car went into the marina that night, through the barrier, with the missing fob.', 'Hedlund’un arabası o gece kayıp kumandayla bariyerden marinaya girdi.', 'Hedlunds Auto fuhr in dieser Nacht mit dem verschwundenen Chip durch die Schranke in die Marina.') },
      { id: 'b', text: B('The member at berth 31 took the radio.', 'Telsizi 31 numaralı yerdeki üye aldı.', 'Das Mitglied von Liegeplatz 31 hat das Funkgerät genommen.') },
      { id: 'c', text: B('The barrier misread a plate.', 'Bariyer bir plakayı yanlış okudu.', 'Die Schranke hat ein Kennzeichen falsch gelesen.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'At 01:52 the barrier read Hedlund’s own plate and let his car in with fob 3 — the staff fob that went missing when he left in June. It let him out again at 02:31. His car was not on his drive all night, and he has set foot in the marina since June.',
    'Bariyer 01:52’de Hedlund’un kendi plakasını okumuş ve arabasını 3 numaralı kumandayla içeri almış; haziranda o ayrılırken kaybolan personel kumandasıyla. 02:31’de de dışarı çıkarmış. Arabası bütün gece evin önünde değilmiş; hazirandan beri marinaya da gelmiş.',
    'Um 01:52 las die Schranke Hedlunds eigenes Kennzeichen und ließ sein Auto mit Chip 3 hinein – dem Personalchip, der verschwand, als er im Juni ging. Um 02:31 ließ sie ihn wieder hinaus. Sein Auto stand nicht die ganze Nacht in der Einfahrt, und er hat die Marina seit Juni sehr wohl betreten.',
  ),
};

export const zReport: ColdCase = {
  id: 'cc-z-report',
  trick: 'sequence',
  title: B('After the till was closed', 'Kasa kapandıktan sonra', 'Nachdem die Kasse geschlossen war'),
  premise: B(
    'Siri Nordahl, who runs the Strandvej pharmacy alone in the evenings, reported a robbery: at five past six a man made her open the till and took €1,200. Nobody else saw him. The insurer asked for the till’s journal.',
    'Strandvej eczanesini akşamları tek başına işleten Siri Nordahl bir soygun bildirdi: altıyı beş geçe bir adam ona kasayı açtırıp 1.200 € almış. Adamı başka gören olmamış. Sigorta şirketi kasanın dökümünü istedi.',
    'Siri Nordahl, die die Apotheke am Strandvej abends allein führt, meldete einen Überfall: Um fünf nach sechs habe ein Mann sie gezwungen, die Kasse zu öffnen, und 1.200 € mitgenommen. Sonst hat ihn niemand gesehen. Die Versicherung verlangte das Kassenjournal.',
  ),
  document: {
    kind: 'log',
    title: B('Strandvej pharmacy — till 1, journal', 'Strandvej eczanesi — 1 numaralı kasa, döküm', 'Apotheke Strandvej – Kasse 1, Journal'),
    lines: [
      { id: 'd1', text: B('STRANDVEJ PHARMACY · Till 1 · journal · Thursday 27 November', 'STRANDVEJ ECZANESİ · 1 numaralı kasa · döküm · 27 Kasım Perşembe', 'APOTHEKE STRANDVEJ · Kasse 1 · Journal · Donnerstag, 27. November') },
      { id: 'd2', text: B('17:41 · sale · €23.80 · card', '17:41 · satış · 23,80 € · kart', '17:41 · Verkauf · 23,80 € · Karte') },
      { id: 'd3', text: B('17:52 · sale · €8.40 · cash', '17:52 · satış · 8,40 € · nakit', '17:52 · Verkauf · 8,40 € · bar') },
      { id: 'd4', text: B('17:58 · last sale · €61.00 · card', '17:58 · son satış · 61,00 € · kart', '17:58 · letzter Verkauf · 61,00 € · Karte') },
      { id: 'd5', text: B('18:05 · drawer opened · no sale', '18:05 · çekmece açıldı · satış yok', '18:05 · Schublade geöffnet · kein Verkauf') },
      { id: 'd6', text: B('18:19 · day total (Z report) printed · cash in the drawer: €1,212.40', '18:19 · gün sonu (Z raporu) basıldı · çekmecedeki nakit: 1.212,40 €', '18:19 · Tagesabschluss (Z-Bericht) gedruckt · Bargeld in der Schublade: 1.212,40 €') },
      { id: 'd7', text: B('18:20 · till closed by user 2 (S. Nordahl)', '18:20 · kasa 2 numaralı kullanıcı tarafından kapatıldı (S. Nordahl)', '18:20 · Kasse geschlossen von Benutzer 2 (S. Nordahl)') },
      { id: 'd8', text: B('18:31 · alarm set, shop locked', '18:31 · alarm kuruldu, dükkân kilitlendi', '18:31 · Alarm scharf geschaltet, Laden abgeschlossen') },
      { id: 'd9', text: B('Every opening of the drawer is logged with its time and user. Nothing in the journal can be deleted.', 'Çekmecenin her açılışı saati ve kullanıcısıyla kaydedilir. Dökümden hiçbir şey silinemez.', 'Jedes Öffnen der Schublade wird mit Uhrzeit und Benutzer protokolliert. Im Journal lässt sich nichts löschen.') },
    ],
  },
  suspect: {
    name: 'Siri Nordahl',
    role: B('pharmacist, Strandvej', 'eczacı, Strandvej', 'Apothekerin, Strandvej'),
    claim: B(
      'I’d already closed the till and printed the day’s total when he came in at five past six, Detective. He made me open the drawer again and took the lot — twelve hundred euros. I locked up shaking.',
      'Adam altıyı beş geçe girdiğinde ben kasayı kapatmış, gün sonunu da basmıştım, Komiser. Çekmeceyi yeniden açtırdı, ne varsa aldı: bin iki yüz avro. Dükkânı titreye titreye kilitledim.',
      'Ich hatte die Kasse schon geschlossen und den Tagesabschluss gedruckt, als er um fünf nach sechs reinkam. Er hat mich die Schublade noch mal aufmachen lassen und alles genommen – zwölfhundert Euro. Ich hab mit zitternden Händen abgeschlossen.',
    ),
  },
  records: [
    { id: 'r1', label: B('Police, call log', 'Polis, çağrı kaydı', 'Polizei, Anrufprotokoll'), text: B('Call from the Strandvej pharmacy at 18:44. Robbery reported, no injuries.', 'Strandvej eczanesinden 18:44’te arama. Soygun bildirildi, yaralı yok.', 'Anruf aus der Apotheke am Strandvej um 18:44. Überfall gemeldet, keine Verletzten.') },
    { id: 'r2', label: B('Pharmacy assistant', 'Eczane kalfası', 'Apothekenhelferin'), text: B('I left at quarter to six. Siri was on her own, as always on Thursdays.', 'Altıya çeyrek kala çıktım. Siri her perşembe olduğu gibi yalnızdı.', 'Ich bin um Viertel vor sechs gegangen. Siri war allein, wie immer donnerstags.') },
    { id: 'r3', label: B('Pharmacy owner', 'Eczane sahibi', 'Inhaber der Apotheke'), text: B('Siri has done the evenings alone since September. The Friday paying-in was never made.', 'Siri eylülden beri akşamları tek başına bakıyor. Cuma günü bankaya para yatırılmadı.', 'Siri macht die Abende seit September allein. Die Einzahlung bei der Bank am Freitag wurde nie gemacht.') },
  ],
  answer: 'd6',
  proof: {
    question: B('What does the till journal prove?', 'Kasa dökümü neyi kanıtlıyor?', 'Was beweist das Kassenjournal?'),
    options: [
      { id: 'a', text: B('The money was still in the drawer after the “robber” had gone.', '“Soyguncu” gittikten sonra para hâlâ çekmecedeydi.', 'Das Geld lag noch in der Schublade, als der „Räuber“ schon weg war.') },
      { id: 'b', text: B('The robber came back at 18:19.', 'Soyguncu 18:19’da geri geldi.', 'Der Räuber kam um 18:19 zurück.') },
      { id: 'c', text: B('The till miscounted.', 'Kasa yanlış saydı.', 'Die Kasse hat falsch gezählt.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'Nordahl says the day total was printed before the man came in at 18:05 and that he took everything. The journal prints the day total at 18:19, fourteen minutes after the drawer was opened — and it counts €1,212.40 still in the drawer. Whatever left the till, it left after the robber.',
    'Nordahl gün sonunun adam 18:05’te girmeden önce basıldığını, adamın da her şeyi aldığını söylüyor. Döküm gün sonunu 18:19’da, çekmece açıldıktan on dört dakika sonra basıyor; çekmecede hâlâ 1.212,40 € sayıyor. Kasadan ne çıktıysa soyguncudan sonra çıkmış.',
    'Nordahl sagt, der Tagesabschluss sei gedruckt worden, bevor der Mann um 18:05 kam, und er habe alles genommen. Das Journal druckt den Tagesabschluss um 18:19, vierzehn Minuten nachdem die Schublade geöffnet wurde – und zählt 1.212,40 € noch in der Schublade. Was immer die Kasse verlassen hat, ging nach dem Räuber.',
  ),
};

export const weighbridge: ColdCase = {
  id: 'cc-weighbridge',
  trick: 'weight',
  title: B('A bucket of pipe ends', 'Bir kova boru ucu', 'Ein Eimer Rohrreste'),
  premise: B(
    'In the night 40 metres of copper cable were cut from the crane on Ostkai. Next morning Arvo Lindell sold copper at the scrap yard in Lindby. He says it was a bucket of old pipe ends from his own bathroom.',
    'Gece Ostkai’deki vinçten 40 metre bakır kablo kesilmiş. Ertesi sabah Arvo Lindell Lindby’deki hurdacıya bakır satmış. Kendi banyosundan çıkan bir kova eski boru ucu olduğunu söylüyor.',
    'In der Nacht wurden 40 Meter Kupferkabel vom Kran am Ostkai abgeschnitten. Am nächsten Morgen verkaufte Arvo Lindell beim Schrotthändler in Lindby Kupfer. Er sagt, es sei ein Eimer alter Rohrreste aus seinem eigenen Bad gewesen.',
  ),
  document: {
    kind: 'ticket',
    title: B('Lindby Metal Recycling — weighbridge ticket', 'Lindby Metal Geri Dönüşüm — kantar fişi', 'Lindby Metallrecycling – Wiegeschein'),
    lines: [
      { id: 'd1', text: B('LINDBY METAL RECYCLING · Weighbridge ticket 08812 · Tuesday 3 February', 'LİNDBY METAL GERİ DÖNÜŞÜM · Kantar fişi 08812 · 3 Şubat Salı', 'LINDBY METALLRECYCLING · Wiegeschein 08812 · Dienstag, 3. Februar') },
      { id: 'd2', text: B('Customer: A. Lindell, Kroken. Vehicle: white van HX-5521. Driving licence shown.', 'Müşteri: A. Lindell, Kroken. Araç: beyaz minibüs HX-5521. Ehliyet gösterildi.', 'Kunde: A. Lindell, Kroken. Fahrzeug: weißer Transporter HX-5521. Führerschein vorgelegt.') },
      { id: 'd3', text: B('Van weighed in at 10:14: 2,410 kg · out at 10:31: 2,240 kg · net 170 kg.', 'Minibüs girişte 10:14’te 2.410 kg · çıkışta 10:31’de 2.240 kg · net 170 kg.', 'Transporter gewogen bei Einfahrt 10:14: 2.410 kg · bei Ausfahrt 10:31: 2.240 kg · netto 170 kg.') },
      { id: 'd4', text: B('Material: copper, mixed, insulation stripped. Price today €6.20 a kg.', 'Malzeme: bakır, karışık, kılıfı soyulmuş. Bugünkü fiyat kilosu 6,20 €.', 'Material: Kupfer, gemischt, abisoliert. Tagespreis 6,20 € pro kg.') },
      { id: 'd5', text: B('Paid in cash at the office window.', 'Ödeme ofis gişesinde nakit yapıldı.', 'Bar bezahlt am Bürofenster.') },
      { id: 'd6', text: B('Loads are weighed in the vehicle on the bridge, never by hand.', 'Yük kantarda araçla birlikte tartılır; asla elle tartılmaz.', 'Ladungen werden im Fahrzeug auf der Brückenwaage gewogen, nie von Hand.') },
      { id: 'd7', text: B('Copper over 50 kg: the seller’s name and plate go to the police each week.', '50 kg üstü bakırda satıcının adı ve plakası her hafta polise bildirilir.', 'Kupfer über 50 kg: Name und Kennzeichen des Verkäufers gehen jede Woche an die Polizei.') },
    ],
  },
  suspect: {
    name: 'Arvo Lindell',
    role: B('odd-job man, Kroken', 'gündelikçi, Kroken', 'Gelegenheitsarbeiter, Kroken'),
    claim: B(
      'A bucket of old pipe ends from my own bathroom, Detective — ten kilos at the very most. I got a few euros for it. I know nothing about any cable on Ostkai.',
      'Kendi banyomdan çıkan bir kova eski boru ucu, Komiser; en fazla on kilo. Birkaç avro aldım. Ostkai’deki kablo mablodan haberim yok.',
      'Ein Eimer alter Rohrreste aus meinem eigenen Bad – höchstens zehn Kilo. Ich hab ein paar Euro dafür gekriegt. Von einem Kabel am Ostkai weiß ich nichts.',
    ),
  },
  records: [
    { id: 'r1', label: B('Harbour office', 'Liman idaresi', 'Hafenamt'), text: B('Night of 2–3 February: 40 m of copper cable cut from the Ostkai crane. Crane out of use.', '2–3 Şubat gecesi: Ostkai vincinden 40 m bakır kablo kesildi. Vinç kullanılamaz halde.', 'Nacht vom 2. auf den 3. Februar: 40 m Kupferkabel vom Kran am Ostkai abgeschnitten. Kran außer Betrieb.') },
    { id: 'r2', label: B('Neighbour, Kroken', 'Komşu, Kroken', 'Nachbar, Kroken'), text: B('Arvo’s van went out about two in the morning. I heard the door.', 'Arvo’nun minibüsü gece ikiye doğru çıktı. Kapı sesini duydum.', 'Arvos Transporter ist gegen zwei Uhr morgens weggefahren. Ich hab die Tür gehört.') },
    { id: 'r3', label: B('Scrap yard clerk', 'Hurdalık görevlisi', 'Angestellter am Schrottplatz'), text: B('He unloaded it himself round the back. I only read the scale.', 'Arkada kendisi boşalttı. Ben sadece kantarı okudum.', 'Er hat selbst hinten abgeladen. Ich hab nur die Waage abgelesen.') },
  ],
  answer: 'd3',
  proof: {
    question: B('What does the weighbridge ticket prove?', 'Kantar fişi neyi kanıtlıyor?', 'Was beweist der Wiegeschein?'),
    options: [
      { id: 'a', text: B('Lindell sold 170 kg of copper, not a bucketful.', 'Lindell bir kova değil, 170 kg bakır sattı.', 'Lindell hat 170 kg Kupfer verkauft, keinen Eimer voll.') },
      { id: 'b', text: B('The scale was wrong.', 'Kantar yanlış tarttı.', 'Die Waage ging falsch.') },
      { id: 'c', text: B('The clerk bought the cable.', 'Kabloyu memur satın aldı.', 'Der Angestellte hat das Kabel gekauft.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'The van went onto the bridge at 2,410 kg and came off at 2,240: 170 kg of copper left it, weighed with the vehicle, never by hand. That is not a bucket of pipe ends. It is close to what 40 metres of crane cable would weigh, sold the morning after it was cut.',
    'Minibüs kantara 2.410 kg çıkmış, 2.240 kg inmiş: 170 kg bakır boşaltılmış; araçla birlikte tartılmış, elle değil. Bu bir kova boru ucu değil. Kesildiği gecenin sabahında satılmış 40 metrelik bir vinç kablosunun ağırlığına yakın.',
    'Der Transporter fuhr mit 2.410 kg auf die Waage und mit 2.240 wieder herunter: 170 kg Kupfer wurden abgeladen, gewogen mit dem Fahrzeug, nie von Hand. Das ist kein Eimer Rohrreste. Es ist ungefähr das, was 40 Meter Krankabel wiegen würden, verkauft am Morgen nach der Tat.',
  ),
};

export const taxiMeter: ColdCase = {
  id: 'cc-taxi-meter',
  trick: 'arithmetic',
  title: B('What the meter said', 'Taksimetre ne dediyse', 'Was das Taxameter sagte'),
  premise: B(
    'The health centre pays for patient trips by taxi. In January, Hallstedt Taxi’s car 4 billed it for thirty-one of them, and the bills seemed high. Driver Matti Laine says every receipt is printed by the meter.',
    'Sağlık merkezi hasta taşımalarını taksiyle ödüyor. Ocakta Hallstedt Taksi’nin 4 numaralı arabası otuz bir yolculuk fatura etmiş; tutarlar yüksek görünmüş. Şoför Matti Laine her fişi taksimetrenin bastığını söylüyor.',
    'Das Gesundheitszentrum bezahlt Patientenfahrten mit dem Taxi. Im Januar stellte Wagen 4 von Hallstedt Taxi einunddreißig davon in Rechnung, und die Beträge wirkten hoch. Fahrer Matti Laine sagt, jede Quittung drucke das Taxameter.',
  ),
  document: {
    kind: 'receipt',
    title: B('Hallstedt Taxi, car 4 — receipt for a patient trip', 'Hallstedt Taksi, 4 numaralı araç — hasta taşıma fişi', 'Hallstedt Taxi, Wagen 4 – Quittung für eine Patientenfahrt'),
    lines: [
      { id: 'd1', text: B('HALLSTEDT TAXI · Car 4 · driver M. Laine · receipt no. 3318', 'HALLSTEDT TAKSİ · 4 numaralı araç · şoför M. Laine · fiş no. 3318', 'HALLSTEDT TAXI · Wagen 4 · Fahrer M. Laine · Quittung Nr. 3318') },
      { id: 'd2', text: B('Wednesday 14 January. Pick-up 09:10, Kroken Road 3. Drop-off 09:42, health centre.', '14 Ocak Çarşamba. Alış 09:10, Kroken Yolu 3. Bırakış 09:42, sağlık merkezi.', 'Mittwoch, 14. Januar. Abholung 09:10, Krokenweg 3. Ankunft 09:42, Gesundheitszentrum.') },
      { id: 'd3', text: B('Passenger: patient trip, on the Hallstedt Health Centre account.', 'Yolcu: hasta taşıma, Hallstedt Sağlık Merkezi hesabına.', 'Fahrgast: Patientenfahrt, auf Rechnung des Gesundheitszentrums Hallstedt.') },
      { id: 'd4', text: B('Tariff: daytime. Waiting time: none. Extras: none.', 'Tarife: gündüz. Bekleme: yok. Ek ücret: yok.', 'Tarif: Tag. Wartezeit: keine. Zuschläge: keine.') },
      { id: 'd5', text: B('Meter: start €4.00 + 23 km at €2.00 a km = €96.00.', 'Taksimetre: açılış 4,00 € + 23 km, kilometresi 2,00 € = 96,00 €.', 'Taxameter: Grundpreis 4,00 € + 23 km zu 2,00 € je km = 96,00 €.') },
      { id: 'd6', text: B('Paid: on account. Driver’s signature: M. L.', 'Ödeme: hesaba. Şoför imzası: M. L.', 'Bezahlt: auf Rechnung. Unterschrift Fahrer: M. L.') },
      { id: 'd7', text: B('Receipts can be reprinted from the meter’s memory for 90 days.', 'Fişler 90 gün boyunca taksimetrenin hafızasından yeniden basılabilir.', 'Quittungen lassen sich 90 Tage lang aus dem Speicher des Taxameters nachdrucken.') },
      { id: 'd8', text: B('Night tariff from 22:00: start €5.00, then €2.60 a kilometre.', 'Gece tarifesi 22:00’den itibaren: açılış 5,00 €, sonra kilometresi 2,60 €.', 'Nachttarif ab 22:00: Grundpreis 5,00 €, dann 2,60 € pro Kilometer.') },
    ],
  },
  suspect: {
    name: 'Matti Laine',
    role: B('taxi driver, car 4', 'taksi şoförü, 4 numaralı araç', 'Taxifahrer, Wagen 4'),
    claim: B(
      'I don’t write the totals, Detective, the meter does. Twenty-three kilometres at the day rate, start fee and all — that’s what the machine printed, and that’s what I handed in.',
      'Tutarları ben yazmıyorum, Komiser, taksimetre yazıyor. Gündüz tarifesiyle yirmi üç kilometre, açılışıyla birlikte; makine ne bastıysa onu teslim ettim.',
      'Die Beträge schreib nicht ich, die schreibt das Taxameter. Dreiundzwanzig Kilometer zum Tagestarif, mit Grundpreis – das hat die Maschine gedruckt, und das hab ich abgegeben.',
    ),
  },
  records: [
    { id: 'r1', label: B('Health centre accounts', 'Sağlık merkezi muhasebesi', 'Buchhaltung Gesundheitszentrum'), text: B('Car 4 billed 31 patient trips in January. The other cars average 12.', '4 numaralı araç ocakta 31 hasta taşıması fatura etti. Diğer araçların ortalaması 12.', 'Wagen 4 hat im Januar 31 Patientenfahrten berechnet. Die anderen Wagen kommen im Schnitt auf 12.') },
    { id: 'r2', label: B('The patient', 'Hasta', 'Der Patient'), text: B('We came along the coast road. Half an hour, maybe. He didn’t wait for me after.', 'Sahil yolundan geldik. Yarım saat sürdü herhalde. Sonra beni beklemedi.', 'Wir sind über die Küstenstraße gekommen. Vielleicht eine halbe Stunde. Danach hat er nicht auf mich gewartet.') },
    { id: 'r3', label: B('Taxi company', 'Taksi şirketi', 'Taxiunternehmen'), text: B('The receipt printer in each car also takes typed text, for addresses and notes.', 'Her araçtaki fiş yazıcısına adres ve not için elle yazı da girilebiliyor.', 'Der Quittungsdrucker in jedem Wagen nimmt auch eingetippten Text an, für Adressen und Notizen.') },
  ],
  answer: 'd5',
  proof: {
    question: B('What does the meter line prove?', 'Taksimetre satırı neyi kanıtlıyor?', 'Was beweist die Taxameterzeile?'),
    options: [
      { id: 'a', text: B('No meter worked out that total: it was typed by hand.', 'O tutarı hiçbir taksimetre hesaplamadı: elle yazılmış.', 'Diesen Betrag hat kein Taxameter errechnet: Er wurde von Hand eingetippt.') },
      { id: 'b', text: B('The trip was longer than 23 km.', 'Yolculuk 23 km’den uzundu.', 'Die Fahrt war länger als 23 km.') },
      { id: 'c', text: B('The health centre paid twice.', 'Sağlık merkezi iki kez ödedi.', 'Das Gesundheitszentrum hat doppelt bezahlt.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'A €4.00 start and 23 km at €2.00 make €50.00, not €96.00. A meter does not get its own sum wrong by €46. That total was typed in by hand on the printer, and Laine says he never writes the totals. Thirty more receipts are waiting to be checked.',
    '4,00 € açılış ve kilometresi 2,00 €’dan 23 km, 96,00 € değil 50,00 € eder. Bir taksimetre kendi toplamını 46 € şaşırmaz. O tutar yazıcıya elle girilmiş; Laine ise tutarları hiç yazmadığını söylüyor. Kontrol edilmeyi bekleyen otuz fiş daha var.',
    '4,00 € Grundpreis und 23 km zu 2,00 € ergeben 50,00 €, nicht 96,00 €. Ein Taxameter verrechnet sich bei seiner eigenen Summe nicht um 46 €. Dieser Betrag wurde von Hand in den Drucker getippt, und Laine sagt, er schreibe die Beträge nie. Dreißig weitere Quittungen warten auf die Prüfung.',
  ),
};

export const lateSnow: ColdCase = {
  id: 'cc-late-snow',
  trick: 'weather',
  title: B('Tracks in the snow', 'Kardaki izler', 'Spuren im Schnee'),
  premise: B(
    'Birger Sæther, 88, kept €2,300 in a biscuit tin under his bed. On Saturday morning it was empty, the back door unlocked, and a line of boot prints in the fresh snow ran from the road to the door and back. His home helper, Linnea Dyhr, saw him last.',
    '88 yaşındaki Birger Sæther yatağının altındaki bir bisküvi kutusunda 2.300 € saklıyordu. Cumartesi sabahı kutu boştu, arka kapı açıktı; yoldan kapıya ve geri, taze karda bir sıra bot izi uzanıyordu. Onu en son evde bakım görevlisi Linnea Dyhr görmüş.',
    'Birger Sæther, 88, bewahrte 2.300 € in einer Keksdose unter seinem Bett auf. Am Samstagmorgen war sie leer, die Hintertür unverschlossen, und eine Reihe Stiefelabdrücke führte im frischen Schnee von der Straße zur Tür und zurück. Seine Haushaltshilfe Linnea Dyhr hat ihn zuletzt gesehen.',
  ),
  document: {
    kind: 'log',
    title: B('Hallstedt home help — visit log', 'Hallstedt evde bakım — ziyaret kaydı', 'Haushaltshilfe Hallstedt – Besuchsprotokoll'),
    lines: [
      { id: 'd1', text: B('HALLSTEDT HOME HELP · Visit log · client B. Sæther, Kroken Road 40', 'HALLSTEDT EVDE BAKIM · Ziyaret kaydı · danışan B. Sæther, Kroken Yolu 40', 'HAUSHALTSHILFE HALLSTEDT · Besuchsprotokoll · Klient B. Sæther, Krokenweg 40') },
      { id: 'd2', text: B('Friday 12 December. Visit 1, 08:30–09:15, L. Dyhr: breakfast, pills, stove checked.', '12 Aralık Cuma. 1. ziyaret, 08:30–09:15, L. Dyhr: kahvaltı, ilaçlar, ocak kontrol edildi.', 'Freitag, 12. Dezember. Besuch 1, 08:30–09:15, L. Dyhr: Frühstück, Tabletten, Herd kontrolliert.') },
      { id: 'd3', text: B('Visit 2, 13:00–13:40, L. Dyhr: lunch. Client says he counted his tin, all there.', '2. ziyaret, 13:00–13:40, L. Dyhr: öğle yemeği. Danışan kutusunu saydığını, hepsinin yerinde olduğunu söylüyor.', 'Besuch 2, 13:00–13:40, L. Dyhr: Mittagessen. Klient sagt, er habe seine Dose gezählt, alles da.') },
      { id: 'd4', text: B('Visit 3, 21:00–22:00, L. Dyhr: supper, bed. Back door locked, key on the hook inside.', '3. ziyaret, 21:00–22:00, L. Dyhr: akşam yemeği, yatak. Arka kapı kilitli, anahtar içeride çivide.', 'Besuch 3, 21:00–22:00, L. Dyhr: Abendessen, ins Bett. Hintertür abgeschlossen, Schlüssel innen am Haken.') },
      { id: 'd5', text: B('Saturday 13 December. Visit 1, 08:30, B. Lunde: client upset, tin under the bed empty.', '13 Aralık Cumartesi. 1. ziyaret, 08:30, B. Lunde: danışan perişan, yatağın altındaki kutu boş.', 'Samstag, 13. Dezember. Besuch 1, 08:30, B. Lunde: Klient aufgelöst, Dose unter dem Bett leer.') },
      { id: 'd6', text: B('Boot prints in the new snow from the road to the back door and back. Back door unlocked.', 'Yeni yağan karda yoldan arka kapıya ve geri bot izleri. Arka kapı açık.', 'Stiefelabdrücke im Neuschnee von der Straße zur Hintertür und zurück. Hintertür unverschlossen.') },
      { id: 'd7', text: B('Office told 08:50. Police called 09:05.', 'Ofise 08:50’de haber verildi. Polis 09:05’te arandı.', 'Büro 08:50 informiert. Polizei 09:05 gerufen.') },
    ],
  },
  suspect: {
    name: 'Linnea Dyhr',
    role: B('home helper', 'evde bakım görevlisi', 'Haushaltshilfe'),
    claim: B(
      'I left at ten, Detective, and it was already snowing hard — I could barely see the road. Those tracks to the back door aren’t mine. Mine were covered over long before morning.',
      'Onda çıktım, Komiser, kar çoktan bastırmıştı; yolu zor görüyordum. Arka kapıya giden o izler benim değil. Benim izlerimi kar sabaha çok kala örtmüştü.',
      'Ich bin um zehn gegangen, und da hat es schon heftig geschneit – ich hab die Straße kaum gesehen. Die Spuren zur Hintertür sind nicht meine. Meine waren lange vor dem Morgen zugeschneit.',
    ),
  },
  records: [
    { id: 'r1', label: B('Kroken weather post', 'Kroken meteoroloji noktası', 'Wetterstation Kroken'), text: B('Friday 12 December: dry until 23:40. Snow from 23:40 to 05:00, 14 cm.', '12 Aralık Cuma: 23:40’a kadar kuru. 23:40’tan 05:00’e kadar kar, 14 cm.', 'Freitag, 12. Dezember: trocken bis 23:40. Schnee von 23:40 bis 05:00, 14 cm.') },
    { id: 'r2', label: B('Birger Sæther', 'Birger Sæther', 'Birger Sæther'), text: B('Linnea knew where the tin was. She knows where I keep everything.', 'Kutunun yerini Linnea biliyordu. Neyi nerede tuttuğumu o bilir.', 'Linnea wusste, wo die Dose war. Sie weiß, wo ich alles aufbewahre.') },
    { id: 'r3', label: B('Constable O. Viken', 'Polis memuru O. Viken', 'Polizeimeister O. Viken'), text: B('Prints size 38, a woman’s boot with a star-pattern sole.', 'İzler 38 numara, tabanı yıldız desenli bir kadın botu.', 'Abdrücke Größe 38, ein Damenstiefel mit Sternprofil an der Sohle.') },
  ],
  answer: 'r1',
  proof: {
    question: B('What does the weather post prove?', 'Meteoroloji kaydı neyi kanıtlıyor?', 'Was beweist die Wetterstation?'),
    options: [
      { id: 'a', text: B('It was not snowing at ten: the tracks were made by someone who came after 23:40.', 'Saat onda kar yağmıyordu: izler 23:40’tan sonra gelen birinin.', 'Um zehn schneite es nicht: Die Spuren stammen von jemandem, der nach 23:40 kam.') },
      { id: 'b', text: B('Dyhr left earlier than she says.', 'Dyhr söylediğinden erken çıktı.', 'Dyhr ist früher gegangen, als sie sagt.') },
      { id: 'c', text: B('Sæther opened the door himself.', 'Kapıyı Sæther kendisi açtı.', 'Sæther hat die Tür selbst geöffnet.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'It was dry until 23:40; the snow fell from then until five. When Dyhr left at ten, there was no snow to hide anything. The prints in the fresh snow were made by someone who walked up to the back door after 23:40 — someone who knew where the key hung, and the tin.',
    'Hava 23:40’a kadar kuruydu; kar o saatten sabah beşe kadar yağdı. Dyhr onda çıktığında ortada bir şeyi örtecek kar yoktu. Taze kardaki izler 23:40’tan sonra arka kapıya yürüyen birine ait; anahtarın nerede asılı olduğunu, kutunun yerini de bilen birine.',
    'Bis 23:40 war es trocken; der Schnee fiel von da an bis fünf. Als Dyhr um zehn ging, lag kein Schnee, der etwas hätte verdecken können. Die Abdrücke im frischen Schnee stammen von jemandem, der nach 23:40 zur Hintertür ging – jemandem, der wusste, wo der Schlüssel hing und wo die Dose stand.',
  ),
};

export const lostWallet: ColdCase = {
  id: 'cc-lost-wallet',
  trick: 'inventory',
  title: B('Handed in empty', 'Boş teslim edildi', 'Leer abgegeben'),
  premise: B(
    'A wallet found on Strandvej was handed in at the town hall’s lost-property desk. When its owner collected it on Friday, the cards were there and €120 was gone. Sofie Lerche, the desk clerk that week, says it came in empty.',
    'Strandvej’de bulunan bir cüzdan belediyenin kayıp eşya masasına teslim edilmiş. Sahibi cuma günü almaya geldiğinde kartlar yerindeymiş, 120 € yokmuş. O haftanın masa görevlisi Sofie Lerche cüzdanın boş geldiğini söylüyor.',
    'Eine auf dem Strandvej gefundene Geldbörse wurde im Fundbüro des Rathauses abgegeben. Als der Besitzer sie am Freitag abholte, waren die Karten da, 120 € fehlten. Sofie Lerche, in dieser Woche am Schalter, sagt, die Börse sei leer abgegeben worden.',
  ),
  document: {
    kind: 'log',
    title: B('Hallstedt town hall — lost-property register', 'Hallstedt belediyesi — kayıp eşya defteri', 'Rathaus Hallstedt – Fundbuch'),
    lines: [
      { id: 'd1', text: B('HALLSTEDT TOWN HALL · Lost-property register · week 47 · desk clerk S. Lerche', 'HALLSTEDT BELEDİYESİ · Kayıp eşya defteri · 47. hafta · masa görevlisi S. Lerche', 'RATHAUS HALLSTEDT · Fundbuch · Woche 47 · am Schalter: S. Lerche') },
      { id: 'd2', text: B('No. 611 · Monday 17 November · black umbrella · found on bus 4, handed in by the driver.', 'No. 611 · 17 Kasım Pazartesi · siyah şemsiye · 4 numaralı otobüste bulundu, şoför getirdi.', 'Nr. 611 · Montag, 17. November · schwarzer Regenschirm · gefunden in Bus 4, abgegeben vom Fahrer.') },
      { id: 'd3', text: B('No. 612 · Tuesday 18 November · child’s red scarf · found at the library.', 'No. 612 · 18 Kasım Salı · kırmızı çocuk atkısı · kütüphanede bulundu.', 'Nr. 612 · Dienstag, 18. November · roter Kinderschal · gefunden in der Bücherei.') },
      { id: 'd4', text: B('No. 613 · Tuesday 18 November, 16:40 · brown wallet, found by S. Berg on Strandvej · counted at the desk: €120 in notes, 2 bank cards, a library card.', 'No. 613 · 18 Kasım Salı, 16:40 · kahverengi cüzdan, S. Berg Strandvej’de buldu · masada sayıldı: 120 € kâğıt para, 2 banka kartı, bir kütüphane kartı.', 'Nr. 613 · Dienstag, 18. November, 16:40 · braune Geldbörse, von S. Berg auf dem Strandvej gefunden · am Schalter gezählt: 120 € in Scheinen, 2 Bankkarten, ein Büchereiausweis.') },
      { id: 'd5', text: B('No. 614 · Wednesday 19 November · reading glasses in a case · Harbour Square.', 'No. 614 · 19 Kasım Çarşamba · kılıfında okuma gözlüğü · Liman Meydanı.', 'Nr. 614 · Mittwoch, 19. November · Lesebrille im Etui · Hafenplatz.') },
      { id: 'd6', text: B('No. 615 · Thursday 20 November · bicycle lock, key attached · Ostkai.', 'No. 615 · 20 Kasım Perşembe · bisiklet kilidi, anahtarıyla · Ostkai.', 'Nr. 615 · Donnerstag, 20. November · Fahrradschloss mit Schlüssel · Ostkai.') },
      { id: 'd7', text: B('Items go back on proof of identity. Money is counted again in front of the owner.', 'Eşyalar kimlik gösterilince geri verilir. Para sahibinin önünde yeniden sayılır.', 'Rückgabe gegen Ausweis. Geld wird vor dem Besitzer noch einmal gezählt.') },
    ],
  },
  suspect: {
    name: 'Sofie Lerche',
    role: B('desk clerk, town hall', 'masa görevlisi, belediye', 'Sachbearbeiterin, Rathaus'),
    claim: B(
      'That wallet came in empty, Detective. The postwoman put it on my desk and went; I wrote it in the book and locked it in the cupboard. Cards, yes. Not a cent of money.',
      'O cüzdan boş geldi, Komiser. Postacı masama bırakıp gitti; ben deftere yazıp dolaba kilitledim. Kartlar vardı, evet. Tek kuruş para yoktu.',
      'Die Börse kam leer. Die Postbotin hat sie mir auf den Tisch gelegt und ist gegangen; ich hab sie ins Buch eingetragen und in den Schrank geschlossen. Karten, ja. Keinen Cent Geld.',
    ),
  },
  records: [
    { id: 'r1', label: B('Owner of the wallet', 'Cüzdanın sahibi', 'Besitzer der Geldbörse'), text: B('I got it back on Friday. Both cards there, the €120 I’d just taken out gone.', 'Cuma günü geri aldım. İki kart da yerindeydi; daha yeni çektiğim 120 € yoktu.', 'Am Freitag hab ich sie zurückbekommen. Beide Karten da, die 120 €, die ich gerade abgehoben hatte, weg.') },
    { id: 'r2', label: B('Sanna Berg, postwoman', 'Sanna Berg, postacı', 'Sanna Berg, Postbotin'), text: B('I found it in the gutter on Strandvej and took it straight to the town hall on my round.', 'Strandvej’de kaldırım kenarında buldum, dağıtım turumdayken doğruca belediyeye götürdüm.', 'Ich hab sie auf dem Strandvej im Rinnstein gefunden und auf meiner Runde direkt zum Rathaus gebracht.') },
    { id: 'r3', label: B('Town hall caretaker', 'Belediye hademesi', 'Hausmeister des Rathauses'), text: B('There’s one key to the lost-property cupboard. The desk clerk of the week keeps it.', 'Kayıp eşya dolabının tek anahtarı var. O haftanın masa görevlisi taşır.', 'Für den Fundschrank gibt es einen einzigen Schlüssel. Den hat, wer in der Woche am Schalter sitzt.') },
  ],
  answer: 'd4',
  proof: {
    question: B('What does the register prove?', 'Defter neyi kanıtlıyor?', 'Was beweist das Fundbuch?'),
    options: [
      { id: 'a', text: B('The €120 was in the wallet when it reached the desk.', '120 € cüzdan masaya geldiğinde içindeydi.', 'Die 120 € waren in der Börse, als sie am Schalter ankam.') },
      { id: 'b', text: B('The postwoman took the money.', 'Parayı postacı aldı.', 'Die Postbotin hat das Geld genommen.') },
      { id: 'c', text: B('The owner never had €120.', 'Sahibinin hiç 120 €’su yoktu.', 'Der Besitzer hatte nie 120 €.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'Lerche says the wallet came in empty. Her own register, in her own week, counts it at the desk: €120 in notes, two bank cards and a library card. The money arrived with the wallet, went into the cupboard she alone holds the key to, and was gone by Friday.',
    'Lerche cüzdanın boş geldiğini söylüyor. Kendi haftasında tuttuğu kendi defteri cüzdanı masada saymış: 120 € kâğıt para, iki banka kartı, bir kütüphane kartı. Para cüzdanla birlikte gelmiş, anahtarı yalnız onda olan dolaba girmiş, cumaya kadar da kaybolmuş.',
    'Lerche sagt, die Börse sei leer gekommen. Ihr eigenes Fundbuch, in ihrer eigenen Woche, zählt sie am Schalter: 120 € in Scheinen, zwei Bankkarten und ein Büchereiausweis. Das Geld kam mit der Börse, ging in den Schrank, zu dem nur sie den Schlüssel hat, und war am Freitag verschwunden.',
  ),
};
