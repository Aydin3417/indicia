// SERVER-ONLY. Cold cases #31–#45. See batch1.ts for the rules.
import { B, type ColdCase } from '../types.ts';

export const coinsOnly: ColdCase = {
  id: 'cc-coins-only',
  trick: 'currency',
  title: B('Paid by card', 'Kartla ödedim'),
  premise: B(
    'At five past two on Friday a woman’s handbag was snatched on Market Square. The thief ran down the steps towards Ostkai. Torben Kvist, who was seen near the car park, says that at that moment he was at the parking machine, paying by card.',
    'Cuma günü ikiyi beş geçe Market Meydanı’nda bir kadının çantası kapılmış. Hırsız merdivenlerden Ostkai’ye doğru koşmuş. Otoparkın yakınında görülen Torben Kvist, o sırada park makinesinin başında kartla ödeme yaptığını söylüyor.',
  ),
  document: {
    kind: 'notice',
    title: B('Ostkai car park — board by the machine', 'Ostkai otoparkı — makinenin yanındaki pano'),
    lines: [
      { id: 'd1', text: B('OSTKAI CAR PARK · Pay and display · Hallstedt council', 'OSTKAI OTOPARKI · Öde ve camına koy · Hallstedt belediyesi') },
      { id: 'd2', text: B('Charges Monday to Saturday, 08:00–18:00: €1.20 an hour, 4 hours at most.', 'Ücretli: pazartesi–cumartesi 08:00–18:00, saati 1,20 €, en çok 4 saat.') },
      { id: 'd3', text: B('Sundays and public holidays free.', 'Pazar ve resmî tatillerde ücretsiz.') },
      { id: 'd4', text: B('Card reader out of order since 2 March. Coins only until further notice; no change given.', 'Kart okuyucu 2 Mart’tan beri arızalı. Yeni bir duyuruya kadar yalnızca bozuk para; para üstü verilmez.') },
      { id: 'd5', text: B('Tickets must be shown face up on the dashboard.', 'Bilet, yazılı yüzü yukarıda olacak şekilde ön camın altına konmalı.') },
      { id: 'd6', text: B('No ticket: €40 fine, halved if paid within 7 days.', 'Biletsiz araca 40 € ceza; 7 gün içinde ödenirse yarısı.') },
      { id: 'd7', text: B('Steps to Market Square at the north end, 300 m from this machine.', 'Market Meydanı’na çıkan merdiven kuzey uçta, bu makineden 300 m uzakta.') },
      { id: 'd8', text: B('The machine is emptied on Mondays and Thursdays. Questions about fines go to the town hall.', 'Makine pazartesi ve perşembe günleri boşaltılır. Cezalarla ilgili sorular belediyeye.') },
    ],
  },
  suspect: {
    name: 'Torben Kvist',
    role: B('driver, seen near the car park', 'sürücü, otoparkın yakınında görülmüş'),
    claim: B(
      'At two o’clock I was at the Ostkai machine, Detective, paying with my bank card — the thing took ages to read it. Then I walked back to the car. I never went up to the square.',
      'Saat ikide Ostkai’deki makinenin başındaydım, Komiser, banka kartımla ödüyordum; makine kartı okuyana kadar yaş geçti. Sonra arabaya döndüm. Meydana hiç çıkmadım.',
    ),
  },
  records: [
    { id: 'r1', label: B('Parking warden', 'Park görevlisi'), text: B('Friday 6 March, 14:30: car HX-4412 (T. Kvist) shows a valid ticket, 13:58 to 16:00.', '6 Mart Cuma, 14:30: HX-4412 plakalı araçta (T. Kvist) geçerli bilet var, 13:58’den 16:00’ya.') },
    { id: 'r2', label: B('The woman robbed', 'Çantası çalınan kadın'), text: B('A man in a green cap pulled the bag off my shoulder and ran for the steps.', 'Yeşil kasketli bir adam çantayı omzumdan çekip merdivenlere koştu.') },
    { id: 'r3', label: B('Café on Market Square', 'Market Meydanı’ndaki kafe'), text: B('I saw the bag go at about five past two. He ran down the steps towards the car park.', 'Çantanın gittiğini ikiyi beş geçe gibi gördüm. Adam merdivenlerden otoparka doğru koştu.') },
  ],
  answer: 'd4',
  proof: {
    question: B('What does the board prove?', 'Pano neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('Nobody paid by card at that machine: Kvist’s two o’clock is invented.', 'O makinede kimse kartla ödeyemezdi: Kvist’in saat ikisi uydurma.') },
      { id: 'b', text: B('Kvist parked without a ticket.', 'Kvist biletsiz park etti.') },
      { id: 'c', text: B('The thief was the man in the green cap.', 'Hırsız yeşil kasketli adamdı.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'The card reader had been out of order since 2 March: coins only. Nobody stood at that machine waiting for it to read a card. Kvist’s ticket was bought at 13:58, with coins, before the theft — and his account of where he was at two o’clock is made up.',
    'Kart okuyucu 2 Mart’tan beri arızalıydı: yalnızca bozuk para. O makinenin başında kartının okunmasını bekleyen olamaz. Kvist’in bileti hırsızlıktan önce, 13:58’de, bozuk parayla alınmış. Saat iki için kendine verdiği yer uydurma.',
  ),
};

export const drainedPool: ColdCase = {
  id: 'cc-drained-pool',
  trick: 'closed',
  title: B('Lengths on Tuesday', 'Salı akşamı kulaç'),
  premise: B(
    'On Tuesday evening, between six and seven, someone forced the offering box in the harbour chapel and took about €200. Verger Folke Aronsen has a key to the chapel. He says he was swimming lengths at the public baths at the time.',
    'Salı akşamı altıyla yedi arasında biri liman şapelindeki bağış kutusunu zorlayıp 200 € kadar almış. Şapelin anahtarı zangoç Folke Aronsen’de de var. O saatte halk havuzunda kulaç attığını söylüyor.',
  ),
  document: {
    kind: 'notice',
    title: B('Hallstedt public baths — opening times', 'Hallstedt halk havuzu — çalışma saatleri'),
    lines: [
      { id: 'd1', text: B('HALLSTEDT PUBLIC BATHS · Ostkai · Opening times, autumn', 'HALLSTEDT HALK HAVUZU · Ostkai · Sonbahar çalışma saatleri') },
      { id: 'd2', text: B('Monday to Friday 06:30–08:30 and 16:00–21:00. Saturday 09:00–17:00. Sunday closed.', 'Pazartesi–cuma 06:30–08:30 ve 16:00–21:00. Cumartesi 09:00–17:00. Pazar kapalı.') },
      { id: 'd3', text: B('Week 45 (3–9 November): main pool closed and drained for retiling. Sauna and gym open as usual.', '45. hafta (3–9 Kasım): ana havuz fayans yenileme nedeniyle kapalı, suyu boşaltıldı. Sauna ve spor salonu her zamanki gibi açık.') },
      { id: 'd4', text: B('Lane swimming on Tuesdays and Thursdays, 18:00–19:30.', 'Kulvar yüzmesi salı ve perşembe 18:00–19:30.') },
      { id: 'd5', text: B('Adult swim €5.50; ten-swim card €45. Lockers take a €1 coin.', 'Yetişkin girişi 5,50 €; on girişlik kart 45 €. Dolaplar 1 €’luk bozuk parayla çalışır.') },
      { id: 'd6', text: B('Children’s swimming lessons on Saturday mornings; book at the desk.', 'Çocuklara yüzme dersi cumartesi sabahları; kayıt danışmada.') },
      { id: 'd7', text: B('Lost property kept at the desk for 30 days.', 'Kayıp eşyalar danışmada 30 gün saklanır.') },
      { id: 'd8', text: B('Gym members may use the showers and lockers at any time. Towels for hire at the desk, €2.', 'Spor salonu üyeleri duşları ve dolapları her zaman kullanabilir. Danışmada havlu kiralanır, 2 €.') },
    ],
  },
  suspect: {
    name: 'Folke Aronsen',
    role: B('verger, harbour chapel', 'zangoç, liman şapeli'),
    claim: B(
      'On Tuesday evening I was swimming my lengths at the baths, Detective, six till seven, same as every week. The chapel was locked when I left it at half past five.',
      'Salı akşamı havuzda kulaç atıyordum, Komiser, altıdan yediye, her hafta olduğu gibi. Beş buçukta çıktığımda şapel kilitliydi.',
    ),
  },
  records: [
    { id: 'r1', label: B('Baths, desk log', 'Havuz, danışma kaydı'), text: B('Tuesday 4 November: ten-swim card no. 118 (F. Aronsen) stamped at 17:58.', '4 Kasım Salı: 118 numaralı on girişlik kart (F. Aronsen) 17:58’de damgalandı.') },
    { id: 'r2', label: B('Chapel warden', 'Şapel görevlisi'), text: B('Box found forced at 19:30. About €200 gone, by the weekly count.', 'Kutu 19:30’da zorlanmış bulundu. Haftalık sayıma göre 200 € kadar eksik.') },
    { id: 'r3', label: B('Chapel organist', 'Şapelin orgcusu'), text: B('Folke and I are the only ones with keys. I was in Lindby all day.', 'Anahtar yalnızca bende ve Folke’de var. Ben bütün gün Lindby’deydim.') },
  ],
  answer: 'd3',
  proof: {
    question: B('What does the baths’ notice prove?', 'Havuzun duyurusu neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('Aronsen swam no lengths that Tuesday: his hour is unaccounted for.', 'Aronsen o salı kulaç atmadı: o bir saatin hesabı yok.') },
      { id: 'b', text: B('Aronsen was never at the baths.', 'Aronsen havuza hiç gitmedi.') },
      { id: 'c', text: B('The organist took the money.', 'Parayı orgcu aldı.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'Tuesday 4 November fell in week 45, when the main pool was closed and drained for retiling. Aronsen’s card was stamped at the desk at 17:58, so he did go in — but nobody swam lengths in an empty pool. Where he spent the hour between six and seven, he has not said.',
    '4 Kasım Salı 45. haftaya denk geliyor; o hafta ana havuz fayans için kapalı, suyu da boşaltılmıştı. Aronsen’in kartı 17:58’de danışmada damgalanmış, yani içeri girmiş. Ama boş havuzda kimse kulaç atamaz. Altıyla yedi arasındaki o bir saati nerede geçirdiğini söylemedi.',
  ),
};

export const postponedMatch: ColdCase = {
  id: 'cc-postponed-match',
  trick: 'sound',
  title: B('The winner in the last minute', 'Son dakika golü'),
  premise: B(
    'On Wednesday evening a cyclist was knocked down on the coast road; the driver did not stop. She has a broken collarbone and will mend. Stig Borg’s car has a fresh dent in the bumper. He says he spent the evening at home with the radio on.',
    'Çarşamba akşamı sahil yolunda bir bisikletliye araba çarpmış; sürücü durmamış. Kadının köprücük kemiği kırık, iyileşecek. Stig Borg’un arabasının tamponunda yeni bir göçük var. Borg akşamı evde radyo dinleyerek geçirdiğini söylüyor.',
  ),
  document: {
    kind: 'timetable',
    title: B('Radio Nord — evening listings', 'Radyo Nord — akşam yayın akışı'),
    lines: [
      { id: 'd1', text: B('RADIO NORD · Wednesday 22 October · evening listings', 'RADYO NORD · 22 Ekim Çarşamba · akşam yayın akışı') },
      { id: 'd2', text: B('18:00 News and the shipping forecast.', '18:00 Haberler ve denizcilik bülteni.') },
      { id: 'd3', text: B('18:30 Harbour Voices: the fish auction, past and present.', '18:30 Liman Sesleri: balık mezadının dünü ve bugünü.') },
      { id: 'd4', text: B('18:55 Weather for the coast and the islands.', '18:55 Kıyı ve adalar için hava durumu.') },
      { id: 'd5', text: B('19:00 Football: Hallstedt v Lindby is postponed, the pitch is waterlogged. Music until 21:00 instead, no commentary.', '19:00 Futbol: Hallstedt–Lindby maçı, saha su altında kaldığı için ertelendi. Onun yerine 21:00’e kadar müzik; anlatım yok.') },
      { id: 'd6', text: B('21:00 News. 21:15 Late jazz from Bio Nord’s café.', '21:00 Haberler. 21:15 Bio Nord kafesinden gece cazı.') },
      { id: 'd7', text: B('Saturday 25 October, 15:00: Hallstedt v Lindby, live, with full commentary.', '25 Ekim Cumartesi, 15:00: Hallstedt–Lindby, canlı ve tam anlatımlı.') },
      { id: 'd8', text: B('Radio Nord broadcasts on 98.4 FM along the whole coast, from Lindby out to the islands.', 'Radyo Nord, Lindby’den adalara kadar bütün kıyı boyunca 98,4 FM’de yayında.') },
    ],
  },
  suspect: {
    name: 'Stig Borg',
    role: B('car owner, Kroken Road', 'araç sahibi, Kroken Yolu'),
    claim: B(
      'I was home all evening with the radio on, Detective — Hallstedt against Lindby. I remember the winner in the last minute, about twenty to nine; I nearly fell off my chair. The dent’s from a post in the supermarket car park, weeks ago.',
      'Bütün akşam evdeydim, Komiser, radyo açıktı: Hallstedt–Lindby. Son dakika golünü hatırlıyorum, dokuza yirmi kala gibiydi; az kalsın sandalyeden düşüyordum. Göçük haftalar önce süpermarketin otoparkındaki direkten.',
    ),
  },
  records: [
    { id: 'r1', label: B('The cyclist', 'Bisikletli'), text: B('A dark estate car came up fast behind me just after half past seven. It didn’t even slow down.', 'Yedi buçuğu biraz geçe koyu renk bir station wagon arkamdan hızla geldi. Yavaşlamadı bile.') },
    { id: 'r2', label: B('Garage, Ostkai', 'Tamirhane, Ostkai'), text: B('Stig Borg booked his car in for a bumper repair on Thursday morning. Urgent, he said.', 'Stig Borg perşembe sabahı arabasını tampon tamiri için yazdırdı. Acil, dedi.') },
    { id: 'r3', label: B('Neighbour', 'Komşu'), text: B('Stig lives alone and has that radio on all day. You can hear it through the wall.', 'Stig yalnız yaşar, o radyo bütün gün açıktır. Duvardan duyulur.') },
  ],
  answer: 'd5',
  proof: {
    question: B('What does the listing prove?', 'Yayın akışı neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('There was no match on the radio: his evening at home is a story.', 'Radyoda maç yoktu: evde geçirdiği akşam uydurma.') },
      { id: 'b', text: B('Borg listened to a different station.', 'Borg başka bir istasyon dinledi.') },
      { id: 'c', text: B('Borg was driving the car that hit her.', 'Kadına çarpan arabayı Borg kullanıyordu.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'The match was postponed: Radio Nord played music from seven to nine, with no commentary. There was no last-minute winner to hear at twenty to nine. Borg’s evening by the radio is built on a game that was not played that night — it was played on Saturday, after he told his story.',
    'Maç ertelenmişti: Radyo Nord yediden dokuza anlatımsız müzik çaldı. Dokuza yirmi kala duyulacak bir son dakika golü yoktu. Borg’un radyo başındaki akşamı o akşam oynanmamış bir maçın üstüne kurulu. Maç cumartesi oynandı, yani o bu hikâyeyi anlattıktan sonra.',
  ),
};

export const redSticker: ColdCase = {
  id: 'cc-red-sticker',
  trick: 'time',
  title: B('The parcel on the step', 'Basamaktaki paket'),
  premise: B(
    'A new camera, delivered to Arne Toft’s front door on Kroken Road, was gone when he came home. His neighbour, Emma Strid, says it was still on his step when she left for work, so whoever took it came later in the day.',
    'Kroken Yolu’nda Arne Toft’un kapısına bırakılan yeni fotoğraf makinesi, Toft eve döndüğünde yerinde yokmuş. Komşusu Emma Strid, işe çıkarken paketin hâlâ basamakta durduğunu, yani alanın günün ilerleyen saatinde geldiğini söylüyor.',
  ),
  document: {
    kind: 'log',
    title: B('Nordpost parcels — tracking record', 'Nordpost kargo — takip kaydı'),
    lines: [
      { id: 'd1', text: B('NORDPOST PARCELS · Tracking 7741 0092 · to A. Toft, Kroken Road 12', 'NORDPOST KARGO · Takip 7741 0092 · alıcı A. Toft, Kroken Yolu 12') },
      { id: 'd2', text: B('Monday 17 November, 06:05 — sorted at the Lindby depot.', '17 Kasım Pazartesi, 06:05 — Lindby deposunda ayrıştırıldı.') },
      { id: 'd3', text: B('07:30 — loaded onto van 14, driver S. Berg.', '07:30 — 14 numaralı araca yüklendi, şoför S. Berg.') },
      { id: 'd4', text: B('09:42 — delivered, left at the front door as the customer asked. Photo taken.', '09:42 — teslim edildi, müşterinin isteği üzerine kapının önüne bırakıldı. Fotoğraf çekildi.') },
      { id: 'd5', text: B('Parcel: 2.4 kg, red FRAGILE sticker on two sides.', 'Paket: 2,4 kg, iki yüzünde kırmızı KIRILACAK etiketi.') },
      { id: 'd6', text: B('Insured value €1,150. No signature needed.', 'Sigortalı değer 1.150 €. İmza gerekmiyor.') },
      { id: 'd7', text: B('18:20 — customer reports the parcel missing.', '18:20 — müşteri paketin kayıp olduğunu bildirdi.') },
      { id: 'd8', text: B('A parcel left at the door is the customer’s responsibility once the delivery photo has been taken.', 'Kapıya bırakılan paket, teslim fotoğrafı çekildikten sonra müşterinin sorumluluğundadır.') },
    ],
  },
  suspect: {
    name: 'Emma Strid',
    role: B('neighbour, Kroken Road 14', 'komşu, Kroken Yolu 14'),
    claim: B(
      'I saw it on his step when I left for work, Detective — quarter past eight, big red sticker, I nearly tripped over it. So it went after that. Anyone could have walked by during the day.',
      'İşe çıkarken basamağında gördüm, Komiser; sekizi çeyrek geçiyordu, kocaman kırmızı etiketli, az kalsın takılıp düşüyordum. Demek ki ondan sonra gitti. Gün içinde yoldan geçen herkes alabilirdi.',
    ),
  },
  records: [
    { id: 'r1', label: B('Sanna Berg, driver', 'Sanna Berg, şoför'), text: B('I put it by his door with the sticker facing out. The road was empty.', 'Kapısının yanına koydum, etiketi dışa bakıyordu. Yol bomboştu.') },
    { id: 'r2', label: B('Arne Toft', 'Arne Toft'), text: B('Emma’s asked about that camera since I told her I’d ordered it. She knew it was coming Monday.', 'Sipariş ettiğimi söylediğimden beri Emma o makineyi soruyor. Pazartesi geleceğini biliyordu.') },
    { id: 'r3', label: B('School crossing warden', 'Okul geçidi görevlisi'), text: B('A woman in a blue coat came out of the Tofts’ gate at about ten. I didn’t see her face.', 'Saat ona doğru Toft’ların bahçe kapısından mavi paltolu bir kadın çıktı. Yüzünü görmedim.') },
  ],
  answer: 'd4',
  proof: {
    question: B('What does the tracking record prove?', 'Takip kaydı neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('Strid could not have seen the parcel at 08:15: it was not there yet.', 'Strid paketi 08:15’te göremezdi: paket henüz orada değildi.') },
      { id: 'b', text: B('The driver kept the parcel.', 'Paketi şoför aldı.') },
      { id: 'c', text: B('Toft hid the parcel himself.', 'Paketi Toft kendisi sakladı.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'The parcel was left at the door at 09:42. At quarter past eight it was still on a van. Strid describes a parcel she could not have seen when she says she saw it — red sticker and all — to push the theft later into the day. She knew what it looked like, and she knew it was coming.',
    'Paket kapıya 09:42’de bırakılmış. Sekizi çeyrek geçe hâlâ araçtaydı. Strid, gördüğünü söylediği saatte göremeyeceği bir paketi kırmızı etiketine kadar anlatıyor; hırsızlığı günün ilerleyen saatlerine itmek için. Paketin neye benzediğini biliyordu, geleceğini de biliyordu.',
  ),
};

export const highRoof: ColdCase = {
  id: 'cc-high-roof',
  trick: 'capacity',
  title: B('Parked underground', 'Yeraltı otoparkı'),
  premise: B(
    'On Saturday night twenty sacks of builder’s rubble and an old bathtub were dumped in the car park of the Måsnes reserve. Builder Johan Tveit had taken out a bathroom that day. He says his van spent the night under Harbour Square.',
    'Cumartesi gecesi Måsnes korusunun otoparkına yirmi çuval moloz ve eski bir küvet dökülmüş. İnşaatçı Johan Tveit o gün bir banyo söküyordu. Minibüsünün geceyi Liman Meydanı’nın altında geçirdiğini söylüyor.',
  ),
  document: {
    kind: 'notice',
    title: B('Harbour Square car park — rules at the entrance', 'Liman Meydanı otoparkı — giriş kuralları'),
    lines: [
      { id: 'd1', text: B('HARBOUR SQUARE CAR PARK · Underground · 220 spaces · open 24 hours', 'LİMAN MEYDANI OTOPARKI · Yeraltı · 220 araçlık · 24 saat açık') },
      { id: 'd2', text: B('Maximum vehicle height 2.10 m. A height bar hangs before the barrier; taller vehicles cannot enter.', 'Azami araç yüksekliği 2,10 m. Bariyerden önce yükseklik çubuğu asılı; daha yüksek araçlar giremez.') },
      { id: 'd3', text: B('Take a ticket at the barrier. €2 an hour, €12 for 24 hours.', 'Bileti bariyerden alın. Saati 2 €, 24 saat 12 €.') },
      { id: 'd4', text: B('Pay at the machine by the lifts before you return to your vehicle.', 'Aracınıza dönmeden önce asansörlerin yanındaki makinede ödeyin.') },
      { id: 'd5', text: B('No trailers. Vehicles over 3,500 kg not allowed.', 'Römork giremez. 3.500 kg üstü araçlar alınmaz.') },
      { id: 'd6', text: B('Lost tickets are charged at the 24-hour rate.', 'Kayıp bilet 24 saatlik ücretten hesaplanır.') },
      { id: 'd7', text: B('Lifts to Harbour Square and Strandvej. Toilets on level 1.', 'Asansörler Liman Meydanı’na ve Strandvej’e çıkar. Tuvaletler 1. katta.') },
    ],
  },
  suspect: {
    name: 'Johan Tveit',
    role: B('builder, Kroken', 'inşaatçı, Kroken'),
    claim: B(
      'Saturday night the van was under Harbour Square, Detective, bottom level. It’s the high-roof one — two and a half metres, I can stand up inside it — so I keep it somewhere dry. I’ve got the ticket.',
      'Cumartesi gecesi minibüs Liman Meydanı’nın altındaydı, Komiser, en alt katta. Yüksek tavanlı olanı; iki buçuk metre, içinde ayakta durabiliyorum. O yüzden kuru bir yerde tutarım. Bileti de bende.',
    ),
  },
  records: [
    { id: 'r1', label: B('Ticket from Tveit’s wallet', 'Tveit’in cüzdanından çıkan bilet'), text: B('Harbour Square car park, ticket 55120: in Saturday 19:02, paid Sunday 08:40, €12.', 'Liman Meydanı otoparkı, bilet 55120: giriş cumartesi 19:02, ödeme pazar 08:40, 12 €.') },
    { id: 'r2', label: B('Reserve warden', 'Koru bekçisi'), text: B('Sunday 07:00: twenty sacks and a bathtub by the gate. Tyre marks of a heavy van.', 'Pazar 07:00: kapının yanında yirmi çuval ve bir küvet. Ağır bir minibüsün lastik izleri.') },
    { id: 'r3', label: B('Tveit’s client', 'Tveit’in müşterisi'), text: B('Johan took the old bathroom out on Saturday. He said he’d take the rubble to the tip.', 'Johan cumartesi eski banyoyu söktü. Molozu çöplüğe götüreceğini söyledi.') },
  ],
  answer: 'd2',
  proof: {
    question: B('What does the car park board prove?', 'Otopark panosu neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('His van could not have spent the night there: the ticket proves nothing.', 'Minibüsü geceyi orada geçiremezdi: bilet hiçbir şey kanıtlamaz.') },
      { id: 'b', text: B('Tveit parked a different car there.', 'Tveit oraya başka bir araba park etti.') },
      { id: 'c', text: B('The reserve warden saw his van.', 'Koru bekçisi onun minibüsünü gördü.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'The car park takes nothing taller than 2.10 m, and Tveit boasts that his van is two and a half metres high. It never got past the height bar. A ticket shows someone pressed a button at the barrier; it does not put a 2.5-metre van underground while twenty sacks went to Måsnes.',
    'Otopark 2,10 m’den yüksek aracı almıyor; Tveit ise minibüsünün iki buçuk metre olmasıyla övünüyor. Minibüs yükseklik çubuğunu geçemezdi. Bilet, birinin bariyerde düğmeye bastığını gösterir; yirmi çuval Måsnes’e giderken iki buçuk metrelik bir minibüsü yerin altına koymaz.',
  ),
};

export const muralSelfie: ColdCase = {
  id: 'cc-mural-selfie',
  trick: 'photo',
  title: B('At the lighthouse', 'Fenerin önünde'),
  premise: B(
    'On Saturday afternoon, between two and four, the cash box went from the scout hut by Harbour Square. Scout leader Ronja Elv has a key. She says she spent the whole afternoon on Kolholm, and sends a photo of herself at the lighthouse.',
    'Cumartesi öğleden sonra, ikiyle dört arasında, Liman Meydanı’nın yanındaki izci kulübesinden para kutusu kaybolmuş. İzci lideri Ronja Elv’in anahtarı var. Bütün öğleden sonrayı Kolholm’da geçirdiğini söylüyor ve fenerin önünde çekilmiş bir fotoğrafını gönderiyor.',
  ),
  document: {
    kind: 'report',
    title: B('Photo from R. Elv’s phone — file details', 'R. Elv’in telefonundaki fotoğraf — dosya bilgileri'),
    lines: [
      { id: 'd1', text: B('Photo IMG_2231 from R. Elv’s phone. File details printed by Constable O. Viken.', 'R. Elv’in telefonundan IMG_2231 numaralı fotoğraf. Dosya bilgilerini polis memuru O. Viken yazdırdı.') },
      { id: 'd2', text: B('Picture: a woman smiling, sea behind her, a white lighthouse on the left.', 'Görüntü: gülümseyen bir kadın, arkasında deniz, solda beyaz bir fener.') },
      { id: 'd3', text: B('Date taken: Saturday 14 June, 15:22.', 'Çekim tarihi: 14 Haziran Cumartesi, 15:22.') },
      { id: 'd4', text: B('Camera: rear lens. No filter. Not edited.', 'Kamera: arka lens. Filtre yok. Düzenlenmemiş.') },
      { id: 'd5', text: B('Place saved by the phone with the picture: Harbour Square, Hallstedt, 30 m from the scout hut.', 'Telefonun fotoğrafla kaydettiği yer: Liman Meydanı, Hallstedt; izci kulübesine 30 m.') },
      { id: 'd6', text: B('The phone saves the place with every photo; the setting has not been changed this year.', 'Telefon her fotoğrafla yeri de kaydediyor; bu ayar bu yıl hiç değiştirilmemiş.') },
      { id: 'd7', text: B('Sent to us by email on Monday, at our request. File size 3.1 MB.', 'İsteğimiz üzerine pazartesi e-postayla gönderildi. Dosya boyutu 3,1 MB.') },
    ],
  },
  suspect: {
    name: 'Ronja Elv',
    role: B('scout leader', 'izci lideri'),
    claim: B(
      'I was on Kolholm the whole afternoon, Detective. That photo’s me at the lighthouse at twenty past three — you can see the sea behind me. I didn’t come back to town till the evening.',
      'Bütün öğleden sonra Kolholm’daydım, Komiser. O fotoğrafta üçü yirmi geçe fenerin önündeyim; arkamda denizi görüyorsunuz. Şehre ancak akşam döndüm.',
    ),
  },
  records: [
    { id: 'r1', label: B('Harbour café', 'Liman kafesi'), text: B('People take pictures in front of our wall all day. It’s a big painting of the sea.', 'Duvarımızın önünde bütün gün fotoğraf çekiliyor. Kocaman bir deniz resmi var.') },
    { id: 'r2', label: B('Scout treasurer', 'İzcilerin saymanı'), text: B('The cash box held €340. It was there at two and gone at four.', 'Kutuda 340 € vardı. İkide yerindeydi, dörtte yoktu.') },
    { id: 'r3', label: B('Scout group', 'İzci grubu'), text: B('Four leaders have keys to the hut. Ronja is one of them.', 'Kulübenin anahtarı dört liderde var. Ronja da onlardan biri.') },
  ],
  answer: 'd5',
  proof: {
    question: B('What do the file details prove?', 'Dosya bilgileri neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('At 15:22 she was on Harbour Square, beside the hut, not on Kolholm.', '15:22’de Kolholm’da değil, Liman Meydanı’nda, kulübenin yanındaydı.') },
      { id: 'b', text: B('Someone else took the photo with her phone.', 'Fotoğrafı onun telefonuyla başkası çekti.') },
      { id: 'c', text: B('The photo was edited.', 'Fotoğraf düzenlenmiş.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'Her own phone saved where the picture was taken: Harbour Square, 30 metres from the scout hut, at 15:22 — inside the two hours in which the cash box vanished. The “lighthouse” and the sea behind her are the painting on the harbour café’s wall. She was in town all along.',
    'Kendi telefonu fotoğrafın nerede çekildiğini kaydetmiş: Liman Meydanı, izci kulübesine 30 metre, saat 15:22; para kutusunun kaybolduğu iki saatin içinde. Arkasındaki “fener” ve deniz, liman kafesinin duvarındaki resim. Başından beri şehirdeymiş.',
  ),
};

export const halsted: ColdCase = {
  id: 'cc-halsted',
  trick: 'language',
  title: B('The letter in capitals', 'Büyük harfli mektup'),
  premise: B(
    'The new owner of the harbour café has had an unsigned letter pushed through her door, threatening her if she does not close by Easter. Vera Grytten ran the old kiosk on that corner for twenty years until the council gave the lease to the café.',
    'Liman kafesinin yeni sahibinin kapısının altından, paskalyaya kadar kapatmazsa onu tehdit eden imzasız bir mektup atılmış. Vera Grytten, belediye kirayı kafeye verene kadar o köşedeki eski büfeyi yirmi yıl işletmişti.',
  ),
  document: {
    kind: 'letter',
    title: B('The unsigned letter', 'İmzasız mektup'),
    lines: [
      { id: 'd1', text: B('To the woman who runs the harbour café. Pushed through the door on Tuesday 17 February, no stamp.', 'Liman kafesini işleten kadına. 17 Şubat Salı günü kapının altından atıldı, pul yok.') },
      { id: 'd2', text: B('EVERYONE IN HALSTED KNOWS WHAT YOU PUT IN YOUR FISH SOUP.', 'HALSTED’DE HERKES BALIK ÇORBANA NE KATTIĞINI BİLİYOR.') },
      { id: 'd3', text: B('YOU TOOK A CORNER THAT WAS OURS LONG BEFORE YOU CAME.', 'SEN GELMEDEN ÇOK ÖNCE BİZİM OLAN BİR KÖŞEYİ ALDIN.') },
      { id: 'd4', text: B('THE COUNCIL WILL HEAR ABOUT IT, AND SO WILL THE PAPER.', 'BELEDİYE DE DUYACAK, GAZETE DE.') },
      { id: 'd5', text: B('CLOSE BY EASTER OR THE WHOLE OF HALSTED WILL KNOW YOUR NAME.', 'PASKALYAYA KADAR KAPAT, YOKSA BÜTÜN HALSTED ADINI ÖĞRENİR.') },
      { id: 'd6', text: B('No name. Blue capitals on squared paper torn from a pad. Folded in four.', 'İsim yok. Bir bloknottan koparılmış kareli kâğıda mavi büyük harfler. Dörde katlanmış.') },
      { id: 'd7', text: B('A second letter like it arrived on 24 February; the same paper and the same pen.', '24 Şubat’ta aynısından ikinci bir mektup geldi; aynı kâğıt, aynı kalem.') },
    ],
  },
  suspect: {
    name: 'Vera Grytten',
    role: B('ran the corner kiosk for twenty years', 'köşedeki büfeyi yirmi yıl işletti'),
    claim: B(
      'I don’t write letters, Detective. Not to her, not to the council, not to anybody — never have. I said my piece to her face in January, and that was the end of it.',
      'Ben mektup yazmam, Komiser. Ne ona, ne belediyeye, ne başka birine; hiç yazmadım. Ocakta söyleyeceğimi yüzüne söyledim, orada bitti.',
    ),
  },
  records: [
    { id: 'r1', label: B('Café owner', 'Kafe sahibi'), text: B('Vera had the kiosk on this corner for twenty years. The council gave me the lease in January.', 'Vera bu köşedeki büfeyi yirmi yıl işletti. Belediye kirayı ocakta bana verdi.') },
    { id: 'r2', label: B('Council post book', 'Belediye gelen evrak defteri'), text: B('Received 3 February: a handwritten complaint about gulls on the fish hall roof, signed V. Grytten. Spells the town “Halsted” throughout.', '3 Şubat’ta geldi: balık halinin çatısındaki martılar hakkında el yazısı bir şikâyet, imza V. Grytten. Kentin adını baştan sona “Halsted” diye yazıyor.') },
    { id: 'r3', label: B('Newsagent, Strandvej', 'Gazete bayii, Strandvej'), text: B('Squared pads like that? We sell a dozen a week. So does the kiosk at the bus station.', 'Öyle kareli bloknot mu? Haftada bir düzine satarız. Otogardaki büfe de satar.') },
  ],
  answer: 'r2',
  proof: {
    question: B('What does the council’s post book prove?', 'Belediyenin evrak defteri neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('Grytten does write letters — and misspells the town just as the unsigned one does.', 'Grytten mektup yazıyor; üstelik kentin adını imzasız mektuptaki gibi yanlış yazıyor.') },
      { id: 'b', text: B('The café owner wrote the letter herself.', 'Mektubu kafe sahibi kendisi yazdı.') },
      { id: 'c', text: B('The council leaked the complaint.', 'Şikâyeti belediye sızdırdı.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'Grytten says she has never written to anyone, the council included. The council’s own post book holds a letter from her, two weeks before the first threat — and it spells the town “Halsted”, the same slip that runs through the unsigned letter. Not proof of the threats yet, but her “never” is gone.',
    'Grytten belediye dahil kimseye hiç yazmadığını söylüyor. Belediyenin kendi evrak defterinde, ilk tehditten iki hafta önce ondan gelmiş bir mektup var. Üstelik kentin adını “Halsted” diye yazıyor; imzasız mektupta baştan sona geçen aynı hata. Tehditleri henüz kanıtlamaz, ama “hiç yazmadım” lafının artık bir hükmü yok.',
  ),
};

export const firstWages: ColdCase = {
  id: 'cc-first-wages',
  trick: 'age',
  title: B('Bought with my first wages', 'İlk maaşımla aldım'),
  premise: B(
    'In August the old wooden boat Ellida vanished from the shed of the Kroken boat museum. She has turned up in Tor Hagen’s boathouse, fresh paint and all. Hagen says the boat is his and always was.',
    'Ağustosta eski ahşap tekne Ellida, Kroken tekne müzesinin hangarından kaybolmuştu. Şimdi Tor Hagen’in kayıkhanesinde çıktı, üstelik yeni boyanmış. Hagen teknenin kendisine ait olduğunu, hep de öyle olduğunu söylüyor.',
  ),
  document: {
    kind: 'report',
    title: B('Hallstedt boat register — entry for Ellida', 'Hallstedt tekne sicili — Ellida kaydı'),
    lines: [
      { id: 'd1', text: B('HALLSTEDT BOAT REGISTER · Entry 0331 · wooden motor boat Ellida', 'HALLSTEDT TEKNE SİCİLİ · Kayıt 0331 · ahşap motorlu tekne Ellida') },
      { id: 'd2', text: B('Built 1961 at the Norrhavn yard. Larch on oak, 7.2 m.', '1961’de Norrhavn tersanesinde yapıldı. Meşe üstüne karaçam, 7,2 m.') },
      { id: 'd3', text: B('Owner 1961–1984: Johan Myr, fisherman, Kroken.', '1961–1984 sahibi: Johan Myr, balıkçı, Kroken.') },
      { id: 'd4', text: B('1984: sold by J. Myr. The buyer never registered the change.', '1984: J. Myr tarafından satıldı. Alıcı değişikliği hiç tescil ettirmedi.') },
      { id: 'd5', text: B('2019: boat given to the Kroken boat museum by an estate. Papers attached.', '2019: tekne bir terekeden Kroken tekne müzesine bağışlandı. Belgeler ekte.') },
      { id: 'd6', text: B('Reported stolen from the museum shed by the curator, 2 September.', '2 Eylül’de küratör tarafından müze hangarından çalındığı bildirildi.') },
      { id: 'd7', text: B('Marks: brass plate on the transom reading ELLIDA 1961; a cracked oarlock on the port side.', 'Ayırt edici işaretler: kıçta ELLIDA 1961 yazılı pirinç levha; iskele tarafında çatlak bir ıskarmoz.') },
      { id: 'd8', text: B('Hull surveyed by the museum in 2020: sound, repainted white.', 'Gövde 2020’de müze tarafından incelendi: sağlam, beyaza boyandı.') },
    ],
  },
  suspect: {
    name: 'Tor Hagen',
    role: B('owner of the boathouse, Kroken', 'kayıkhane sahibi, Kroken'),
    claim: B(
      'That boat’s mine, Detective. I bought the Ellida off old Myr in 1984 and paid for her with my first wages from the fish hall. I lent her out years ago, and now I’ve taken back what’s mine.',
      'O tekne benim, Komiser. Ellida’yı 1984’te ihtiyar Myr’den aldım, parasını balık halinden aldığım ilk maaşımla ödedim. Yıllar önce ödünç verdim, şimdi de malımı geri aldım.',
    ),
  },
  records: [
    { id: 'r1', label: B('Population register', 'Nüfus kaydı'), text: B('Tor Hagen, born 11 May 1979, Kroken. Employed at the fish hall since 1997.', 'Tor Hagen, 11 Mayıs 1979 doğumlu, Kroken. 1997’den beri balık halinde çalışıyor.') },
    { id: 'r2', label: B('Museum curator', 'Müze küratörü'), text: B('The Ellida came to us in 2019. She vanished from the shed in August.', 'Ellida bize 2019’da geldi. Ağustosta hangardan kayboldu.') },
    { id: 'r3', label: B('Neighbour, Kroken', 'Komşu, Kroken'), text: B('Tor’s had a wooden boat in that boathouse since the end of August. Painted her blue.', 'Ağustos sonundan beri Tor’un kayıkhanesinde ahşap bir tekne var. Maviye boyadı.') },
  ],
  answer: 'r1',
  proof: {
    question: B('What does the population register prove?', 'Nüfus kaydı neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('Hagen did not buy the boat with his wages in 1984: he was five.', 'Hagen 1984’te tekneyi maaşıyla almadı: beş yaşındaydı.') },
      { id: 'b', text: B('Hagen’s father bought the boat.', 'Tekneyi Hagen’in babası aldı.') },
      { id: 'c', text: B('The museum’s papers are forged.', 'Müzenin belgeleri sahte.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'Hagen was born in May 1979. In 1984 he was five years old, and he started at the fish hall in 1997. No five-year-old bought a boat with his first wages. Whoever bought the Ellida from Myr, it was not Tor Hagen.',
    'Hagen 1979 mayısında doğmuş. 1984’te beş yaşındaydı; balık halinde de 1997’de çalışmaya başlamış. Beş yaşında bir çocuk ilk maaşıyla tekne almaz. Ellida’yı Myr’den kim aldıysa, o Tor Hagen değil.',
  ),
};

export const cliffBeach: ColdCase = {
  id: 'cc-cliff-beach',
  trick: 'tide',
  title: B('Under the cliffs', 'Falezlerin dibinde'),
  premise: B(
    'On Sunday morning someone got into the Måsnes bird hide and smashed all six nest boxes. Ebbe Sorensen, who wanted the hide moved off his family’s land, says he walked past it along the beach at about ten and all was well.',
    'Pazar sabahı biri Måsnes kuş gözlem kulübesine girip altı yuvalığın hepsini kırmış. Kulübenin ailesinin arazisinden kaldırılmasını isteyen Ebbe Sorensen, saat ona doğru sahil boyunca önünden geçtiğini, her şeyin yolunda olduğunu söylüyor.',
  ),
  document: {
    kind: 'log',
    title: B('Måsnes bird club — hide log book', 'Måsnes kuş kulübü — gözlem kulübesi defteri'),
    lines: [
      { id: 'd1', text: B('MÅSNES BIRD CLUB · Hide log · Sunday 3 May', 'MÅSNES KUŞ KULÜBÜ · Kulübe defteri · 3 Mayıs Pazar') },
      { id: 'd2', text: B('06:40 Hide opened. 14 eiders on the water, 2 oystercatchers on the rocks. — S. Berg', '06:40 Kulübe açıldı. Suda 14 pufla, kayalarda 2 poyraz kuşu. — S. Berg') },
      { id: 'd3', text: B('07:50 Nest boxes 1 to 6 checked: all in place, 3 with eggs.', '07:50 1’den 6’ya yuvalıklar kontrol edildi: hepsi yerinde, 3’ünde yumurta var.') },
      { id: 'd4', text: B('08:15 Left by the top path for breakfast in Kroken. Hide door shut, not locked.', '08:15 Kahvaltı için üst yoldan Kroken’e gittim. Kulübenin kapısı kapalı, kilitli değil.') },
      { id: 'd5', text: B('11:55 Back by the top path. Door open, boxes 1 to 6 smashed on the floor.', '11:55 Üst yoldan döndüm. Kapı açık, 1’den 6’ya yuvalıklar yerde paramparça.') },
      { id: 'd6', text: B('Boot prints in the wet sand below the hide, heading towards Kroken.', 'Kulübenin altındaki ıslak kumda Kroken yönüne giden bot izleri.') },
      { id: 'd7', text: B('12:05 Rang Constable Viken. Took photographs of the prints.', '12:05 polis memuru Viken’i aradım. İzlerin fotoğraflarını çektim.') },
    ],
  },
  suspect: {
    name: 'Ebbe Sorensen',
    role: B('landowner, Måsnes', 'arazi sahibi, Måsnes'),
    claim: B(
      'I walked along the beach under the cliffs at about ten, Detective, Kroken to the hide and back. The door was shut and everything was quiet. Whoever did it came after me.',
      'Saat ona doğru falezlerin dibindeki kumsalda yürüdüm, Komiser; Kroken’den kulübeye, oradan geri. Kapı kapalıydı, her şey sessizdi. Bunu kim yaptıysa benden sonra gelmiş.',
    ),
  },
  records: [
    { id: 'r1', label: B('Ebbe’s sister', 'Ebbe’nin kız kardeşi'), text: B('Ebbe came home at about half past twelve with sand on his boots.', 'Ebbe on iki buçuk gibi eve geldi, botları kum içindeydi.') },
    { id: 'r2', label: B('Harbour office, tide table', 'Liman idaresi, gelgit tablosu'), text: B('Sunday 3 May: high water 10:15. The beach under the Måsnes cliffs is under water from 08:30 to 12:00.', '3 Mayıs Pazar: yüksek su 10:15. Måsnes falezlerinin altındaki kumsal 08:30’dan 12:00’ye kadar su altında.') },
    { id: 'r3', label: B('Bird club chair', 'Kuş kulübü başkanı'), text: B('Ebbe asked us in March to move the hide. We said no.', 'Ebbe martta kulübeyi taşımamızı istedi. Hayır dedik.') },
  ],
  answer: 'r2',
  proof: {
    question: B('What does the tide table prove?', 'Gelgit tablosu neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('Nobody walked the beach at ten: Sorensen’s walk is invented.', 'Saat onda kimse kumsalda yürüyemezdi: Sorensen’in yürüyüşü uydurma.') },
      { id: 'b', text: B('The bird watcher came back early.', 'Kuş gözlemcisi erken döndü.') },
      { id: 'c', text: B('The prints are older than the damage.', 'İzler hasardan daha eski.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'At ten the beach under the cliffs was under water, from half past eight until noon. Sorensen did not walk past the hide then. The boot prints in the wet sand were made once the sea went back, after twelve — and he came home at about half past twelve with sand on his boots.',
    'Saat onda falezlerin altındaki kumsal, sekiz buçuktan öğlene kadar su altındaydı. Sorensen o saatte kulübenin önünden geçmiş olamaz. Islak kumdaki bot izleri deniz çekildikten sonra, on ikiden sonra çıkmış. O da on iki buçuk gibi eve botları kum içinde dönmüş.',
  ),
};

export const fobThree: ColdCase = {
  id: 'cc-fob-three',
  trick: 'access',
  title: B('The lost fob', 'Kayıp kumanda'),
  premise: B(
    'In the night the cabin of a yacht at the Norrhavn marina was forced and its chartplotter and radio taken. Jakob Hedlund was sacked from the marina office in June. He says he has not been back since, and that his car never left his drive that night.',
    'Gece Norrhavn marinasındaki bir yatın kamarası zorlanmış; seyir ekranı ve telsizi götürülmüş. Jakob Hedlund haziranda marina ofisinden kovulmuştu. O günden beri marinaya hiç gitmediğini, arabasının o gece evinin önünden hiç kıpırdamadığını söylüyor.',
  ),
  document: {
    kind: 'log',
    title: B('Norrhavn marina — gate barrier log', 'Norrhavn marinası — bariyer kaydı'),
    lines: [
      { id: 'd1', text: B('NORRHAVN MARINA · Gate barrier log · night of 8–9 August', 'NORRHAVN MARİNASI · Bariyer kaydı · 8–9 Ağustos gecesi') },
      { id: 'd2', text: B('The barrier reads number plates. Members’ plates open it; anyone else needs a fob or the office.', 'Bariyer plaka okur. Üye plakaları kapıyı açar; diğerleri için kumanda ya da ofis gerekir.') },
      { id: 'd3', text: B('22:41 · HX-1022 · member, berth 31 · in', '22:41 · HX-1022 · üye, 31 numaralı yer · giriş') },
      { id: 'd4', text: B('23:05 · HX-1022 · member, berth 31 · out', '23:05 · HX-1022 · üye, 31 numaralı yer · çıkış') },
      { id: 'd5', text: B('01:52 · HX-6640 (J. Hedlund, former staff) · not a member · opened by fob 3 · in', '01:52 · HX-6640 (J. Hedlund, eski personel) · üye değil · 3 numaralı kumandayla açıldı · giriş') },
      { id: 'd6', text: B('02:31 · HX-6640 · opened by fob 3 · out', '02:31 · HX-6640 · 3 numaralı kumandayla açıldı · çıkış') },
      { id: 'd7', text: B('Fob 3: staff fob, marked missing when the office was handed over in June.', '3 numaralı kumanda: personel kumandası, haziranda ofis devredilirken kayıp yazıldı.') },
    ],
  },
  suspect: {
    name: 'Jakob Hedlund',
    role: B('former marina office clerk', 'marina ofisinin eski memuru'),
    claim: B(
      'I haven’t set foot in that marina since they sacked me in June, Detective. My car was on my drive all night, and I was in bed. They can keep their marina.',
      'Beni haziranda kovduklarından beri o marinaya adımımı atmadım, Komiser. Arabam bütün gece evin önündeydi, ben de yataktaydım. Marinaları kendilerine kalsın.',
    ),
  },
  records: [
    { id: 'r1', label: B('Yacht owner, berth 18', 'Yat sahibi, 18 numaralı yer'), text: B('Chartplotter and radio gone, the cabin lock levered off. It was all fine on Friday.', 'Seyir ekranı ve telsiz gitmiş, kamara kilidi sökülmüş. Cuma günü her şey yerindeydi.') },
    { id: 'r2', label: B('Marina manager', 'Marina müdürü'), text: B('Jakob left in June after a row about his overtime. He knew every boat on the pontoons.', 'Jakob haziranda fazla mesai yüzünden çıkan bir kavgadan sonra ayrıldı. İskelelerdeki her tekneyi tanırdı.') },
    { id: 'r3', label: B('Neighbour of Hedlund', 'Hedlund’un komşusu'), text: B('I go to bed at eleven. I didn’t look out after that.', 'On birde yatarım. Ondan sonra dışarı bakmadım.') },
  ],
  answer: 'd5',
  proof: {
    question: B('What does the barrier log prove?', 'Bariyer kaydı neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('Hedlund’s car went into the marina that night, through the barrier, with the missing fob.', 'Hedlund’un arabası o gece kayıp kumandayla bariyerden marinaya girdi.') },
      { id: 'b', text: B('The member at berth 31 took the radio.', 'Telsizi 31 numaralı yerdeki üye aldı.') },
      { id: 'c', text: B('The barrier misread a plate.', 'Bariyer bir plakayı yanlış okudu.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'At 01:52 the barrier read Hedlund’s own plate and let his car in with fob 3 — the staff fob that went missing when he left in June. It let him out again at 02:31. His car was not on his drive all night, and he has set foot in the marina since June.',
    'Bariyer 01:52’de Hedlund’un kendi plakasını okumuş ve arabasını 3 numaralı kumandayla içeri almış; haziranda o ayrılırken kaybolan personel kumandasıyla. 02:31’de de dışarı çıkarmış. Arabası bütün gece evin önünde değilmiş; hazirandan beri marinaya da gelmiş.',
  ),
};

export const zReport: ColdCase = {
  id: 'cc-z-report',
  trick: 'sequence',
  title: B('After the till was closed', 'Kasa kapandıktan sonra'),
  premise: B(
    'Siri Nordahl, who runs the Strandvej pharmacy alone in the evenings, reported a robbery: at five past six a man made her open the till and took €1,200. Nobody else saw him. The insurer asked for the till’s journal.',
    'Strandvej eczanesini akşamları tek başına işleten Siri Nordahl bir soygun bildirdi: altıyı beş geçe bir adam ona kasayı açtırıp 1.200 € almış. Adamı başka gören olmamış. Sigorta şirketi kasanın dökümünü istedi.',
  ),
  document: {
    kind: 'log',
    title: B('Strandvej pharmacy — till 1, journal', 'Strandvej eczanesi — 1 numaralı kasa, döküm'),
    lines: [
      { id: 'd1', text: B('STRANDVEJ PHARMACY · Till 1 · journal · Thursday 27 November', 'STRANDVEJ ECZANESİ · 1 numaralı kasa · döküm · 27 Kasım Perşembe') },
      { id: 'd2', text: B('17:41 · sale · €23.80 · card', '17:41 · satış · 23,80 € · kart') },
      { id: 'd3', text: B('17:52 · sale · €8.40 · cash', '17:52 · satış · 8,40 € · nakit') },
      { id: 'd4', text: B('17:58 · last sale · €61.00 · card', '17:58 · son satış · 61,00 € · kart') },
      { id: 'd5', text: B('18:05 · drawer opened · no sale', '18:05 · çekmece açıldı · satış yok') },
      { id: 'd6', text: B('18:19 · day total (Z report) printed · cash in the drawer: €1,212.40', '18:19 · gün sonu (Z raporu) basıldı · çekmecedeki nakit: 1.212,40 €') },
      { id: 'd7', text: B('18:20 · till closed by user 2 (S. Nordahl)', '18:20 · kasa 2 numaralı kullanıcı tarafından kapatıldı (S. Nordahl)') },
      { id: 'd8', text: B('18:31 · alarm set, shop locked', '18:31 · alarm kuruldu, dükkân kilitlendi') },
      { id: 'd9', text: B('Every opening of the drawer is logged with its time and user. Nothing in the journal can be deleted.', 'Çekmecenin her açılışı saati ve kullanıcısıyla kaydedilir. Dökümden hiçbir şey silinemez.') },
    ],
  },
  suspect: {
    name: 'Siri Nordahl',
    role: B('pharmacist, Strandvej', 'eczacı, Strandvej'),
    claim: B(
      'I’d already closed the till and printed the day’s total when he came in at five past six, Detective. He made me open the drawer again and took the lot — twelve hundred euros. I locked up shaking.',
      'Adam altıyı beş geçe girdiğinde ben kasayı kapatmış, gün sonunu da basmıştım, Komiser. Çekmeceyi yeniden açtırdı, ne varsa aldı: bin iki yüz avro. Dükkânı titreye titreye kilitledim.',
    ),
  },
  records: [
    { id: 'r1', label: B('Police, call log', 'Polis, çağrı kaydı'), text: B('Call from the Strandvej pharmacy at 18:44. Robbery reported, no injuries.', 'Strandvej eczanesinden 18:44’te arama. Soygun bildirildi, yaralı yok.') },
    { id: 'r2', label: B('Pharmacy assistant', 'Eczane kalfası'), text: B('I left at quarter to six. Siri was on her own, as always on Thursdays.', 'Altıya çeyrek kala çıktım. Siri her perşembe olduğu gibi yalnızdı.') },
    { id: 'r3', label: B('Pharmacy owner', 'Eczane sahibi'), text: B('Siri has done the evenings alone since September. The Friday paying-in was never made.', 'Siri eylülden beri akşamları tek başına bakıyor. Cuma günü bankaya para yatırılmadı.') },
  ],
  answer: 'd6',
  proof: {
    question: B('What does the till journal prove?', 'Kasa dökümü neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('The money was still in the drawer after the “robber” had gone.', '“Soyguncu” gittikten sonra para hâlâ çekmecedeydi.') },
      { id: 'b', text: B('The robber came back at 18:19.', 'Soyguncu 18:19’da geri geldi.') },
      { id: 'c', text: B('The till miscounted.', 'Kasa yanlış saydı.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'Nordahl says the day total was printed before the man came in at 18:05 and that he took everything. The journal prints the day total at 18:19, fourteen minutes after the drawer was opened — and it counts €1,212.40 still in the drawer. Whatever left the till, it left after the robber.',
    'Nordahl gün sonunun adam 18:05’te girmeden önce basıldığını, adamın da her şeyi aldığını söylüyor. Döküm gün sonunu 18:19’da, çekmece açıldıktan on dört dakika sonra basıyor; çekmecede hâlâ 1.212,40 € sayıyor. Kasadan ne çıktıysa soyguncudan sonra çıkmış.',
  ),
};

export const weighbridge: ColdCase = {
  id: 'cc-weighbridge',
  trick: 'weight',
  title: B('A bucket of pipe ends', 'Bir kova boru ucu'),
  premise: B(
    'In the night 40 metres of copper cable were cut from the crane on Ostkai. Next morning Arvo Lindell sold copper at the scrap yard in Lindby. He says it was a bucket of old pipe ends from his own bathroom.',
    'Gece Ostkai’deki vinçten 40 metre bakır kablo kesilmiş. Ertesi sabah Arvo Lindell Lindby’deki hurdacıya bakır satmış. Kendi banyosundan çıkan bir kova eski boru ucu olduğunu söylüyor.',
  ),
  document: {
    kind: 'ticket',
    title: B('Lindby Metal Recycling — weighbridge ticket', 'Lindby Metal Geri Dönüşüm — kantar fişi'),
    lines: [
      { id: 'd1', text: B('LINDBY METAL RECYCLING · Weighbridge ticket 08812 · Tuesday 3 February', 'LİNDBY METAL GERİ DÖNÜŞÜM · Kantar fişi 08812 · 3 Şubat Salı') },
      { id: 'd2', text: B('Customer: A. Lindell, Kroken. Vehicle: white van HX-5521. Driving licence shown.', 'Müşteri: A. Lindell, Kroken. Araç: beyaz minibüs HX-5521. Ehliyet gösterildi.') },
      { id: 'd3', text: B('Van weighed in at 10:14: 2,410 kg · out at 10:31: 2,240 kg · net 170 kg.', 'Minibüs girişte 10:14’te 2.410 kg · çıkışta 10:31’de 2.240 kg · net 170 kg.') },
      { id: 'd4', text: B('Material: copper, mixed, insulation stripped. Price today €6.20 a kg.', 'Malzeme: bakır, karışık, kılıfı soyulmuş. Bugünkü fiyat kilosu 6,20 €.') },
      { id: 'd5', text: B('Paid in cash at the office window.', 'Ödeme ofis gişesinde nakit yapıldı.') },
      { id: 'd6', text: B('Loads are weighed in the vehicle on the bridge, never by hand.', 'Yük kantarda araçla birlikte tartılır; asla elle tartılmaz.') },
      { id: 'd7', text: B('Copper over 50 kg: the seller’s name and plate go to the police each week.', '50 kg üstü bakırda satıcının adı ve plakası her hafta polise bildirilir.') },
    ],
  },
  suspect: {
    name: 'Arvo Lindell',
    role: B('odd-job man, Kroken', 'gündelikçi, Kroken'),
    claim: B(
      'A bucket of old pipe ends from my own bathroom, Detective — ten kilos at the very most. I got a few euros for it. I know nothing about any cable on Ostkai.',
      'Kendi banyomdan çıkan bir kova eski boru ucu, Komiser; en fazla on kilo. Birkaç avro aldım. Ostkai’deki kablo mablodan haberim yok.',
    ),
  },
  records: [
    { id: 'r1', label: B('Harbour office', 'Liman idaresi'), text: B('Night of 2–3 February: 40 m of copper cable cut from the Ostkai crane. Crane out of use.', '2–3 Şubat gecesi: Ostkai vincinden 40 m bakır kablo kesildi. Vinç kullanılamaz halde.') },
    { id: 'r2', label: B('Neighbour, Kroken', 'Komşu, Kroken'), text: B('Arvo’s van went out about two in the morning. I heard the door.', 'Arvo’nun minibüsü gece ikiye doğru çıktı. Kapı sesini duydum.') },
    { id: 'r3', label: B('Scrap yard clerk', 'Hurdalık görevlisi'), text: B('He unloaded it himself round the back. I only read the scale.', 'Arkada kendisi boşalttı. Ben sadece kantarı okudum.') },
  ],
  answer: 'd3',
  proof: {
    question: B('What does the weighbridge ticket prove?', 'Kantar fişi neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('Lindell sold 170 kg of copper, not a bucketful.', 'Lindell bir kova değil, 170 kg bakır sattı.') },
      { id: 'b', text: B('The scale was wrong.', 'Kantar yanlış tarttı.') },
      { id: 'c', text: B('The clerk bought the cable.', 'Kabloyu memur satın aldı.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'The van went onto the bridge at 2,410 kg and came off at 2,240: 170 kg of copper left it, weighed with the vehicle, never by hand. That is not a bucket of pipe ends. It is close to what 40 metres of crane cable would weigh, sold the morning after it was cut.',
    'Minibüs kantara 2.410 kg çıkmış, 2.240 kg inmiş: 170 kg bakır boşaltılmış; araçla birlikte tartılmış, elle değil. Bu bir kova boru ucu değil. Kesildiği gecenin sabahında satılmış 40 metrelik bir vinç kablosunun ağırlığına yakın.',
  ),
};

export const taxiMeter: ColdCase = {
  id: 'cc-taxi-meter',
  trick: 'arithmetic',
  title: B('What the meter said', 'Taksimetre ne dediyse'),
  premise: B(
    'The health centre pays for patient trips by taxi. In January, Hallstedt Taxi’s car 4 billed it for thirty-one of them, and the bills seemed high. Driver Matti Laine says every receipt is printed by the meter.',
    'Sağlık merkezi hasta taşımalarını taksiyle ödüyor. Ocakta Hallstedt Taksi’nin 4 numaralı arabası otuz bir yolculuk fatura etmiş; tutarlar yüksek görünmüş. Şoför Matti Laine her fişi taksimetrenin bastığını söylüyor.',
  ),
  document: {
    kind: 'receipt',
    title: B('Hallstedt Taxi, car 4 — receipt for a patient trip', 'Hallstedt Taksi, 4 numaralı araç — hasta taşıma fişi'),
    lines: [
      { id: 'd1', text: B('HALLSTEDT TAXI · Car 4 · driver M. Laine · receipt no. 3318', 'HALLSTEDT TAKSİ · 4 numaralı araç · şoför M. Laine · fiş no. 3318') },
      { id: 'd2', text: B('Wednesday 14 January. Pick-up 09:10, Kroken Road 3. Drop-off 09:42, health centre.', '14 Ocak Çarşamba. Alış 09:10, Kroken Yolu 3. Bırakış 09:42, sağlık merkezi.') },
      { id: 'd3', text: B('Passenger: patient trip, on the Hallstedt Health Centre account.', 'Yolcu: hasta taşıma, Hallstedt Sağlık Merkezi hesabına.') },
      { id: 'd4', text: B('Tariff: daytime. Waiting time: none. Extras: none.', 'Tarife: gündüz. Bekleme: yok. Ek ücret: yok.') },
      { id: 'd5', text: B('Meter: start €4.00 + 23 km at €2.00 a km = €96.00.', 'Taksimetre: açılış 4,00 € + 23 km, kilometresi 2,00 € = 96,00 €.') },
      { id: 'd6', text: B('Paid: on account. Driver’s signature: M. L.', 'Ödeme: hesaba. Şoför imzası: M. L.') },
      { id: 'd7', text: B('Receipts can be reprinted from the meter’s memory for 90 days.', 'Fişler 90 gün boyunca taksimetrenin hafızasından yeniden basılabilir.') },
      { id: 'd8', text: B('Night tariff from 22:00: start €5.00, then €2.60 a kilometre.', 'Gece tarifesi 22:00’den itibaren: açılış 5,00 €, sonra kilometresi 2,60 €.') },
    ],
  },
  suspect: {
    name: 'Matti Laine',
    role: B('taxi driver, car 4', 'taksi şoförü, 4 numaralı araç'),
    claim: B(
      'I don’t write the totals, Detective, the meter does. Twenty-three kilometres at the day rate, start fee and all — that’s what the machine printed, and that’s what I handed in.',
      'Tutarları ben yazmıyorum, Komiser, taksimetre yazıyor. Gündüz tarifesiyle yirmi üç kilometre, açılışıyla birlikte; makine ne bastıysa onu teslim ettim.',
    ),
  },
  records: [
    { id: 'r1', label: B('Health centre accounts', 'Sağlık merkezi muhasebesi'), text: B('Car 4 billed 31 patient trips in January. The other cars average 12.', '4 numaralı araç ocakta 31 hasta taşıması fatura etti. Diğer araçların ortalaması 12.') },
    { id: 'r2', label: B('The patient', 'Hasta'), text: B('We came along the coast road. Half an hour, maybe. He didn’t wait for me after.', 'Sahil yolundan geldik. Yarım saat sürdü herhalde. Sonra beni beklemedi.') },
    { id: 'r3', label: B('Taxi company', 'Taksi şirketi'), text: B('The receipt printer in each car also takes typed text, for addresses and notes.', 'Her araçtaki fiş yazıcısına adres ve not için elle yazı da girilebiliyor.') },
  ],
  answer: 'd5',
  proof: {
    question: B('What does the meter line prove?', 'Taksimetre satırı neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('No meter worked out that total: it was typed by hand.', 'O tutarı hiçbir taksimetre hesaplamadı: elle yazılmış.') },
      { id: 'b', text: B('The trip was longer than 23 km.', 'Yolculuk 23 km’den uzundu.') },
      { id: 'c', text: B('The health centre paid twice.', 'Sağlık merkezi iki kez ödedi.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'A €4.00 start and 23 km at €2.00 make €50.00, not €96.00. A meter does not get its own sum wrong by €46. That total was typed in by hand on the printer, and Laine says he never writes the totals. Thirty more receipts are waiting to be checked.',
    '4,00 € açılış ve kilometresi 2,00 €’dan 23 km, 96,00 € değil 50,00 € eder. Bir taksimetre kendi toplamını 46 € şaşırmaz. O tutar yazıcıya elle girilmiş; Laine ise tutarları hiç yazmadığını söylüyor. Kontrol edilmeyi bekleyen otuz fiş daha var.',
  ),
};

export const lateSnow: ColdCase = {
  id: 'cc-late-snow',
  trick: 'weather',
  title: B('Tracks in the snow', 'Kardaki izler'),
  premise: B(
    'Birger Sæther, 88, kept €2,300 in a biscuit tin under his bed. On Saturday morning it was empty, the back door unlocked, and a line of boot prints in the fresh snow ran from the road to the door and back. His home helper, Linnea Dyhr, saw him last.',
    '88 yaşındaki Birger Sæther yatağının altındaki bir bisküvi kutusunda 2.300 € saklıyordu. Cumartesi sabahı kutu boştu, arka kapı açıktı; yoldan kapıya ve geri, taze karda bir sıra bot izi uzanıyordu. Onu en son evde bakım görevlisi Linnea Dyhr görmüş.',
  ),
  document: {
    kind: 'log',
    title: B('Hallstedt home help — visit log', 'Hallstedt evde bakım — ziyaret kaydı'),
    lines: [
      { id: 'd1', text: B('HALLSTEDT HOME HELP · Visit log · client B. Sæther, Kroken Road 40', 'HALLSTEDT EVDE BAKIM · Ziyaret kaydı · danışan B. Sæther, Kroken Yolu 40') },
      { id: 'd2', text: B('Friday 12 December. Visit 1, 08:30–09:15, L. Dyhr: breakfast, pills, stove checked.', '12 Aralık Cuma. 1. ziyaret, 08:30–09:15, L. Dyhr: kahvaltı, ilaçlar, ocak kontrol edildi.') },
      { id: 'd3', text: B('Visit 2, 13:00–13:40, L. Dyhr: lunch. Client says he counted his tin, all there.', '2. ziyaret, 13:00–13:40, L. Dyhr: öğle yemeği. Danışan kutusunu saydığını, hepsinin yerinde olduğunu söylüyor.') },
      { id: 'd4', text: B('Visit 3, 21:00–22:00, L. Dyhr: supper, bed. Back door locked, key on the hook inside.', '3. ziyaret, 21:00–22:00, L. Dyhr: akşam yemeği, yatak. Arka kapı kilitli, anahtar içeride çivide.') },
      { id: 'd5', text: B('Saturday 13 December. Visit 1, 08:30, B. Lunde: client upset, tin under the bed empty.', '13 Aralık Cumartesi. 1. ziyaret, 08:30, B. Lunde: danışan perişan, yatağın altındaki kutu boş.') },
      { id: 'd6', text: B('Boot prints in the new snow from the road to the back door and back. Back door unlocked.', 'Yeni yağan karda yoldan arka kapıya ve geri bot izleri. Arka kapı açık.') },
      { id: 'd7', text: B('Office told 08:50. Police called 09:05.', 'Ofise 08:50’de haber verildi. Polis 09:05’te arandı.') },
    ],
  },
  suspect: {
    name: 'Linnea Dyhr',
    role: B('home helper', 'evde bakım görevlisi'),
    claim: B(
      'I left at ten, Detective, and it was already snowing hard — I could barely see the road. Those tracks to the back door aren’t mine. Mine were covered over long before morning.',
      'Onda çıktım, Komiser, kar çoktan bastırmıştı; yolu zor görüyordum. Arka kapıya giden o izler benim değil. Benim izlerimi kar sabaha çok kala örtmüştü.',
    ),
  },
  records: [
    { id: 'r1', label: B('Kroken weather post', 'Kroken meteoroloji noktası'), text: B('Friday 12 December: dry until 23:40. Snow from 23:40 to 05:00, 14 cm.', '12 Aralık Cuma: 23:40’a kadar kuru. 23:40’tan 05:00’e kadar kar, 14 cm.') },
    { id: 'r2', label: B('Birger Sæther', 'Birger Sæther'), text: B('Linnea knew where the tin was. She knows where I keep everything.', 'Kutunun yerini Linnea biliyordu. Neyi nerede tuttuğumu o bilir.') },
    { id: 'r3', label: B('Constable O. Viken', 'Polis memuru O. Viken'), text: B('Prints size 38, a woman’s boot with a star-pattern sole.', 'İzler 38 numara, tabanı yıldız desenli bir kadın botu.') },
  ],
  answer: 'r1',
  proof: {
    question: B('What does the weather post prove?', 'Meteoroloji kaydı neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('It was not snowing at ten: the tracks were made by someone who came after 23:40.', 'Saat onda kar yağmıyordu: izler 23:40’tan sonra gelen birinin.') },
      { id: 'b', text: B('Dyhr left earlier than she says.', 'Dyhr söylediğinden erken çıktı.') },
      { id: 'c', text: B('Sæther opened the door himself.', 'Kapıyı Sæther kendisi açtı.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'It was dry until 23:40; the snow fell from then until five. When Dyhr left at ten, there was no snow to hide anything. The prints in the fresh snow were made by someone who walked up to the back door after 23:40 — someone who knew where the key hung, and the tin.',
    'Hava 23:40’a kadar kuruydu; kar o saatten sabah beşe kadar yağdı. Dyhr onda çıktığında ortada bir şeyi örtecek kar yoktu. Taze kardaki izler 23:40’tan sonra arka kapıya yürüyen birine ait; anahtarın nerede asılı olduğunu, kutunun yerini de bilen birine.',
  ),
};

export const lostWallet: ColdCase = {
  id: 'cc-lost-wallet',
  trick: 'inventory',
  title: B('Handed in empty', 'Boş teslim edildi'),
  premise: B(
    'A wallet found on Strandvej was handed in at the town hall’s lost-property desk. When its owner collected it on Friday, the cards were there and €120 was gone. Sofie Lerche, the desk clerk that week, says it came in empty.',
    'Strandvej’de bulunan bir cüzdan belediyenin kayıp eşya masasına teslim edilmiş. Sahibi cuma günü almaya geldiğinde kartlar yerindeymiş, 120 € yokmuş. O haftanın masa görevlisi Sofie Lerche cüzdanın boş geldiğini söylüyor.',
  ),
  document: {
    kind: 'log',
    title: B('Hallstedt town hall — lost-property register', 'Hallstedt belediyesi — kayıp eşya defteri'),
    lines: [
      { id: 'd1', text: B('HALLSTEDT TOWN HALL · Lost-property register · week 47 · desk clerk S. Lerche', 'HALLSTEDT BELEDİYESİ · Kayıp eşya defteri · 47. hafta · masa görevlisi S. Lerche') },
      { id: 'd2', text: B('No. 611 · Monday 17 November · black umbrella · found on bus 4, handed in by the driver.', 'No. 611 · 17 Kasım Pazartesi · siyah şemsiye · 4 numaralı otobüste bulundu, şoför getirdi.') },
      { id: 'd3', text: B('No. 612 · Tuesday 18 November · child’s red scarf · found at the library.', 'No. 612 · 18 Kasım Salı · kırmızı çocuk atkısı · kütüphanede bulundu.') },
      { id: 'd4', text: B('No. 613 · Tuesday 18 November, 16:40 · brown wallet, found by S. Berg on Strandvej · counted at the desk: €120 in notes, 2 bank cards, a library card.', 'No. 613 · 18 Kasım Salı, 16:40 · kahverengi cüzdan, S. Berg Strandvej’de buldu · masada sayıldı: 120 € kâğıt para, 2 banka kartı, bir kütüphane kartı.') },
      { id: 'd5', text: B('No. 614 · Wednesday 19 November · reading glasses in a case · Harbour Square.', 'No. 614 · 19 Kasım Çarşamba · kılıfında okuma gözlüğü · Liman Meydanı.') },
      { id: 'd6', text: B('No. 615 · Thursday 20 November · bicycle lock, key attached · Ostkai.', 'No. 615 · 20 Kasım Perşembe · bisiklet kilidi, anahtarıyla · Ostkai.') },
      { id: 'd7', text: B('Items go back on proof of identity. Money is counted again in front of the owner.', 'Eşyalar kimlik gösterilince geri verilir. Para sahibinin önünde yeniden sayılır.') },
    ],
  },
  suspect: {
    name: 'Sofie Lerche',
    role: B('desk clerk, town hall', 'masa görevlisi, belediye'),
    claim: B(
      'That wallet came in empty, Detective. The postwoman put it on my desk and went; I wrote it in the book and locked it in the cupboard. Cards, yes. Not a cent of money.',
      'O cüzdan boş geldi, Komiser. Postacı masama bırakıp gitti; ben deftere yazıp dolaba kilitledim. Kartlar vardı, evet. Tek kuruş para yoktu.',
    ),
  },
  records: [
    { id: 'r1', label: B('Owner of the wallet', 'Cüzdanın sahibi'), text: B('I got it back on Friday. Both cards there, the €120 I’d just taken out gone.', 'Cuma günü geri aldım. İki kart da yerindeydi; daha yeni çektiğim 120 € yoktu.') },
    { id: 'r2', label: B('Sanna Berg, postwoman', 'Sanna Berg, postacı'), text: B('I found it in the gutter on Strandvej and took it straight to the town hall on my round.', 'Strandvej’de kaldırım kenarında buldum, dağıtım turumdayken doğruca belediyeye götürdüm.') },
    { id: 'r3', label: B('Town hall caretaker', 'Belediye hademesi'), text: B('There’s one key to the lost-property cupboard. The desk clerk of the week keeps it.', 'Kayıp eşya dolabının tek anahtarı var. O haftanın masa görevlisi taşır.') },
  ],
  answer: 'd4',
  proof: {
    question: B('What does the register prove?', 'Defter neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('The €120 was in the wallet when it reached the desk.', '120 € cüzdan masaya geldiğinde içindeydi.') },
      { id: 'b', text: B('The postwoman took the money.', 'Parayı postacı aldı.') },
      { id: 'c', text: B('The owner never had €120.', 'Sahibinin hiç 120 €’su yoktu.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'Lerche says the wallet came in empty. Her own register, in her own week, counts it at the desk: €120 in notes, two bank cards and a library card. The money arrived with the wallet, went into the cupboard she alone holds the key to, and was gone by Friday.',
    'Lerche cüzdanın boş geldiğini söylüyor. Kendi haftasında tuttuğu kendi defteri cüzdanı masada saymış: 120 € kâğıt para, iki banka kartı, bir kütüphane kartı. Para cüzdanla birlikte gelmiş, anahtarı yalnız onda olan dolaba girmiş, cumaya kadar da kaybolmuş.',
  ),
};
