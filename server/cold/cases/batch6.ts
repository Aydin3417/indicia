// SERVER-ONLY. Cold cases #46–#60. See batch1.ts for the rules.
import { B, type ColdCase } from '../types.ts';

export const longTide: ColdCase = {
  id: 'cc-long-tide',
  trick: 'timetable',
  title: B('The half-past-seven showing', 'Yedi buçuk seansı', 'Die Vorstellung um halb acht'),
  premise: B(
    'On Friday evening someone opened the office window of the Norrhavn boatyard from inside and took the petty cash. Apprentice Anton Rud locks up on Fridays. He says he spent the evening at Bio Nord with his girlfriend.',
    'Cuma akşamı biri Norrhavn tersanesinin ofis penceresini içeriden açıp küçük kasayı almış. Cuma günleri ofisi çırak Anton Rud kilitliyor. Akşamı kız arkadaşıyla Bio Nord’da geçirdiğini söylüyor.',
    'Am Freitagabend hat jemand das Bürofenster der Bootswerft Norrhavn von innen geöffnet und die Handkasse mitgenommen. Freitags schließt der Lehrling Anton Rud ab. Er sagt, er habe den Abend mit seiner Freundin im Bio Nord verbracht.',
  ),
  document: {
    kind: 'timetable',
    title: B('Bio Nord — this week’s programme', 'Bio Nord — bu haftanın programı', 'Bio Nord – Programm dieser Woche'),
    lines: [
      { id: 'd1', text: B('BIO NORD · Strandvej 2 · Programme from Friday 6 to Thursday 12 March', 'BIO NORD · Strandvej 2 · 6 Mart Cuma – 12 Mart Perşembe programı', 'BIO NORD · Strandvej 2 · Programm von Freitag, 6., bis Donnerstag, 12. März') },
      { id: 'd2', text: B('Screen 1: The Long Tide (2 h 05) — 18:00 and 21:15, every day.', '1. salon: Uzun Gelgit (2 sa 05 dk) — her gün 18:00 ve 21:15.', 'Saal 1: „Die lange Flut“ (2 Std. 05) – täglich 18:00 und 21:15.') },
      { id: 'd3', text: B('Screen 2: Paper Moons (1 h 40) — 17:30, 19:30 and 21:30, every day.', '2. salon: Kâğıt Aylar (1 sa 40 dk) — her gün 17:30, 19:30 ve 21:30.', 'Saal 2: „Papiermonde“ (1 Std. 40) – täglich 17:30, 19:30 und 21:30.') },
      { id: 'd4', text: B('Screen 2, Sunday only: children’s matinee at 14:00, a different film each week.', '2. salon, yalnızca pazar: saat 14:00’te çocuk matinesi, her hafta başka bir film.', 'Saal 2, nur sonntags: Kindervorstellung um 14:00, jede Woche ein anderer Film.') },
      { id: 'd5', text: B('Tickets €11, students €8. Popcorn and coffee in the foyer; no hot food in the screens.', 'Bilet 11 €, öğrenci 8 €. Fuayede patlamış mısır ve kahve; salonlara sıcak yiyecek girmez.', 'Eintritt 11 €, ermäßigt 8 €. Popcorn und Kaffee im Foyer; kein warmes Essen in den Sälen.') },
      { id: 'd6', text: B('Friday 6 March: The Long Tide sold out for the 21:15 showing.', '6 Mart Cuma: Uzun Gelgit’in 21:15 seansı tükendi.', 'Freitag, 6. März: „Die lange Flut“ um 21:15 ausverkauft.') },
      { id: 'd7', text: B('The foyer opens 30 minutes before the first showing of the day. Late-comers are let in at the first break in the trailers.', 'Fuaye günün ilk seansından 30 dakika önce açılır. Geç kalanlar fragmanlar arasındaki ilk arada içeri alınır.', 'Das Foyer öffnet 30 Minuten vor der ersten Vorstellung des Tages. Wer zu spät kommt, wird in der ersten Pause zwischen den Trailern eingelassen.') },
    ],
  },
  suspect: {
    name: 'Anton Rud',
    role: B('apprentice, Norrhavn boatyard', 'çırak, Norrhavn tersanesi', 'Lehrling, Bootswerft Norrhavn'),
    claim: B(
      'Friday night I was at Bio Nord, Detective — the half-past-seven showing of The Long Tide, with my girlfriend. Out at about half nine. I never went near the yard after I locked up.',
      'Cuma akşamı Bio Nord’daydım, Komiser; kız arkadaşımla Uzun Gelgit’in yedi buçuk seansındaydık. Dokuz buçuk gibi çıktık. Ofisi kilitledikten sonra tersanenin yanına bile gitmedim.',
      'Freitagabend war ich im Bio Nord, mit meiner Freundin – „Die lange Flut“, die Vorstellung um halb acht. Raus waren wir gegen halb zehn. Nachdem ich abgeschlossen hatte, war ich nicht mehr in der Nähe der Werft.',
    ),
  },
  records: [
    { id: 'r1', label: B('Anton’s girlfriend', 'Anton’un kız arkadaşı', 'Antons Freundin'), text: B('We went to the cinema on Friday. Anton paid for both tickets at the desk.', 'Cuma günü sinemaya gittik. Biletlerin ikisini de Anton gişede ödedi.', 'Wir waren am Freitag im Kino. Anton hat beide Karten an der Kasse bezahlt.') },
    { id: 'r2', label: B('Yard foreman', 'Ustabaşı', 'Werkmeister'), text: B('Petty cash tin, €230, gone from the office drawer. The window was opened from inside.', 'Küçük kasa, 230 €, ofis çekmecesinden gitmiş. Pencere içeriden açılmış.', 'Die Handkasse, 230 €, ist aus der Büroschublade verschwunden. Das Fenster wurde von innen geöffnet.') },
    { id: 'r3', label: B('Boatyard owner', 'Tersane sahibi', 'Werftbesitzer'), text: B('Anton has a key to the office. He locks up on Fridays at six.', 'Ofisin anahtarı Anton’da var. Cuma günleri altıda kilitler.', 'Anton hat einen Schlüssel zum Büro. Freitags schließt er um sechs ab.') },
  ],
  answer: 'd2',
  proof: {
    question: B('What does the programme prove?', 'Program neyi kanıtlıyor?', 'Was beweist das Programm?'),
    options: [
      { id: 'a', text: B('Rud did not see that film at half past seven: his evening is unaccounted for.', 'Rud o filmi yedi buçukta izlemedi: akşamının hesabı yok.', 'Rud hat den Film nicht um halb acht gesehen: Sein Abend ist ungeklärt.') },
      { id: 'b', text: B('His girlfriend went to the cinema alone.', 'Kız arkadaşı sinemaya yalnız gitti.', 'Seine Freundin war allein im Kino.') },
      { id: 'c', text: B('The cinema changed its programme on Friday.', 'Sinema cuma günü programını değiştirdi.', 'Das Kino hat am Freitag sein Programm geändert.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'The Long Tide ran at 18:00 and 21:15 only; at half past seven it was well under way on screen 1, and the 19:30 on screen 2 was a different film. Rud cannot have sat down to it at half past seven. A cinema evening may be real — the time he gives for it is not.',
    'Uzun Gelgit yalnızca 18:00 ve 21:15’te oynuyordu; yedi buçukta 1. salondaki film çoktan başlamıştı, 2. salondaki 19:30 seansı ise başka bir filmdi. Rud o filme yedi buçukta oturmuş olamaz. Sinemaya gitmiş olabilir; ama söylediği saat yalan.',
    '„Die lange Flut“ lief nur um 18:00 und 21:15; um halb acht war der Film in Saal 1 längst im Gang, und um 19:30 lief in Saal 2 ein anderer Film. Um halb acht kann Rud sich nicht dazugesetzt haben. Der Kinoabend mag echt sein – die Uhrzeit, die er nennt, ist es nicht.',
  ),
};

export const bib214: ColdCase = {
  id: 'cc-bib-214',
  trick: 'photo',
  title: B('The green vest', 'Yeşil atlet', 'Das grüne Trikot'),
  premise: B(
    'On Sunday morning, during the Harbour 10 km, the windscreen of Tilda Grön’s ex-partner’s car was smashed in a car park. Tilda says she was running the race and points to the official photo of her crossing the finish line.',
    'Pazar sabahı, Liman 10 km koşusu sürerken Tilda Grön’ün eski sevgilisinin arabasının ön camı bir otoparkta kırılmış. Tilda o sırada yarışta koştuğunu söylüyor ve bitiş çizgisini geçerken çekilmiş resmî fotoğrafı gösteriyor.',
    'Am Sonntagmorgen, während des Hafenlaufs über 10 km, wurde auf einem Parkplatz die Windschutzscheibe am Auto von Tilda Gröns Ex-Partner eingeschlagen. Tilda sagt, sie sei das Rennen gelaufen, und zeigt das offizielle Foto, auf dem sie die Ziellinie überquert.',
  ),
  document: {
    kind: 'report',
    title: B('Harbour 10 km — results and official photo', 'Liman 10 km — sonuçlar ve resmî fotoğraf', 'Hafenlauf 10 km – Ergebnisse und offizielles Foto'),
    lines: [
      { id: 'd1', text: B('HARBOUR 10 KM · Sunday 21 September · start 10:00 on Harbour Square, two laps of the harbour.', 'LİMAN 10 KM · 21 Eylül Pazar · çıkış 10:00’da Liman Meydanı’ndan, limanın etrafında iki tur.', 'HAFENLAUF 10 KM · Sonntag, 21. September · Start 10:00 am Hafenplatz, zwei Runden um den Hafen.') },
      { id: 'd2', text: B('Results, women 30–39: 7th — T. Grön, bib 412, 1:02:41.', 'Sonuçlar, kadınlar 30–39: 7. — T. Grön, göğüs no. 412, 1:02:41.', 'Ergebnisse, Frauen 30–39: 7. – T. Grön, Startnummer 412, 1:02:41.') },
      { id: 'd3', text: B('8th — L. Grön, bib 214, 1:03:05.', '8. — L. Grön, göğüs no. 214, 1:03:05.', '8. – L. Grön, Startnummer 214, 1:03:05.') },
      { id: 'd4', text: B('Official photo 0588, finish line, 11:03: a woman in a green vest, arms raised.', 'Resmî fotoğraf 0588, bitiş çizgisi, 11:03: yeşil atletli bir kadın, kolları havada.', 'Offizielles Foto 0588, Ziellinie, 11:03: eine Frau im grünen Trikot, die Arme hochgerissen.') },
      { id: 'd5', text: B('Number on the green vest in photo 0588, clearly readable: bib 214.', '0588 numaralı fotoğrafta yeşil atletteki numara net okunuyor: göğüs no. 214.', 'Nummer auf dem grünen Trikot in Foto 0588, gut lesbar: Startnummer 214.') },
      { id: 'd6', text: B('Bibs are collected in person, with ID, on the Saturday. The timing chip is inside the bib.', 'Göğüs numaraları cumartesi günü kimlikle, şahsen alınır. Zaman çipi numaranın içindedir.', 'Startnummern werden am Samstag persönlich und gegen Ausweis abgeholt. Der Zeitchip steckt in der Startnummer.') },
      { id: 'd7', text: B('Course closed to traffic 09:30–11:45 on Ostkai and Strandvej.', 'Parkur 09:30–11:45 arası Ostkai ve Strandvej’de trafiğe kapalı.', 'Strecke auf Ostkai und Strandvej von 09:30 bis 11:45 für den Verkehr gesperrt.') },
    ],
  },
  suspect: {
    name: 'Tilda Grön',
    role: B('runner, Hallstedt', 'koşucu, Hallstedt', 'Läuferin, Hallstedt'),
    claim: B(
      'I ran it, Detective. The green vest crossing the line just after eleven — that’s me, number 412 on my chest. My sister Linn was right behind me. I was nowhere near any car park.',
      'Koştum, Komiser. On biri biraz geçe çizgiyi geçen yeşil atletli benim, göğsümde 412 numara. Kardeşim Linn hemen arkamdaydı. Hiçbir otoparkın yakınında değildim.',
      'Ich bin gelaufen. Das grüne Trikot, das kurz nach elf über die Linie kommt – das bin ich, die 412 auf der Brust. Meine Schwester Linn war direkt hinter mir. Auf keinem Parkplatz war ich auch nur in der Nähe.',
    ),
  },
  records: [
    { id: 'r1', label: B('Tilda’s ex-partner', 'Tilda’nın eski sevgilisi', 'Tildas Ex-Partner'), text: B('Windscreen smashed in the Kroken car park between half ten and eleven. A brick on the seat.', 'Ön cam on buçukla on bir arasında Kroken otoparkında kırılmış. Koltuğun üstünde bir tuğla.', 'Windschutzscheibe auf dem Parkplatz Kroken eingeschlagen, zwischen halb elf und elf. Ein Ziegelstein auf dem Sitz.') },
    { id: 'r2', label: B('Car park attendant', 'Otopark görevlisi', 'Parkplatzwärter'), text: B('A woman in running clothes walked off from that corner around half ten. Quickly.', 'On buçuk gibi o köşeden koşu kıyafetli bir kadın uzaklaştı. Hızlı hızlı.', 'Gegen halb elf ging eine Frau in Laufkleidung aus der Ecke weg. Eilig.') },
    { id: 'r3', label: B('Linn Grön', 'Linn Grön', 'Linn Grön'), text: B('I ran. Tilda and I always run that race together.', 'Ben koştum. Tilda’yla o yarışı hep birlikte koşarız.', 'Ich bin gelaufen. Tilda und ich laufen das Rennen immer zusammen.') },
  ],
  answer: 'd5',
  proof: {
    question: B('What does the photo prove?', 'Fotoğraf neyi kanıtlıyor?', 'Was beweist das Foto?'),
    options: [
      { id: 'a', text: B('The woman in the green vest is her sister, not Tilda.', 'Yeşil atletli kadın Tilda değil, kardeşi.', 'Die Frau im grünen Trikot ist ihre Schwester, nicht Tilda.') },
      { id: 'b', text: B('Tilda did not take part in the race.', 'Tilda yarışa hiç katılmadı.', 'Tilda hat nicht am Rennen teilgenommen.') },
      { id: 'c', text: B('The bibs were mixed up at collection.', 'Numaralar dağıtımda karıştı.', 'Die Startnummern wurden bei der Ausgabe vertauscht.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'Tilda says the green vest is her, wearing 412. The photo reads 214 on that vest — her sister’s number, and Linn crossed at 11:03, the minute the photo was taken. The picture is of Linn. Bib 412 did go round the course, but nothing shows who carried it.',
    'Tilda yeşil atletli kadının kendisi olduğunu, göğsünde 412 yazdığını söylüyor. Fotoğrafta o atletin üstünde 214 okunuyor: kardeşinin numarası. Linn de tam fotoğrafın çekildiği dakikada, 11:03’te bitirmiş. Fotoğraftaki Linn. 412 numara parkuru dönmüş, ama onu kimin taşıdığını gösteren bir şey yok.',
    'Tilda sagt, das grüne Trikot sei sie, mit der 412. Auf dem Foto steht auf diesem Trikot 214 – die Nummer ihrer Schwester, und Linn kam um 11:03 ins Ziel, in der Minute der Aufnahme. Das Bild zeigt Linn. Die 412 ist die Strecke gelaufen, aber nichts zeigt, wer sie trug.',
  ),
};

export const leftShears: ColdCase = {
  id: 'cc-left-shears',
  trick: 'handedness',
  title: B('The hedge', 'Çit', 'Die Hecke'),
  premise: B(
    'Overnight someone cut the top off the old beech hedge in front of Oddny Rustad’s house, the hedge that blocks her neighbour’s view of the sea. The tree surgeon says it was done with hand shears, by a left hand. The neighbour, Edith Wall, says she is right-handed.',
    'Gece biri Oddny Rustad’ın evinin önündeki, komşusunun deniz manzarasını kapatan eski kayın çitinin tepesini kesmiş. Ağaç uzmanı bunun el makasıyla, sol elle yapıldığını söylüyor. Komşu Edith Wall ise sağlak olduğunu söylüyor.',
    'Über Nacht hat jemand der alten Buchenhecke vor Oddny Rustads Haus die Krone abgeschnitten – der Hecke, die der Nachbarin den Blick aufs Meer verstellt. Laut Baumpfleger mit einer Handschere, von einer linken Hand. Die Nachbarin, Edith Wall, sagt, sie sei Rechtshänderin.',
  ),
  document: {
    kind: 'log',
    title: B('Strandvej Hardware — special orders book', 'Strandvej Hırdavat — özel sipariş defteri', 'Eisenwaren Strandvej – Bestellbuch'),
    lines: [
      { id: 'd1', text: B('STRANDVEJ HARDWARE · Special orders book · October', 'STRANDVEJ HIRDAVAT · Özel sipariş defteri · Ekim', 'EISENWAREN STRANDVEJ · Bestellbuch · Oktober') },
      { id: 'd2', text: B('2 Oct · H. Sjö · garden hose, 40 m, green · €38 · collected 6 Oct.', '2 Eki · H. Sjö · bahçe hortumu, 40 m, yeşil · 38 € · 6 Eki’de teslim alındı.', '2. Okt. · H. Sjö · Gartenschlauch, 40 m, grün · 38 € · abgeholt am 6. Okt.') },
      { id: 'd3', text: B('7 Oct · E. Wall · left-handed pruning shears, “for my own hand”, she said · €29.50 · collected 10 Oct.', '7 Eki · E. Wall · solak budama makası, “kendi elim için” dedi · 29,50 € · 10 Eki’de teslim alındı.', '7. Okt. · E. Wall · Linkshänder-Gartenschere, „für meine eigene Hand“, sagte sie · 29,50 € · abgeholt am 10. Okt.') },
      { id: 'd4', text: B('9 Oct · Kroken boat museum · linseed oil, 5 l · €42 · on account.', '9 Eki · Kroken tekne müzesi · beziryağı, 5 l · 42 € · cari hesaba.', '9. Okt. · Bootsmuseum Kroken · Leinöl, 5 l · 42 € · auf Rechnung.') },
      { id: 'd5', text: B('13 Oct · G. Alm · padlock, marine grade, 2 keys · €17.90 · collected the same day.', '13 Eki · G. Alm · asma kilit, denize dayanıklı, 2 anahtarlı · 17,90 € · aynı gün teslim alındı.', '13. Okt. · G. Alm · Vorhängeschloss, seewasserfest, 2 Schlüssel · 17,90 € · am selben Tag abgeholt.') },
      { id: 'd6', text: B('20 Oct · St. Olav parish · 12 bulbs for the church hall · €31.20 · delivered.', '20 Eki · St. Olav cemaati · kilise salonu için 12 ampul · 31,20 € · teslim edildi.', '20. Okt. · Gemeinde St. Olav · 12 Glühbirnen für den Gemeindesaal · 31,20 € · geliefert.') },
      { id: 'd7', text: B('Special orders arrive within 3 working days. Pay on collection, cash or card.', 'Özel siparişler 3 iş günü içinde gelir. Ödeme teslimde, nakit ya da kart.', 'Bestellungen kommen innerhalb von 3 Werktagen. Bezahlung bei Abholung, bar oder mit Karte.') },
    ],
  },
  suspect: {
    name: 'Edith Wall',
    role: B('neighbour, keen gardener', 'komşu, meraklı bahçıvan', 'Nachbarin, passionierte Gärtnerin'),
    claim: B(
      'I’m right-handed, Detective, like everyone in my family. I couldn’t cut a straight line with my left hand to save my life — ask anyone at the garden club.',
      'Ben sağ elimi kullanırım, Komiser, ailemde herkes gibi. Sol elimle düz bir çizgi kesemem, canım çıksa kesemem; bahçe kulübünde kime isterseniz sorun.',
      'Ich bin Rechtshänderin, wie alle in meiner Familie. Mit links bekäme ich keinen geraden Schnitt hin, und wenn es um mein Leben ginge – fragen Sie im Gartenverein, wen Sie wollen.',
    ),
  },
  records: [
    { id: 'r1', label: B('Tree surgeon’s report', 'Ağaç uzmanının raporu', 'Gutachten des Baumpflegers'), text: B('Hand shears, not a machine. Every cut slopes the same way: worked by a left hand.', 'Makine değil, el makası. Her kesik aynı yöne eğik: sol elle kesilmiş.', 'Handschere, keine Maschine. Jeder Schnitt ist gleich geneigt: geführt von einer linken Hand.') },
    { id: 'r2', label: B('Oddny Rustad', 'Oddny Rustad', 'Oddny Rustad'), text: B('Edith said my hedge stole her sea view. She said it at the garden club, in front of everyone.', 'Edith çitimin deniz manzarasını çaldığını söyledi. Bahçe kulübünde, herkesin önünde.', 'Edith hat gesagt, meine Hecke stehle ihr den Meerblick. Im Gartenverein, vor allen Leuten.') },
    { id: 'r3', label: B('Garden club secretary', 'Bahçe kulübü sekreteri', 'Schriftführerin des Gartenvereins'), text: B('Edith prunes the roses in the church garden every spring. Lovely work.', 'Edith her bahar kilise bahçesindeki gülleri budar. Çok güzel iş çıkarır.', 'Edith schneidet jedes Frühjahr die Rosen im Kirchgarten. Schöne Arbeit.') },
  ],
  answer: 'd3',
  proof: {
    question: B('What does the orders book prove?', 'Sipariş defteri neyi kanıtlıyor?', 'Was beweist das Bestellbuch?'),
    options: [
      { id: 'a', text: B('Wall cuts with her left hand: the tree surgeon’s finding fits her.', 'Wall sol eliyle kesiyor: ağaç uzmanının bulgusu ona uyuyor.', 'Wall schneidet mit links: Der Befund des Baumpflegers passt zu ihr.') },
      { id: 'b', text: B('Wall bought the shears for someone else.', 'Wall makası başkası için aldı.', 'Wall hat die Schere für jemand anderen gekauft.') },
      { id: 'c', text: B('The hardware shop sent the wrong shears.', 'Hırdavatçı yanlış makası gönderdi.', 'Der Eisenwarenladen hat die falsche Schere geliefert.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'Wall says she cannot cut with her left hand. Three weeks earlier she ordered left-handed pruning shears “for my own hand” and collected them herself. The hedge was cut by a left hand with hand shears. Her right-handedness was the one thing that set her apart from the job.',
    'Wall sol eliyle kesemediğini söylüyor. Üç hafta önce “kendi elim için” diyerek solak budama makası sipariş etmiş ve kendisi gidip almış. Çit el makasıyla, sol elle kesilmiş. Onu bu işten ayıran tek şey sağlaklığıydı; o da gitti.',
    'Wall sagt, mit links könne sie nicht schneiden. Drei Wochen vorher hat sie eine Linkshänder-Gartenschere bestellt, „für meine eigene Hand“, und sie selbst abgeholt. Die Hecke wurde mit einer Handschere von einer linken Hand geschnitten. Ihre Rechtshändigkeit war das Einzige, was sie von der Tat trennte.',
  ),
};

export const noAllergy: ColdCase = {
  id: 'cc-no-allergy',
  trick: 'body',
  title: B('Four cats', 'Dört kedi', 'Vier Katzen'),
  premise: B(
    'A brooch and two rings have gone from Margit Hovde’s bedroom drawer. She lives alone with four cats. Lukas Berge, who mows her lawn in summer, says he has never been inside the house and never could be.',
    'Margit Hovde’nin yatak odasındaki çekmeceden bir broş ve iki yüzük kaybolmuş. Dört kedisiyle yalnız yaşıyor. Yazın çimlerini biçen Lukas Berge eve hiç girmediğini, giremeyeceğini de söylüyor.',
    'Aus Margit Hovdes Schlafzimmerschublade sind eine Brosche und zwei Ringe verschwunden. Sie lebt allein mit vier Katzen. Lukas Berge, der im Sommer ihren Rasen mäht, sagt, er sei nie im Haus gewesen und könne es auch gar nicht.',
  ),
  document: {
    kind: 'report',
    title: B('Health centre — patient summary, L. Berge', 'Sağlık merkezi — hasta özeti, L. Berge', 'Gesundheitszentrum – Patientenauszug, L. Berge'),
    lines: [
      { id: 'd1', text: B('HALLSTEDT HEALTH CENTRE · Patient summary · L. Berge, born 1994', 'HALLSTEDT SAĞLIK MERKEZİ · Hasta özeti · L. Berge, 1994 doğumlu', 'GESUNDHEITSZENTRUM HALLSTEDT · Patientenauszug · L. Berge, geb. 1994') },
      { id: 'd2', text: B('Printed at the patient’s request for the boatyard’s health check, 3 June.', 'Hastanın isteğiyle tersanenin sağlık kontrolü için basıldı, 3 Haziran.', 'Auf Wunsch des Patienten für die Gesundheitsprüfung der Werft ausgedruckt, 3. Juni.') },
      { id: 'd3', text: B('Vaccinations up to date. Tetanus booster given in 2021.', 'Aşıları tam. Tetanos hatırlatma dozu 2021’de yapıldı.', 'Impfungen vollständig. Tetanus-Auffrischung 2021.') },
      { id: 'd4', text: B('Allergies: none known. Skin tests for cat, dog, dust and pollen in 2023, all negative.', 'Alerji: bilinen yok. 2023’te kedi, köpek, toz ve polen deri testleri, hepsi negatif.', 'Allergien: keine bekannt. Hauttests auf Katze, Hund, Staub und Pollen 2023, alle negativ.') },
      { id: 'd5', text: B('Regular medicine: none. No inhaler, no eye drops.', 'Düzenli ilaç: yok. Astım spreyi yok, göz damlası yok.', 'Dauermedikation: keine. Kein Inhalator, keine Augentropfen.') },
      { id: 'd6', text: B('Last visit 12 May: sprained ankle playing football. Healed, no follow-up needed.', 'Son başvuru 12 Mayıs: futbolda burkulan ayak bileği. İyileşti, kontrol gerekmiyor.', 'Letzter Besuch 12. Mai: Knöchel beim Fußball verstaucht. Verheilt, keine Nachkontrolle nötig.') },
      { id: 'd7', text: B('Height 1.84 m, weight 78 kg. Fit for heavy work, including work at sea and in the boatyard sheds.', 'Boy 1,84 m, kilo 78. Denizde ve tersane hangarlarında çalışmak dahil, ağır işe uygun.', 'Größe 1,84 m, Gewicht 78 kg. Tauglich für schwere Arbeit, auch auf See und in den Werfthallen.') },
    ],
  },
  suspect: {
    name: 'Lukas Berge',
    role: B('odd jobs, mows Margit’s lawn', 'ufak işler yapıyor, Margit’in çimlerini biçiyor', 'Gelegenheitsarbeiter, mäht Margits Rasen'),
    claim: B(
      'I’ve never been inside Margit’s house, Detective. I can’t — four cats, and I’m allergic. Ten minutes near a cat and my eyes swell shut. I stay out in the garden.',
      'Margit Hanım’ın evine hiç girmedim, Komiser. Giremem; dört kedi var, ben de alerjiğim. Bir kedinin yanında on dakika dursam gözlerim şişip kapanır. Ben bahçede kalırım.',
      'Ich war nie in Margits Haus. Ich kann gar nicht – vier Katzen, und ich bin allergisch. Zehn Minuten neben einer Katze, und meine Augen schwellen zu. Ich bleibe draußen im Garten.',
    ),
  },
  records: [
    { id: 'r1', label: B('Margit Hovde', 'Margit Hovde', 'Margit Hovde'), text: B('My mother’s brooch and two rings, gone from the bedroom drawer since Sunday.', 'Annemin broşu ve iki yüzük; pazardan beri yatak odasındaki çekmecede yok.', 'Die Brosche meiner Mutter und zwei Ringe, seit Sonntag aus der Schlafzimmerschublade verschwunden.') },
    { id: 'r2', label: B('Neighbour', 'Komşu', 'Nachbar'), text: B('A young man in a football jacket at Margit’s back door on Sunday afternoon.', 'Pazar öğleden sonra Margit’in arka kapısında futbol montlu genç bir adam.', 'Ein junger Mann in Fußballjacke an Margits Hintertür, Sonntagnachmittag.') },
    { id: 'r3', label: B('Margit Hovde, second statement', 'Margit Hovde, ikinci ifade', 'Margit Hovde, zweite Aussage'), text: B('Lukas has never asked to come in. I leave his money under the mat.', 'Lukas içeri girmek için hiç izin istemedi. Parasını paspasın altına bırakırım.', 'Lukas hat nie gefragt, ob er reinkommen darf. Ich lege ihm sein Geld unter die Fußmatte.') },
  ],
  answer: 'd4',
  proof: {
    question: B('What does the patient summary prove?', 'Hasta özeti neyi kanıtlıyor?', 'Was beweist der Patientenauszug?'),
    options: [
      { id: 'a', text: B('Berge is not allergic to cats: the house was never closed to him.', 'Berge kediye alerjik değil: ev ona hiç kapalı değildi.', 'Berge ist nicht gegen Katzen allergisch: Das Haus war ihm nie verschlossen.') },
      { id: 'b', text: B('Berge took the jewellery.', 'Takıları Berge aldı.', 'Berge hat den Schmuck genommen.') },
      { id: 'c', text: B('The skin tests were done wrong.', 'Deri testleri yanlış yapılmış.', 'Die Hauttests wurden falsch gemacht.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'Berge’s reason for never going in is an allergy to cats. His own doctor tested him for cats in 2023: negative, no allergies known, no medicine. The cats never kept him out. It does not put the brooch in his pocket — but his “I can’t” is gone.',
    'Berge’nin eve hiç girmeme gerekçesi kedi alerjisi. Kendi doktoru onu 2023’te kedi alerjisi için test etmiş: negatif; bilinen alerjisi yok, ilacı yok. Kediler onu hiç dışarıda tutmamış. Bu, broşu onun cebine koymaz; ama “giremem” lafının artık bir hükmü yok.',
    'Berges Grund, nie hineinzugehen, ist eine Katzenallergie. Sein eigener Arzt hat ihn 2023 auf Katzen getestet: negativ, keine bekannten Allergien, keine Medikamente. Die Katzen haben ihn nie ferngehalten. Das steckt ihm die Brosche nicht in die Tasche – aber sein „Ich kann nicht“ ist dahin.',
  ),
};

export const canteenFriday: ColdCase = {
  id: 'cc-canteen-friday',
  trick: 'calendar',
  title: B('Fish soup on the 7th', 'Ayın 7’sinde balık çorbası', 'Fischsuppe am 7.'),
  premise: B(
    'The cash box from the Kroken school canteen hatch, about €140, went missing on the 7th. The cook, Kaj Nyland, has a key to the school. He says that day he was at the hatch serving lunch, in front of two hundred children.',
    'Kroken okulu yemekhanesinin servis penceresindeki para kutusu, içinde 140 € kadar, ayın 7’sinde kaybolmuş. Aşçı Kaj Nyland’ın okulun anahtarı var. O gün iki yüz çocuğun gözü önünde pencerede öğle yemeği dağıttığını söylüyor.',
    'Die Geldkassette an der Essensausgabe der Schulkantine Kroken, rund 140 €, ist am 7. verschwunden. Der Koch, Kaj Nyland, hat einen Schlüssel zur Schule. Er sagt, an dem Tag habe er an der Ausgabe Mittagessen ausgeteilt, vor zweihundert Kindern.',
  ),
  document: {
    kind: 'notice',
    title: B('Kroken school canteen — menu on the door', 'Kroken okulu yemekhanesi — kapıdaki menü', 'Schulkantine Kroken – Speiseplan an der Tür'),
    lines: [
      { id: 'd1', text: B('KROKEN SCHOOL CANTEEN · Menu for week 10, starting Monday 2 March', 'KROKEN OKULU YEMEKHANESİ · 10. hafta menüsü, 2 Mart Pazartesi’den itibaren', 'SCHULKANTINE KROKEN · Speiseplan Woche 10, ab Montag, 2. März') },
      { id: 'd2', text: B('Monday: pea soup and pancakes. Tuesday: fish cakes, boiled potatoes and carrots.', 'Pazartesi: bezelye çorbası ve krep. Salı: balık köftesi, haşlanmış patates ve havuç.', 'Montag: Erbsensuppe und Pfannkuchen. Dienstag: Fischfrikadellen, Salzkartoffeln und Möhren.') },
      { id: 'd3', text: B('Wednesday: chicken stew with rice. Thursday: vegetable lasagne and salad.', 'Çarşamba: pilavlı tavuk yahnisi. Perşembe: sebzeli lazanya ve salata.', 'Mittwoch: Hühnereintopf mit Reis. Donnerstag: Gemüselasagne und Salat.') },
      { id: 'd4', text: B('Friday: fish soup and a bun. The canteen is closed at weekends.', 'Cuma: balık çorbası ve çörek. Yemekhane hafta sonları kapalı.', 'Freitag: Fischsuppe und ein Brötchen. Am Wochenende ist die Kantine geschlossen.') },
      { id: 'd5', text: B('Lunch €3.20 for pupils, €5 for staff and visitors. Pay at the hatch; the cash box goes to the office at 13:30.', 'Öğle yemeği öğrenciye 3,20 €, personele ve misafire 5 €. Ödeme servis penceresinde; para kutusu 13:30’da müdürlüğe gider.', 'Mittagessen 3,20 € für Schüler, 5 € für Personal und Gäste. Bezahlt wird an der Ausgabe; die Kassette geht um 13:30 ins Sekretariat.') },
      { id: 'd6', text: B('Cook: K. Nyland. Kitchen help on Mondays, Wednesdays and Fridays.', 'Aşçı: K. Nyland. Mutfak yardımcısı pazartesi, çarşamba ve cuma.', 'Koch: K. Nyland. Küchenhilfe montags, mittwochs und freitags.') },
      { id: 'd7', text: B('Allergies and special diets: please tell the cook in the morning.', 'Alerji ve özel diyet: lütfen sabahtan aşçıya söyleyin.', 'Allergien und Sonderkost: bitte morgens dem Koch Bescheid geben.') },
    ],
  },
  suspect: {
    name: 'Kaj Nyland',
    role: B('cook, Kroken school', 'aşçı, Kroken okulu', 'Koch, Schule Kroken'),
    claim: B(
      'The 7th was a Friday, Detective — fish soup day. I was at the hatch from eleven till one, and I carried the cash box to the office at half past one, same as every week.',
      'Ayın 7’si cumaydı, Komiser, balık çorbası günü. On birden bire kadar servis penceresindeydim, para kutusunu da her hafta olduğu gibi bir buçukta müdürlüğe götürdüm.',
      'Der 7. war ein Freitag – Fischsuppentag. Ich stand von elf bis eins an der Ausgabe, und um halb zwei habe ich die Kassette ins Sekretariat gebracht, wie jede Woche.',
    ),
  },
  records: [
    { id: 'r1', label: B('Headteacher', 'Okul müdürü', 'Schulleitung'), text: B('About €140 from the hatch cash box, missing since the 7th. The office was not forced.', 'Servis penceresinin kutusundan 140 € kadar para; ayın 7’sinden beri yok. Müdürlük zorlanmamış.', 'Rund 140 € aus der Kassette der Ausgabe, fehlen seit dem 7. Das Sekretariat wurde nicht aufgebrochen.') },
    { id: 'r2', label: B('Pupil, class 6', 'Öğrenci, 6. sınıf', 'Schüler, 6. Klasse'), text: B('We had fish soup on Friday. Mr Nyland served it, like always.', 'Cuma günü balık çorbası vardı. Kaj Bey dağıttı, her zamanki gibi.', 'Am Freitag gab es Fischsuppe. Herr Nyland hat ausgeteilt, wie immer.') },
    { id: 'r3', label: B('Caretaker', 'Hademe', 'Hausmeister'), text: B('Kaj came in that weekend to check the freezer, he said. He has his own key.', 'Kaj o hafta sonu dondurucuya bakmaya geldi, öyle dedi. Kendi anahtarı var.', 'Kaj war an dem Wochenende da, um nach der Tiefkühltruhe zu sehen, hat er gesagt. Er hat einen eigenen Schlüssel.') },
  ],
  answer: 'd1',
  proof: {
    question: B('What does the menu prove?', 'Menü neyi kanıtlıyor?', 'Was beweist der Speiseplan?'),
    options: [
      { id: 'a', text: B('The 7th was a Saturday: no lunch was served, and his alibi is the day before.', 'Ayın 7’si cumartesiydi: yemek çıkmadı, mazereti bir önceki güne ait.', 'Der 7. war ein Samstag: Es gab kein Essen, sein Alibi gehört zum Vortag.') },
      { id: 'b', text: B('The pupil is lying about the fish soup.', 'Öğrenci balık çorbası konusunda yalan söylüyor.', 'Der Schüler lügt, was die Fischsuppe angeht.') },
      { id: 'c', text: B('The cash box was never taken to the office.', 'Para kutusu müdürlüğe hiç götürülmedi.', 'Die Kassette kam nie ins Sekretariat.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'The week began on Monday 2 March, so Friday was the 6th and the 7th a Saturday — canteen closed. Nyland’s fish soup and two hundred children belong to the day before. On the 7th the school was empty, except for the weekend visit he made “to check the freezer”.',
    'Hafta 2 Mart Pazartesi başlıyor; demek ki cuma ayın 6’sı, 7’si ise cumartesi. Yemekhane kapalı. Nyland’ın balık çorbası da iki yüz çocuğu da bir önceki güne ait. Ayın 7’sinde okul boştu; onun “dondurucuya bakmak” için yaptığı hafta sonu ziyareti hariç.',
    'Die Woche begann am Montag, 2. März, also war Freitag der 6. und der 7. ein Samstag – Kantine geschlossen. Nylands Fischsuppe und die zweihundert Kinder gehören zum Vortag. Am 7. war die Schule leer, bis auf seinen Besuch am Wochenende, „um nach der Tiefkühltruhe zu sehen“.',
  ),
};

export const darkLight: ColdCase = {
  id: 'cc-dark-light',
  trick: 'light',
  title: B('Home on the Kolholm light', 'Kolholm fenerine bakarak', 'Heimwärts nach dem Kolholm-Feuer'),
  premise: B(
    'On Monday night fourteen lobster pots were lifted from Kjell Brask’s line east of the harbour, the buoys cut away. Halvar Engh came in late that night. He says he was fishing for cod far out past Kolholm and nowhere near Brask’s line.',
    'Pazartesi gecesi Kjell Brask’ın limanın doğusundaki hattından on dört ıstakoz sepeti çekilmiş, şamandıraları kesilmiş. Halvar Engh o gece geç saatte limana girmiş. Kolholm’un çok açığında morina avladığını, Brask’ın hattının yanına bile gitmediğini söylüyor.',
    'In der Montagnacht wurden vierzehn Hummerkörbe aus Kjell Brasks Fangleine östlich des Hafens gehoben, die Bojen abgeschnitten. Halvar Engh kam in dieser Nacht spät herein. Er sagt, er habe weit draußen hinter Kolholm auf Dorsch gefischt und sei nirgends in der Nähe von Brasks Leine gewesen.',
  ),
  document: {
    kind: 'notice',
    title: B('Harbour office — notice to mariners no. 41', 'Liman idaresi — denizcilere duyuru no. 41', 'Hafenamt – Nachricht für Seefahrer Nr. 41'),
    lines: [
      { id: 'd1', text: B('HALLSTEDT HARBOUR OFFICE · Notice to mariners no. 41 · issued Friday 10 October', 'HALLSTEDT LİMAN İDARESİ · Denizcilere duyuru no. 41 · 10 Ekim Cuma', 'HAFENAMT HALLSTEDT · Nachricht für Seefahrer Nr. 41 · herausgegeben Freitag, 10. Oktober') },
      { id: 'd2', text: B('Kolholm lighthouse: lamp to be replaced. The light will be OFF from Monday 13 October 20:00 to Tuesday 14 October 06:00.', 'Kolholm feneri: lamba değişecek. Fener 13 Ekim Pazartesi 20:00’den 14 Ekim Salı 06:00’ya kadar SÖNÜK olacak.', 'Leuchtturm Kolholm: Lampenwechsel. Das Feuer ist AUS von Montag, 13. Oktober, 20:00 bis Dienstag, 14. Oktober, 06:00.') },
      { id: 'd3', text: B('During that time a lit buoy, flashing green every 4 seconds, will mark the harbour entrance.', 'Bu sürede liman girişini her 4 saniyede bir yeşil çakan ışıklı bir şamandıra gösterecek.', 'In dieser Zeit markiert eine Leuchttonne, grün blitzend alle 4 Sekunden, die Hafeneinfahrt.') },
      { id: 'd4', text: B('Måsnes lighthouse is not affected: white flash every 10 seconds.', 'Måsnes feneri etkilenmiyor: her 10 saniyede bir beyaz çakar.', 'Leuchtturm Måsnes nicht betroffen: weißer Blitz alle 10 Sekunden.') },
      { id: 'd5', text: B('Inner basin: dredging continues. Keep to the marked channel at all times.', 'İç havuz: tarama sürüyor. Her zaman işaretli kanalın içinde kalın.', 'Innenbecken: Baggerarbeiten dauern an. Stets im markierten Fahrwasser bleiben.') },
      { id: 'd6', text: B('Fishing gear must not be set within 200 m of the channel buoys.', 'Av takımı kanal şamandıralarına 200 m’den yakın kurulamaz.', 'Fanggeräte dürfen nicht näher als 200 m an den Fahrwasserbojen ausgelegt werden.') },
      { id: 'd7', text: B('Questions to the harbour master, office hours 08:00–16:00.', 'Sorular için liman başkanı, mesai saatleri 08:00–16:00.', 'Fragen an den Hafenmeister, Bürozeiten 08:00–16:00.') },
    ],
  },
  suspect: {
    name: 'Halvar Engh',
    role: B('fisherman, boat Tärna', 'balıkçı, Tärna teknesi', 'Fischer, Boot Tärna'),
    claim: B(
      'I was out past Kolholm after cod, Detective, miles from Brask’s pots. Came home about midnight steering on the Kolholm light, the way I always do. In the dark it’s the only way in.',
      'Kolholm’un açığında morina peşindeydim, Komiser, Brask’ın sepetlerinden fersah fersah uzakta. Gece yarısı gibi döndüm, her zamanki gibi Kolholm fenerine bakarak. Karanlıkta içeri girmenin başka yolu yok.',
      'Ich war draußen hinter Kolholm auf Dorsch, meilenweit weg von Brasks Körben. Gegen Mitternacht kam ich heim, nach dem Kolholm-Feuer gesteuert, wie immer. Im Dunkeln kommt man anders nicht rein.',
    ),
  },
  records: [
    { id: 'r1', label: B('Kjell Brask', 'Kjell Brask', 'Kjell Brask'), text: B('Fourteen pots gone from my line east of the harbour. The buoys cut with a knife.', 'Limanın doğusundaki hattımdan on dört sepet gitmiş. Şamandıralar bıçakla kesilmiş.', 'Vierzehn Körbe weg aus meiner Fangleine östlich vom Hafen. Die Bojen mit dem Messer abgeschnitten.') },
    { id: 'r2', label: B('Harbour office, arrivals', 'Liman idaresi, girişler', 'Hafenamt, Einläufe'), text: B('Monday 13 October: Tärna (H. Engh) in at 23:50.', '13 Ekim Pazartesi: Tärna (H. Engh) 23:50’de girdi.', 'Montag, 13. Oktober: Tärna (H. Engh) eingelaufen um 23:50.') },
    { id: 'r3', label: B('Fish buyer', 'Balık alıcısı', 'Fischhändler'), text: B('Halvar sold me lobster on Tuesday morning. He doesn’t usually have lobster.', 'Halvar salı sabahı bana ıstakoz sattı. Onda pek ıstakoz olmaz.', 'Halvar hat mir am Dienstagmorgen Hummer verkauft. Hummer hat er sonst selten.') },
  ],
  answer: 'd2',
  proof: {
    question: B('What does the notice prove?', 'Duyuru neyi kanıtlıyor?', 'Was beweist die Nachricht?'),
    options: [
      { id: 'a', text: B('Engh did not steer home on the Kolholm light: it was out all night.', 'Engh Kolholm fenerine bakarak dönmedi: fener bütün gece sönüktü.', 'Engh hat nicht nach dem Kolholm-Feuer heimgesteuert: Es war die ganze Nacht aus.') },
      { id: 'b', text: B('Engh came in by the Måsnes light.', 'Engh Måsnes fenerine bakarak girdi.', 'Engh kam nach dem Måsnes-Feuer herein.') },
      { id: 'c', text: B('The harbour office logged the wrong boat.', 'Liman idaresi yanlış tekneyi kaydetti.', 'Das Hafenamt hat das falsche Boot eingetragen.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'That Monday the Kolholm light was off from eight in the evening until six the next morning while its lamp was changed. Engh came in at 23:50 “steering on the Kolholm light, as always” — a light that was not there. His night far out past Kolholm is as invented as the light he steered by.',
    'O pazartesi Kolholm feneri, lambası değişirken akşam sekizden ertesi sabah altıya kadar sönüktü. Engh 23:50’de “her zamanki gibi Kolholm fenerine bakarak” girmiş; o gece yanmayan bir fenere. Kolholm’un açığında geçen gecesi de baktığı fener kadar uydurma.',
    'An jenem Montag war das Kolholm-Feuer von acht Uhr abends bis sechs Uhr morgens aus, weil die Lampe gewechselt wurde. Engh lief um 23:50 ein, „nach dem Kolholm-Feuer gesteuert, wie immer“ – nach einem Licht, das nicht da war. Seine Nacht weit draußen hinter Kolholm ist so erfunden wie das Feuer, nach dem er steuerte.',
  ),
};

export const drumKit: ColdCase = {
  id: 'cc-drum-kit',
  trick: 'sound',
  title: B('Drums upstairs', 'Üst kattan davul sesi', 'Schlagzeug von oben'),
  premise: B(
    'On Tuesday afternoon someone sprayed paint across the gym wall of Kroken school. A teacher thought she saw Emil Rosk, 14, running off. His mother, Ingeborg Rosk, says Emil was at home all afternoon, and she could hear him.',
    'Salı öğleden sonra biri Kroken okulunun spor salonu duvarına boya sıkmış. Bir öğretmen kaçan çocuğun 14 yaşındaki Emil Rosk olduğunu sanmış. Annesi Ingeborg Rosk, Emil’in bütün öğleden sonra evde olduğunu, sesini duyduğunu söylüyor.',
    'Am Dienstagnachmittag hat jemand die Turnhallenwand der Schule Kroken mit Farbe besprüht. Eine Lehrerin glaubte, Emil Rosk, 14, weglaufen zu sehen. Seine Mutter, Ingeborg Rosk, sagt, Emil sei den ganzen Nachmittag zu Hause gewesen, sie habe ihn gehört.',
  ),
  document: {
    kind: 'log',
    title: B('Lindby Music — van collections, second-hand department', 'Lindby Müzik — ikinci el bölümü, araçla alımlar', 'Lindby Musik – Gebrauchtabteilung, Abholungen mit dem Transporter'),
    lines: [
      { id: 'd1', text: B('LINDBY MUSIC · Second-hand department · Van collections · Saturday 15 November', 'LİNDBY MÜZİK · İkinci el bölümü · Araçla alımlar · 15 Kasım Cumartesi', 'LINDBY MUSIK · Gebrauchtabteilung · Abholungen mit dem Transporter · Samstag, 15. November') },
      { id: 'd2', text: B('09:30 · Strandvej 14, Hallstedt · upright piano, walnut · bought for €350.', '09:30 · Strandvej 14, Hallstedt · duvar piyanosu, ceviz · 350 €’ya alındı.', '09:30 · Strandvej 14, Hallstedt · Klavier, Nussbaum · angekauft für 350 €.') },
      { id: 'd3', text: B('11:10 · Kroken church · two broken music stands · taken free, for parts.', '11:10 · Kroken kilisesi · iki kırık nota sehpası · parça için ücretsiz alındı.', '11:10 · Kirche Kroken · zwei kaputte Notenständer · kostenlos mitgenommen, als Ersatzteile.') },
      { id: 'd4', text: B('14:00 · Kroken Road 9 · drum kit, red, 5 pieces, with cymbals and stool · bought for €420 · seller I. Rosk.', '14:00 · Kroken Yolu 9 · davul seti, kırmızı, 5 parça, zilleri ve taburesiyle · 420 €’ya alındı · satıcı I. Rosk.', '14:00 · Krokenweg 9 · Schlagzeug, rot, 5-teilig, mit Becken und Hocker · angekauft für 420 € · Verkäuferin I. Rosk.') },
      { id: 'd5', text: B('15:45 · Torvet 3, Lindby · electric guitar and amplifier · bought for €280.', '15:45 · Torvet 3, Lindby · elektro gitar ve amfi · 280 €’ya alındı.', '15:45 · Torvet 3, Lindby · E-Gitarre und Verstärker · angekauft für 280 €.') },
      { id: 'd6', text: B('Everything bought outright and paid by bank transfer the same day. Van back at the shop 16:30.', 'Hepsi peşin alındı, ödemesi aynı gün havaleyle yapıldı. Araç dükkâna 16:30’da döndü.', 'Alles fest angekauft und am selben Tag per Überweisung bezahlt. Transporter zurück im Laden 16:30.') },
    ],
  },
  suspect: {
    name: 'Ingeborg Rosk',
    role: B('Emil’s mother', 'Emil’in annesi', 'Emils Mutter'),
    claim: B(
      'My Emil was at home all Tuesday afternoon, Detective. I heard him on his drums upstairs from two till five — the whole street heard him. He can’t have been at the school.',
      'Emil’im salı bütün öğleden sonra evdeydi, Komiser. İkiden beşe kadar üst katta davul çaldığını duydum; bütün sokak duydu. Okulda olamaz.',
      'Mein Emil war den ganzen Dienstagnachmittag zu Hause. Ich habe ihn oben am Schlagzeug gehört, von zwei bis fünf – die ganze Straße hat ihn gehört. In der Schule kann er nicht gewesen sein.',
    ),
  },
  records: [
    { id: 'r1', label: B('School caretaker', 'Okul hademesi', 'Hausmeister der Schule'), text: B('Paint on the gym wall, Tuesday 18 November, between three and four. A boy in a red hoodie ran for the gate.', '18 Kasım Salı, üçle dört arası spor salonu duvarında boya. Kırmızı kapüşonlu bir oğlan kapıya koştu.', 'Farbe an der Turnhallenwand, Dienstag, 18. November, zwischen drei und vier. Ein Junge im roten Kapuzenpulli rannte zum Tor.') },
    { id: 'r2', label: B('Emil’s form teacher', 'Emil’in sınıf öğretmeni', 'Emils Klassenlehrerin'), text: B('Emil left school at lunchtime on Tuesday with a note from his mother: the dentist.', 'Emil salı öğle arasında annesinin yazdığı bir notla okuldan çıktı: dişçi.', 'Emil hat am Dienstag mittags die Schule verlassen, mit einer Entschuldigung seiner Mutter: Zahnarzt.') },
    { id: 'r3', label: B('Neighbour', 'Komşu', 'Nachbar'), text: B('Ingeborg works from home on Tuesdays, in the front room.', 'Ingeborg salı günleri evden, ön odadan çalışır.', 'Ingeborg arbeitet dienstags von zu Hause, im vorderen Zimmer.') },
  ],
  answer: 'd4',
  proof: {
    question: B('What does the collection list prove?', 'Alım listesi neyi kanıtlıyor?', 'Was beweist die Abholliste?'),
    options: [
      { id: 'a', text: B('There were no drums in the house on Tuesday: she heard nothing.', 'Salı günü evde davul yoktu: hiçbir şey duymadı.', 'Am Dienstag stand kein Schlagzeug im Haus: Sie hat nichts gehört.') },
      { id: 'b', text: B('Emil sprayed the gym wall.', 'Spor salonu duvarını Emil boyadı.', 'Emil hat die Turnhallenwand besprüht.') },
      { id: 'c', text: B('Emil plays drums at a friend’s house.', 'Emil davulu bir arkadaşının evinde çalıyor.', 'Emil spielt bei einem Freund Schlagzeug.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'Three days before, on Saturday, Ingeborg Rosk sold the red drum kit and a van took it away from Kroken Road 9. On Tuesday there were no drums upstairs to hear. Her alibi for Emil is invented — and the dentist’s note had already taken him out of school.',
    'Üç gün önce, cumartesi, Ingeborg Rosk kırmızı davul setini satmış; bir araç gelip Kroken Yolu 9’dan almış. Salı günü üst katta duyulacak davul yoktu. Emil için verdiği mazeret uydurma; dişçi notu da onu zaten okuldan çıkarmıştı.',
    'Drei Tage vorher, am Samstag, hat Ingeborg Rosk das rote Schlagzeug verkauft, und ein Transporter hat es am Krokenweg 9 abgeholt. Am Dienstag gab es oben kein Schlagzeug zu hören. Ihr Alibi für Emil ist erfunden – und die Entschuldigung für den Zahnarzt hatte ihn schon aus der Schule geholt.',
  ),
};

export const cardOnly: ColdCase = {
  id: 'cc-card-only',
  trick: 'currency',
  title: B('Paid in cash', 'Nakit ödedim', 'Bar bezahlt'),
  premise: B(
    'On Thursday afternoon an e-bike was stolen from outside the library on Harbour Square, its lock cut. A week later Viggo Hammar listed one just like it for sale. He says that afternoon he was in the café across the square.',
    'Perşembe öğleden sonra Liman Meydanı’ndaki kütüphanenin önünden kilidi kesilerek bir elektrikli bisiklet çalınmış. Bir hafta sonra Viggo Hammar tıpatıp aynısını satışa çıkarmış. O öğleden sonra meydanın karşısındaki kafede olduğunu söylüyor.',
    'Am Donnerstagnachmittag wurde vor der Bibliothek am Hafenplatz ein E-Bike gestohlen, das Schloss durchtrennt. Eine Woche später bot Viggo Hammar genau so eins zum Verkauf an. Er sagt, er habe an dem Nachmittag im Café gegenüber gesessen.',
  ),
  document: {
    kind: 'notice',
    title: B('Kaffebaren — the board by the counter', 'Kaffebaren — tezgâhın yanındaki pano', 'Kaffebaren – die Tafel neben der Theke'),
    lines: [
      { id: 'd1', text: B('KAFFEBAREN · Harbour Square 3 · new since 1 September', 'KAFFEBAREN · Liman Meydanı 3 · 1 Eylül’den beri açık', 'KAFFEBAREN · Hafenplatz 3 · neu seit 1. September') },
      { id: 'd2', text: B('Open every day 07:30–18:00, including Sundays and holidays.', 'Her gün 07:30–18:00 açık, pazar ve bayramlar dahil.', 'Täglich geöffnet 07:30–18:00, auch sonn- und feiertags.') },
      { id: 'd3', text: B('We are a card-only café: no cash taken here, not even coins. Phone payments welcome.', 'Kafemizde yalnızca kart geçer: nakit almıyoruz, bozuk para bile. Telefonla ödeme olur.', 'Bei uns nur Kartenzahlung: kein Bargeld, nicht einmal Münzen. Zahlen per Handy gern.') },
      { id: 'd4', text: B('Coffee €3.20 · cinnamon bun €3.80 · soup of the day with bread €8.50.', 'Kahve 3,20 € · tarçınlı çörek 3,80 € · ekmekli günün çorbası 8,50 €.', 'Kaffee 3,20 € · Zimtschnecke 3,80 € · Tagessuppe mit Brot 8,50 €.') },
      { id: 'd5', text: B('Free wifi; ask at the counter for the code. Window seats for laptops: 2 hours at busy times.', 'Ücretsiz internet; şifreyi tezgâhta sorun. Kalabalık saatlerde pencere önünde dizüstüyle en çok 2 saat oturulur.', 'Kostenloses WLAN; Code an der Theke. Fensterplätze mit Laptop: zu Stoßzeiten 2 Stunden.') },
      { id: 'd6', text: B('Saturdays at 11:00: board games, and a cake baked in the Anchor’s kitchen.', 'Cumartesi 11:00’de: kutu oyunları ve Anchor’ın mutfağında pişen bir kek.', 'Samstags um 11:00: Brettspiele und ein Kuchen aus der Küche des Anchor.') },
      { id: 'd7', text: B('Please clear your own cups. Thank you for choosing the harbour.', 'Lütfen fincanınızı tezgâha kendiniz bırakın. Limanı seçtiğiniz için teşekkürler.', 'Bitte räumen Sie Ihre Tassen selbst ab. Danke, dass Sie den Hafen wählen.') },
    ],
  },
  suspect: {
    name: 'Viggo Hammar',
    role: B('selling an e-bike online', 'internette elektrikli bisiklet satıyor', 'verkauft online ein E-Bike'),
    claim: B(
      'From three till four I was in Kaffebaren on the square, Detective, coffee and a bun at the window. Paid cash, so you won’t find it on any statement — but I was there the whole hour.',
      'Üçten dörde kadar meydandaki Kaffebaren’deydim, Komiser, pencerenin önünde kahveyle çörek. Nakit ödedim, o yüzden hiçbir hesap dökümünde bulamazsınız; ama bir saat boyunca oradaydım.',
      'Von drei bis vier saß ich im Kaffebaren am Platz, Kaffee und eine Zimtschnecke am Fenster. Bar bezahlt, also steht es auf keinem Kontoauszug – aber ich war die ganze Stunde da.',
    ),
  },
  records: [
    { id: 'r1', label: B('Library desk', 'Kütüphane danışması', 'Ausleihtheke, Bibliothek'), text: B('E-bike locked by the door at 14:50. At 15:30 only the cut lock was left.', 'Elektrikli bisiklet 14:50’de kapının yanına kilitlendi. 15:30’da yalnızca kesik kilit kalmıştı.', 'E-Bike um 14:50 neben der Tür angeschlossen. Um 15:30 war nur noch das durchtrennte Schloss da.') },
    { id: 'r2', label: B('Barista, Kaffebaren', 'Barista, Kaffebaren', 'Barista, Kaffebaren'), text: B('Thursday afternoon was busy at the window seats. I don’t remember faces.', 'Perşembe öğleden sonra pencere önü kalabalıktı. Yüzleri hatırlamıyorum.', 'Donnerstagnachmittag waren die Fensterplätze voll. An Gesichter erinnere ich mich nicht.') },
    { id: 'r3', label: B('Online listing', 'İnternet ilanı', 'Online-Anzeige'), text: B('E-bike, as new, charger included, €900. Posted the following Thursday by V. Hammar.', 'Elektrikli bisiklet, yeni gibi, şarj aletiyle, 900 €. Ertesi perşembe V. Hammar yayımladı.', 'E-Bike, wie neu, mit Ladegerät, 900 €. Eingestellt am Donnerstag darauf von V. Hammar.') },
  ],
  answer: 'd3',
  proof: {
    question: B('What does the board prove?', 'Pano neyi kanıtlıyor?', 'Was beweist die Tafel?'),
    options: [
      { id: 'a', text: B('Hammar paid nobody in cash there: his hour in the café is invented.', 'Hammar orada kimseye nakit ödemedi: kafedeki saati uydurma.', 'Hammar hat dort niemandem bar bezahlt: Seine Stunde im Café ist erfunden.') },
      { id: 'b', text: B('The barista took his money and kept it.', 'Barista parasını alıp cebine koydu.', 'Die Barista hat sein Geld eingesteckt.') },
      { id: 'c', text: B('The café was closed that afternoon.', 'Kafe o öğleden sonra kapalıydı.', 'Das Café war an dem Nachmittag geschlossen.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'Kaffebaren takes no cash at all, not even coins. Hammar says he paid cash, so that no statement would show his visit. He could not have — any coffee there leaves a card or phone record. His hour at the window is a story, told to explain the record that is missing.',
    'Kaffebaren hiç nakit almıyor, bozuk para bile. Hammar ziyaretinin hiçbir dökümde görünmemesini nakit ödemesiyle açıklıyor. Ödeyemezdi; orada içilen her kahve kart ya da telefon kaydı bırakır. Penceredeki o saat, eksik kaydı açıklamak için anlatılmış bir hikâye.',
    'Der Kaffebaren nimmt überhaupt kein Bargeld, nicht einmal Münzen. Hammar sagt, er habe bar bezahlt, damit kein Kontoauszug seinen Besuch zeigt. Das konnte er nicht – jeder Kaffee dort hinterlässt eine Karten- oder Handyzahlung. Seine Stunde am Fenster ist eine Geschichte, erzählt, um den fehlenden Beleg zu erklären.',
  ),
};

export const stitches: ColdCase = {
  id: 'cc-stitches',
  trick: 'time',
  title: B('Three stitches', 'Üç dikiş', 'Drei Stiche'),
  premise: B(
    'Between ten and eleven on Saturday night the cellar door of the Anchor was forced and six bottles of its best whisky taken. Mikkel Fjord was barred from the Anchor in October. He says he spent the whole evening at the health centre with his wife.',
    'Cumartesi gecesi onla on bir arasında Anchor’ın mahzen kapısı zorlanmış, en iyi viskisinden altı şişe götürülmüş. Mikkel Fjord ekimde Anchor’dan men edilmişti. Bütün akşamı karısıyla sağlık merkezinde geçirdiğini söylüyor.',
    'Am Samstagabend zwischen zehn und elf wurde die Kellertür des Anchor aufgebrochen, sechs Flaschen vom besten Whisky fehlen. Mikkel Fjord hat seit Oktober Hausverbot im Anchor. Er sagt, er habe den ganzen Abend mit seiner Frau im Gesundheitszentrum verbracht.',
  ),
  document: {
    kind: 'log',
    title: B('Health centre — evening emergency clinic log', 'Sağlık merkezi — akşam acil kayıtları', 'Gesundheitszentrum – Notfallprotokoll, Abenddienst'),
    lines: [
      { id: 'd1', text: B('HALLSTEDT HEALTH CENTRE · Evening emergency clinic · Saturday 8 November', 'HALLSTEDT SAĞLIK MERKEZİ · Akşam acil servisi · 8 Kasım Cumartesi', 'GESUNDHEITSZENTRUM HALLSTEDT · Notfallsprechstunde am Abend · Samstag, 8. November') },
      { id: 'd2', text: B('19:55 · J. Fjord, 61 · cut thumb, kitchen knife · came with her husband.', '19:55 · J. Fjord, 61 · başparmak kesiği, mutfak bıçağı · kocasıyla geldi.', '19:55 · J. Fjord, 61 · Schnitt in den Daumen, Küchenmesser · in Begleitung ihres Mannes.') },
      { id: 'd3', text: B('20:10 · J. Fjord seen by the duty nurse. Wound cleaned, 3 stitches.', '20:10 · J. Fjord’a nöbetçi hemşire baktı. Yara temizlendi, 3 dikiş.', '20:10 · J. Fjord von der Dienstschwester behandelt. Wunde gereinigt, 3 Stiche.') },
      { id: 'd4', text: B('20:50 · J. Fjord sent home; left with her husband by car.', '20:50 · J. Fjord taburcu; kocasıyla arabayla çıktı.', '20:50 · J. Fjord entlassen; mit ihrem Mann im Auto weggefahren.') },
      { id: 'd5', text: B('21:15 · child, 7, earache. Seen 21:30, home 21:50.', '21:15 · çocuk, 7 · kulak ağrısı. 21:30’da görüldü, 21:50’de evine gitti.', '21:15 · Kind, 7, Ohrenschmerzen. Behandelt 21:30, nach Hause 21:50.') },
      { id: 'd6', text: B('22:40 · man, 44, fall on wet steps. X-ray, sent home 23:55.', '22:40 · erkek, 44 · ıslak merdivende düşme. Röntgen, 23:55’te evine gönderildi.', '22:40 · Mann, 44, Sturz auf nasser Treppe. Röntgen, entlassen 23:55.') },
      { id: 'd7', text: B('Clinic closed at 00:00. Duty nurse: A. Kaas. Waiting room empty at closing.', 'Servis 00:00’da kapandı. Nöbetçi hemşire: A. Kaas. Kapanışta bekleme salonu boş.', 'Sprechstunde um 00:00 geschlossen. Dienstschwester: A. Kaas. Wartezimmer bei Schluss leer.') },
    ],
  },
  suspect: {
    name: 'Mikkel Fjord',
    role: B('barred from the Anchor in October', 'ekimde Anchor’dan men edildi', 'seit Oktober Hausverbot im Anchor'),
    claim: B(
      'I sat in that waiting room from eight till nearly midnight, Detective, while they saw to my wife’s hand. You don’t leave her alone at a time like that. I wasn’t anywhere near the Anchor.',
      'Sekizden neredeyse gece yarısına kadar o bekleme salonunda oturdum, Komiser, karımın eline bakıyorlardı. Öyle bir anda insan karısını yalnız bırakmaz. Anchor’ın yakınından bile geçmedim.',
      'Ich habe von acht bis fast Mitternacht in diesem Wartezimmer gesessen, während sie die Hand meiner Frau versorgt haben. In so einem Moment lässt man sie nicht allein. In der Nähe des Anchor war ich nicht.',
    ),
  },
  records: [
    { id: 'r1', label: B('Tove Nesse, the Anchor', 'Tove Nesse, Anchor', 'Tove Nesse, Anchor'), text: B('Cellar door forced between ten and eleven. Six bottles of the good whisky gone.', 'Mahzen kapısı onla on bir arasında zorlanmış. İyi viskiden altı şişe gitmiş.', 'Kellertür zwischen zehn und elf aufgebrochen. Sechs Flaschen vom guten Whisky weg.') },
    { id: 'r2', label: B('Janne Fjord', 'Janne Fjord', 'Janne Fjord'), text: B('I was frightened of the blood. Mikkel held my good hand the whole time they stitched it.', 'Kandan korkmuştum. Dikerken Mikkel bütün süre sağlam elimi tuttu.', 'Ich hatte Angst vor dem Blut. Mikkel hat die ganze Zeit meine gesunde Hand gehalten, während genäht wurde.') },
    { id: 'r3', label: B('Anchor regular', 'Anchor’ın müdavimi', 'Stammgast im Anchor'), text: B('Mikkel was barred in October after a fight over the darts. He took it badly.', 'Mikkel ekimde dart yüzünden çıkan bir kavgadan sonra men edildi. Çok bozuldu.', 'Mikkel hat im Oktober Hausverbot bekommen, nach einem Streit beim Darts. Das hat er schlecht verkraftet.') },
  ],
  answer: 'd4',
  proof: {
    question: B('What does the clinic log prove?', 'Acil kaydı neyi kanıtlıyor?', 'Was beweist das Notfallprotokoll?'),
    options: [
      { id: 'a', text: B('Fjord left the clinic at 20:50: his evening there ends long before ten.', 'Fjord 20:50’de acilden çıktı: oradaki akşamı saat ondan çok önce bitiyor.', 'Fjord verließ das Zentrum um 20:50: Sein Abend dort endet lange vor zehn.') },
      { id: 'b', text: B('Janne Fjord was never at the clinic.', 'Janne Fjord acile hiç gelmedi.', 'Janne Fjord war nie im Gesundheitszentrum.') },
      { id: 'c', text: B('The nurse wrote the wrong name.', 'Hemşire yanlış ismi yazdı.', 'Die Schwester hat den falschen Namen notiert.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'The visit was real: three stitches, his wife’s hand held. But she was sent home at 20:50 and left with her husband by car, and at midnight the waiting room was empty. Fjord’s “till nearly midnight” covers the very hour the Anchor’s cellar was opened.',
    'Ziyaret gerçek: üç dikiş, tutulan bir el. Ama karısı 20:50’de taburcu edilmiş, kocasıyla arabayla çıkmış; gece yarısı bekleme salonu bomboş. Fjord’un “neredeyse gece yarısına kadar” demesi, Anchor’ın mahzeninin açıldığı saati örtmek için.',
    'Der Besuch war echt: drei Stiche, die Hand seiner Frau gehalten. Aber sie wurde um 20:50 entlassen und fuhr mit ihrem Mann im Auto weg, und um Mitternacht war das Wartezimmer leer. Fjords „bis fast Mitternacht“ deckt genau die Stunde, in der der Keller des Anchor geöffnet wurde.',
  ),
};

export const scooter: ColdCase = {
  id: 'cc-scooter',
  trick: 'distance',
  title: B('Thirty kilometres of coast road', 'Otuz kilometre sahil yolu', 'Dreißig Kilometer Küstenstraße'),
  premise: B(
    'Between half past six and seven on Thursday a garden shed in Kroken was forced and a chainsaw taken. Sebastian Krog was seen in Kroken that afternoon. He says that by then he was in Lindby, and rode a rental scooter straight from there to the Anchor.',
    'Perşembe günü altı buçukla yedi arasında Kroken’de bir bahçe kulübesi zorlanmış, bir motorlu testere alınmış. Sebastian Krog o öğleden sonra Kroken’de görülmüş. O saatte Lindby’de olduğunu, oradan kiralık bir scooterla doğru Anchor’a gittiğini söylüyor.',
    'Am Donnerstag zwischen halb sieben und sieben wurde in Kroken ein Gartenschuppen aufgebrochen und eine Kettensäge mitgenommen. Sebastian Krog wurde an dem Nachmittag in Kroken gesehen. Er sagt, da sei er schon in Lindby gewesen und mit einem Leih-Scooter direkt von dort zum Anchor gefahren.',
  ),
  document: {
    kind: 'notice',
    title: B('Zipp Scooters — rental terms for the coast zone', 'Zipp Scooter — sahil bölgesi kiralama koşulları', 'Zipp Scooters – Mietbedingungen Küstenzone'),
    lines: [
      { id: 'd1', text: B('ZIPP SCOOTERS · Hallstedt – Lindby coast zone · rental terms', 'ZIPP SCOOTER · Hallstedt – Lindby sahil bölgesi · kiralama koşulları', 'ZIPP SCOOTERS · Küstenzone Hallstedt – Lindby · Mietbedingungen') },
      { id: 'd2', text: B('Unlock in the app. €1 to start, then €0.25 a minute until you lock it again.', 'Kilidi uygulamadan açın. Başlangıç 1 €, sonra yeniden kilitleyene kadar dakikası 0,25 €.', 'Entsperren per App. 1 € Grundgebühr, dann 0,25 € pro Minute bis zum erneuten Sperren.') },
      { id: 'd3', text: B('Top speed 25 km/h, set at the factory. It cannot be raised.', 'Azami hız fabrika ayarıyla 25 km/sa. Artırılamaz.', 'Höchstgeschwindigkeit 25 km/h, ab Werk eingestellt. Lässt sich nicht erhöhen.') },
      { id: 'd4', text: B('The coast road from Lindby to Hallstedt is 30 km. Kroken lies on it, 6 km from Hallstedt.', 'Lindby’den Hallstedt’e sahil yolu 30 km. Kroken bu yolun üstünde, Hallstedt’e 6 km.', 'Die Küstenstraße von Lindby nach Hallstedt ist 30 km lang. Kroken liegt an ihr, 6 km vor Hallstedt.') },
      { id: 'd5', text: B('Not allowed on the beach path or in the pedestrian streets around Market Square.', 'Kumsal yolunda ve Market Meydanı çevresindeki yaya sokaklarında kullanılamaz.', 'Nicht erlaubt auf dem Strandweg und in den Fußgängerstraßen rund um den Marktplatz.') },
      { id: 'd6', text: B('Park only in the marked zones. The trip ends when you lock the scooter in the app.', 'Yalnızca işaretli alanlara park edin. Yolculuk scooterı uygulamadan kilitlediğinizde biter.', 'Parken nur in markierten Zonen. Die Fahrt endet, wenn Sie den Scooter in der App sperren.') },
      { id: 'd7', text: B('Helmet recommended. Riders must be 16 or over.', 'Kask önerilir. Sürücü 16 yaşından büyük olmalı.', 'Helm empfohlen. Mindestalter 16 Jahre.') },
    ],
  },
  suspect: {
    name: 'Sebastian Krog',
    role: B('seen in Kroken that afternoon', 'o öğleden sonra Kroken’de görülmüş', 'an dem Nachmittag in Kroken gesehen'),
    claim: B(
      'I left Lindby at seven on the dot, Detective, on one of those rental scooters, and rode the whole thirty kilometres of coast road without stopping. Locked it outside the Anchor at two minutes to eight.',
      'Lindby’den tam yedide çıktım, Komiser, o kiralık scooterlardan biriyle; sahil yolunun otuz kilometresini durmadan sürdüm. Sekize iki kala Anchor’ın önünde kilitledim.',
      'Ich bin um Punkt sieben in Lindby los, auf einem von diesen Leih-Scootern, und die ganzen dreißig Kilometer Küstenstraße ohne Halt durchgefahren. Um zwei Minuten vor acht habe ich ihn vor dem Anchor gesperrt.',
    ),
  },
  records: [
    { id: 'r1', label: B('Zipp app, receipt', 'Zipp uygulaması, fiş', 'Zipp-App, Beleg'), text: B('Thursday: trip 19:00–19:58, €15.50. Ended outside the Anchor, Strandvej.', 'Perşembe: yolculuk 19:00–19:58, 15,50 €. Anchor’ın önünde bitti, Strandvej.', 'Donnerstag: Fahrt 19:00–19:58, 15,50 €. Beendet vor dem Anchor, Strandvej.') },
    { id: 'r2', label: B('Shed owner, Kroken', 'Kulübe sahibi, Kroken', 'Schuppenbesitzer, Kroken'), text: B('Shed forced between half six and seven. My chainsaw is gone, and the petrol can.', 'Kulübe altı buçukla yedi arasında zorlanmış. Motorlu testerem gitmiş, benzin bidonu da.', 'Schuppen zwischen halb sieben und sieben aufgebrochen. Meine Kettensäge ist weg, der Benzinkanister auch.') },
    { id: 'r3', label: B('Tove Nesse, the Anchor', 'Tove Nesse, Anchor', 'Tove Nesse, Anchor'), text: B('Sebastian came in just before eight and ordered a beer. Very pleased with himself.', 'Sebastian sekize az kala geldi, bir bira istedi. Kendinden pek memnundu.', 'Sebastian kam kurz vor acht rein und bestellte ein Bier. Sehr zufrieden mit sich.') },
  ],
  answer: 'd3',
  proof: {
    question: B('What do the rental terms prove?', 'Kiralama koşulları neyi kanıtlıyor?', 'Was beweisen die Mietbedingungen?'),
    options: [
      { id: 'a', text: B('He did not ride from Lindby in 58 minutes: the trip started much nearer.', 'Lindby’den 58 dakikada gelmedi: yolculuk çok daha yakından başladı.', 'Er kam nicht in 58 Minuten aus Lindby: Die Fahrt begann viel näher.') },
      { id: 'b', text: B('The app logged the wrong times.', 'Uygulama saatleri yanlış kaydetti.', 'Die App hat falsche Zeiten aufgezeichnet.') },
      { id: 'c', text: B('He rode a different scooter.', 'Başka bir scooter kullandı.', 'Er ist einen anderen Scooter gefahren.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'Thirty kilometres in 58 minutes needs more than 31 km/h the whole way. A Zipp scooter cannot go faster than 25 km/h. Krog’s ride did not start in Lindby at seven. The coast road runs through Kroken, 6 km from the Anchor — where the shed stood.',
    '58 dakikada otuz kilometre için yol boyunca saatte 31 km’den hızlı gitmek gerekir. Bir Zipp scooter saatte 25 km’yi geçemez. Krog’un yolculuğu yedide Lindby’de başlamamış. Sahil yolu Anchor’a 6 km uzaklıktaki Kroken’den geçiyor; kulübenin olduğu yerden.',
    'Dreißig Kilometer in 58 Minuten verlangen auf der ganzen Strecke mehr als 31 km/h. Ein Zipp-Scooter fährt höchstens 25 km/h. Krogs Fahrt begann nicht um sieben in Lindby. Die Küstenstraße führt durch Kroken, 6 km vom Anchor – dort, wo der Schuppen stand.',
  ),
};

export const newOffice: ColdCase = {
  id: 'cc-new-office',
  trick: 'language',
  title: B('Berth 1 for life', 'Ömür boyu 1 numara', 'Liegeplatz 1 auf Lebenszeit'),
  premise: B(
    'The new harbour master has given berth 1 to the lifeboat. Fisherman Kjell Brask refuses to move and shows a letter from the late harbour master, Sten Hagberg, promising him the berth for as long as he fishes.',
    'Yeni liman başkanı 1 numaralı yeri cankurtaran teknesine verdi. Balıkçı Kjell Brask yerinden kıpırdamıyor ve rahmetli liman başkanı Sten Hagberg’den, avlandığı sürece o yerin kendisinin olacağını vaat eden bir mektup gösteriyor.',
    'Der neue Hafenmeister hat Liegeplatz 1 dem Rettungsboot gegeben. Der Fischer Kjell Brask weigert sich umzuziehen und zeigt einen Brief des verstorbenen Hafenmeisters Sten Hagberg, der ihm den Platz verspricht, solange er fischt.',
  ),
  document: {
    kind: 'letter',
    title: B('The letter Brask keeps in his wheelhouse', 'Brask’ın dümen evinde sakladığı mektup', 'Der Brief, den Brask im Steuerhaus aufbewahrt'),
    lines: [
      { id: 'd1', text: B('HALLSTEDT HARBOUR OFFICE · headed paper · dated 3 May 2024', 'HALLSTEDT LİMAN İDARESİ · antetli kâğıt · tarih 3 Mayıs 2024', 'HAFENAMT HALLSTEDT · Kopfbogen · datiert 3. Mai 2024') },
      { id: 'd2', text: B('Dear Kjell, after thirty years on berth 1 you have earned some peace and quiet.', 'Sevgili Kjell, otuz yıldır 1 numaralı yerdesin; artık biraz huzuru hak ettin.', 'Lieber Kjell, nach dreißig Jahren an Liegeplatz 1 hast du dir etwas Ruhe verdient.') },
      { id: 'd3', text: B('Berth 1 is yours for as long as you fish, and I am putting it in writing so nobody can argue later.', '1 numaralı yer, avlandığın sürece senin. Sonradan kimse itiraz etmesin diye yazıya döküyorum.', 'Liegeplatz 1 gehört dir, solange du fischst, und ich gebe es dir schriftlich, damit später keiner streiten kann.') },
      { id: 'd4', text: B('Come and sign the berth book at our new office in the Fish Hall, first floor, any morning you like.', 'Hangi sabah istersen balık halindeki yeni ofisimize, birinci kata gel, yer defterini imzala.', 'Komm an irgendeinem Vormittag in unser neues Büro in der Fischhalle, erster Stock, und unterschreib im Liegeplatzbuch.') },
      { id: 'd5', text: B('My regards to Agda and the boys. Tell them the gulls are still winning.', 'Agda’ya ve oğlanlara selam söyle. Martılar hâlâ kazanıyor de.', 'Grüß Agda und die Jungs. Sag ihnen, die Möwen gewinnen immer noch.') },
      { id: 'd6', text: B('Yours, S. Hagberg, harbour master. Blue stamp: HARBOUR OFFICE · HALLSTEDT.', 'Sevgilerimle, S. Hagberg, liman başkanı. Mavi mühür: LİMAN İDARESİ · HALLSTEDT.', 'Dein S. Hagberg, Hafenmeister. Blauer Stempel: HAFENAMT · HALLSTEDT.') },
    ],
  },
  suspect: {
    name: 'Kjell Brask',
    role: B('fisherman, berth 1 for thirty years', 'balıkçı, otuz yıldır 1 numarada', 'Fischer, seit dreißig Jahren an Liegeplatz 1'),
    claim: B(
      'Sten handed me that letter himself, Detective, in May 2024, across his desk in the new office up in the Fish Hall. Berth 1 is mine, in writing. The new man can’t take it off me.',
      'O mektubu bana Sten kendi eliyle verdi, Komiser, 2024 mayısında, balık halinin üst katındaki yeni ofiste, masasının üstünden. 1 numara benim, yazılı. Yeni gelen onu elimden alamaz.',
      'Sten hat mir den Brief selbst gegeben, im Mai 2024, über seinen Schreibtisch im neuen Büro oben in der Fischhalle. Liegeplatz 1 gehört mir, schriftlich. Der Neue kann ihn mir nicht wegnehmen.',
    ),
  },
  records: [
    { id: 'r1', label: B('Harbour office, notice of move', 'Liman idaresi, taşınma duyurusu', 'Hafenamt, Umzugsmitteilung'), text: B('The office moved from Strandvej 1 to the Fish Hall, first floor, on 1 February 2025.', 'İdare 1 Şubat 2025’te Strandvej 1’den balık halinin birinci katına taşındı.', 'Das Amt ist von Strandvej 1 in die Fischhalle, erster Stock, umgezogen, am 1. Februar 2025.') },
    { id: 'r2', label: B('Population register', 'Nüfus kaydı', 'Melderegister'), text: B('Sten Hagberg, harbour master 1998–2024, died 9 December 2024.', 'Sten Hagberg, 1998–2024 liman başkanı, 9 Aralık 2024’te öldü.', 'Sten Hagberg, Hafenmeister 1998–2024, gestorben am 9. Dezember 2024.') },
    { id: 'r3', label: B('New harbour master', 'Yeni liman başkanı', 'Neuer Hafenmeister'), text: B('From 1 January berth 1 goes to the lifeboat. Brask has been told in writing.', '1 Ocak’tan itibaren 1 numaralı yer cankurtaranın. Brask’a yazılı bildirildi.', 'Ab 1. Januar geht Liegeplatz 1 an das Rettungsboot. Brask wurde schriftlich informiert.') },
  ],
  answer: 'r1',
  proof: {
    question: B('What does the notice of the move prove?', 'Taşınma duyurusu neyi kanıtlıyor?', 'Was beweist die Umzugsmitteilung?'),
    options: [
      { id: 'a', text: B('The letter was written after Hagberg’s death, by someone else.', 'Mektup Hagberg öldükten sonra, başka biri tarafından yazılmış.', 'Der Brief wurde nach Hagbergs Tod geschrieben, von jemand anderem.') },
      { id: 'b', text: B('Hagberg dated the letter wrongly.', 'Hagberg mektuba yanlış tarih atmış.', 'Hagberg hat den Brief falsch datiert.') },
      { id: 'c', text: B('The new harbour master hid the berth book.', 'Yeni liman başkanı yer defterini sakladı.', 'Der neue Hafenmeister hat das Liegeplatzbuch versteckt.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'In May 2024 there was no harbour office in the Fish Hall: it moved there on 1 February 2025, two months after Hagberg died. He never sat at a desk up there, and no letter of his could invite Brask to sign the book at “our new office”. The letter was written after his death.',
    '2024 mayısında balık halinde liman idaresi yoktu: oraya 1 Şubat 2025’te, Hagberg öldükten iki ay sonra taşındı. Hagberg oradaki bir masada hiç oturmadı; onun bir mektubu da Brask’ı “yeni ofisimize” imzaya çağıramaz. Mektup onun ölümünden sonra yazılmış.',
    'Im Mai 2024 gab es in der Fischhalle kein Hafenamt: Es zog am 1. Februar 2025 dorthin, zwei Monate nach Hagbergs Tod. Er hat dort oben nie an einem Schreibtisch gesessen, und kein Brief von ihm konnte Brask zum Unterschreiben in „unser neues Büro“ bitten. Der Brief wurde nach seinem Tod geschrieben.',
  ),
};

export const thinIce: ColdCase = {
  id: 'cc-thin-ice',
  trick: 'temperature',
  title: B('Across the middle', 'Ortadan karşıya', 'Quer über die Mitte'),
  premise: B(
    'On Saturday afternoon the fishing hut on the south bank of Mill Pond was forced and an outboard and two rods taken. Rasmus Holt says he spent the afternoon skating on the pond with his children, and saw nobody at the hut.',
    'Cumartesi öğleden sonra Değirmen Gölü’nün güney kıyısındaki balıkçı kulübesi zorlanmış, bir dıştan takma motorla iki olta alınmış. Rasmus Holt öğleden sonrayı çocuklarıyla gölde paten kayarak geçirdiğini, kulübede kimseyi görmediğini söylüyor.',
    'Am Samstagnachmittag wurde die Fischerhütte am Südufer des Mühlenteichs aufgebrochen, ein Außenborder und zwei Angeln fehlen. Rasmus Holt sagt, er sei den Nachmittag über mit seinen Kindern auf dem Teich Schlittschuh gelaufen und habe niemanden an der Hütte gesehen.',
  ),
  document: {
    kind: 'report',
    title: B('Hallstedt parks — ice check, Mill Pond', 'Hallstedt park ve bahçeler — buz kontrolü, Değirmen Gölü', 'Grünflächenamt Hallstedt – Eiskontrolle, Mühlenteich'),
    lines: [
      { id: 'd1', text: B('HALLSTEDT PARKS · Ice check · Mill Pond · Saturday 24 January, 09:30', 'HALLSTEDT PARK VE BAHÇELER · Buz kontrolü · Değirmen Gölü · 24 Ocak Cumartesi, 09:30', 'GRÜNFLÄCHENAMT HALLSTEDT · Eiskontrolle · Mühlenteich · Samstag, 24. Januar, 09:30') },
      { id: 'd2', text: B('Air +5 °C at 09:30. Overnight low +2 °C: the third night in a row above freezing.', 'Hava 09:30’da +5 °C. Gece en düşük +2 °C: üst üste üçüncü gece sıfırın üstünde.', 'Luft +5 °C um 09:30. Nachttief +2 °C: die dritte Nacht in Folge über null.') },
      { id: 'd3', text: B('Ice 3 cm at the north bank only. Open water across the middle and all along the south end.', 'Buz yalnızca kuzey kıyıda, 3 cm. Ortası boydan boya ve güney ucu baştan sona açık su.', 'Eis 3 cm nur am Nordufer. Offenes Wasser quer über die Mitte und am ganzen Südende.') },
      { id: 'd4', text: B('Safe skating needs 10 cm of clear ice. Red flags put up on every path to the pond.', 'Güvenli paten için 10 cm berrak buz gerekir. Göle inen her yola kırmızı bayrak dikildi.', 'Sicheres Eislaufen braucht 10 cm klares Eis. Rote Fahnen an jedem Weg zum Teich aufgestellt.') },
      { id: 'd5', text: B('Ice hockey on Sunday cancelled. Skate hire hut closed until further notice.', 'Pazar günkü buz hokeyi iptal. Paten kiralama kulübesi yeni bir duyuruya kadar kapalı.', 'Eishockey am Sonntag abgesagt. Schlittschuhverleih bis auf Weiteres geschlossen.') },
      { id: 'd6', text: B('Next check Monday 09:30. Forecast: mild, rain on Sunday.', 'Bir sonraki kontrol pazartesi 09:30. Tahmin: ılık, pazar yağmurlu.', 'Nächste Kontrolle Montag 09:30. Vorhersage: mild, Sonntag Regen.') },
    ],
  },
  suspect: {
    name: 'Rasmus Holt',
    role: B('father of two, lives by the pond', 'iki çocuk babası, gölün kenarında oturuyor', 'Vater von zwei Kindern, wohnt am Teich'),
    claim: B(
      'We skated all afternoon, Detective, the kids and me — right across the middle to the south end and back, again and again. From out there you can see the hut. Nobody went near it.',
      'Bütün öğleden sonra paten kaydık, Komiser, çocuklar ve ben; ortadan güney ucuna, oradan geri, defalarca. Oradan kulübe görünür. Yanına kimse gitmedi.',
      'Wir sind den ganzen Nachmittag gelaufen, die Kinder und ich – quer über die Mitte bis zum Südende und zurück, immer wieder. Von da draußen sieht man die Hütte. Keiner ist in ihre Nähe gekommen.',
    ),
  },
  records: [
    { id: 'r1', label: B('Hut owner', 'Kulübe sahibi', 'Hüttenbesitzer'), text: B('Hut door forced on Saturday afternoon. The outboard and two rods gone.', 'Kulübenin kapısı cumartesi öğleden sonra zorlanmış. Dıştan takma motor ve iki olta gitmiş.', 'Hüttentür am Samstagnachmittag aufgebrochen. Der Außenborder und zwei Angeln weg.') },
    { id: 'r2', label: B('Neighbour', 'Komşu', 'Nachbar'), text: B('Rasmus’s car was at the north bank car park from about two until five.', 'Rasmus’un arabası ikiden beşe kadar kuzey kıyıdaki otoparktaydı.', 'Rasmus’ Auto stand ungefähr von zwei bis fünf auf dem Parkplatz am Nordufer.') },
    { id: 'r3', label: B('Hut owner, second statement', 'Kulübe sahibi, ikinci ifade', 'Hüttenbesitzer, zweite Aussage'), text: B('Rasmus asked me in December what I wanted for that outboard. I told him it wasn’t for sale.', 'Rasmus aralıkta o motora ne istediğimi sordu. Satılık değil, dedim.', 'Rasmus hat mich im Dezember gefragt, was ich für den Außenborder will. Ich habe gesagt, der ist nicht zu verkaufen.') },
  ],
  answer: 'd3',
  proof: {
    question: B('What does the ice check prove?', 'Buz kontrolü neyi kanıtlıyor?', 'Was beweist die Eiskontrolle?'),
    options: [
      { id: 'a', text: B('Nobody skated across the middle to the south end: it was open water.', 'Kimse ortadan güney ucuna paten kayamazdı: orası açık suydu.', 'Niemand ist quer über die Mitte zum Südende gelaufen: Dort war offenes Wasser.') },
      { id: 'b', text: B('Holt ignored the red flags.', 'Holt kırmızı bayrakları umursamadı.', 'Holt hat die roten Fahnen missachtet.') },
      { id: 'c', text: B('The ice froze again in the afternoon.', 'Buz öğleden sonra yeniden dondu.', 'Das Eis ist am Nachmittag wieder zugefroren.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'After three nights above freezing the only ice was a 3 cm strip at the north bank; the middle and the south end were open water. Nobody skated “across the middle to the south end”. What Holt could see from “out there” he never saw — and his car stood at the north bank, one shore path away from the hut.',
    'Üç gece sıfırın üstünde geçince geriye yalnızca kuzey kıyıda 3 cm’lik bir buz şeridi kalmış; ortası ve güney ucu açık su. Kimse “ortadan güney ucuna” kaymış olamaz. Holt’un “oradan” gördüğünü söylediği şeyi görmesi imkânsız; arabası da kuzey kıyıdaydı; kulübeyle arasında yalnızca bir kıyı yolu vardı.',
    'Nach drei Nächten über null gab es nur noch einen 3 cm dicken Streifen Eis am Nordufer; Mitte und Südende waren offenes Wasser. Niemand ist „quer über die Mitte bis zum Südende“ gelaufen. Was Holt „von da draußen“ gesehen haben will, hat er nie gesehen – und sein Auto stand am Nordufer, einen Uferweg von der Hütte entfernt.',
  ),
};

export const buzzer: ColdCase = {
  id: 'cc-buzzer',
  trick: 'access',
  title: B('Nobody rang', 'Kimse zili çalmadı', 'Keiner hat geklingelt'),
  premise: B(
    'On Friday night someone got into the building at Strandvej 40 and broke into a cellar storage room: tools and two children’s bikes gone. There was no damage to the front door. Mette Alstad, in flat 3B, says she let nobody in.',
    'Cuma gecesi biri Strandvej 40’taki apartmana girip bir bodrum deposunu kırmış: aletler ve iki çocuk bisikleti gitmiş. Bina kapısında hasar yok. 3B’de oturan Mette Alstad kimseyi içeri almadığını söylüyor.',
    'In der Freitagnacht ist jemand ins Haus Strandvej 40 gelangt und hat einen Kellerverschlag aufgebrochen: Werkzeug und zwei Kinderfahrräder weg. Die Haustür war unbeschädigt. Mette Alstad, Wohnung 3B, sagt, sie habe niemanden hereingelassen.',
  ),
  document: {
    kind: 'log',
    title: B('Strandvej 40 — door entry log', 'Strandvej 40 — bina giriş kaydı', 'Strandvej 40 – Zugangsprotokoll Haustür'),
    lines: [
      { id: 'd1', text: B('STRANDVEJ 40 · Door entry log · night of Friday 16 to Saturday 17 January', 'STRANDVEJ 40 · Bina giriş kaydı · 16 Ocak Cuma’yı 17 Ocak Cumartesi’ye bağlayan gece', 'STRANDVEJ 40 · Zugangsprotokoll · Nacht von Freitag, 16., auf Samstag, 17. Januar') },
      { id: 'd2', text: B('22:14 · front door · resident fob 2A · in', '22:14 · bina kapısı · 2A sakin kartı · giriş', '22:14 · Haustür · Schlüsselchip Bewohner 2A · rein') },
      { id: 'd3', text: B('22:51 · front door · resident fob 1B · in', '22:51 · bina kapısı · 1B sakin kartı · giriş', '22:51 · Haustür · Schlüsselchip Bewohner 1B · rein') },
      { id: 'd4', text: B('23:40 · call from the street to flat 4A · no answer', '23:40 · sokaktan 4A dairesine zil · cevap yok', '23:40 · Klingel von der Straße an Wohnung 4A · keine Antwort') },
      { id: 'd5', text: B('23:41 · call from the street to flat 3B · door released from flat 3B', '23:41 · sokaktan 3B dairesine zil · kapı 3B dairesinden açıldı', '23:41 · Klingel von der Straße an Wohnung 3B · Tür aus Wohnung 3B geöffnet') },
      { id: 'd6', text: B('00:25 · front door opened from inside · out', '00:25 · bina kapısı içeriden açıldı · çıkış', '00:25 · Haustür von innen geöffnet · raus') },
      { id: 'd7', text: B('07:30 · front door · resident fob 3B · out', '07:30 · bina kapısı · 3B sakin kartı · çıkış', '07:30 · Haustür · Schlüsselchip Bewohner 3B · raus') },
      { id: 'd8', text: B('The cellar door has no reader; it opens with the residents’ common key. Leaving needs no fob.', 'Bodrum kapısında okuyucu yok; sakinlerin ortak anahtarıyla açılır. Çıkmak için kart gerekmez.', 'Die Kellertür hat kein Lesegerät; sie öffnet mit dem gemeinsamen Schlüssel der Bewohner. Zum Hinausgehen braucht man keinen Chip.') },
    ],
  },
  suspect: {
    name: 'Mette Alstad',
    role: B('resident, flat 3B', 'apartman sakini, 3B dairesi', 'Bewohnerin, Wohnung 3B'),
    claim: B(
      'I was in bed by eleven, Detective, and slept right through. Nobody rang my bell, and I certainly let nobody in. Whoever got into the cellars found some other way.',
      'On birde yataktaydım, Komiser, sabaha kadar deliksiz uyudum. Zilimi kimse çalmadı, ben de kesinlikle kimseyi içeri almadım. Bodruma kim girdiyse başka bir yol bulmuş.',
      'Um elf lag ich im Bett und habe durchgeschlafen. Bei mir hat keiner geklingelt, und hereingelassen habe ich schon gar niemanden. Wer auch immer in die Keller kam, hat einen anderen Weg gefunden.',
    ),
  },
  records: [
    { id: 'r1', label: B('Flat 2A', '2A dairesi', 'Wohnung 2A'), text: B('Our cellar room forced. My husband’s tools and the kids’ bikes are gone.', 'Bodrum depomuz kırılmış. Kocamın aletleri ve çocukların bisikletleri gitmiş.', 'Unser Kellerverschlag ist aufgebrochen. Das Werkzeug meines Mannes und die Räder der Kinder sind weg.') },
    { id: 'r2', label: B('Flat 4A', '4A dairesi', 'Wohnung 4A'), text: B('I heard the bell late, but I don’t open to anyone after ten.', 'Geç saatte zili duydum, ama akşam ondan sonra kimseye kapıyı açmam.', 'Ich habe es spät klingeln hören, aber nach zehn mache ich niemandem mehr auf.') },
    { id: 'r3', label: B('Caretaker', 'Kapıcı', 'Hausmeister'), text: B('The cellar common key is on every resident’s ring. Nothing else was forced.', 'Bodrumun ortak anahtarı her sakinin anahtarlığında var. Başka zorlanan yer yok.', 'Den gemeinsamen Kellerschlüssel hat jeder Bewohner am Bund. Sonst wurde nichts aufgebrochen.') },
  ],
  answer: 'd5',
  proof: {
    question: B('What does the entry log prove?', 'Giriş kaydı neyi kanıtlıyor?', 'Was beweist das Zugangsprotokoll?'),
    options: [
      { id: 'a', text: B('Someone rang 3B at 23:41 and was let in from that flat.', '23:41’de biri 3B’nin zilini çaldı ve o daireden içeri alındı.', 'Jemand hat bei 3B um 23:41 geklingelt und wurde aus dieser Wohnung hereingelassen.') },
      { id: 'b', text: B('Mette Alstad broke into the cellar.', 'Bodruma Mette Alstad girdi.', 'Mette Alstad ist in den Keller eingebrochen.') },
      { id: 'c', text: B('The resident of 4A opened the door.', 'Kapıyı 4A’daki sakin açtı.', 'Wer in 4A wohnt, hat die Tür geöffnet.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'At 23:40 someone rang 4A and got no answer. A minute later they rang 3B, and the door was released from inside flat 3B. Alstad says nobody rang her and she let nobody in. Her own door phone says otherwise — and the visitor left at 00:25, with the bikes.',
    '23:40’ta biri 4A’nın zilini çalmış, cevap alamamış. Bir dakika sonra 3B’yi çalmış ve kapı 3B dairesinden açılmış. Alstad zilini kimsenin çalmadığını, kimseyi içeri almadığını söylüyor. Kendi diyafonu başka şey söylüyor; ziyaretçi de 00:25’te, bisikletlerle çıkmış.',
    'Um 23:40 klingelte jemand bei 4A und bekam keine Antwort. Eine Minute später klingelte er bei 3B, und die Tür wurde aus Wohnung 3B geöffnet. Alstad sagt, bei ihr habe niemand geklingelt, sie habe niemanden hereingelassen. Ihre eigene Gegensprechanlage sagt etwas anderes – und der Besucher ging um 00:25, mit den Rädern.',
  ),
};

export const fullHouse: ColdCase = {
  id: 'cc-full-house',
  trick: 'capacity',
  title: B('One room left', 'Tek boş oda', 'Ein Zimmer frei'),
  premise: B(
    'On Saturday night someone took books and a clock from the late Ingrid Falk’s empty house on Kroken Road, which now belongs to the sailing school. Her nephew, Viktor Sand, says he spent that night on Kolholm, at the guesthouse.',
    'Cumartesi gecesi biri rahmetli Ingrid Falk’ın Kroken Yolu’ndaki, artık yelken okuluna ait boş evinden kitaplar ve bir saat almış. Yeğeni Viktor Sand o geceyi Kolholm’da, pansiyonda geçirdiğini söylüyor.',
    'In der Samstagnacht hat jemand Bücher und eine Uhr aus dem leeren Haus der verstorbenen Ingrid Falk am Krokenweg geholt, das jetzt der Segelschule gehört. Ihr Neffe, Viktor Sand, sagt, er habe die Nacht auf Kolholm verbracht, in der Pension.',
  ),
  document: {
    kind: 'log',
    title: B('Kolholm guesthouse — booking book', 'Kolholm pansiyonu — rezervasyon defteri', 'Pension Kolholm – Belegungsbuch'),
    lines: [
      { id: 'd1', text: B('KOLHOLM GUESTHOUSE · Booking book · weekend of 6–8 March', 'KOLHOLM PANSİYONU · Rezervasyon defteri · 6–8 Mart hafta sonu', 'PENSION KOLHOLM · Belegungsbuch · Wochenende 6.–8. März') },
      { id: 'd2', text: B('Four rooms: 1 and 2 double, 3 and 4 twin. No camp beds, no sofa beds.', 'Dört oda: 1 ve 2 çift kişilik, 3 ve 4 iki yataklı. Portatif yatak yok, çekyat yok.', 'Vier Zimmer: 1 und 2 Doppelbett, 3 und 4 zwei Einzelbetten. Keine Feldbetten, keine Schlafsofas.') },
      { id: 'd3', text: B('Friday 6: room 1, Mr and Mrs Toft. Rooms 2 to 4 free.', '6’sı Cuma: 1 numaralı oda, Toft çifti. 2’den 4’e kadar odalar boş.', 'Freitag, 6.: Zimmer 1, Herr und Frau Toft. Zimmer 2 bis 4 frei.') },
      { id: 'd4', text: B('Saturday 7: rooms 1 to 4, Lindby Bird Club, 8 guests, paid in advance. House full.', '7’si Cumartesi: 1’den 4’e kadar odalar, Lindby Kuş Kulübü, 8 misafir, peşin ödendi. Ev dolu.', 'Samstag, 7.: Zimmer 1 bis 4, Vogelkundeverein Lindby, 8 Gäste, im Voraus bezahlt. Haus voll.') },
      { id: 'd5', text: B('Sunday 8: all rooms free after 11:00.', '8’i Pazar: 11:00’den sonra bütün odalar boş.', 'Sonntag, 8.: alle Zimmer ab 11:00 frei.') },
      { id: 'd6', text: B('Breakfast 07:30–09:30. Last water taxi from Hallstedt 21:00; first one back 08:15.', 'Kahvaltı 07:30–09:30. Hallstedt’ten son deniz taksisi 21:00; dönüşte ilki 08:15.', 'Frühstück 07:30–09:30. Letztes Wassertaxi ab Hallstedt 21:00; das erste zurück 08:15.') },
      { id: 'd7', text: B('Payment on arrival, cash or card. Keys are left in the door for late guests.', 'Ödeme gelişte, nakit ya da kart. Geç gelen misafirler için anahtar kapıda bırakılır.', 'Bezahlung bei Ankunft, bar oder mit Karte. Für späte Gäste steckt der Schlüssel in der Tür.') },
    ],
  },
  suspect: {
    name: 'Viktor Sand',
    role: B('Ingrid Falk’s nephew', 'Ingrid Falk’ın yeğeni', 'Neffe von Ingrid Falk'),
    claim: B(
      'I took the last water taxi over on Saturday, Detective, and slept at the guesthouse — they had a room free, luckily. Came back on the first boat on Sunday. I was nowhere near Kroken Road.',
      'Cumartesi son deniz taksisiyle karşıya geçtim, Komiser, geceyi pansiyonda geçirdim; şans eseri boş bir odaları vardı. Pazar ilk tekneyle döndüm. Kroken Yolu’nun yakınında bile değildim.',
      'Ich habe am Samstag das letzte Wassertaxi rüber genommen und in der Pension geschlafen – zum Glück hatten sie noch ein Zimmer frei. Am Sonntag mit dem ersten Boot zurück. In der Nähe vom Krokenweg war ich nicht.',
    ),
  },
  records: [
    { id: 'r1', label: B('Water taxi skipper', 'Deniz taksisi kaptanı', 'Skipper des Wassertaxis'), text: B('Saturday’s 21:00 took five over. I don’t know them all by name.', 'Cumartesi 21:00 seferinde beş kişi geçti. Hepsinin adını bilmem.', 'Das Taxi um 21:00 am Samstag hat fünf rübergebracht. Ich kenne nicht alle mit Namen.') },
    { id: 'r2', label: B('Neighbour, Kroken Road', 'Komşu, Kroken Yolu', 'Nachbar, Krokenweg'), text: B('Torchlight moving about in the Falk house at about two in the morning.', 'Gece ikiye doğru Falk’ların evinde bir el feneri ışığı dolaşıyordu.', 'Gegen zwei Uhr nachts wanderte Taschenlampenlicht durch das Haus der Falks.') },
    { id: 'r3', label: B('Sailing school', 'Yelken okulu', 'Segelschule'), text: B('The house came to us in December. Nothing had been moved since — until now.', 'Ev bize aralıkta geçti. O günden beri hiçbir şeyin yeri değişmemişti; şimdiye kadar.', 'Das Haus kam im Dezember an uns. Seitdem war nichts bewegt worden – bis jetzt.') },
  ],
  answer: 'd4',
  proof: {
    question: B('What does the booking book prove?', 'Rezervasyon defteri neyi kanıtlıyor?', 'Was beweist das Belegungsbuch?'),
    options: [
      { id: 'a', text: B('Sand did not sleep at the guesthouse: it had no room for him.', 'Sand pansiyonda yatmadı: ona yer yoktu.', 'Sand hat nicht in der Pension geschlafen: Für ihn war kein Zimmer frei.') },
      { id: 'b', text: B('Sand never went to Kolholm.', 'Sand Kolholm’a hiç gitmedi.', 'Sand war nie auf Kolholm.') },
      { id: 'c', text: B('The bird club brought a ninth guest.', 'Kuş kulübü dokuzuncu bir misafir getirdi.', 'Der Vogelkundeverein hat einen neunten Gast mitgebracht.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'On Saturday all four rooms went to the Lindby Bird Club — eight guests, house full, no spare beds. There was no room free for Sand. He may have crossed on the 21:00, but his bed for the night is invented, and that night a torch was moving about the Falk house at two.',
    'Cumartesi dört odanın dördü de Lindby Kuş Kulübü’ne gitmiş: sekiz misafir, ev dolu, fazladan yatak yok. Sand’a boş oda yoktu. 21:00 seferiyle karşıya geçmiş olabilir; ama o geceki yatağı uydurma. O gece de saat ikide Falk’ların evinde bir el feneri dolaşıyordu.',
    'Am Samstag gingen alle vier Zimmer an den Vogelkundeverein Lindby – acht Gäste, Haus voll, keine Zusatzbetten. Für Sand war kein Zimmer frei. Vielleicht ist er mit dem Taxi um 21:00 übergesetzt, aber sein Bett für die Nacht ist erfunden, und in jener Nacht wanderte um zwei eine Taschenlampe durch das Haus der Falks.',
  ),
};

export const twelveSpoons: ColdCase = {
  id: 'cc-twelve-spoons',
  trick: 'inventory',
  title: B('The twelfth spoon', 'On ikinci kaşık', 'Der zwölfte Löffel'),
  premise: B(
    'A silver christening spoon has gone from case 3 at the Kroken boat museum. Hilde Sjö, the volunteer who holds the second showcase key, says the case only ever had eleven: the twelfth went missing years before her time.',
    'Kroken tekne müzesinde 3 numaralı vitrinden gümüş bir vaftiz kaşığı kaybolmuş. Vitrinin ikinci anahtarını taşıyan gönüllü Hilde Sjö, vitrinde hep on bir kaşık olduğunu, on ikincisinin kendisinden yıllar önce kaybolduğunu söylüyor.',
    'Aus Vitrine 3 im Bootsmuseum Kroken ist ein silberner Tauflöffel verschwunden. Hilde Sjö, die Ehrenamtliche mit dem zweiten Vitrinenschlüssel, sagt, in der Vitrine hätten immer nur elf gelegen: Der zwölfte sei Jahre vor ihrer Zeit verschwunden.',
  ),
  document: {
    kind: 'report',
    title: B('Kroken boat museum — annual inventory', 'Kroken tekne müzesi — yıllık sayım', 'Bootsmuseum Kroken – Jahresinventur'),
    lines: [
      { id: 'd1', text: B('KROKEN BOAT MUSEUM · Annual inventory · checked on 2 January by the curator and a volunteer', 'KROKEN TEKNE MÜZESİ · Yıllık sayım · 2 Ocak’ta küratör ve bir gönüllü tarafından yapıldı', 'BOOTSMUSEUM KROKEN · Jahresinventur · geprüft am 2. Januar vom Kurator und einer Ehrenamtlichen') },
      { id: 'd2', text: B('Case 1: ship models, 6. All present, glass cleaned.', '1 numaralı vitrin: gemi maketleri, 6. Hepsi yerinde, camı silindi.', 'Vitrine 1: Schiffsmodelle, 6. Alle vorhanden, Glas gereinigt.') },
      { id: 'd3', text: B('Case 3: silver christening spoons from Kroken families, 12. All present. Counted with H. Sjö.', '3 numaralı vitrin: Kroken ailelerinden gümüş vaftiz kaşıkları, 12. Hepsi yerinde. H. Sjö ile sayıldı.', 'Vitrine 3: silberne Tauflöffel aus Krokener Familien, 12. Alle vorhanden. Gezählt mit H. Sjö.') },
      { id: 'd4', text: B('Case 2: brass instruments — 2 compasses, 1 sextant, 1 ship’s clock. All present.', '2 numaralı vitrin: pirinç aletler — 2 pusula, 1 sekstant, 1 gemi saati. Hepsi yerinde.', 'Vitrine 2: Messinginstrumente – 2 Kompasse, 1 Sextant, 1 Schiffsuhr. Alle vorhanden.') },
      { id: 'd5', text: B('Case 4: framed photographs, 40. One frame cracked, sent for repair.', '4 numaralı vitrin: çerçeveli fotoğraflar, 40. Bir çerçeve çatlak, onarıma gönderildi.', 'Vitrine 4: gerahmte Fotografien, 40. Ein Rahmen gesprungen, zur Reparatur gegeben.') },
      { id: 'd6', text: B('Wall: 3 oars and a rudder; the Ellida’s brass plate now back on her, see file 0331.', 'Duvar: 3 kürek ve bir dümen; Ellida’nın pirinç levhası yeniden teknede, bkz. dosya 0331.', 'Wand: 3 Riemen und ein Ruder; das Messingschild der Ellida ist wieder an ihr, siehe Akte 0331.') },
      { id: 'd7', text: B('Showcase keys: the curator 1, the volunteer 1. Kept in the office drawer when not in use.', 'Vitrin anahtarları: küratörde 1, gönüllüde 1. Kullanılmadığında ofis çekmecesinde durur.', 'Vitrinenschlüssel: Kurator 1, Ehrenamtliche 1. Außer Gebrauch in der Büroschublade.') },
    ],
  },
  suspect: {
    name: 'Hilde Sjö',
    role: B('volunteer, Kroken boat museum', 'gönüllü, Kroken tekne müzesi', 'Ehrenamtliche, Bootsmuseum Kroken'),
    claim: B(
      'There have only ever been eleven spoons in case 3, Detective — the twelfth went missing long before I came. I count them every month. Nothing went this winter.',
      '3 numaralı vitrinde hep on bir kaşık vardı, Komiser; on ikincisi ben gelmeden çok önce kaybolmuş. Her ay sayarım. Bu kış hiçbir şey eksilmedi.',
      'In Vitrine 3 lagen immer nur elf Löffel – der zwölfte ist lange vor meiner Zeit verschwunden. Ich zähle sie jeden Monat. Diesen Winter ist nichts weggekommen.',
    ),
  },
  records: [
    { id: 'r1', label: B('Museum curator', 'Müze küratörü', 'Kurator des Museums'), text: B('On 3 February case 3 held 11 spoons. The one engraved E.K. is gone.', '3 Şubat’ta 3 numaralı vitrinde 11 kaşık vardı. Üstünde E.K. yazan yok.', 'Am 3. Februar enthielt Vitrine 3 noch 11 Löffel. Der mit der Gravur E.K. fehlt.') },
    { id: 'r2', label: B('Silversmith, Lindby', 'Gümüşçü, Lindby', 'Silberschmied, Lindby'), text: B('A woman sold me a christening spoon engraved E.K. on 20 January. Paid cash.', '20 Ocak’ta bir kadın bana üstünde E.K. yazan bir vaftiz kaşığı sattı. Nakit ödedim.', 'Am 20. Januar hat mir eine Frau einen Tauflöffel mit der Gravur E.K. verkauft. Bar bezahlt.') },
    { id: 'r3', label: B('Museum curator, second note', 'Müze küratörü, ikinci not', 'Kurator, zweite Notiz'), text: B('Hilde has volunteered with us since 2019. She knows the cases better than I do.', 'Hilde 2019’dan beri bizde gönüllü. Vitrinleri benden iyi bilir.', 'Hilde ist seit 2019 ehrenamtlich bei uns. Sie kennt die Vitrinen besser als ich.') },
  ],
  answer: 'd3',
  proof: {
    question: B('What does the inventory prove?', 'Sayım neyi kanıtlıyor?', 'Was beweist die Inventur?'),
    options: [
      { id: 'a', text: B('The twelfth spoon was there on 2 January and went this winter.', 'On ikinci kaşık 2 Ocak’ta yerindeydi ve bu kış gitti.', 'Der zwölfte Löffel war am 2. Januar noch da und ist diesen Winter verschwunden.') },
      { id: 'b', text: B('The curator miscounted the spoons.', 'Küratör kaşıkları yanlış saydı.', 'Der Kurator hat sich verzählt.') },
      { id: 'c', text: B('The spoon was lent to another museum.', 'Kaşık başka bir müzeye ödünç verildi.', 'Der Löffel war an ein anderes Museum verliehen.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'On 2 January case 3 held twelve spoons, all present — and the volunteer who counted them with the curator was Sjö herself. By 3 February there were eleven. The twelfth did not vanish “years before her time”: it went this winter, and an E.K. spoon was sold in Lindby on the 20th.',
    '2 Ocak’ta 3 numaralı vitrinde on iki kaşık vardı, hepsi yerindeydi; küratörle birlikte onları sayan gönüllü de bizzat Sjö’ydü. 3 Şubat’ta on bir kalmıştı. On ikincisi “ondan yıllar önce” kaybolmamış: bu kış gitmiş. Ayın 20’sinde de Lindby’de E.K. yazılı bir kaşık satılmış.',
    'Am 2. Januar lagen in Vitrine 3 zwölf Löffel, alle vorhanden – und die Ehrenamtliche, die sie mit dem Kurator zählte, war Sjö selbst. Am 3. Februar waren es elf. Der zwölfte ist nicht „Jahre vor ihrer Zeit“ verschwunden: Er ging diesen Winter, und am 20. wurde in Lindby ein E.K.-Löffel verkauft.',
  ),
};
