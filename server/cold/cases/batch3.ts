// SERVER-ONLY. Cold cases #11–#15. See batch1.ts for the rules.
import { B, type ColdCase } from '../types.ts';

export const choir: ColdCase = {
  id: 'cc-last-out',
  trick: 'sequence',
  title: B('Who locked the hall', 'Salonu kim kilitledi'),
  premise: B(
    'After Thursday’s rehearsal the choir’s cash box went missing from the cupboard in St. Olav’s church hall. Organist Henrik Moe says he left at about ten to ten and that the choir leader, Mira Solberg, locked up after him, as she always does.',
    'Perşembe provasından sonra koronun para kutusu St. Olav kilise salonundaki dolaptan kaybolmuş. Orgcu Henrik Moe ona on kala gibi çıktığını, salonu her zamanki gibi koro şefi Mira Solberg’in kendisinden sonra kilitlediğini söylüyor.',
  ),
  document: {
    kind: 'log',
    title: B('St. Olav church hall — door log', 'St. Olav kilise salonu — kapı kaydı'),
    lines: [
      { id: 'd1', text: B('ST. OLAV CHURCH HALL · Door log · Thursday 5 March', 'ST. OLAV KİLİSE SALONU · Kapı kaydı · 5 Mart Perşembe') },
      { id: 'd2', text: B('18:42 · door unlocked · card 07 (M. Solberg)', '18:42 · kapı açıldı · kart 07 (M. Solberg)') },
      { id: 'd3', text: B('18:55 · entry · card 12 (H. Moe)', '18:55 · giriş · kart 12 (H. Moe)') },
      { id: 'd4', text: B('19:03 · entry · card 03 (caretaker)', '19:03 · giriş · kart 03 (bina görevlisi)') },
      { id: 'd5', text: B('19:10 · visitor bell · door opened from inside', '19:10 · ziyaretçi zili · kapı içeriden açıldı') },
      { id: 'd6', text: B('21:30 · exit button pressed (no card needed to leave)', '21:30 · çıkış düğmesine basıldı (çıkmak için kart gerekmez)') },
      { id: 'd7', text: B('21:38 · exit button pressed (no card needed to leave)', '21:38 · çıkış düğmesine basıldı (çıkmak için kart gerekmez)') },
      { id: 'd8', text: B('21:52 · alarm set, door locked · card 12 (H. Moe)', '21:52 · alarm kuruldu, kapı kilitlendi · kart 12 (H. Moe)') },
      { id: 'd9', text: B('Note: people leaving are not logged by name. The last one out sets the alarm with their own card.', 'Not: çıkanların adı kaydedilmez. En son çıkan, alarmı kendi kartıyla kurar.') },
    ],
  },
  suspect: {
    name: 'Henrik Moe',
    role: B('organist, St. Olav’s', 'orgcu, St. Olav'),
    claim: B(
      'I packed up my music and left at about ten to ten, Detective. Mira was still there, counting the money — she always locks up last. I never touched that box.',
      'Notalarımı topladım, ona on kala gibi çıktım, Komiser. Mira hâlâ içerideydi, parayı sayıyordu; salonu hep en son o kilitler. O kutuya elimi bile sürmedim.',
    ),
  },
  records: [
    { id: 'r1', label: B('Mira Solberg, choir leader', 'Mira Solberg, koro şefi'), text: B('I counted the money at the break and put the box back in the cupboard myself.', 'Parayı arada saydım, kutuyu dolaba kendim geri koydum.') },
    { id: 'r2', label: B('Caretaker', 'Bina görevlisi'), text: B('I went out through the main door at about twenty to ten. There were still people in the hall.', 'Ona yirmi kala gibi ana kapıdan çıktım. Salonda hâlâ insanlar vardı.') },
    { id: 'r3', label: B('Soprano, statement', 'Soprano, ifade'), text: B('A few of us left together just after half past nine. The organ was still playing.', 'Birkaçımız dokuz buçuğu biraz geçe birlikte çıktık. Org hâlâ çalıyordu.') },
    { id: 'r4', label: B('Card register', 'Kart kayıt listesi'), text: B('Card 12 issued to H. Moe, organist. Never reported lost.', 'Kart 12, orgcu H. Moe adına verilmiş. Kayıp bildirimi yok.') },
  ],
  answer: 'd8',
  proof: {
    question: B('What does the door log prove?', 'Kapı kaydı neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('Moe was the last one out, not Mira.', 'En son Mira değil, Moe çıktı.') },
      { id: 'b', text: B('Moe took the cash box.', 'Para kutusunu Moe aldı.') },
      { id: 'c', text: B('Mira borrowed Moe’s card.', 'Mira, Moe’nun kartını ödünç aldı.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'The last person out sets the alarm with their own card. At 21:52 the alarm was set with card 12 — Moe’s, never reported lost. Moe says he left at ten to ten with Mira still inside to lock up. The log says he was the one who locked up, alone with the cupboard at the end of the night.',
    'En son çıkan, alarmı kendi kartıyla kurar. 21:52’de alarm kart 12 ile kurulmuş: Moe’nun kartı, kayıp bildirimi de yok. Moe ona on kala çıktığını, Mira’nın içeride kalıp kilitleyeceğini söylüyor. Kayıt ise salonu onun kilitlediğini, gecenin sonunda dolapla baş başa kalanın o olduğunu söylüyor.',
  ),
};

export const saga: ColdCase = {
  id: 'cc-saga-slip',
  trick: 'closed',
  title: B('Off the Saga', 'Saga’dan çıkma'),
  premise: B(
    'Twenty kilos of cod sold at Saturday’s market came from area 6, where cod fishing is closed until January. Fishmonger Ylva Rask says every fish on her stall was landed legally on Friday by her brother’s boat, the Saga.',
    'Cumartesi pazarında satılan yirmi kilo morina, ocağa kadar morina avının yasak olduğu 6. bölgeden çıkmış. Balıkçı Ylva Rask tezgâhındaki her balığın cuma günü ağabeyinin teknesi Saga ile yasal olarak karaya çıkarıldığını söylüyor.',
  ),
  document: {
    kind: 'log',
    title: B('Hallstedt harbour — Friday’s landings', 'Hallstedt limanı — cuma günü karaya çıkan av'),
    lines: [
      { id: 'd1', text: B('HALLSTEDT HARBOUR · Fish landings at the scale · Friday 10 October', 'HALLSTEDT LİMANI · Kantarda tartılan av · 10 Ekim Cuma') },
      { id: 'd2', text: B('05:40 · Marit · cod 140 kg, haddock 60 kg · area 4', '05:40 · Marit · morina 140 kg, mezgit 60 kg · 4. bölge') },
      { id: 'd3', text: B('06:05 · Nordstjerna · herring 1200 kg · area 2', '06:05 · Nordstjerna · ringa 1200 kg · 2. bölge') },
      { id: 'd4', text: B('06:20 · Terna · cod 35 kg · area 4', '06:20 · Terna · morina 35 kg · 4. bölge') },
      { id: 'd5', text: B('07:15 · Kittiwake · crab 80 kg · area 1', '07:15 · Kittiwake · yengeç 80 kg · 1. bölge') },
      { id: 'd6', text: B('08:30 · Solvik · cod 60 kg · area 4', '08:30 · Solvik · morina 60 kg · 4. bölge') },
      { id: 'd7', text: B('Reminder: area 6 is closed to cod until 1 January. Cod from area 6 is seized.', 'Hatırlatma: 6. bölge 1 Ocak’a kadar morinaya kapalıdır. 6. bölgeden gelen morinaya el konur.') },
      { id: 'd8', text: B('Landing slips are written at the scale and must travel with the fish to the market.', 'Av fişleri kantarda yazılır ve balıkla birlikte pazara kadar gitmelidir.') },
    ],
  },
  suspect: {
    name: 'Ylva Rask',
    role: B('fishmonger, Saturday market', 'balıkçı, cumartesi pazarı'),
    claim: B(
      'Every fish on my stall came off the Saga, Detective. My brother went out on Thursday night and landed on Friday morning, area four, all legal. I have the slip right here. I don’t buy from anyone else.',
      'Tezgâhımdaki her balık Saga’dan çıktı, Komiser. Ağabeyim perşembe gecesi açıldı, cuma sabahı karaya çıktı; dördüncü bölge, her şey usulünce. Fiş de işte burada. Ben başkasından mal almam.',
    ),
  },
  records: [
    { id: 'r1', label: B('Slip on her stall', 'Tezgâhındaki fiş'), text: B('Saga · cod 20 kg · area 4 · Friday 10 October', 'Saga · morina 20 kg · 4. bölge · 10 Ekim Cuma') },
    { id: 'r2', label: B('Norrhavn boatyard, invoice', 'Norrhavn tersanesi, fatura'), text: B('Saga: on the slipway from Tuesday 7 to Monday 13 October for a new fuel pump. No sea trials before the work is signed off.', 'Saga: yeni yakıt pompası için 7 Ekim Salı’dan 13 Ekim Pazartesi’ye kadar kızakta. İş teslim edilmeden deniz denemesi yok.') },
    { id: 'r3', label: B('Market inspector', 'Pazar denetçisi'), text: B('About 20 kg of cod on Rask’s stall. Sold out by noon.', 'Rask’ın tezgâhında 20 kg kadar morina. Öğlene kadar tükendi.') },
    { id: 'r4', label: B('Scale clerk', 'Kantar memuru'), text: B('I write the slips. The blank pad sits on the counter by the door; anyone could tear one off.', 'Fişleri ben yazarım. Boş fiş defteri kapının yanındaki tezgâhta durur; isteyen bir yaprak koparabilir.') },
  ],
  answer: 'r2',
  proof: {
    question: B('What does the invoice prove?', 'Fatura neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('The Saga landed no fish that Friday: the slip is false.', 'Saga o cuma hiç balık çıkarmadı: fiş sahte.') },
      { id: 'b', text: B('Her brother fished in area 6.', 'Ağabeyi 6. bölgede avlandı.') },
      { id: 'c', text: B('She bought the cod from the Marit.', 'Morinayı Marit’ten aldı.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'The Saga sat on the boatyard slipway from Tuesday to the following Monday, with no sea trials allowed. She did not go out on Thursday night and landed nothing on Friday — and she is not in the harbour’s landing log either. Rask’s slip was torn from the pad, not written at the scale.',
    'Saga salıdan ertesi pazartesiye kadar tersanede kızaktaymış, deniz denemesi bile yasakmış. Perşembe gecesi açılmamış, cuma günü de bir şey çıkarmamış; limanın kantar kaydında da adı yok. Rask’ın fişi kantarda yazılmamış, defterden koparılmış.',
  ),
};

export const square: ColdCase = {
  id: 'cc-dark-square',
  trick: 'light',
  title: B('Under the lamp', 'Lambanın altında'),
  premise: B(
    'The pharmacy on Market Square was broken into on Wednesday night. Lisa Fjell, who runs the café across the square, says she watched it happen and picked dock worker Erik Lunde out of the photographs. Lunde says he was at home.',
    'Market Meydanı’ndaki eczaneye çarşamba gecesi girilmiş. Meydanın karşısında kafe işleten Lisa Fjell olanları gördüğünü söylüyor; fotoğraflara bakınca liman işçisi Erik Lunde’yi göstermiş. Lunde evde olduğunu söylüyor.',
  ),
  document: {
    kind: 'notice',
    title: B('Town council — notice to Market Square', 'Belediye — Market Meydanı’na duyuru'),
    lines: [
      { id: 'd1', text: B('HALLSTEDT TOWN COUNCIL · To residents and traders of Market Square', 'HALLSTEDT BELEDİYESİ · Market Meydanı sakinlerine ve esnafına') },
      { id: 'd2', text: B('The lighting cable under the square is being replaced from Monday 2 to Friday 6 December.', 'Meydanın altındaki aydınlatma kablosu 2 Aralık Pazartesi’den 6 Aralık Cuma’ya kadar yenileniyor.') },
      { id: 'd3', text: B('While the work lasts, every street lamp on the square will be off from 16:00 to 08:00.', 'Çalışma süresince meydandaki bütün sokak lambaları 16:00’dan 08:00’e kadar kapalı olacak.') },
      { id: 'd4', text: B('Shops and cafés may keep their own window lights on as usual.', 'Dükkânlar ve kafeler kendi vitrin ışıklarını her zamanki gibi açık tutabilir.') },
      { id: 'd5', text: B('After dark, please use the lit path along Strandvej.', 'Hava karardıktan sonra lütfen Strandvej boyunca ışıklı yolu kullanın.') },
      { id: 'd6', text: B('The Wednesday market moves to the harbour car park for the week.', 'Çarşamba pazarı bu hafta liman otoparkına taşınıyor.') },
      { id: 'd7', text: B('The Christmas tree will be lit on Saturday 7 December at 16:00.', 'Yılbaşı ağacının ışıkları 7 Aralık Cumartesi saat 16:00’da yakılacak.') },
      { id: 'd8', text: B('Questions: council office, weekdays 09:00–15:00.', 'Sorularınız için belediye bürosu, hafta içi 09:00–15:00.') },
    ],
  },
  suspect: {
    name: 'Lisa Fjell',
    role: B('runs Café Fjell, the witness', 'Café Fjell’in sahibi, tanık'),
    claim: B(
      'I saw him as clearly as I see you, Detective. Half past ten, under the street lamp by the pharmacy door. Green coat, grey cap. It was Erik Lunde — I know him from the harbour.',
      'Sizi nasıl görüyorsam onu da öyle gördüm, Komiser. On buçukta, eczane kapısının yanındaki sokak lambasının altındaydı. Yeşil mont, gri kasket. Erik Lunde’ydi; limandan tanırım.',
    ),
  },
  records: [
    { id: 'r1', label: B('Pharmacy, break-in report', 'Eczane, hırsızlık tutanağı'), text: B('Night of Wednesday 4 December, between 22:00 and 23:00. Front door forced.', '4 Aralık Çarşamba gecesi, 22:00 ile 23:00 arası. Ön kapı zorlanmış.') },
    { id: 'r2', label: B('Café Fjell', 'Café Fjell'), text: B('The café closes at 22:00. Lisa usually cashes up until about 23:00.', 'Kafe 22:00’de kapanır. Lisa genelde 23:00’e kadar kasa sayar.') },
    { id: 'r3', label: B('Search of Lunde’s flat', 'Lunde’nin evinde arama'), text: B('Seized: a green parka, size L, and a grey wool cap.', 'El konuldu: yeşil bir parka, L beden, ve gri yün bir kasket.') },
  ],
  answer: 'd3',
  proof: {
    question: B('What does the council notice prove?', 'Belediye duyurusu neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('She cannot have seen him the way she describes: the lamp was off.', 'Onu anlattığı gibi görmüş olamaz: lamba kapalıydı.') },
      { id: 'b', text: B('Erik Lunde is innocent.', 'Erik Lunde masum.') },
      { id: 'c', text: B('The break-in happened on another night.', 'Eczaneye başka bir gece girildi.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'On Wednesday 4 December the cable work was on, and every street lamp on the square was off from 16:00. Fjell describes a man standing in the light of a lamp that was dark. Her identification of Lunde rests on something she could not have seen. Why she named him is the next question; his green coat alone proves nothing.',
    '4 Aralık Çarşamba kablo çalışması sürüyordu; meydandaki bütün sokak lambaları 16:00’dan beri kapalıydı. Fjell sönük bir lambanın ışığında duran bir adam anlatıyor. Lunde’yi tanıması, göremeyeceği bir şeye dayanıyor. Neden onun adını verdiği bir sonraki soru; yeşil mont tek başına hiçbir şey kanıtlamaz.',
  ),
};

export const postmark: ColdCase = {
  id: 'cc-postmark',
  trick: 'time',
  title: B('Found on Monday', 'Pazartesi bulundu'),
  premise: B(
    'At Wednesday’s harbour board meeting, Lena Voss read out an anonymous letter that threatened the board over the sale of the north quay. She says it was waiting in her letterbox when she came home from a week in Lindby.',
    'Çarşamba günkü liman kurulu toplantısında Lena Voss, kuzey rıhtımının satışı yüzünden kurulu tehdit eden imzasız bir mektup okumuş. Lindby’de geçirdiği bir haftadan dönünce mektubu posta kutusunda bulduğunu söylüyor.',
  ),
  document: {
    kind: 'letter',
    title: B('The anonymous letter and its envelope', 'İmzasız mektup ve zarfı'),
    lines: [
      { id: 'd1', text: B('Envelope: plain white, no sender’s address on the back.', 'Zarf: düz beyaz, arkasında gönderen adresi yok.') },
      { id: 'd2', text: B('Addressed by hand, in capitals: L. VOSS, STRANDVEJ 18, HALLSTEDT.', 'Elle, büyük harflerle yazılmış adres: L. VOSS, STRANDVEJ 18, HALLSTEDT.') },
      { id: 'd3', text: B('Stamp: one ordinary letter stamp, €1.20, for post within the country.', 'Pul: yurt içi için tek bir normal mektup pulu, 1,20 €.') },
      { id: 'd4', text: B('Inside, typed on a single sheet: “To the members of the harbour board.”', 'İçinde, tek bir sayfaya daktiloyla: “Liman kurulu üyelerine.”') },
      { id: 'd5', text: B('“You voted to sell the north quay to the hotel people behind the town’s back.”', '“Kuzey rıhtımını kasabadan gizli otelcilere satmaya karar verdiniz.”') },
      { id: 'd6', text: B('“Undo that vote at your next meeting, or the whole town will hear what was paid for it.”', '“Bir sonraki toplantıda bu kararı geri alın, yoksa bunun için kime ne ödendiğini bütün kasaba duyar.”') },
      { id: 'd7', text: B('Postmark across the stamp: HALLSTEDT CENTRAL · 11.03 · 14:20', 'Pulun üstündeki damga: HALLSTEDT MERKEZ · 11.03 · 14:20') },
      { id: 'd8', text: B('Signed at the bottom: “Friends of the North Quay”.', 'Altında imza: “Kuzey Rıhtımı Dostları”.') },
    ],
  },
  suspect: {
    name: 'Lena Voss',
    role: B('member of the harbour board', 'liman kurulu üyesi'),
    claim: B(
      'It was in my letterbox when I got back from Lindby on Monday evening, the ninth, Detective. I opened it standing in the hall and my hands were shaking. I brought it straight to the board on Wednesday.',
      'Dokuzunda, pazartesi akşamı Lindby’den döndüğümde posta kutumdaydı, Komiser. Daha antrede ayakta açtım, ellerim titriyordu. Çarşamba günü doğruca kurula getirdim.',
    ),
  },
  records: [
    { id: 'r1', label: B('Her train ticket', 'Tren bileti'), text: B('Lindby → Hallstedt, Monday 9 March, arrived 18:40.', 'Lindby → Hallstedt, 9 Mart Pazartesi, varış 18:40.') },
    { id: 'r2', label: B('Board minutes', 'Kurul tutanağı'), text: B('Wednesday 11 March, 19:00. L. Voss reads out a letter she says she found on her return.', '11 Mart Çarşamba, 19:00. L. Voss dönüşünde bulduğunu söylediği bir mektubu okur.') },
    { id: 'r3', label: B('Neighbour, Strandvej 20', 'Komşu, Strandvej 20'), text: B('I emptied Lena’s letterbox for her on Thursday and on Saturday while she was away. Bills, mostly.', 'Lena yokken perşembe ve cumartesi posta kutusunu ben boşalttım. Çoğu faturaydı.') },
    { id: 'r4', label: B('Typewriter', 'Daktilo'), text: B('The board office has an old typewriter; members borrow the key from the secretary.', 'Kurul bürosunda eski bir daktilo var; üyeler anahtarı sekreterden alıyor.') },
  ],
  answer: 'd7',
  proof: {
    question: B('What does the postmark prove?', 'Posta damgası neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('Voss cannot have found this envelope on Monday.', 'Voss bu zarfı pazartesi bulmuş olamaz.') },
      { id: 'b', text: B('Voss wrote the letter herself.', 'Mektubu Voss kendisi yazdı.') },
      { id: 'c', text: B('The post office stamped the wrong date.', 'Postane yanlış tarih bastı.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'The envelope was stamped at the central post office on the 11th of March at 14:20 — Wednesday, the day of the meeting. Voss says she opened it on Monday the 9th. Nobody opens on Monday a letter that is posted on Wednesday afternoon. She did not find it the way she says; whether she wrote it is another matter.',
    'Zarf 11 Mart saat 14:20’de merkez postanede damgalanmış: çarşamba, toplantı günü. Voss ise 9’unda, pazartesi açtığını söylüyor. Çarşamba öğleden sonra postaya verilen bir mektubu kimse pazartesi açamaz. Mektubu anlattığı gibi bulmamış; onu kendisinin yazıp yazmadığı ayrı bir mesele.',
  ),
};

export const ice: ColdCase = {
  id: 'cc-black-ice',
  trick: 'temperature',
  title: B('Three hours on the coast road', 'Sahil yolunda üç saat'),
  premise: B(
    'A crate of twelve auction lots left Lindby at seven on Tuesday evening and was due in Hallstedt by eight. It arrived at ten with eleven lots. Driver Pål Rydén says the road was a sheet of ice.',
    'On iki parça müzayede eşyasıyla dolu bir sandık salı akşamı yedide Lindby’den çıkmış, sekizde Hallstedt’te olması gerekiyormuş. Saat onda, on bir parçayla gelmiş. Şoför Pål Rydén yolun buz pisti olduğunu söylüyor.',
  ),
  document: {
    kind: 'ticket',
    title: B('Rydén Transport — delivery sheet', 'Rydén Nakliyat — teslim fişi'),
    lines: [
      { id: 'd1', text: B('RYDÉN TRANSPORT · Delivery sheet · Tuesday 18 February', 'RYDÉN NAKLİYAT · Teslim fişi · 18 Şubat Salı') },
      { id: 'd2', text: B('Collected: Lindby auction rooms, one sealed crate, 12 lots, at 19:00.', 'Teslim alındı: Lindby müzayede salonu, mühürlü bir sandık, 12 parça, saat 19:00.') },
      { id: 'd3', text: B('Due: Hallstedt auction house, Ostkai, by 20:00.', 'Teslim yeri: Hallstedt müzayede evi, Ostkai, en geç 20:00.') },
      { id: 'd4', text: B('Delivered: 22:00. Seal intact? Box ticked: yes.', 'Teslim edildi: 22:00. Mühür sağlam mı? Kutucuk işaretli: evet.') },
      { id: 'd5', text: B('Lots on arrival: 11.', 'Varışta parça sayısı: 11.') },
      { id: 'd6', text: B('Driver’s remark: black ice the whole way, drove at 30, no stops.', 'Şoförün notu: yol boyunca gizli buz, saatte 30 ile gidildi, mola verilmedi.') },
      { id: 'd7', text: B('Received by: A. Holt, night porter. Signature below.', 'Teslim alan: A. Holt, gece kapıcısı. İmza aşağıda.') },
      { id: 'd8', text: B('Vehicle: van HSD 7031. Goods insured up to €20,000 while in our care.', 'Araç: HSD 7031 plakalı kamyonet. Eşya, bizde kaldığı sürece 20.000 €’ya kadar sigortalı.') },
      { id: 'd9', text: B('Route agreed with the sender: the coast road through Kroken, about one hour in normal traffic.', 'Gönderenle kararlaştırılan güzergâh: Kroken üzerinden sahil yolu, normal trafikte bir saat kadar.') },
      { id: 'd10', text: B('Fuel: tank filled in Lindby before collection. Any other stop to be written on the back of this sheet.', 'Yakıt: depo yükleme öncesi Lindby’de dolduruldu. Başka her mola bu fişin arkasına yazılmalı.') },
    ],
  },
  suspect: {
    name: 'Pål Rydén',
    role: B('owner and driver, Rydén Transport', 'sahibi ve şoförü, Rydén Nakliyat'),
    claim: B(
      'The coast road was black ice from Lindby to Kroken, Detective. I’ve never seen it worse. I crawled along at thirty and nearly went into the ditch twice. That’s why it took three hours instead of one.',
      'Sahil yolu Lindby’den Kroken’e kadar gizli buzdu, Komiser. Böylesini görmedim. Saatte otuzla süründüm, iki kere az kalsın hendeğe giriyordum. Bir saatlik yol o yüzden üç saat sürdü.',
    ),
  },
  records: [
    { id: 'r1', label: B('Road maintenance, sensor log', 'Yol bakım birimi, sensör kaydı'), text: B('Coast road, Lindby–Kroken–Hallstedt, 18 February 19:00–24:00: surface dry, +4 to +6 °C. No ice warning issued, no gritting needed.', 'Sahil yolu, Lindby–Kroken–Hallstedt, 18 Şubat 19:00–24:00: yol yüzeyi kuru, +4 ile +6 °C arası. Buzlanma uyarısı verilmedi, tuzlamaya gerek görülmedi.') },
    { id: 'r2', label: B('Lindby auction rooms', 'Lindby müzayede salonu'), text: B('Crate packed, twelve lots counted and sealed at 18:55, in front of the driver.', 'Sandık paketlendi; on iki parça 18:55’te şoförün gözü önünde sayılıp mühürlendi.') },
    { id: 'r3', label: B('A. Holt, night porter', 'A. Holt, gece kapıcısı'), text: B('The seal looked fine to me. I only counted the lots in the morning.', 'Mühür bana sağlam göründü. Parçaları ancak sabah saydım.') },
    { id: 'r4', label: B('Weather, Hallstedt', 'Hava durumu, Hallstedt'), text: B('Tuesday evening: overcast, a little drizzle, light wind.', 'Salı akşamı: kapalı, hafif çisenti, hafif rüzgâr.') },
  ],
  answer: 'r1',
  proof: {
    question: B('What does the sensor log prove?', 'Sensör kaydı neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('Ice did not slow him down: two of the three hours are unexplained.', 'Onu buz yavaşlatmadı: üç saatin ikisi açıklanamıyor.') },
      { id: 'b', text: B('Rydén took the missing lot.', 'Eksik parçayı Rydén aldı.') },
      { id: 'c', text: B('The auction rooms packed only eleven lots.', 'Müzayede salonu sandığa yalnızca on bir parça koydu.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'The road sensors read a dry surface at four to six degrees above freezing all evening, and no ice warning went out. There was no black ice to crawl through. The trip that should take an hour took three, and Rydén’s reason for it is invented — the missing hours are where the twelfth lot went missing.',
    'Yol sensörleri bütün akşam kuru zemin ve sıfırın dört ila altı derece üstü ölçmüş, buzlanma uyarısı da verilmemiş. Sürünerek geçilecek bir buz yokmuş. Bir saatlik yol üç saat sürmüş ve Rydén’in gerekçesi uydurma. Kayıp saatler, on ikinci parçanın da kaybolduğu saatler.',
  ),
};
