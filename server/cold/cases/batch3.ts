// SERVER-ONLY. Cold cases #11–#15. See batch1.ts for the rules.
import { B, type ColdCase } from '../types.ts';

export const choir: ColdCase = {
  id: 'cc-last-out',
  trick: 'sequence',
  title: B('Who locked the hall', 'Salonu kim kilitledi', 'Wer den Saal abschloss'),
  premise: B(
    'After Thursday’s rehearsal the choir’s cash box went missing from the cupboard in St. Olav’s church hall. Organist Henrik Moe says he left at about ten to ten and that the choir leader, Mira Solberg, locked up after him, as she always does.',
    'Perşembe provasından sonra koronun para kutusu St. Olav kilise salonundaki dolaptan kaybolmuş. Orgcu Henrik Moe ona on kala gibi çıktığını, salonu her zamanki gibi koro şefi Mira Solberg’in kendisinden sonra kilitlediğini söylüyor.',
    'Nach der Probe am Donnerstag fehlte die Geldkassette des Chors im Schrank des Gemeindesaals von St. Olav. Organist Henrik Moe sagt, er sei gegen zehn vor zehn gegangen, und die Chorleiterin Mira Solberg habe nach ihm abgeschlossen, wie immer.',
  ),
  document: {
    kind: 'log',
    title: B('St. Olav church hall — door log', 'St. Olav kilise salonu — kapı kaydı', 'Gemeindesaal St. Olav – Türprotokoll'),
    lines: [
      { id: 'd1', text: B('ST. OLAV CHURCH HALL · Door log · Thursday 5 March', 'ST. OLAV KİLİSE SALONU · Kapı kaydı · 5 Mart Perşembe', 'GEMEINDESAAL ST. OLAV · Türprotokoll · Donnerstag, 5. März') },
      { id: 'd2', text: B('18:42 · door unlocked · card 07 (M. Solberg)', '18:42 · kapı açıldı · kart 07 (M. Solberg)', '18:42 · Tür entriegelt · Karte 07 (M. Solberg)') },
      { id: 'd3', text: B('18:55 · entry · card 12 (H. Moe)', '18:55 · giriş · kart 12 (H. Moe)', '18:55 · Zutritt · Karte 12 (H. Moe)') },
      { id: 'd4', text: B('19:03 · entry · card 03 (caretaker)', '19:03 · giriş · kart 03 (bina görevlisi)', '19:03 · Zutritt · Karte 03 (Hausmeister)') },
      { id: 'd5', text: B('19:10 · visitor bell · door opened from inside', '19:10 · ziyaretçi zili · kapı içeriden açıldı', '19:10 · Besucherklingel · Tür von innen geöffnet') },
      { id: 'd6', text: B('21:30 · exit button pressed (no card needed to leave)', '21:30 · çıkış düğmesine basıldı (çıkmak için kart gerekmez)', '21:30 · Ausgangstaster gedrückt (zum Hinausgehen keine Karte nötig)') },
      { id: 'd7', text: B('21:38 · exit button pressed (no card needed to leave)', '21:38 · çıkış düğmesine basıldı (çıkmak için kart gerekmez)', '21:38 · Ausgangstaster gedrückt (zum Hinausgehen keine Karte nötig)') },
      { id: 'd8', text: B('21:52 · alarm set, door locked · card 12 (H. Moe)', '21:52 · alarm kuruldu, kapı kilitlendi · kart 12 (H. Moe)', '21:52 · Alarm scharf geschaltet, Tür verriegelt · Karte 12 (H. Moe)') },
      { id: 'd9', text: B('Note: people leaving are not logged by name. The last one out sets the alarm with their own card.', 'Not: çıkanların adı kaydedilmez. En son çıkan, alarmı kendi kartıyla kurar.', 'Hinweis: Wer hinausgeht, wird nicht namentlich erfasst. Wer als Letzter geht, schaltet den Alarm mit der eigenen Karte scharf.') },
    ],
  },
  suspect: {
    name: 'Henrik Moe',
    role: B('organist, St. Olav’s', 'orgcu, St. Olav', 'Organist, St. Olav'),
    claim: B(
      'I packed up my music and left at about ten to ten, Detective. Mira was still there, counting the money — she always locks up last. I never touched that box.',
      'Notalarımı topladım, ona on kala gibi çıktım, Komiser. Mira hâlâ içerideydi, parayı sayıyordu; salonu hep en son o kilitler. O kutuya elimi bile sürmedim.',
      'Ich hab meine Noten eingepackt und bin gegen zehn vor zehn gegangen. Mira war noch da und hat das Geld gezählt – sie schließt immer als Letzte ab. Die Kassette hab ich nicht angerührt.',
    ),
  },
  records: [
    { id: 'r1', label: B('Mira Solberg, choir leader', 'Mira Solberg, koro şefi', 'Mira Solberg, Chorleiterin'), text: B('I counted the money at the break and put the box back in the cupboard myself.', 'Parayı arada saydım, kutuyu dolaba kendim geri koydum.', 'Ich habe das Geld in der Pause gezählt und die Kassette selbst zurück in den Schrank gestellt.') },
    { id: 'r2', label: B('Caretaker', 'Bina görevlisi', 'Hausmeister'), text: B('I went out through the main door at about twenty to ten. There were still people in the hall.', 'Ona yirmi kala gibi ana kapıdan çıktım. Salonda hâlâ insanlar vardı.', 'Ich bin gegen zwanzig vor zehn durch den Haupteingang raus. Im Saal waren noch Leute.') },
    { id: 'r3', label: B('Soprano, statement', 'Soprano, ifade', 'Sopranistin, Aussage'), text: B('A few of us left together just after half past nine. The organ was still playing.', 'Birkaçımız dokuz buçuğu biraz geçe birlikte çıktık. Org hâlâ çalıyordu.', 'Ein paar von uns sind kurz nach halb zehn zusammen gegangen. Die Orgel spielte noch.') },
    { id: 'r4', label: B('Card register', 'Kart kayıt listesi', 'Kartenregister'), text: B('Card 12 issued to H. Moe, organist. Never reported lost.', 'Kart 12, orgcu H. Moe adına verilmiş. Kayıp bildirimi yok.', 'Karte 12 ausgegeben an H. Moe, Organist. Nie als verloren gemeldet.') },
  ],
  answer: 'd8',
  proof: {
    question: B('What does the door log prove?', 'Kapı kaydı neyi kanıtlıyor?', 'Was beweist das Türprotokoll?'),
    options: [
      { id: 'a', text: B('Moe was the last one out, not Mira.', 'En son Mira değil, Moe çıktı.', 'Moe ging als Letzter, nicht Mira.') },
      { id: 'b', text: B('Moe took the cash box.', 'Para kutusunu Moe aldı.', 'Moe hat die Geldkassette genommen.') },
      { id: 'c', text: B('Mira borrowed Moe’s card.', 'Mira, Moe’nun kartını ödünç aldı.', 'Mira hat sich Moes Karte geliehen.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'The last person out sets the alarm with their own card. At 21:52 the alarm was set with card 12 — Moe’s, never reported lost. Moe says he left at ten to ten with Mira still inside to lock up. The log says he was the one who locked up, alone with the cupboard at the end of the night.',
    'En son çıkan, alarmı kendi kartıyla kurar. 21:52’de alarm kart 12 ile kurulmuş: Moe’nun kartı, kayıp bildirimi de yok. Moe ona on kala çıktığını, Mira’nın içeride kalıp kilitleyeceğini söylüyor. Kayıt ise salonu onun kilitlediğini, gecenin sonunda dolapla baş başa kalanın o olduğunu söylüyor.',
    'Wer als Letzter geht, schaltet den Alarm mit der eigenen Karte scharf. Um 21:52 geschah das mit Karte 12 – Moes Karte, nie als verloren gemeldet. Moe sagt, er sei um zehn vor zehn gegangen, Mira sei zum Abschließen geblieben. Das Protokoll sagt, er hat abgeschlossen – allein mit dem Schrank, am Ende des Abends.',
  ),
};

export const saga: ColdCase = {
  id: 'cc-saga-slip',
  trick: 'closed',
  title: B('Off the Saga', 'Saga’dan çıkma', 'Von der Saga'),
  premise: B(
    'Twenty kilos of cod sold at Saturday’s market came from area 6, where cod fishing is closed until January. Fishmonger Ylva Rask says every fish on her stall was landed legally on Friday by her brother’s boat, the Saga.',
    'Cumartesi pazarında satılan yirmi kilo morina, ocağa kadar morina avının yasak olduğu 6. bölgeden çıkmış. Balıkçı Ylva Rask tezgâhındaki her balığın cuma günü ağabeyinin teknesi Saga ile yasal olarak karaya çıkarıldığını söylüyor.',
    'Zwanzig Kilo Dorsch vom Samstagsmarkt stammten aus Gebiet 6, wo der Dorschfang bis Januar gesperrt ist. Fischhändlerin Ylva Rask sagt, jeder Fisch an ihrem Stand sei am Freitag legal vom Boot ihres Bruders angelandet worden, der Saga.',
  ),
  document: {
    kind: 'log',
    title: B('Hallstedt harbour — Friday’s landings', 'Hallstedt limanı — cuma günü karaya çıkan av', 'Hafen Hallstedt – Anlandungen am Freitag'),
    lines: [
      { id: 'd1', text: B('HALLSTEDT HARBOUR · Fish landings at the scale · Friday 10 October', 'HALLSTEDT LİMANI · Kantarda tartılan av · 10 Ekim Cuma', 'HAFEN HALLSTEDT · Anlandungen an der Waage · Freitag, 10. Oktober') },
      { id: 'd2', text: B('05:40 · Marit · cod 140 kg, haddock 60 kg · area 4', '05:40 · Marit · morina 140 kg, mezgit 60 kg · 4. bölge', '05:40 · Marit · Dorsch 140 kg, Schellfisch 60 kg · Gebiet 4') },
      { id: 'd3', text: B('06:05 · Nordstjerna · herring 1200 kg · area 2', '06:05 · Nordstjerna · ringa 1200 kg · 2. bölge', '06:05 · Nordstjerna · Hering 1200 kg · Gebiet 2') },
      { id: 'd4', text: B('06:20 · Terna · cod 35 kg · area 4', '06:20 · Terna · morina 35 kg · 4. bölge', '06:20 · Terna · Dorsch 35 kg · Gebiet 4') },
      { id: 'd5', text: B('07:15 · Kittiwake · crab 80 kg · area 1', '07:15 · Kittiwake · yengeç 80 kg · 1. bölge', '07:15 · Kittiwake · Krabben 80 kg · Gebiet 1') },
      { id: 'd6', text: B('08:30 · Solvik · cod 60 kg · area 4', '08:30 · Solvik · morina 60 kg · 4. bölge', '08:30 · Solvik · Dorsch 60 kg · Gebiet 4') },
      { id: 'd7', text: B('Reminder: area 6 is closed to cod until 1 January. Cod from area 6 is seized.', 'Hatırlatma: 6. bölge 1 Ocak’a kadar morinaya kapalıdır. 6. bölgeden gelen morinaya el konur.', 'Zur Erinnerung: Gebiet 6 ist bis 1. Januar für Dorsch gesperrt. Dorsch aus Gebiet 6 wird beschlagnahmt.') },
      { id: 'd8', text: B('Landing slips are written at the scale and must travel with the fish to the market.', 'Av fişleri kantarda yazılır ve balıkla birlikte pazara kadar gitmelidir.', 'Anlandescheine werden an der Waage ausgestellt und müssen den Fisch bis auf den Markt begleiten.') },
    ],
  },
  suspect: {
    name: 'Ylva Rask',
    role: B('fishmonger, Saturday market', 'balıkçı, cumartesi pazarı', 'Fischhändlerin, Samstagsmarkt'),
    claim: B(
      'Every fish on my stall came off the Saga, Detective. My brother went out on Thursday night and landed on Friday morning, area four, all legal. I have the slip right here. I don’t buy from anyone else.',
      'Tezgâhımdaki her balık Saga’dan çıktı, Komiser. Ağabeyim perşembe gecesi açıldı, cuma sabahı karaya çıktı; dördüncü bölge, her şey usulünce. Fiş de işte burada. Ben başkasından mal almam.',
      'Jeder Fisch an meinem Stand kam von der Saga. Mein Bruder ist Donnerstagnacht raus und hat Freitag früh angelandet, Gebiet vier, alles legal. Den Schein hab ich hier. Ich kaufe bei niemand anderem.',
    ),
  },
  records: [
    { id: 'r1', label: B('Slip on her stall', 'Tezgâhındaki fiş', 'Schein an ihrem Stand'), text: B('Saga · cod 20 kg · area 4 · Friday 10 October', 'Saga · morina 20 kg · 4. bölge · 10 Ekim Cuma', 'Saga · Dorsch 20 kg · Gebiet 4 · Freitag, 10. Oktober') },
    { id: 'r2', label: B('Norrhavn boatyard, invoice', 'Norrhavn tersanesi, fatura', 'Werft Norrhavn, Rechnung'), text: B('Saga: on the slipway from Tuesday 7 to Monday 13 October for a new fuel pump. No sea trials before the work is signed off.', 'Saga: yeni yakıt pompası için 7 Ekim Salı’dan 13 Ekim Pazartesi’ye kadar kızakta. İş teslim edilmeden deniz denemesi yok.', 'Saga: von Dienstag, 7., bis Montag, 13. Oktober auf der Slipanlage für eine neue Kraftstoffpumpe. Keine Probefahrt vor Abnahme der Arbeiten.') },
    { id: 'r3', label: B('Market inspector', 'Pazar denetçisi', 'Marktaufsicht'), text: B('About 20 kg of cod on Rask’s stall. Sold out by noon.', 'Rask’ın tezgâhında 20 kg kadar morina. Öğlene kadar tükendi.', 'Etwa 20 kg Dorsch an Rasks Stand. Bis Mittag ausverkauft.') },
    { id: 'r4', label: B('Scale clerk', 'Kantar memuru', 'Waagemeister'), text: B('I write the slips. The blank pad sits on the counter by the door; anyone could tear one off.', 'Fişleri ben yazarım. Boş fiş defteri kapının yanındaki tezgâhta durur; isteyen bir yaprak koparabilir.', 'Ich schreibe die Scheine. Der leere Block liegt auf dem Tresen an der Tür; jeder könnte einen abreißen.') },
  ],
  answer: 'r2',
  proof: {
    question: B('What does the invoice prove?', 'Fatura neyi kanıtlıyor?', 'Was beweist die Rechnung?'),
    options: [
      { id: 'a', text: B('The Saga landed no fish that Friday: the slip is false.', 'Saga o cuma hiç balık çıkarmadı: fiş sahte.', 'Die Saga hat an dem Freitag keinen Fisch angelandet: Der Schein ist falsch.') },
      { id: 'b', text: B('Her brother fished in area 6.', 'Ağabeyi 6. bölgede avlandı.', 'Ihr Bruder hat in Gebiet 6 gefischt.') },
      { id: 'c', text: B('She bought the cod from the Marit.', 'Morinayı Marit’ten aldı.', 'Sie hat den Dorsch von der Marit gekauft.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'The Saga sat on the boatyard slipway from Tuesday to the following Monday, with no sea trials allowed. She did not go out on Thursday night and landed nothing on Friday — and she is not in the harbour’s landing log either. Rask’s slip was torn from the pad, not written at the scale.',
    'Saga salıdan ertesi pazartesiye kadar tersanede kızaktaymış, deniz denemesi bile yasakmış. Perşembe gecesi açılmamış, cuma günü de bir şey çıkarmamış; limanın kantar kaydında da adı yok. Rask’ın fişi kantarda yazılmamış, defterden koparılmış.',
    'Die Saga lag von Dienstag bis zum Montag darauf auf der Slipanlage der Werft, ohne Erlaubnis für eine Probefahrt. Sie ist Donnerstagnacht nicht ausgelaufen und hat am Freitag nichts angelandet – im Anlandeprotokoll des Hafens steht sie auch nicht. Rasks Schein wurde vom Block abgerissen, nicht an der Waage geschrieben.',
  ),
};

export const square: ColdCase = {
  id: 'cc-dark-square',
  trick: 'light',
  title: B('Under the lamp', 'Lambanın altında', 'Unter der Laterne'),
  premise: B(
    'The pharmacy on Market Square was broken into on Wednesday night. Lisa Fjell, who runs the café across the square, says she watched it happen and picked dock worker Erik Lunde out of the photographs. Lunde says he was at home.',
    'Market Meydanı’ndaki eczaneye çarşamba gecesi girilmiş. Meydanın karşısında kafe işleten Lisa Fjell olanları gördüğünü söylüyor; fotoğraflara bakınca liman işçisi Erik Lunde’yi göstermiş. Lunde evde olduğunu söylüyor.',
    'In der Apotheke am Marktplatz wurde am Mittwochabend eingebrochen. Lisa Fjell, die das Café gegenüber führt, sagt, sie habe alles mit angesehen, und hat auf den Fotos den Hafenarbeiter Erik Lunde erkannt. Lunde sagt, er sei zu Hause gewesen.',
  ),
  document: {
    kind: 'notice',
    title: B('Town council — notice to Market Square', 'Belediye — Market Meydanı’na duyuru', 'Stadtverwaltung – Bekanntmachung zum Marktplatz'),
    lines: [
      { id: 'd1', text: B('HALLSTEDT TOWN COUNCIL · To residents and traders of Market Square', 'HALLSTEDT BELEDİYESİ · Market Meydanı sakinlerine ve esnafına', 'STADT HALLSTEDT · An die Anwohner und Geschäftsleute am Marktplatz') },
      { id: 'd2', text: B('The lighting cable under the square is being replaced from Monday 2 to Friday 6 December.', 'Meydanın altındaki aydınlatma kablosu 2 Aralık Pazartesi’den 6 Aralık Cuma’ya kadar yenileniyor.', 'Das Beleuchtungskabel unter dem Platz wird von Montag, 2., bis Freitag, 6. Dezember erneuert.') },
      { id: 'd3', text: B('While the work lasts, every street lamp on the square will be off from 16:00 to 08:00.', 'Çalışma süresince meydandaki bütün sokak lambaları 16:00’dan 08:00’e kadar kapalı olacak.', 'Solange die Arbeiten dauern, sind alle Straßenlaternen auf dem Platz von 16:00 bis 08:00 ausgeschaltet.') },
      { id: 'd4', text: B('Shops and cafés may keep their own window lights on as usual.', 'Dükkânlar ve kafeler kendi vitrin ışıklarını her zamanki gibi açık tutabilir.', 'Geschäfte und Cafés dürfen ihre Schaufensterbeleuchtung wie gewohnt eingeschaltet lassen.') },
      { id: 'd5', text: B('After dark, please use the lit path along Strandvej.', 'Hava karardıktan sonra lütfen Strandvej boyunca ışıklı yolu kullanın.', 'Nach Einbruch der Dunkelheit benutzen Sie bitte den beleuchteten Weg am Strandvej.') },
      { id: 'd6', text: B('The Wednesday market moves to the harbour car park for the week.', 'Çarşamba pazarı bu hafta liman otoparkına taşınıyor.', 'Der Mittwochsmarkt zieht für diese Woche auf den Hafenparkplatz.') },
      { id: 'd7', text: B('The Christmas tree will be lit on Saturday 7 December at 16:00.', 'Yılbaşı ağacının ışıkları 7 Aralık Cumartesi saat 16:00’da yakılacak.', 'Der Weihnachtsbaum wird am Samstag, 7. Dezember, um 16:00 Uhr erleuchtet.') },
      { id: 'd8', text: B('Questions: council office, weekdays 09:00–15:00.', 'Sorularınız için belediye bürosu, hafta içi 09:00–15:00.', 'Fragen: Rathausbüro, Montag bis Freitag 09:00–15:00.') },
    ],
  },
  suspect: {
    name: 'Lisa Fjell',
    role: B('runs Café Fjell, the witness', 'Café Fjell’in sahibi, tanık', 'Inhaberin des Café Fjell, Zeugin'),
    claim: B(
      'I saw him as clearly as I see you, Detective. Half past ten, under the street lamp by the pharmacy door. Green coat, grey cap. It was Erik Lunde — I know him from the harbour.',
      'Sizi nasıl görüyorsam onu da öyle gördüm, Komiser. On buçukta, eczane kapısının yanındaki sokak lambasının altındaydı. Yeşil mont, gri kasket. Erik Lunde’ydi; limandan tanırım.',
      'Ich hab ihn so deutlich gesehen, wie ich Sie sehe. Halb elf, unter der Straßenlaterne neben der Apothekentür. Grüne Jacke, graue Mütze. Das war Erik Lunde – ich kenne ihn vom Hafen.',
    ),
  },
  records: [
    { id: 'r1', label: B('Pharmacy, break-in report', 'Eczane, hırsızlık tutanağı', 'Apotheke, Anzeige wegen Einbruchs'), text: B('Night of Wednesday 4 December, between 22:00 and 23:00. Front door forced.', '4 Aralık Çarşamba gecesi, 22:00 ile 23:00 arası. Ön kapı zorlanmış.', 'Mittwoch, 4. Dezember, nachts zwischen 22:00 und 23:00. Vordertür aufgebrochen.') },
    { id: 'r2', label: B('Café Fjell', 'Café Fjell', 'Café Fjell'), text: B('The café closes at 22:00. Lisa usually cashes up until about 23:00.', 'Kafe 22:00’de kapanır. Lisa genelde 23:00’e kadar kasa sayar.', 'Das Café schließt um 22:00. Lisa macht meistens bis etwa 23:00 Kasse.') },
    { id: 'r3', label: B('Search of Lunde’s flat', 'Lunde’nin evinde arama', 'Durchsuchung von Lundes Wohnung'), text: B('Seized: a green parka, size L, and a grey wool cap.', 'El konuldu: yeşil bir parka, L beden, ve gri yün bir kasket.', 'Beschlagnahmt: ein grüner Parka, Größe L, und eine graue Wollmütze.') },
  ],
  answer: 'd3',
  proof: {
    question: B('What does the council notice prove?', 'Belediye duyurusu neyi kanıtlıyor?', 'Was beweist die Bekanntmachung der Stadt?'),
    options: [
      { id: 'a', text: B('She cannot have seen him the way she describes: the lamp was off.', 'Onu anlattığı gibi görmüş olamaz: lamba kapalıydı.', 'Sie kann ihn nicht so gesehen haben, wie sie es beschreibt: Die Laterne war aus.') },
      { id: 'b', text: B('Erik Lunde is innocent.', 'Erik Lunde masum.', 'Erik Lunde ist unschuldig.') },
      { id: 'c', text: B('The break-in happened on another night.', 'Eczaneye başka bir gece girildi.', 'Der Einbruch geschah in einer anderen Nacht.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'On Wednesday 4 December the cable work was on, and every street lamp on the square was off from 16:00. Fjell describes a man standing in the light of a lamp that was dark. Her identification of Lunde rests on something she could not have seen. Why she named him is the next question; his green coat alone proves nothing.',
    '4 Aralık Çarşamba kablo çalışması sürüyordu; meydandaki bütün sokak lambaları 16:00’dan beri kapalıydı. Fjell sönük bir lambanın ışığında duran bir adam anlatıyor. Lunde’yi tanıması, göremeyeceği bir şeye dayanıyor. Neden onun adını verdiği bir sonraki soru; yeşil mont tek başına hiçbir şey kanıtlamaz.',
    'Am Mittwoch, dem 4. Dezember, liefen die Kabelarbeiten, und alle Straßenlaternen auf dem Platz waren ab 16:00 Uhr aus. Fjell beschreibt einen Mann im Licht einer Laterne, die dunkel war. Ihre Wiedererkennung von Lunde beruht auf etwas, das sie nicht gesehen haben kann. Warum sie ihn genannt hat, ist die nächste Frage; seine grüne Jacke allein beweist nichts.',
  ),
};

export const postmark: ColdCase = {
  id: 'cc-postmark',
  trick: 'time',
  title: B('Found on Monday', 'Pazartesi bulundu', 'Am Montag gefunden'),
  premise: B(
    'At Wednesday’s harbour board meeting, Lena Voss read out an anonymous letter that threatened the board over the sale of the north quay. She says it was waiting in her letterbox when she came home from a week in Lindby.',
    'Çarşamba günkü liman kurulu toplantısında Lena Voss, kuzey rıhtımının satışı yüzünden kurulu tehdit eden imzasız bir mektup okumuş. Lindby’de geçirdiği bir haftadan dönünce mektubu posta kutusunda bulduğunu söylüyor.',
    'Bei der Sitzung des Hafenrats am Mittwoch las Lena Voss einen anonymen Brief vor, der dem Rat wegen des Verkaufs des Nordkais drohte. Sie sagt, er habe in ihrem Briefkasten gelegen, als sie von einer Woche in Lindby zurückkam.',
  ),
  document: {
    kind: 'letter',
    title: B('The anonymous letter and its envelope', 'İmzasız mektup ve zarfı', 'Der anonyme Brief und sein Umschlag'),
    lines: [
      { id: 'd1', text: B('Envelope: plain white, no sender’s address on the back.', 'Zarf: düz beyaz, arkasında gönderen adresi yok.', 'Umschlag: schlicht weiß, keine Absenderadresse auf der Rückseite.') },
      { id: 'd2', text: B('Addressed by hand, in capitals: L. VOSS, STRANDVEJ 18, HALLSTEDT.', 'Elle, büyük harflerle yazılmış adres: L. VOSS, STRANDVEJ 18, HALLSTEDT.', 'Von Hand adressiert, in Großbuchstaben: L. VOSS, STRANDVEJ 18, HALLSTEDT.') },
      { id: 'd3', text: B('Stamp: one ordinary letter stamp, €1.20, for post within the country.', 'Pul: yurt içi için tek bir normal mektup pulu, 1,20 €.', 'Briefmarke: eine gewöhnliche Briefmarke zu 1,20 €, für Post im Inland.') },
      { id: 'd4', text: B('Inside, typed on a single sheet: “To the members of the harbour board.”', 'İçinde, tek bir sayfaya daktiloyla: “Liman kurulu üyelerine.”', 'Darin, auf ein einzelnes Blatt getippt: „An die Mitglieder des Hafenrats.“') },
      { id: 'd5', text: B('“You voted to sell the north quay to the hotel people behind the town’s back.”', '“Kuzey rıhtımını kasabadan gizli otelcilere satmaya karar verdiniz.”', '„Sie haben hinter dem Rücken der Stadt beschlossen, den Nordkai an die Hotelleute zu verkaufen.“') },
      { id: 'd6', text: B('“Undo that vote at your next meeting, or the whole town will hear what was paid for it.”', '“Bir sonraki toplantıda bu kararı geri alın, yoksa bunun için kime ne ödendiğini bütün kasaba duyar.”', '„Nehmen Sie den Beschluss in Ihrer nächsten Sitzung zurück, oder die ganze Stadt erfährt, was dafür gezahlt wurde.“') },
      { id: 'd7', text: B('Postmark across the stamp: HALLSTEDT CENTRAL · 11.03 · 14:20', 'Pulun üstündeki damga: HALLSTEDT MERKEZ · 11.03 · 14:20', 'Poststempel über der Marke: HALLSTEDT ZENTRAL · 11.03 · 14:20') },
      { id: 'd8', text: B('Signed at the bottom: “Friends of the North Quay”.', 'Altında imza: “Kuzey Rıhtımı Dostları”.', 'Unterschrift unten: „Freunde des Nordkais“.') },
    ],
  },
  suspect: {
    name: 'Lena Voss',
    role: B('member of the harbour board', 'liman kurulu üyesi', 'Mitglied des Hafenrats'),
    claim: B(
      'It was in my letterbox when I got back from Lindby on Monday evening, the ninth, Detective. I opened it standing in the hall and my hands were shaking. I brought it straight to the board on Wednesday.',
      'Dokuzunda, pazartesi akşamı Lindby’den döndüğümde posta kutumdaydı, Komiser. Daha antrede ayakta açtım, ellerim titriyordu. Çarşamba günü doğruca kurula getirdim.',
      'Er lag in meinem Briefkasten, als ich am Montagabend, dem Neunten, aus Lindby zurückkam. Ich hab ihn im Flur im Stehen aufgemacht, und meine Hände haben gezittert. Am Mittwoch hab ich ihn direkt in den Rat gebracht.',
    ),
  },
  records: [
    { id: 'r1', label: B('Her train ticket', 'Tren bileti', 'Ihre Bahnfahrkarte'), text: B('Lindby → Hallstedt, Monday 9 March, arrived 18:40.', 'Lindby → Hallstedt, 9 Mart Pazartesi, varış 18:40.', 'Lindby → Hallstedt, Montag, 9. März, an 18:40.') },
    { id: 'r2', label: B('Board minutes', 'Kurul tutanağı', 'Sitzungsprotokoll'), text: B('Wednesday 11 March, 19:00. L. Voss reads out a letter she says she found on her return.', '11 Mart Çarşamba, 19:00. L. Voss dönüşünde bulduğunu söylediği bir mektubu okur.', 'Mittwoch, 11. März, 19:00. L. Voss liest einen Brief vor, den sie nach eigener Aussage bei ihrer Rückkehr gefunden hat.') },
    { id: 'r3', label: B('Neighbour, Strandvej 20', 'Komşu, Strandvej 20', 'Nachbarin, Strandvej 20'), text: B('I emptied Lena’s letterbox for her on Thursday and on Saturday while she was away. Bills, mostly.', 'Lena yokken perşembe ve cumartesi posta kutusunu ben boşalttım. Çoğu faturaydı.', 'Ich hab Lenas Briefkasten am Donnerstag und am Samstag für sie geleert, solange sie weg war. Hauptsächlich Rechnungen.') },
    { id: 'r4', label: B('Typewriter', 'Daktilo', 'Schreibmaschine'), text: B('The board office has an old typewriter; members borrow the key from the secretary.', 'Kurul bürosunda eski bir daktilo var; üyeler anahtarı sekreterden alıyor.', 'Im Büro des Hafenrats steht eine alte Schreibmaschine; die Mitglieder holen sich den Schlüssel bei der Sekretärin.') },
  ],
  answer: 'd7',
  proof: {
    question: B('What does the postmark prove?', 'Posta damgası neyi kanıtlıyor?', 'Was beweist der Poststempel?'),
    options: [
      { id: 'a', text: B('Voss cannot have found this envelope on Monday.', 'Voss bu zarfı pazartesi bulmuş olamaz.', 'Voss kann diesen Umschlag nicht am Montag gefunden haben.') },
      { id: 'b', text: B('Voss wrote the letter herself.', 'Mektubu Voss kendisi yazdı.', 'Voss hat den Brief selbst geschrieben.') },
      { id: 'c', text: B('The post office stamped the wrong date.', 'Postane yanlış tarih bastı.', 'Die Post hat das falsche Datum gestempelt.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'The envelope was stamped at the central post office on the 11th of March at 14:20 — Wednesday, the day of the meeting. Voss says she opened it on Monday the 9th. Nobody opens on Monday a letter that is posted on Wednesday afternoon. She did not find it the way she says; whether she wrote it is another matter.',
    'Zarf 11 Mart saat 14:20’de merkez postanede damgalanmış: çarşamba, toplantı günü. Voss ise 9’unda, pazartesi açtığını söylüyor. Çarşamba öğleden sonra postaya verilen bir mektubu kimse pazartesi açamaz. Mektubu anlattığı gibi bulmamış; onu kendisinin yazıp yazmadığı ayrı bir mesele.',
    'Der Umschlag wurde am 11. März um 14:20 Uhr im Hauptpostamt gestempelt – an einem Mittwoch, dem Tag der Sitzung. Voss sagt, sie habe ihn am Montag, dem 9., geöffnet. Niemand öffnet am Montag einen Brief, der erst Mittwochnachmittag aufgegeben wird. Sie hat ihn nicht so gefunden, wie sie sagt; ob sie ihn geschrieben hat, ist eine andere Frage.',
  ),
};

export const ice: ColdCase = {
  id: 'cc-black-ice',
  trick: 'temperature',
  title: B('Three hours on the coast road', 'Sahil yolunda üç saat', 'Drei Stunden auf der Küstenstraße'),
  premise: B(
    'A crate of twelve auction lots left Lindby at seven on Tuesday evening and was due in Hallstedt by eight. It arrived at ten with eleven lots. Driver Pål Rydén says the road was a sheet of ice.',
    'On iki parça müzayede eşyasıyla dolu bir sandık salı akşamı yedide Lindby’den çıkmış, sekizde Hallstedt’te olması gerekiyormuş. Saat onda, on bir parçayla gelmiş. Şoför Pål Rydén yolun buz pisti olduğunu söylüyor.',
    'Eine Kiste mit zwölf Auktionslosen verließ Lindby am Dienstagabend um sieben und sollte bis acht in Hallstedt sein. Sie kam um zehn an, mit elf Losen. Fahrer Pål Rydén sagt, die Straße sei spiegelglatt gewesen.',
  ),
  document: {
    kind: 'ticket',
    title: B('Rydén Transport — delivery sheet', 'Rydén Nakliyat — teslim fişi', 'Rydén Transporte – Lieferschein'),
    lines: [
      { id: 'd1', text: B('RYDÉN TRANSPORT · Delivery sheet · Tuesday 18 February', 'RYDÉN NAKLİYAT · Teslim fişi · 18 Şubat Salı', 'RYDÉN TRANSPORTE · Lieferschein · Dienstag, 18. Februar') },
      { id: 'd2', text: B('Collected: Lindby auction rooms, one sealed crate, 12 lots, at 19:00.', 'Teslim alındı: Lindby müzayede salonu, mühürlü bir sandık, 12 parça, saat 19:00.', 'Abgeholt: Auktionsräume Lindby, eine versiegelte Kiste, 12 Lose, um 19:00.') },
      { id: 'd3', text: B('Due: Hallstedt auction house, Ostkai, by 20:00.', 'Teslim yeri: Hallstedt müzayede evi, Ostkai, en geç 20:00.', 'Fällig: Auktionshaus Hallstedt, Ostkai, bis 20:00.') },
      { id: 'd4', text: B('Delivered: 22:00. Seal intact? Box ticked: yes.', 'Teslim edildi: 22:00. Mühür sağlam mı? Kutucuk işaretli: evet.', 'Geliefert: 22:00. Siegel unversehrt? Angekreuzt: ja.') },
      { id: 'd5', text: B('Lots on arrival: 11.', 'Varışta parça sayısı: 11.', 'Lose bei Ankunft: 11.') },
      { id: 'd6', text: B('Driver’s remark: black ice the whole way, drove at 30, no stops.', 'Şoförün notu: yol boyunca gizli buz, saatte 30 ile gidildi, mola verilmedi.', 'Bemerkung des Fahrers: auf der ganzen Strecke Glatteis, mit 30 gefahren, keine Pausen.') },
      { id: 'd7', text: B('Received by: A. Holt, night porter. Signature below.', 'Teslim alan: A. Holt, gece kapıcısı. İmza aşağıda.', 'Empfangen von: A. Holt, Nachtportier. Unterschrift unten.') },
      { id: 'd8', text: B('Vehicle: van HSD 7031. Goods insured up to €20,000 while in our care.', 'Araç: HSD 7031 plakalı kamyonet. Eşya, bizde kaldığı sürece 20.000 €’ya kadar sigortalı.', 'Fahrzeug: Transporter HSD 7031. Ware während unserer Obhut bis 20.000 € versichert.') },
      { id: 'd9', text: B('Route agreed with the sender: the coast road through Kroken, about one hour in normal traffic.', 'Gönderenle kararlaştırılan güzergâh: Kroken üzerinden sahil yolu, normal trafikte bir saat kadar.', 'Mit dem Absender vereinbarte Route: die Küstenstraße über Kroken, bei normalem Verkehr etwa eine Stunde.') },
      { id: 'd10', text: B('Fuel: tank filled in Lindby before collection. Any other stop to be written on the back of this sheet.', 'Yakıt: depo yükleme öncesi Lindby’de dolduruldu. Başka her mola bu fişin arkasına yazılmalı.', 'Kraftstoff: Tank vor der Abholung in Lindby gefüllt. Jeder weitere Halt ist auf der Rückseite dieses Scheins einzutragen.') },
    ],
  },
  suspect: {
    name: 'Pål Rydén',
    role: B('owner and driver, Rydén Transport', 'sahibi ve şoförü, Rydén Nakliyat', 'Inhaber und Fahrer, Rydén Transporte'),
    claim: B(
      'The coast road was black ice from Lindby to Kroken, Detective. I’ve never seen it worse. I crawled along at thirty and nearly went into the ditch twice. That’s why it took three hours instead of one.',
      'Sahil yolu Lindby’den Kroken’e kadar gizli buzdu, Komiser. Böylesini görmedim. Saatte otuzla süründüm, iki kere az kalsın hendeğe giriyordum. Bir saatlik yol o yüzden üç saat sürdü.',
      'Die Küstenstraße war von Lindby bis Kroken spiegelglatt. So schlimm hab ich das noch nie erlebt. Ich bin mit dreißig dahingekrochen und wäre zweimal fast im Graben gelandet. Darum hat es drei Stunden gedauert statt einer.',
    ),
  },
  records: [
    { id: 'r1', label: B('Road maintenance, sensor log', 'Yol bakım birimi, sensör kaydı', 'Straßenmeisterei, Sensorprotokoll'), text: B('Coast road, Lindby–Kroken–Hallstedt, 18 February 19:00–24:00: surface dry, +4 to +6 °C. No ice warning issued, no gritting needed.', 'Sahil yolu, Lindby–Kroken–Hallstedt, 18 Şubat 19:00–24:00: yol yüzeyi kuru, +4 ile +6 °C arası. Buzlanma uyarısı verilmedi, tuzlamaya gerek görülmedi.', 'Küstenstraße Lindby–Kroken–Hallstedt, 18. Februar 19:00–24:00: Fahrbahn trocken, +4 bis +6 °C. Keine Glättewarnung, kein Streueinsatz nötig.') },
    { id: 'r2', label: B('Lindby auction rooms', 'Lindby müzayede salonu', 'Auktionsräume Lindby'), text: B('Crate packed, twelve lots counted and sealed at 18:55, in front of the driver.', 'Sandık paketlendi; on iki parça 18:55’te şoförün gözü önünde sayılıp mühürlendi.', 'Kiste gepackt, zwölf Lose um 18:55 vor den Augen des Fahrers gezählt und versiegelt.') },
    { id: 'r3', label: B('A. Holt, night porter', 'A. Holt, gece kapıcısı', 'A. Holt, Nachtportier'), text: B('The seal looked fine to me. I only counted the lots in the morning.', 'Mühür bana sağlam göründü. Parçaları ancak sabah saydım.', 'Das Siegel sah für mich in Ordnung aus. Die Lose hab ich erst am Morgen gezählt.') },
    { id: 'r4', label: B('Weather, Hallstedt', 'Hava durumu, Hallstedt', 'Wetter, Hallstedt'), text: B('Tuesday evening: overcast, a little drizzle, light wind.', 'Salı akşamı: kapalı, hafif çisenti, hafif rüzgâr.', 'Dienstagabend: bedeckt, etwas Nieselregen, schwacher Wind.') },
  ],
  answer: 'r1',
  proof: {
    question: B('What does the sensor log prove?', 'Sensör kaydı neyi kanıtlıyor?', 'Was beweist das Sensorprotokoll?'),
    options: [
      { id: 'a', text: B('Ice did not slow him down: two of the three hours are unexplained.', 'Onu buz yavaşlatmadı: üç saatin ikisi açıklanamıyor.', 'Glatteis hat ihn nicht aufgehalten: Zwei der drei Stunden sind ungeklärt.') },
      { id: 'b', text: B('Rydén took the missing lot.', 'Eksik parçayı Rydén aldı.', 'Rydén hat das fehlende Los genommen.') },
      { id: 'c', text: B('The auction rooms packed only eleven lots.', 'Müzayede salonu sandığa yalnızca on bir parça koydu.', 'Die Auktionsräume haben nur elf Lose eingepackt.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'The road sensors read a dry surface at four to six degrees above freezing all evening, and no ice warning went out. There was no black ice to crawl through. The trip that should take an hour took three, and Rydén’s reason for it is invented — the missing hours are where the twelfth lot went missing.',
    'Yol sensörleri bütün akşam kuru zemin ve sıfırın dört ila altı derece üstü ölçmüş, buzlanma uyarısı da verilmemiş. Sürünerek geçilecek bir buz yokmuş. Bir saatlik yol üç saat sürmüş ve Rydén’in gerekçesi uydurma. Kayıp saatler, on ikinci parçanın da kaybolduğu saatler.',
    'Die Straßensensoren maßen den ganzen Abend eine trockene Fahrbahn bei vier bis sechs Grad über null, und es ging keine Glättewarnung hinaus. Es gab kein Glatteis, durch das man hätte kriechen müssen. Die Fahrt, die eine Stunde dauern sollte, dauerte drei, und Rydéns Begründung ist erfunden – in den fehlenden Stunden ist auch das zwölfte Los verschwunden.',
  ),
};
