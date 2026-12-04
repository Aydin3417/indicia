// SERVER-ONLY. Cold cases #16–#30. See batch1.ts for the rules.
import { B, type ColdCase } from '../types.ts';

export const falckWill: ColdCase = {
  id: 'cc-falck-will',
  trick: 'language',
  title: B('The typed will', 'Daktiloyla yazılmış vasiyet'),
  premise: B(
    'Ingrid Falk, a retired schoolteacher, died in October. Her old will left her house on Kroken Road to the sailing school. Her nephew Viktor Sand has produced a newer one, typed, that leaves the house to him.',
    'Emekli öğretmen Ingrid Falk ekimde öldü. Eski vasiyeti, Kroken Yolu’ndaki evini yelken okuluna bırakıyordu. Yeğeni Viktor Sand daha yeni, daktiloyla yazılmış bir vasiyet çıkardı ortaya; buna göre ev ona kalıyor.',
  ),
  document: {
    kind: 'letter',
    title: B('The will found in Ingrid Falk’s desk', 'Ingrid Falk’ın masasından çıkan vasiyet'),
    lines: [
      { id: 'd1', text: B('LAST WILL — one typed sheet, folded twice, found in the desk drawer on 14 October.', 'VASİYETNAME — daktiloyla yazılmış tek sayfa, iki kez katlanmış, 14 Ekim’de masa çekmecesinde bulundu.') },
      { id: 'd2', text: B('I, a retired teacher of Hallstedt, born 3 May 1940, of sound mind, write this of my own free will.', 'Ben, Hallstedt’te emekli öğretmen, 3 Mayıs 1940 doğumlu, aklım başımda, bunu kendi isteğimle yazıyorum.') },
      { id: 'd3', text: B('I, Ingrid Falck, revoke every earlier will, including the one held by the sailing school.', 'Ben, Ingrid Falck, yelken okulunda duran da dahil olmak üzere önceki bütün vasiyetlerimi geri alıyorum.') },
      { id: 'd4', text: B('My house at Kroken Road 7, with its furniture and books, I leave to my nephew Viktor Sand.', 'Kroken Yolu 7’deki evimi, eşyası ve kitaplarıyla birlikte yeğenim Viktor Sand’a bırakıyorum.') },
      { id: 'd5', text: B('My savings at the Hallstedt Savings Bank are to be shared between the church choir and the lifeboat.', 'Hallstedt Tasarruf Bankası’ndaki birikimim kilise korosuyla cankurtaran teknesi arasında paylaştırılsın.') },
      { id: 'd6', text: B('My piano goes to whichever of my pupils still plays. Viktor will know who.', 'Piyanom, öğrencilerimden hâlâ çalan kimse ona gitsin. Kim olduğunu Viktor bilir.') },
      { id: 'd7', text: B('Typed at home on 2 September.', 'Evde, 2 Eylül’de daktiloyla yazıldı.') },
      { id: 'd8', text: B('Signed in blue ink: Ingrid Falk. No witnesses.', 'Mavi mürekkeple imza: Ingrid Falk. Tanık yok.') },
    ],
  },
  suspect: {
    name: 'Viktor Sand',
    role: B('nephew of the deceased', 'merhumenin yeğeni'),
    claim: B(
      'Aunt Ingrid typed every word of that herself, Detective, on the old machine in her front room. I only found it in the drawer. She wanted me to have the house — she told me so all summer.',
      'O vasiyetin her kelimesini teyzem kendisi yazdı, Komiser, ön odadaki eski daktilosunda. Ben sadece çekmecede buldum. Evin bana kalmasını istiyordu; bütün yaz bunu söyleyip durdu.',
    ),
  },
  records: [
    { id: 'r1', label: B('Hallstedt Savings Bank', 'Hallstedt Tasarruf Bankası'), text: B('Account holder: Ingrid Falk, born 3 May 1940. Customer since 1962.', 'Hesap sahibi: Ingrid Falk, 3 Mayıs 1940 doğumlu. 1962’den beri müşterimiz.') },
    { id: 'r2', label: B('Former colleague', 'Eski meslektaşı'), text: B('Forty years she marked our spelling in the staff room. She’d send a letter back over one wrong letter.', 'Kırk yıl öğretmenler odasında hepimizin imlasını düzeltti. Tek harf yanlışı için mektubu geri gönderirdi.') },
    { id: 'r3', label: B('Typewriter shop, Lindby', 'Daktilo dükkânı, Lindby'), text: B('Viktor Sand bought a new ribbon for an old Olympia on 28 August. Paid cash.', 'Viktor Sand 28 Ağustos’ta eski bir Olympia için yeni şerit aldı. Nakit ödedi.') },
    { id: 'r4', label: B('Sailing school', 'Yelken okulu'), text: B('Her will of 2011 leaves us the house. Nobody told us of any change.', '2011 tarihli vasiyeti evi bize bırakıyor. Bir değişiklikten kimse söz etmedi.') },
  ],
  answer: 'd3',
  proof: {
    question: B('What does the line prove?', 'Bu satır neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('Someone who did not know how she spelt her name typed the will.', 'Vasiyeti, onun adını nasıl yazdığını bilmeyen biri yazmış.') },
      { id: 'b', text: B('Ingrid changed her name late in life.', 'Ingrid ömrünün sonunda adını değiştirmiş.') },
      { id: 'c', text: B('The signature at the bottom is forged.', 'Alttaki imza sahte.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'Line 3 spells her name “Falck”. Her bank, her own signature on the same sheet and forty years of red ink say Falk. A teacher who sent letters back over one wrong letter did not misspell her own name at the top of her will. Somebody else typed it.',
    'Üçüncü satırda adı “Falck” diye yazılmış. Bankası, aynı sayfadaki kendi imzası ve kırk yıllık kırmızı kalemi Falk diyor. Tek harf yanlışı için mektup geri gönderen bir öğretmen, vasiyetinin başında kendi adını yanlış yazmaz. Bu vasiyeti başkası yazmış.',
  ),
};

export const dryBasin: ColdCase = {
  id: 'cc-dry-basin',
  trick: 'tide',
  title: B('Rowing out at two', 'Saat ikide kürek'),
  premise: B(
    'On Saturday afternoon someone cut the lock on Kjell Brask’s skiff in the inner basin and took the outboard motor. Per Ulvik, whose boat lies two berths along, says he rowed out at two and the motor was still there.',
    'Cumartesi öğleden sonra biri iç havuzda Kjell Brask’ın sandalının kilidini kesip dıştan takma motoru götürmüş. Teknesi iki yer ötede duran Per Ulvik, saat ikide kürek çekip teknesine gittiğini, motorun o sırada yerinde olduğunu söylüyor.',
  ),
  document: {
    kind: 'report',
    title: B('Theft report — Constable O. Viken', 'Hırsızlık tutanağı — Polis memuru O. Viken'),
    lines: [
      { id: 'd1', text: B('Report no. 2211 · Saturday 12 April · Constable O. Viken.', 'Tutanak no. 2211 · 12 Nisan Cumartesi · Polis memuru O. Viken.') },
      { id: 'd2', text: B('Complainant: Kjell Brask, owner of the skiff Måsen, berth 14, inner basin.', 'Şikâyetçi: Kjell Brask, Måsen adlı sandalın sahibi, iç havuz 14 numaralı yer.') },
      { id: 'd3', text: B('Missing: outboard motor, 6 hp, grey, bought in 2019 for €1,450.', 'Kayıp: dıştan takma motor, 6 beygir, gri, 2019’da 1.450 €’ya alınmış.') },
      { id: 'd4', text: B('Brask left the skiff at 11:30 with the motor locked on. Back at 17:15: lock cut, motor gone.', 'Brask sandaldan 11:30’da ayrılmış, motor kilitliymiş. 17:15’te dönmüş: kilit kesik, motor yok.') },
      { id: 'd5', text: B('The cut lock lay on the pontoon. Bolt cutters, by the look of it.', 'Kesik kilit iskelenin üstünde duruyordu. Görünüşe bakılırsa demir makası.') },
      { id: 'd6', text: B('Berths 12 to 16 are not on the pontoon; owners reach them by dinghy or on foot.', '12’den 16’ya kadar olan yerler iskeleye bağlı değil; sahipleri oraya bottan ya da yürüyerek ulaşıyor.') },
      { id: 'd7', text: B('No witnesses on the quay. The harbour café is closed for the season.', 'Rıhtımda tanık yok. Liman kafesi sezon dışı kapalı.') },
    ],
  },
  suspect: {
    name: 'Per Ulvik',
    role: B('owner of the boat at berth 16', '16 numaralı yerdeki teknenin sahibi'),
    claim: B(
      'I rowed out to my boat at two o’clock, Detective, to pump the rain out of her. Brask’s motor was on his skiff, I’d swear to it. Whoever took it came later. I was home by three.',
      'Saat ikide kürek çekip tekneme gittim, Komiser, içine dolan yağmur suyunu boşaltmak için. Brask’ın motoru sandalının üstündeydi, yemin ederim. Kim aldıysa sonra gelmiş. Ben üçte evdeydim.',
    ),
  },
  records: [
    { id: 'r1', label: B('Harbour office, tide table', 'Liman idaresi, gelgit tablosu'), text: B('Saturday 12 April: high water 07:55, low water 14:05. The inner basin dries out from 12:00 to 16:00; boats sit on the mud.', '12 Nisan Cumartesi: yüksek su 07:55, alçak su 14:05. İç havuz 12:00’den 16:00’ya kadar kurur; tekneler çamura oturur.') },
    { id: 'r2', label: B('Fisherman on the quay', 'Rıhtımdaki balıkçı'), text: B('I saw Per on the pontoon about two, with a canvas bag over his shoulder.', 'İkiye doğru Per’i iskelede gördüm, omzunda bir bez çanta vardı.') },
    { id: 'r3', label: B('Per Ulvik’s wife', 'Per Ulvik’in karısı'), text: B('He came in a bit after three and went straight into the shower.', 'Üçü biraz geçe geldi, doğru duşa girdi.') },
  ],
  answer: 'r1',
  proof: {
    question: B('What does the tide table prove?', 'Gelgit tablosu neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('Nobody rowed anywhere in the basin at two: Ulvik’s story is invented.', 'Saat ikide havuzda kimse kürek çekemezdi: Ulvik’in hikâyesi uydurma.') },
      { id: 'b', text: B('The motor was gone before 11:30.', 'Motor 11:30’dan önce gitmişti.') },
      { id: 'c', text: B('Brask staged the theft.', 'Hırsızlığı Brask kendisi tezgâhladı.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'At two o’clock it was low water and the inner basin was dry from noon to four, every boat sitting on the mud. Nobody rowed out to anything. Ulvik was out there at two, but on foot — and the canvas bag was big enough for a pair of bolt cutters.',
    'Saat ikide alçak suydu; iç havuz öğleden dörde kadar kupkuruydu, bütün tekneler çamura oturmuştu. Kimse kürek çekip bir yere gidemezdi. Ulvik ikide oradaydı, ama yürüyerek; omzundaki bez çanta da bir demir makasını alacak kadar büyüktü.',
  ),
};

export const silentBell: ColdCase = {
  id: 'cc-silent-bell',
  trick: 'sound',
  title: B('Eleven strokes', 'On bir vuruş'),
  premise: B(
    'Late on Wednesday night someone painted over the names on the fishermen’s memorial on Market Square. Rolf Engen, who quarrelled with the memorial committee in February, says he was home before eleven and in bed soon after.',
    'Çarşamba gecesi geç saatte biri Market Meydanı’ndaki balıkçılar anıtının üstündeki isimleri boyayla kapatmış. Şubatta anıt komitesiyle arası bozulan Rolf Engen, on birden önce evde olduğunu, kısa süre sonra da yattığını söylüyor.',
  ),
  document: {
    kind: 'notice',
    title: B('St. Olav parish — notices in the porch', 'St. Olav cemaati — giriş kapısındaki duyurular'),
    lines: [
      { id: 'd1', text: B('ST. OLAV PARISH · Notices for the week of 9–15 March', 'ST. OLAV CEMAATİ · 9–15 Mart haftasının duyuruları') },
      { id: 'd2', text: B('Sunday service at 10:00. Choir practice on Thursday at 19:00 in the church hall.', 'Pazar ayini saat 10:00’da. Koro provası perşembe 19:00’da kilise salonunda.') },
      { id: 'd3', text: B('Coffee after Sunday’s service is kindly provided by the Solberg family.', 'Pazar ayininden sonraki kahve bu hafta Solberg ailesinden.') },
      { id: 'd4', text: B('The tower clock keeps time as usual; its face was cleaned last month.', 'Kule saati her zamanki gibi çalışıyor; kadranı geçen ay temizlendi.') },
      { id: 'd5', text: B('The bell is silent from 9 to 15 March while its frame is repaired. It will neither ring nor strike the hours.', 'Çan, iskelesi onarılırken 9–15 Mart arası susuyor. Ne çalacak ne de saatleri vuracak.') },
      { id: 'd6', text: B('Gifts for the bell frame: €2,300 raised of the €6,000 needed. Thank you.', 'Çan iskelesi için bağış: gereken 6.000 €’nun 2.300 €’su toplandı. Teşekkürler.') },
      { id: 'd7', text: B('Keys to the tower are with the verger only. Please keep out of the scaffolding.', 'Kulenin anahtarları yalnızca zangoçta. Lütfen yapı iskelesine girmeyin.') },
    ],
  },
  suspect: {
    name: 'Rolf Engen',
    role: B('retired net maker, Market Square', 'emekli ağ ustası, Market Meydanı'),
    claim: B(
      'I was at my own front door when the church bell struck eleven, Detective — I counted the strokes, I always do. Whatever happened on the square happened after I’d gone to bed.',
      'Kilise çanı on biri vurduğunda ben kendi kapımın önündeydim, Komiser. Vuruşları saydım, hep sayarım. Meydanda ne olduysa ben yattıktan sonra olmuş.',
    ),
  },
  records: [
    { id: 'r1', label: B('Night patrol', 'Gece devriyesi'), text: B('Wednesday 11 March: paint on the memorial still wet at 00:20. Red gloss, the kind sold for boats.', '11 Mart Çarşamba: anıttaki boya 00:20’de hâlâ ıslaktı. Kırmızı parlak boya, tekne için satılan cinsten.') },
    { id: 'r2', label: B('Neighbour across the square', 'Meydanın karşısındaki komşu'), text: B('Rolf’s kitchen light went on at about half eleven and stayed on a while.', 'Rolf’un mutfak ışığı on bir buçuğa doğru yandı, bir süre de yanık kaldı.') },
    { id: 'r3', label: B('Memorial committee', 'Anıt komitesi'), text: B('Rolf wanted his grandfather’s name added to the stone. We said no in February.', 'Rolf dedesinin adının taşa eklenmesini istedi. Şubatta hayır dedik.') },
  ],
  answer: 'd5',
  proof: {
    question: B('What does the parish notice prove?', 'Cemaat duyurusu neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('Engen heard no bell at eleven: the time he gives himself is made up.', 'Engen on birde çan duymadı: kendine verdiği saat uydurma.') },
      { id: 'b', text: B('Someone rang the bell by hand that night.', 'O gece biri çanı elle çaldı.') },
      { id: 'c', text: B('Engen painted the memorial.', 'Anıtı Engen boyadı.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'All that week the bell was silent while its frame was repaired: it neither rang nor struck the hours. Engen “counted the strokes” of a bell that made no sound. The time he gives for getting home is invented — and he needed one, because the paint was still wet at twenty past midnight.',
    'O hafta çan, iskelesi onarıldığı için susuyordu: ne çaldı ne saat vurdu. Engen sesi çıkmayan bir çanın “vuruşlarını saymış”. Eve dönüş saati uydurma. Uydurması da gerekiyordu, çünkü boya gece yarısını yirmi geçe hâlâ ıslaktı.',
  ),
};

export const raffle: ColdCase = {
  id: 'cc-raffle-stubs',
  trick: 'arithmetic',
  title: B('Two euros a ticket', 'Bileti iki avro'),
  premise: B(
    'The lifeboat raffle at the summer fête raised €180, according to its treasurer, Astrid Myhre — less than half of last year. The lifeboat crew asked to see the raffle sheet.',
    'Yaz şenliğindeki cankurtaran piyangosu, saymanı Astrid Myhre’ye göre 180 € toplamış; geçen yılın yarısından da az. Cankurtaran ekibi piyango çizelgesini görmek istedi.',
  ),
  document: {
    kind: 'log',
    title: B('Lifeboat summer fête — raffle sheet, kept by A. Myhre', 'Cankurtaran yaz şenliği — piyango çizelgesi, tutan A. Myhre'),
    lines: [
      { id: 'd1', text: B('LIFEBOAT SUMMER FÊTE · Raffle · Saturday 21 June · Harbour Square', 'CANKURTARAN YAZ ŞENLİĞİ · Piyango · 21 Haziran Cumartesi · Liman Meydanı') },
      { id: 'd2', text: B('One book of 200 numbered tickets, 001 to 200. €2 a ticket, no discounts.', 'Numaralı 200 biletlik tek koçan, 001’den 200’e. Bileti 2 €, indirim yok.') },
      { id: 'd3', text: B('First prize: a weekend for two at the Kolholm guesthouse. Second: a hamper from the Anchor.', 'Birinci ödül: Kolholm pansiyonunda iki kişilik hafta sonu. İkinci: Anchor’dan bir sepet.') },
      { id: 'd4', text: B('Tickets sold in number order from 11:00 to 15:30 at the lifeboat stall, two sellers.', 'Biletler 11:00–15:30 arası cankurtaran tezgâhında, numara sırasıyla satıldı; iki satıcı.') },
      { id: 'd5', text: B('Draw at 16:00 by the harbour master. Winning numbers: 017, 052, 088.', 'Çekiliş 16:00’da, liman başkanı çekti. Kazanan numaralar: 017, 052, 088.') },
      { id: 'd6', text: B('Left unsold at the close: numbers 141 to 200, still in the book.', 'Kapanışta satılmadan kalan: 141’den 200’e kadar, hâlâ koçanda.') },
      { id: 'd7', text: B('Money tin locked at 15:30 and taken home by the treasurer. Counted on Sunday.', 'Para kutusu 15:30’da kilitlendi, sayman eve götürdü. Pazar günü sayıldı.') },
    ],
  },
  suspect: {
    name: 'Astrid Myhre',
    role: B('treasurer, lifeboat association', 'sayman, cankurtaran derneği'),
    claim: B(
      'We sold ninety tickets, Detective, at two euros — a hundred and eighty, and every cent of it went to the bank on Monday. It rained half the afternoon. Nobody buys raffle tickets in the rain.',
      'Doksan bilet sattık, Komiser, tanesi iki avrodan; yüz seksen eder. Kuruşu kuruşuna pazartesi bankaya yatırdım. Öğleden sonranın yarısı yağmur yağdı. Yağmurda kimse piyango bileti almaz.',
    ),
  },
  records: [
    { id: 'r1', label: B('Hallstedt Savings Bank', 'Hallstedt Tasarruf Bankası'), text: B('Paid in by A. Myhre, Monday 23 June: €180.00 in cash. Reference: lifeboat raffle.', 'A. Myhre tarafından 23 Haziran Pazartesi yatırıldı: 180,00 € nakit. Açıklama: cankurtaran piyangosu.') },
    { id: 'r2', label: B('Second seller', 'İkinci satıcı'), text: B('It did rain after lunch. We stood under the lifeboat’s awning and kept selling.', 'Öğleden sonra yağmur yağdı, doğru. Teknenin tentesinin altına girip satmaya devam ettik.') },
    { id: 'r3', label: B('Winner of the first prize', 'Birinci ödülün sahibi'), text: B('Ticket 052. I bought five at once, all in a row.', 'Bilet 052. Bir seferde beş tane almıştım, hepsi sıralı.') },
  ],
  answer: 'd6',
  proof: {
    question: B('What does the raffle sheet prove?', 'Piyango çizelgesi neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('€100 of the takings never reached the bank.', 'Hasılatın 100 €’su bankaya hiç ulaşmadı.') },
      { id: 'b', text: B('The draw was rigged.', 'Çekilişte hile yapıldı.') },
      { id: 'c', text: B('The second seller kept some tickets.', 'İkinci satıcı bazı biletleri kendine ayırdı.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'The book held tickets 001 to 200, sold in order, and 141 to 200 were left. That is 140 tickets sold, not ninety: €280 at €2 each. Only €180 reached the bank. The tin went home with the treasurer and was counted there — €100 short.',
    'Koçanda 001’den 200’e bilet vardı, sırayla satıldı; 141’den 200’e kadarı kaldı. Demek ki doksan değil, 140 bilet satılmış: tanesi 2 €’dan 280 €. Bankaya yalnızca 180 € yatmış. Para kutusu saymanla eve gitmiş ve orada sayılmış; 100 € eksik.',
  ),
};

export const dartsHand: ColdCase = {
  id: 'cc-darts-hand',
  trick: 'handedness',
  title: B('The key in the left hand', 'Sol eldeki anahtar'),
  premise: B(
    'In the night the harbour master’s new car was scratched from bumper to bumper with a key. The camera on the fish hall shows a hooded figure doing it left-handed. Bent Ostby, who lost his berth to the harbour master in May, says it cannot have been him.',
    'Gece liman başkanının yeni arabası bir uçtan bir uca anahtarla çizilmiş. Balık halinin kamerası kapüşonlu birinin bunu sol eliyle yaptığını gösteriyor. Mayısta yerini liman başkanına kaptıran Bent Ostby, kendisi olamayacağını söylüyor.',
  ),
  document: {
    kind: 'notice',
    title: B('The Anchor darts league — team sheet', 'Anchor dart ligi — takım listesi'),
    lines: [
      { id: 'd1', text: B('THE ANCHOR DARTS LEAGUE · Autumn season · Team: The Anchor B', 'ANCHOR DART LİGİ · Sonbahar sezonu · Takım: Anchor B') },
      { id: 'd2', text: B('Captain: Tove Nesse, landlady. Home matches on Tuesdays at 20:00.', 'Kaptan: Tove Nesse, işletmeci. İç saha maçları salı 20:00’de.') },
      { id: 'd3', text: B('Players and throwing hand, for the marker at the oche:', 'Oyuncular ve hangi elle attıkları, atış çizgisindeki hakem için:') },
      { id: 'd4', text: B('1. B. Ostby — throws left. Season average 52.4.', '1. B. Ostby — sol elle atar. Sezon ortalaması 52,4.') },
      { id: 'd5', text: B('2. M. Fjord — throws right. Season average 47.9.', '2. M. Fjord — sağ elle atar. Sezon ortalaması 47,9.') },
      { id: 'd6', text: B('3. H. Sjö — throws right. Season average 44.1.', '3. H. Sjö — sağ elle atar. Sezon ortalaması 44,1.') },
      { id: 'd7', text: B('4. T. Wiik — throws right. Season average 39.0.', '4. T. Wiik — sağ elle atar. Sezon ortalaması 39,0.') },
      { id: 'd8', text: B('Fees: €15 a player for the season, paid at the bar. Kit is your own.', 'Aidat: oyuncu başı sezonluk 15 €, barda ödenir. Oklar herkesin kendisine ait.') },
    ],
  },
  suspect: {
    name: 'Bent Ostby',
    role: B('fisherman, lost his berth in May', 'balıkçı, mayısta yerini kaybetti'),
    claim: B(
      'I do everything with my right hand, Detective — write, eat, throw, the lot. Always have. Whoever you’ve got on that camera, working left-handed, it isn’t me.',
      'Ben her şeyi sağ elimle yaparım, Komiser; yazarım, yerim, atarım, ne varsa. Hep öyleydi. O kamerada sol eliyle çalışan her kimse, ben değilim.',
    ),
  },
  records: [
    { id: 'r1', label: B('Fish hall camera', 'Balık hali kamerası'), text: B('02:14–02:17: a figure in a dark hood walks the length of the car, key in the left hand.', '02:14–02:17: koyu kapüşonlu biri arabanın boyunca yürüyor, anahtar sol elinde.') },
    { id: 'r2', label: B('Harbour master', 'Liman başkanı'), text: B('Ostby told me in May I’d regret taking his berth. In front of witnesses.', 'Ostby mayısta, yerini aldığım için pişman olacağımı söyledi. Tanıkların önünde.') },
    { id: 'r3', label: B('Tove Nesse, the Anchor', 'Tove Nesse, Anchor'), text: B('Bent was at the bar till we closed at one. Drank more than usual and left alone.', 'Bent birde kapatana kadar bardaydı. Her zamankinden fazla içti, yalnız çıktı.') },
  ],
  answer: 'd4',
  proof: {
    question: B('What does the team sheet prove?', 'Takım listesi neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('Ostby does use his left hand: the camera cannot clear him.', 'Ostby sol elini kullanıyor: kamera onu aklayamaz.') },
      { id: 'b', text: B('Ostby scratched the car.', 'Arabayı Ostby çizdi.') },
      { id: 'c', text: B('The camera picture is mirrored.', 'Kamera görüntüsü ters çevrilmiş.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'Ostby says he does everything right-handed, throwing included. His own team sheet says he throws left — written down so the marker knows where to stand. A left-handed vandal on camera no longer rules him out. It does not yet prove he held the key.',
    'Ostby atış dahil her şeyi sağ eliyle yaptığını söylüyor. Kendi takım listesi sol elle attığını yazıyor; hakem nerede duracağını bilsin diye. Kameradaki solak kişi artık onu dışarıda bırakmıyor. Anahtarı onun tuttuğunu ise henüz kanıtlamıyor.',
  ),
};

export const thursdayMarket: ColdCase = {
  id: 'cc-thursday-market',
  trick: 'calendar',
  title: B('Market day', 'Perşembe pazarı'),
  premise: B(
    'On the 5th someone forced the back window of the bait shop on Ostkai between nine and noon and took the till float. Erik Bakke owes the owner €400. He says he spent that whole morning on his fish stall at the harbour market.',
    'Ayın 5’inde biri dokuzla öğlen arasında Ostkai’deki yem dükkânının arka penceresini zorlayıp kasadaki bozuk parayı almış. Erik Bakke’nin dükkân sahibine 400 € borcu var. O sabahın tamamını liman pazarındaki balık tezgâhında geçirdiğini söylüyor.',
  ),
  document: {
    kind: 'log',
    title: B('Harbour market — warden’s book, June', 'Liman pazarı — zabıta defteri, haziran'),
    lines: [
      { id: 'd1', text: B('HARBOUR MARKET · Warden’s book · June', 'LİMAN PAZARI · Zabıta defteri · Haziran') },
      { id: 'd2', text: B('Market every Thursday, 08:00–13:00, Harbour Square. Stall fee €12, paid before 09:00.', 'Pazar her perşembe 08:00–13:00, Liman Meydanı. Tezgâh ücreti 12 €, 09:00’dan önce ödenir.') },
      { id: 'd3', text: B('Thursday 4 June — 31 stalls, fees €372. Rain until ten, then dry.', '4 Haziran Perşembe — 31 tezgâh, ücret 372 €. Saat ona kadar yağmur, sonra kuru hava.') },
      { id: 'd4', text: B('Stall 9, E. Bakke, smoked fish. Fee paid 07:50.', '9 numaralı tezgâh, E. Bakke, füme balık. Ücret 07:50’de ödendi.') },
      { id: 'd5', text: B('Complaint about a dog off its lead near the bread stall. Owner spoken to.', 'Ekmek tezgâhının yanında tasmasız köpek şikâyeti. Sahibiyle konuşuldu.') },
      { id: 'd6', text: B('Lost property: one child’s glove, blue. Kept at the harbour office.', 'Kayıp eşya: bir çocuk eldiveni, mavi. Liman idaresinde duruyor.') },
      { id: 'd7', text: B('Note: the warden is away the week of the 15th; the deputy keeps the book.', 'Not: zabıta, ayın 15’inin olduğu hafta izinde; defteri yardımcısı tutacak.') },
    ],
  },
  suspect: {
    name: 'Erik Bakke',
    role: B('fishmonger, stall 9', 'balıkçı, 9 numaralı tezgâh'),
    claim: B(
      'The fifth? That was the Thursday, Detective — market day. I was on stall 9 from eight till one selling smoked fish. Thirty people saw me. I didn’t go near Ostkai.',
      'Ayın beşi mi? O gün perşembeydi, Komiser, pazarın kurulduğu gün. Sekizden bire kadar 9 numaralı tezgâhta füme balık sattım. Otuz kişi gördü beni. Ostkai’nin yanına bile gitmedim.',
    ),
  },
  records: [
    { id: 'r1', label: B('Police note', 'Polis notu'), text: B('Bait shop, Ostkai: break-in on the 5th between 09:00 and 12:00. Back window forced, float of about €150 gone.', 'Yem dükkânı, Ostkai: ayın 5’inde 09:00–12:00 arası hırsızlık. Arka pencere zorlanmış, yaklaşık 150 € bozuk para gitmiş.') },
    { id: 'r2', label: B('Bait shop owner', 'Yem dükkânının sahibi'), text: B('Erik’s owed me €400 since Easter. He knows where I keep the float.', 'Erik’in paskalyadan beri bana 400 € borcu var. Bozuk parayı nerede tuttuğumu bilir.') },
    { id: 'r3', label: B('Baker, next stall', 'Fırıncı, yan tezgâh'), text: B('Erik’s always on stall 9 on market day. Wet morning, that Thursday.', 'Erik pazarda hep 9 numarada olur. O perşembe sabah ıslaktı.') },
  ],
  answer: 'd3',
  proof: {
    question: B('What does the warden’s book prove?', 'Zabıta defteri neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('Bakke’s alibi belongs to the day before: there was no market on the 5th.', 'Bakke’nin mazereti bir önceki güne ait: ayın 5’inde pazar yoktu.') },
      { id: 'b', text: B('The warden wrote down the wrong date.', 'Zabıta tarihi yanlış yazmış.') },
      { id: 'c', text: B('Bakke broke into the bait shop.', 'Yem dükkânına Bakke girdi.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'The market is on Thursdays, and the warden’s book puts that Thursday on 4 June. The 5th was the day after — no market at all. Bakke’s thirty witnesses saw him on the 4th. On the morning of the break-in he has nobody.',
    'Pazar perşembe günleri kuruluyor ve zabıta defteri o perşembeyi 4 Haziran olarak yazıyor. Ayın 5’i ertesi gün; pazar yok. Bakke’nin otuz tanığı onu 4’ünde görmüş. Hırsızlığın olduğu sabah için kimsesi yok.',
  ),
};

export const mondayPaper: ColdCase = {
  id: 'cc-monday-paper',
  trick: 'photo',
  title: B('The window photograph', 'Vitrin fotoğrafı'),
  premise: B(
    'Goldsmith Cecilie Brun reports that her window display was stolen in the night of Saturday to Sunday and claims €18,000 from her insurer. As proof of what was in the window, she sends a photo she says she took on Saturday at closing time.',
    'Kuyumcu Cecilie Brun, cumartesiyi pazara bağlayan gece vitrinindeki takıların çalındığını bildiriyor ve sigortasından 18.000 € istiyor. Vitrinde ne olduğunu kanıtlamak için cumartesi kapanışta çektiğini söylediği bir fotoğraf gönderiyor.',
  ),
  document: {
    kind: 'report',
    title: B('Insurer’s note on the photo sent by C. Brun', 'Sigortacının notu: C. Brun’un gönderdiği fotoğraf'),
    lines: [
      { id: 'd1', text: B('Photo sent by email on Tuesday 25 November, 09:12. Taken from the street, through the window.', 'Fotoğraf 25 Kasım Salı 09:12’de e-postayla geldi. Sokaktan, camın dışından çekilmiş.') },
      { id: 'd2', text: B('Left: six gold rings on a velvet stand, price tags from €450 to €1,900.', 'Solda: kadife bir altlıkta altı altın yüzük, etiketler 450 € ile 1.900 € arası.') },
      { id: 'd3', text: B('Centre: a pearl necklace on a bust, tagged €3,200.', 'Ortada: büstün üstünde inci kolye, etiketi 3.200 €.') },
      { id: 'd4', text: B('Right: four watches; two tags legible, €2,100 and €2,650.', 'Sağda: dört saat; iki etiket okunuyor, 2.100 € ve 2.650 €.') },
      { id: 'd5', text: B('Behind the glass, on the counter: a Hallstedt Post, front page readable, dated Monday 24 November.', 'Camın ardında, tezgâhta: bir Hallstedt Postası, ön sayfası okunuyor, tarih 24 Kasım Pazartesi.') },
      { id: 'd6', text: B('Reflected in the glass: street lamps lit, the sky dark.', 'Camdaki yansımada sokak lambaları yanıyor, gökyüzü karanlık.') },
      { id: 'd7', text: B('The sign on the shop door is turned to CLOSED.', 'Dükkân kapısındaki tabela KAPALI tarafına çevrilmiş.') },
    ],
  },
  suspect: {
    name: 'Cecilie Brun',
    role: B('goldsmith, Strandvej', 'kuyumcu, Strandvej'),
    claim: B(
      'I took that picture on Saturday at closing, Detective, just before I locked up. Everything in it was in the window when the thief came that night. By Sunday morning it was all gone.',
      'O fotoğrafı cumartesi kapanışta çektim, Komiser, kilitlemeden hemen önce. İçinde ne görüyorsanız, o gece hırsız geldiğinde vitrindeydi. Pazar sabahı hepsi gitmişti.',
    ),
  },
  records: [
    { id: 'r1', label: B('Police, call log', 'Polis, çağrı kaydı'), text: B('Sunday 23 November, 08:40: break-in reported at Brun Gold, Strandvej. Door glass broken, window empty.', '23 Kasım Pazar, 08:40: Strandvej’deki Brun Kuyumculuk’ta hırsızlık bildirildi. Kapı camı kırık, vitrin boş.') },
    { id: 'r2', label: B('Neighbour, bakery', 'Komşu, fırın'), text: B('Cecilie photographs her window most Saturdays for her shop page.', 'Cecilie çoğu cumartesi dükkânının sayfası için vitrinin fotoğrafını çeker.') },
    { id: 'r3', label: B('Insurer', 'Sigorta şirketi'), text: B('Claim no. 7781: window display stolen, €18,000. Photo asked for on Monday.', 'Hasar dosyası no. 7781: vitrin takıları çalındı, 18.000 €. Fotoğraf pazartesi istendi.') },
  ],
  answer: 'd5',
  proof: {
    question: B('What does the photo prove?', 'Fotoğraf neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('It was taken on Monday or later, with the jewellery back in the window.', 'Pazartesi ya da sonra çekilmiş; takılar yine vitrinde.') },
      { id: 'b', text: B('The newspaper came out a day early.', 'Gazete bir gün erken çıkmış.') },
      { id: 'c', text: B('The thief came back on Monday.', 'Hırsız pazartesi geri gelmiş.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'On the counter behind the glass lies Monday’s paper, dated 24 November. A photo with Monday’s paper in it was not taken on Saturday. It was taken after the break-in, with the “stolen” rings, necklace and watches back in the window — after she had already asked her insurer for €18,000.',
    'Camın arkasındaki tezgâhta 24 Kasım tarihli pazartesi gazetesi duruyor. İçinde pazartesi gazetesi olan bir fotoğraf cumartesi çekilmiş olamaz. Hırsızlıktan sonra çekilmiş: “çalınan” yüzükler, kolye ve saatler yine vitrinde. Hem de sigortadan 18.000 € istedikten sonra.',
  ),
};

export const toolStore: ColdCase = {
  id: 'cc-tool-store',
  trick: 'inventory',
  title: B('Three drills', 'Üç matkap'),
  premise: B(
    'Three cordless drills have gone from the Norrhavn boatyard, and a pawnshop in Lindby bought three of the same make. Storeman Jens Tangen says they vanished from the hull shed, not from his store, because they were never brought back.',
    'Norrhavn tersanesinden üç şarjlı matkap kaybolmuş; Lindby’de bir rehinci de aynı markadan üç matkap satın almış. Ambar sorumlusu Jens Tangen matkapların kendi ambarından değil, tekne hangarından gittiğini, çünkü hiç geri getirilmediklerini söylüyor.',
  ),
  document: {
    kind: 'log',
    title: B('Norrhavn boatyard — tool store ledger', 'Norrhavn tersanesi — alet ambarı defteri'),
    lines: [
      { id: 'd1', text: B('NORRHAVN BOATYARD · Tool store ledger · week 12 · storeman J. Tangen', 'NORRHAVN TERSANESİ · Alet ambarı defteri · 12. hafta · ambar sorumlusu J. Tangen') },
      { id: 'd2', text: B('Monday 08:00 — opening count: cordless drills 8, angle grinders 4, sanders 6.', 'Pazartesi 08:00 — açılış sayımı: şarjlı matkap 8, avuç taşlama 4, zımpara makinesi 6.') },
      { id: 'd3', text: B('Tuesday 07:30 — signed out to P. Aune for the hull job: drills 3, grinder 1. Grinder back at 16:10.', 'Salı 07:30 — tekne işi için P. Aune’ye zimmetlendi: matkap 3, taşlama 1. Taşlama 16:10’da geri geldi.') },
      { id: 'd4', text: B('Wednesday 12:00 — returned by P. Aune: drills 3. Received and signed, J. T.', 'Çarşamba 12:00 — P. Aune iade etti: matkap 3. Teslim alındı, imza J. T.') },
      { id: 'd5', text: B('Thursday — store shut for the afternoon. Key with the storeman.', 'Perşembe — ambar öğleden sonra kapalı. Anahtar ambar sorumlusunda.') },
      { id: 'd6', text: B('Friday 16:00 — closing count: drills 5, angle grinders 4, sanders 6.', 'Cuma 16:00 — kapanış sayımı: matkap 5, avuç taşlama 4, zımpara makinesi 6.') },
      { id: 'd7', text: B('Nothing leaves the store unsigned. Shortages to the foreman the same day.', 'Ambardan imzasız hiçbir şey çıkmaz. Eksik aynı gün ustabaşına bildirilir.') },
    ],
  },
  suspect: {
    name: 'Jens Tangen',
    role: B('storeman, Norrhavn boatyard', 'ambar sorumlusu, Norrhavn tersanesi'),
    claim: B(
      'Those three drills went missing in the hull shed, Detective. Aune never brought them back — I’ve been chasing him all week. Nothing goes out of my store without a signature, and nothing went.',
      'O üç matkap tekne hangarında kayboldu, Komiser. Aune onları hiç geri getirmedi, bütün hafta peşinden koştum. Benim ambarımdan imzasız bir şey çıkmaz; çıkmadı da.',
    ),
  },
  records: [
    { id: 'r1', label: B('P. Aune, shipwright', 'P. Aune, tekne ustası'), text: B('We needed those drills on the hull all week. Somebody’s been selling tools in Lindby.', 'Bütün hafta teknede o matkaplara ihtiyacımız vardı. Biri Lindby’de alet satıyor.') },
    { id: 'r2', label: B('Pawnshop, Lindby', 'Rehinci, Lindby'), text: B('Three cordless drills, that make, bought on Thursday afternoon. The seller gave no name.', 'O markadan üç şarjlı matkap, perşembe öğleden sonra alındı. Satıcı ad vermedi.') },
    { id: 'r3', label: B('Yard foreman', 'Ustabaşı'), text: B('Jens has the only key to the store. He shut early on Thursday — dentist, he said.', 'Ambarın tek anahtarı Jens’te. Perşembe erken kapattı; dişçiye gidiyorum, dedi.') },
  ],
  answer: 'd4',
  proof: {
    question: B('What does the ledger prove?', 'Defter neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('The drills came back into the store and vanished from there.', 'Matkaplar ambara geri girmiş ve oradan kaybolmuş.') },
      { id: 'b', text: B('Aune sold the drills in Lindby.', 'Matkapları Lindby’de Aune sattı.') },
      { id: 'c', text: B('The Monday count was wrong.', 'Pazartesi sayımı yanlıştı.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'Tangen says the drills never came back. His own ledger says they did: three drills returned on Wednesday at noon, received and signed “J. T.”. So they were in his store on Thursday, when he shut early and three drills were sold in Lindby — and on Friday his count was three short.',
    'Tangen matkapların hiç geri gelmediğini söylüyor. Kendi defteri geldiğini söylüyor: çarşamba öğlen üç matkap iade edilmiş, teslim alan “J. T.” diye imzalamış. Yani perşembe günü ambardaydılar; o gün ambarı erken kapattı, Lindby’de de üç matkap satıldı. Cuma sayımında da üç eksik çıktı.',
  ),
};

export const flatCalm: ColdCase = {
  id: 'cc-flat-calm',
  trick: 'weather',
  title: B('A good westerly', 'Güzel bir batı rüzgârı'),
  premise: B(
    'During Saturday’s regatta afternoon someone emptied the cash box under the yacht club bar. Mons Lykke, a member with money troubles, says he was out sailing alone for two hours and only came in after the theft.',
    'Cumartesi, yelken yarışının yapılacağı öğleden sonra biri yat kulübünün barının altındaki para kutusunu boşaltmış. Parası sıkışık bir üye olan Mons Lykke, iki saat tek başına yelkenle denizde olduğunu, ancak hırsızlıktan sonra döndüğünü söylüyor.',
  ),
  document: {
    kind: 'log',
    title: B('Hallstedt Yacht Club — steward’s day book', 'Hallstedt Yat Kulübü — kâhya defteri'),
    lines: [
      { id: 'd1', text: B('HALLSTEDT YACHT CLUB · Steward’s day book · Saturday 9 August · steward U. Rehn', 'HALLSTEDT YAT KULÜBÜ · Kâhya defteri · 9 Ağustos Cumartesi · kâhya U. Rehn') },
      { id: 'd2', text: B('11:00 Bar opened. Float in the till: €150.', '11:00 Bar açıldı. Kasada bozuk para: 150 €.') },
      { id: 'd3', text: B('12:30 Lunch for 22 members on the terrace. Takings so far €384.', '12:30 Terasta 22 üyeye öğle yemeği. O ana kadar hasılat 384 €.') },
      { id: 'd4', text: B('14:00 Regatta briefing in the lounge. Members waiting on the jetty for the start.', '14:00 Salonda yarış brifingi. Üyeler başlangıç için iskelede bekliyor.') },
      { id: 'd5', text: B('14:20 Bar left alone for about ten minutes while I helped on the jetty.', '14:20 İskeleye yardıma çıktığım için bar on dakika kadar boş kaldı.') },
      { id: 'd6', text: B('15:40 Cash box under the counter found empty: about €600 gone.', '15:40 Tezgâhın altındaki para kutusu boş bulundu: 600 € kadar gitmiş.') },
      { id: 'd7', text: B('15:50 Police called. 16:10 M. Lykke tied up his dinghy at the club jetty and came into the bar.', '15:50 Polis çağrıldı. 16:10 M. Lykke botunu kulüp iskelesine bağlayıp bara geldi.') },
    ],
  },
  suspect: {
    name: 'Mons Lykke',
    role: B('member, Hallstedt Yacht Club', 'üye, Hallstedt Yat Kulübü'),
    claim: B(
      'I was out sailing from two till ten past four, Detective. A good westerly — I went out past the light and back on one tack. Ask anyone on the jetty, they saw me come in.',
      'İkiden dördü on geçeye kadar denizdeydim, Komiser. Güzel bir batı rüzgârı vardı; fenerin açığına kadar gidip hiç tramola atmadan döndüm. İskelede kime sorsanız gelişimi görmüştür.',
    ),
  },
  records: [
    { id: 'r1', label: B('Constable O. Viken', 'Polis memuru O. Viken'), text: B('No forced entry. The cash box key hangs on a hook behind the bar.', 'Zorlama yok. Para kutusunun anahtarı barın arkasında bir çivide asılı.') },
    { id: 'r2', label: B('Club member', 'Kulüp üyesi'), text: B('Mons was down by the jetty at two in his sailing gear. I remember the yellow jacket.', 'Mons ikide yelken kıyafetleriyle iskelenin oradaydı. Sarı montunu hatırlıyorum.') },
    { id: 'r3', label: B('Harbour office, weather board', 'Liman idaresi, hava durumu panosu'), text: B('Saturday 9 August, 12:00–18:00: wind 0, flat calm, sea like glass. Regatta postponed for want of wind.', '9 Ağustos Cumartesi, 12:00–18:00: rüzgâr 0, tam durgunluk, deniz cam gibi. Yarış rüzgârsızlıktan ertelendi.') },
  ],
  answer: 'r3',
  proof: {
    question: B('What does the weather board prove?', 'Hava durumu panosu neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('There was no westerly to sail on: his two hours at sea are invented.', 'Yelken açacak bir batı rüzgârı yoktu: denizdeki iki saati uydurma.') },
      { id: 'b', text: B('Lykke rowed out instead.', 'Lykke bunun yerine kürek çekti.') },
      { id: 'c', text: B('The steward took the money.', 'Parayı kâhya aldı.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'From noon to six there was no wind at all — the regatta itself was postponed for want of it. Lykke’s “good westerly” and his trip past the light never happened. He was at the jetty at two, the bar stood empty at twenty past, and the dinghy he tied up at ten past four had not been far.',
    'Öğlenden altıya kadar hiç rüzgâr yoktu; yarışın kendisi bile rüzgârsızlıktan ertelendi. Lykke’nin “güzel batı rüzgârı” da fenerin açığına gidişi de olmamış. İkide iskeledeydi, bar yirmi geçe boş kaldı, dördü on geçe bağladığı bot da pek uzağa gitmemişti.',
  ),
};

export const masterCard: ColdCase = {
  id: 'cc-master-card',
  trick: 'access',
  title: B('Do not disturb', 'Lütfen rahatsız etmeyin'),
  premise: B(
    'A guest’s laptop was taken from room 12 of the Strand Hotel on Wednesday afternoon. There was no sign of force. Malin Ask, who cleans the first floor, says she never went into room 12 that day: the do-not-disturb sign was on.',
    'Çarşamba öğleden sonra Strand Oteli’nin 12 numaralı odasından bir misafirin dizüstü bilgisayarı alınmış. Zorlama izi yok. Birinci katı temizleyen Malin Ask o gün 12’ye hiç girmediğini söylüyor: kapıda “rahatsız etmeyin” levhası asılıymış.',
  ),
  document: {
    kind: 'log',
    title: B('Strand Hotel — door log, first floor', 'Strand Oteli — kapı kaydı, birinci kat'),
    lines: [
      { id: 'd1', text: B('STRAND HOTEL · Door log, 1st floor · Wednesday 15 October', 'STRAND OTELİ · Kapı kaydı, 1. kat · 15 Ekim Çarşamba') },
      { id: 'd2', text: B('09:40 · room 10 · master card 2 · open (cleaning)', '09:40 · oda 10 · ana kart 2 · açıldı (temizlik)') },
      { id: 'd3', text: B('10:05 · room 11 · master card 2 · open (cleaning)', '10:05 · oda 11 · ana kart 2 · açıldı (temizlik)') },
      { id: 'd4', text: B('10:40 · room 14 · master card 2 · open (cleaning)', '10:40 · oda 14 · ana kart 2 · açıldı (temizlik)') },
      { id: 'd5', text: B('11:30 · room 12 · do-not-disturb set from inside', '11:30 · oda 12 · “rahatsız etmeyin” içeriden etkinleştirildi') },
      { id: 'd6', text: B('13:15 · room 12 · door opened from inside · do-not-disturb still on', '13:15 · oda 12 · kapı içeriden açıldı · “rahatsız etmeyin” hâlâ etkin') },
      { id: 'd7', text: B('14:32 · room 12 · master card 2 · open', '14:32 · oda 12 · ana kart 2 · açıldı') },
      { id: 'd8', text: B('16:50 · room 12 · guest card · open', '16:50 · oda 12 · misafir kartı · açıldı') },
      { id: 'd9', text: B('Master card 1: front desk. Master card 2: housekeeping, 1st floor. Master card 3: night manager.', 'Ana kart 1: resepsiyon. Ana kart 2: kat hizmetleri, 1. kat. Ana kart 3: gece müdürü.') },
    ],
  },
  suspect: {
    name: 'Malin Ask',
    role: B('housekeeper, Strand Hotel', 'kat görevlisi, Strand Oteli'),
    claim: B(
      'I never went into twelve that day, Detective. The sign was on all day, and we don’t even knock when the sign’s on. I did ten, eleven and fourteen, that’s all.',
      'O gün on ikiye hiç girmedim, Komiser. Levha bütün gün asılıydı; levha asılıyken kapıyı çalmayız bile. On, on bir ve on dördü yaptım, o kadar.',
    ),
  },
  records: [
    { id: 'r1', label: B('Guest, room 12', 'Misafir, oda 12'), text: B('I went out at quarter past one and left the sign on. When I came back before five, the laptop was gone.', 'Biri çeyrek geçe çıktım, levhayı asılı bıraktım. Beşten önce döndüğümde bilgisayar yoktu.') },
    { id: 'r2', label: B('Front desk', 'Resepsiyon'), text: B('Malin had master card 2 all day, on its cord in her apron pocket.', 'Ana kart 2 bütün gün Malin’deydi, ipiyle önlüğünün cebinde.') },
    { id: 'r3', label: B('Hotel manager', 'Otel müdürü'), text: B('Master card 1 stayed in the front desk drawer all afternoon. Card 3 is locked up by day.', 'Ana kart 1 öğleden sonra boyunca resepsiyon çekmecesinde kaldı. Kart 3 gündüz kilit altında.') },
  ],
  answer: 'd7',
  proof: {
    question: B('What does the door log prove?', 'Kapı kaydı neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('Room 12 was opened with Ask’s card while the guest was out.', 'Misafir dışarıdayken 12 numara Ask’ın kartıyla açıldı.') },
      { id: 'b', text: B('The guest left his door unlocked.', 'Misafir kapısını kilitlemeden çıktı.') },
      { id: 'c', text: B('The night manager took the laptop.', 'Bilgisayarı gece müdürü aldı.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'At 14:32 room 12 was opened with master card 2 — housekeeping, first floor, the card that never left Ask’s apron. The guest had gone out at 13:15 with the sign still on. Ask says she never went into twelve. Her card says she did, alone, in the hour the laptop vanished.',
    '14:32’de 12 numaralı oda ana kart 2 ile açılmış: birinci kat temizlik kartı, Ask’ın önlüğünden hiç çıkmayan kart. Misafir 13:15’te levhayı asılı bırakıp çıkmıştı. Ask on ikiye hiç girmediğini söylüyor. Kartı ise girdiğini söylüyor; tek başına, bilgisayarın kaybolduğu saatte.',
  ),
};

export const nightExpress: ColdCase = {
  id: 'cc-night-express',
  trick: 'timetable',
  title: B('The night express', 'Gece ekspresi'),
  premise: B(
    'Liv Bremer, 17, did not come home from a party in Kroken on Saturday. She turned up unhurt at a friend’s in Lindby, and will not say how she got there. Her boyfriend, Axel Rønne, says he put her on the coach home to Hallstedt.',
    'On yedi yaşındaki Liv Bremer cumartesi Kroken’deki bir partiden eve dönmedi. Lindby’de bir arkadaşının evinde sağ salim çıktı ortaya; oraya nasıl gittiğini söylemiyor. Erkek arkadaşı Axel Rønne onu Hallstedt’e giden otobüse bindirdiğini söylüyor.',
  ),
  document: {
    kind: 'notice',
    title: B('Coach line 7 — notice to passengers', '7 numaralı otobüs hattı — yolculara duyuru'),
    lines: [
      { id: 'd1', text: B('COACH LINE 7 · Lindby – Kroken – Hallstedt · notice to passengers, from 1 October', '7 NUMARALI HAT · Lindby – Kroken – Hallstedt · yolculara duyuru, 1 Ekim’den itibaren') },
      { id: 'd2', text: B('Daytime coaches unchanged: every two hours from Lindby, calling at Kroken church, to Hallstedt.', 'Gündüz seferleri değişmedi: iki saatte bir Lindby’den kalkar, Kroken kilisesinde durur, Hallstedt’e gider.') },
      { id: 'd3', text: B('New: a night express on Fridays and Saturdays. Lindby dep. 23:30, Hallstedt bus station arr. 00:05.', 'Yeni: cuma ve cumartesi gece ekspresi. Lindby kalkış 23:30, Hallstedt otogar varış 00:05.') },
      { id: 'd4', text: B('The night express runs on the new inland road and does not pass through Kroken.', 'Gece ekspresi yeni iç yoldan gider; Kroken’den geçmez.') },
      { id: 'd5', text: B('Fares: single €3.80; night express €5. Cash or card on board.', 'Ücret: tek yön 3,80 €; gece ekspresi 5 €. Araçta nakit ya da kart.') },
      { id: 'd6', text: B('Saturday 4 October: every coach ran to time. No diversions reported by the drivers.', '4 Ekim Cumartesi: bütün seferler saatinde yapıldı. Şoförlerden güzergâh değişikliği bildirimi yok.') },
      { id: 'd7', text: B('Lost property from line 7 is kept at Hallstedt bus station.', '7 numaralı hatta unutulan eşyalar Hallstedt otogarında saklanır.') },
    ],
  },
  suspect: {
    name: 'Axel Rønne',
    role: B('Liv’s boyfriend, 18', 'Liv’in erkek arkadaşı, 18 yaşında'),
    claim: B(
      'I walked her to the church stop in Kroken and put her on the night express at about ten to twelve, Detective. I watched it pull away. Then I went home to bed. I don’t know how she ended up in Lindby.',
      'Onu Kroken’deki kilise durağına kadar götürdüm, on ikiye on kala gibi gece ekspresine bindirdim, Komiser. Kalkışını izledim. Sonra eve gidip yattım. Lindby’ye nasıl düştüğünü bilmiyorum.',
    ),
  },
  records: [
    { id: 'r1', label: B('Friend in Lindby', 'Lindby’deki arkadaşı'), text: B('Liv rang my door at about one. She’d been crying and wouldn’t say who brought her.', 'Liv saat bire doğru kapımı çaldı. Ağlamıştı; onu kimin getirdiğini söylemedi.') },
    { id: 'r2', label: B('Liv’s mother', 'Liv’in annesi'), text: B('Axel rang me at midnight to say she was on her way home.', 'Axel gece yarısı arayıp kızın eve doğru yola çıktığını söyledi.') },
    { id: 'r3', label: B('Neighbour in Kroken', 'Kroken’deki komşu'), text: B('A car with its lights off left the church car park around midnight.', 'Gece yarısına doğru farları kapalı bir araba kilisenin otoparkından çıktı.') },
  ],
  answer: 'd4',
  proof: {
    question: B('What does the notice prove?', 'Duyuru neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('Rønne did not see her onto the night express: it never came through Kroken.', 'Rønne onu gece ekspresine bindirmedi: ekspres Kroken’den hiç geçmedi.') },
      { id: 'b', text: B('Liv took a taxi to Lindby.', 'Liv Lindby’ye taksiyle gitti.') },
      { id: 'c', text: B('The coach was diverted that night.', 'Otobüs o gece güzergâh değiştirdi.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'The night express runs Lindby to Hallstedt on the inland road and never passes through Kroken; that Saturday every coach kept to its route. Nobody watched it pull away from the church stop. Rønne’s midnight call to her mother covered for something else — and Liv went the other way, to Lindby.',
    'Gece ekspresi Lindby’den Hallstedt’e iç yoldan gidiyor, Kroken’den hiç geçmiyor; o cumartesi de bütün seferler kendi güzergâhında kalmış. Kilise durağından kalkışını kimse izlemiş olamaz. Rønne’nin gece yarısı Liv’in annesini araması başka bir şeyi örtüyor. Liv de ters yöne, Lindby’ye gitmiş.',
  ),
};

export const firemanBoots: ColdCase = {
  id: 'cc-fireman-boots',
  trick: 'body',
  title: B('Small feet', 'Küçük ayaklar'),
  premise: B(
    'Someone threw minced meat laced with rat poison over the Rask family’s fence. Their dog was found in time and will live. By the fence: deep boot prints. Dag Furu, the neighbour who complained about the barking, says the prints cannot be his.',
    'Biri Rask ailesinin çitinin üstünden fare zehri katılmış kıyma atmış. Köpekleri zamanında bulundu, yaşayacak. Çitin dibinde derin bot izleri var. Havlamadan şikâyet eden komşu Dag Furu izlerin kendisine ait olamayacağını söylüyor.',
  ),
  document: {
    kind: 'log',
    title: B('Hallstedt volunteer fire brigade — kit issue list', 'Hallstedt gönüllü itfaiyesi — teçhizat zimmet listesi'),
    lines: [
      { id: 'd1', text: B('HALLSTEDT VOLUNTEER FIRE BRIGADE · Kit issue list · Station 2, Ostkai', 'HALLSTEDT GÖNÜLLÜ İTFAİYESİ · Teçhizat zimmet listesi · 2 numaralı istasyon, Ostkai') },
      { id: 'd2', text: B('Kit is tried on by the member at the station and signed for. No swaps.', 'Teçhizat istasyonda üyenin üstünde denenir ve imzayla teslim edilir. Değiş tokuş yok.') },
      { id: 'd3', text: B('D. Furu — helmet L, jacket XL, boots 45, gloves 10.', 'D. Furu — kask L, ceket XL, bot 45, eldiven 10.') },
      { id: 'd4', text: B('A. Toft — helmet M, jacket L, boots 42, gloves 9.', 'A. Toft — kask M, ceket L, bot 42, eldiven 9.') },
      { id: 'd5', text: B('S. Berg — helmet S, jacket M, boots 38, gloves 7.', 'S. Berg — kask S, ceket M, bot 38, eldiven 7.') },
      { id: 'd6', text: B('H. Lie — helmet L, jacket L, boots 43, gloves 9.', 'H. Lie — kask L, ceket L, bot 43, eldiven 9.') },
      { id: 'd7', text: B('Boots are leather with a steel toe cap. Old boots are handed back when new ones are issued.', 'Botlar deri, burnu çelik. Yenisi verilince eskisi geri alınır.') },
      { id: 'd8', text: B('Signed: station officer K. Fosse, 14 March.', 'İmza: istasyon amiri K. Fosse, 14 Mart.') },
    ],
  },
  suspect: {
    name: 'Dag Furu',
    role: B('neighbour, volunteer firefighter', 'komşu, gönüllü itfaiyeci'),
    claim: B(
      'Size forty-one, Detective. Small feet my whole life — my wife buys my shoes in the boys’ department. Whatever left those prints by the fence, it wasn’t me.',
      'Kırk bir numara giyerim, Komiser. Ömrüm boyu ayağım küçük oldu; ayakkabılarımı karım çocuk reyonundan alır. Çitin dibine o izleri her kim bıraktıysa, ben değilim.',
    ),
  },
  records: [
    { id: 'r1', label: B('Police, photo of the prints', 'Polis, iz fotoğrafı'), text: B('Prints by the fence: size 45, heavy heel, the outline of a steel toe cap in the mud.', 'Çitin dibindeki izler: 45 numara, ağır topuk, çamurda çelik burun hatları.') },
    { id: 'r2', label: B('Vet', 'Veteriner'), text: B('Rat poison in minced meat. The dog was lucky: brought in within the hour.', 'Kıymada fare zehri. Köpek şanslıydı: bir saat dolmadan getirildi.') },
    { id: 'r3', label: B('The Rask family', 'Rask ailesi'), text: B('Furu complained about the barking twice this month, once in writing.', 'Furu bu ay havlamadan iki kez şikâyet etti, biri yazılı.') },
  ],
  answer: 'd3',
  proof: {
    question: B('What does the kit list prove?', 'Zimmet listesi neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('Furu wears size 45: the prints are not ruled out by his feet.', 'Furu 45 numara giyiyor: ayak ölçüsü onu izlerden kurtarmıyor.') },
      { id: 'b', text: B('Someone borrowed Furu’s boots.', 'Biri Furu’nun botlarını ödünç aldı.') },
      { id: 'c', text: B('The station officer wrote the wrong size.', 'İstasyon amiri numarayı yanlış yazdı.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'Furu says he takes a 41. The fire brigade tried boots on his own feet and signed him out a 45, steel toe and all — the very size and the very toe cap pressed into the mud by the fence. His small feet are a story.',
    'Furu 41 giydiğini söylüyor. İtfaiye ise botu onun ayağında denemiş ve ona 45 numara, çelik burunlu bot zimmetlemiş. Çitin dibindeki çamura basılan da tam bu numara, tam bu burun. Küçük ayak hikâyesi uydurma.',
  ),
};

export const coldRoom: ColdCase = {
  id: 'cc-cold-room',
  trick: 'temperature',
  title: B('Warm as a kitchen', 'Mutfak gibi sıcak'),
  premise: B(
    'Fishmonger Greger Alm has claimed €3,590 from his insurer for fish that spoiled, he says, when his cold room broke down in the night. The insurer asked for the cold room’s own records.',
    'Balıkçı Greger Alm, soğuk odası gece arızalanınca balıklarının bozulduğunu söylüyor ve sigortasından 3.590 € istiyor. Sigorta şirketi soğuk odanın kendi kayıtlarını istedi.',
  ),
  document: {
    kind: 'report',
    title: B('Nordkyst Insurance — claim form, Alm & Son', 'Nordkyst Sigorta — hasar formu, Alm & Oğlu'),
    lines: [
      { id: 'd1', text: B('NORDKYST INSURANCE · Claim 4471 · Spoiled stock · Alm & Son, fish hall', 'NORDKYST SİGORTA · Hasar 4471 · Bozulan stok · Alm & Oğlu, balık hali') },
      { id: 'd2', text: B('Event: cold room 1 stopped in the night of 17–18 January; found warm at 06:40.', 'Olay: 1 numaralı soğuk oda 17–18 Ocak gecesi durdu; 06:40’ta ılık bulundu.') },
      { id: 'd3', text: B('Cod fillet, 140 kg at €14 a kg — €1,960.', 'Morina fileto, 140 kg, kilosu 14 € — 1.960 €.') },
      { id: 'd4', text: B('Salmon sides, 60 kg at €18 a kg — €1,080.', 'Somon, 60 kg, kilosu 18 € — 1.080 €.') },
      { id: 'd5', text: B('Prawns, 25 kg at €22 a kg — €550.', 'Karides, 25 kg, kilosu 22 € — 550 €.') },
      { id: 'd6', text: B('Total claimed: €3,590.', 'İstenen toplam: 3.590 €.') },
      { id: 'd7', text: B('Cause given: compressor failure. Repair invoice attached.', 'Belirtilen neden: kompresör arızası. Tamir faturası ekte.') },
      { id: 'd8', text: B('Stock taken to the Hallstedt waste station on 18 January. Signed: G. Alm, owner.', 'Stok 18 Ocak’ta Hallstedt atık istasyonuna götürüldü. İmza: G. Alm, sahibi.') },
    ],
  },
  suspect: {
    name: 'Greger Alm',
    role: B('fishmonger, owner of Alm & Son', 'balıkçı, Alm & Oğlu’nun sahibi'),
    claim: B(
      'The compressor died at about ten that night, Detective. When I opened up at twenty to seven the cold room was as warm as my kitchen. Three and a half thousand euros of fish, straight in the bin.',
      'Kompresör o gece ona doğru yandı, Komiser. Yediye yirmi kala açtığımda soğuk oda mutfağım kadar sıcaktı. Üç buçuk bin avroluk balık, doğru çöpe.',
    ),
  },
  records: [
    { id: 'r1', label: B('Cold room 1, temperature logger', '1 numaralı soğuk oda, sıcaklık kaydedici'), text: B('17–18 January, 20:00–07:00: lowest +1.9 °C, highest +2.2 °C. No alarm. Mains power throughout.', '17–18 Ocak, 20:00–07:00: en düşük +1,9 °C, en yüksek +2,2 °C. Alarm yok. Şebeke elektriği kesintisiz.') },
    { id: 'r2', label: B('Refrigeration engineer', 'Soğutma teknisyeni'), text: B('Compressor replaced on 18 January at Mr Alm’s request. He kept the old one.', 'Kompresör 18 Ocak’ta Alm Bey’in isteğiyle değiştirildi. Eskisini kendisi aldı.') },
    { id: 'r3', label: B('Waste station', 'Atık istasyonu'), text: B('G. Alm brought 12 crates of fish on 18 January, 09:30.', 'G. Alm 18 Ocak’ta saat 09:30’da 12 kasa balık getirdi.') },
  ],
  answer: 'r1',
  proof: {
    question: B('What does the logger prove?', 'Kaydedici neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('The cold room never warmed up: the fish did not spoil there.', 'Soğuk oda hiç ısınmadı: balık orada bozulmadı.') },
      { id: 'b', text: B('The logger was broken too.', 'Kaydedici de bozuktu.') },
      { id: 'c', text: B('The engineer damaged the compressor.', 'Kompresörü teknisyen bozdu.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'The cold room’s own logger stayed between +1.9 and +2.2 °C all night, with no alarm and no power cut. It was never “warm as a kitchen”. Whatever Alm threw away at the waste station had not spoiled in cold room 1 — and the new compressor was bought for a breakdown that did not happen.',
    'Soğuk odanın kendi kaydedicisi bütün gece +1,9 ile +2,2 °C arasında kalmış; alarm yok, elektrik kesintisi yok. Oda hiç “mutfak gibi sıcak” olmamış. Alm atık istasyonuna ne götürdüyse, 1 numaralı soğuk odada bozulmamıştı. Yeni kompresör de hiç yaşanmamış bir arıza için alınmış.',
  ),
};

export const plainAsDay: ColdCase = {
  id: 'cc-plain-as-day',
  trick: 'light',
  title: B('Plain as day', 'Gün gibi ortada'),
  premise: B(
    'At ten past five on a December afternoon a stone went through a classroom window at Kroken school. Ivar Moss, who lives across the road, says he saw the Rist boy throw it, face and all.',
    'Aralıkta bir öğleden sonra, beşi on geçe Kroken okulunun bir sınıf penceresine taş atıldı. Yolun karşısında oturan Ivar Moss taşı Rist’lerin oğlanının attığını, yüzüyle gözüyle gördüğünü söylüyor.',
  ),
  document: {
    kind: 'notice',
    title: B('Harbour office — almanac for the week', 'Liman idaresi — haftalık almanak'),
    lines: [
      { id: 'd1', text: B('HALLSTEDT HARBOUR OFFICE · Almanac for week 50 · 8–14 December', 'HALLSTEDT LİMAN İDARESİ · 50. hafta almanağı · 8–14 Aralık') },
      { id: 'd2', text: B('Sunset 15:29 to 15:33. Fully dark, twilight over, by 16:20 every day this week.', 'Gün batımı 15:29 ile 15:33 arası. Bu hafta her gün alacakaranlık 16:20’de biter, hava tamamen kararır.') },
      { id: 'd3', text: B('High water: mornings 06:10–09:40, evenings 18:30–22:05.', 'Yüksek su: sabah 06:10–09:40, akşam 18:30–22:05.') },
      { id: 'd4', text: B('Moon: new on 10 December. Small boats are reminded to carry lights from sunset to sunrise.', 'Ay: 10 Aralık’ta yeni ay. Küçük teknelere hatırlatma: gün batımından gün doğumuna kadar seyir feneri taşımak zorunlu.') },
      { id: 'd5', text: B('Outlook: overcast all week, light drizzle in the afternoons, wind south-west 3 to 4, easing in the evenings.', 'Beklenti: bütün hafta kapalı, öğleden sonraları hafif çisenti, rüzgâr güneybatıdan 3–4, akşamları hafifliyor.') },
      { id: 'd6', text: B('Christmas market on Harbour Square from Saturday 13 December, 10:00–18:00.', 'Liman Meydanı’nda yılbaşı pazarı 13 Aralık Cumartesi’den itibaren, 10:00–18:00.') },
      { id: 'd7', text: B('Harbour office open 08:00–16:00. Out of hours, ring the duty pilot.', 'Liman idaresi 08:00–16:00 açık. Mesai dışında nöbetçi kılavuz kaptanı arayın.') },
    ],
  },
  suspect: {
    name: 'Ivar Moss',
    role: B('neighbour across from the school', 'okulun karşısındaki komşu'),
    claim: B(
      'It was still light, Detective — ten past five, I’d just looked at the kitchen clock. I saw the Rist boy plain as day, face and all, throwing that stone. I’d know him anywhere.',
      'Hava daha aydınlıktı, Komiser; beşi on geçiyordu, mutfak saatine daha yeni bakmıştım. Rist’lerin oğlanını gün gibi gördüm, yüzü gözüyle, o taşı atarken. Nerede görsem tanırım.',
    ),
  },
  records: [
    { id: 'r1', label: B('School caretaker', 'Okul hademesi'), text: B('Alarm at 17:10, Thursday 11 December. A stone the size of a fist on the classroom floor.', 'Alarm 11 Aralık Perşembe 17:10’da çaldı. Sınıfın yerinde yumruk büyüklüğünde bir taş.') },
    { id: 'r2', label: B('Ola Rist, 15', 'Ola Rist, 15 yaşında'), text: B('I was at football practice till half five. The coach can tell you.', 'Beş buçuğa kadar futbol antrenmanındaydım. Hocaya sorun.') },
    { id: 'r3', label: B('Headteacher', 'Okul müdürü'), text: B('Mr Moss has written to me twice this term about the school bins.', 'Moss Bey bu dönem okulun çöp kutuları için bana iki kez yazdı.') },
  ],
  answer: 'd2',
  proof: {
    question: B('What does the almanac prove?', 'Almanak neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('Moss saw nobody “plain as day” at 17:10: it was fully dark.', 'Moss 17:10’da kimseyi “gün gibi” görmedi: hava kapkaranlıktı.') },
      { id: 'b', text: B('The kitchen clock was wrong.', 'Mutfak saati yanlıştı.') },
      { id: 'c', text: B('Ola Rist threw the stone.', 'Taşı Ola Rist attı.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'That week it was fully dark by 16:20, and the window broke at 17:10 — fifty minutes into the night, under an overcast sky. Nobody saw a face “plain as day”. Moss’s identification of the boy is false, and a neighbour with a grudge against the school is the one telling it.',
    'O hafta hava 16:20’de tamamen kararıyordu; cam 17:10’da kırıldı: hava kararalı elli dakika olmuştu, gökyüzü de bulutluydu. Kimse bir yüzü “gün gibi” göremezdi. Moss’un teşhisi yanlış; bunu anlatan da okulla arası bozuk bir komşu.',
  ),
};

export const blueTrail: ColdCase = {
  id: 'cc-blue-trail',
  trick: 'distance',
  title: B('The short loop', 'Kısa tur'),
  premise: B(
    'On Saturday afternoon the donation box for the Måsnes lighthouse was prised off its post on the viewing platform and found empty in the heather. Hedda Lie, who was walking in the reserve, says she never went near the lighthouse.',
    'Cumartesi öğleden sonra Måsnes fenerinin bağış kutusu seyir terasındaki direğinden sökülmüş, fundalıkta boş bulunmuş. O sırada koruma alanında yürüyüş yapan Hedda Lie fenerin yakınına bile gitmediğini söylüyor.',
  ),
  document: {
    kind: 'notice',
    title: B('Måsnes nature reserve — trail board at the car park', 'Måsnes tabiat koruma alanı — otoparktaki parkur panosu'),
    lines: [
      { id: 'd1', text: B('MÅSNES NATURE RESERVE · Trails from this car park', 'MÅSNES TABİAT KORUMA ALANI · Bu otoparktan başlayan parkurlar') },
      { id: 'd2', text: B('Blue trail: 3.2 km loop through the pine wood. Flat. About 50 minutes.', 'Mavi parkur: çam ormanında 3,2 km’lik tur. Düz. Yaklaşık 50 dakika.') },
      { id: 'd3', text: B('Red trail: 9.5 km loop along the cliffs, past the lighthouse and its viewing platform. About 2 h 30.', 'Kırmızı parkur: falezler boyunca 9,5 km’lik tur, fenerin ve seyir terasının önünden geçer. Yaklaşık 2 sa 30 dk.') },
      { id: 'd4', text: B('There are no other paths. The two trails share only the first 400 m from the car park.', 'Başka yol yok. İki parkur yalnızca otoparktan sonraki ilk 400 m’yi paylaşır.') },
      { id: 'd5', text: B('Dogs on a lead. No fires. Keep behind the fence on the cliff path.', 'Köpekler tasmalı. Ateş yakmak yasak. Falez yolunda çitin içinde kalın.') },
      { id: 'd6', text: B('Donation box for the lighthouse restoration on the viewing platform. Thank you!', 'Fener onarımı için bağış kutusu seyir terasında. Teşekkürler!') },
      { id: 'd7', text: B('Car park free. Gate locked at 20:00 from October to March.', 'Otopark ücretsiz. Ekimden marta kadar kapı 20:00’de kilitlenir.') },
    ],
  },
  suspect: {
    name: 'Hedda Lie',
    role: B('walker, Hallstedt', 'yürüyüşçü, Hallstedt'),
    claim: B(
      'I only did the blue trail, Detective — the short one through the wood, and slowly, my knee’s bad. Left the car at twenty to one, back before quarter to three. I never went near the lighthouse.',
      'Ben sadece mavi parkuru yürüdüm, Komiser; ormandaki kısa olanı, o da yavaş yavaş, dizim ağrıyor. Arabadan bire yirmi kala çıktım, üçe çeyrek kala dönmüştüm. Fenerin yanına bile gitmedim.',
    ),
  },
  records: [
    { id: 'r1', label: B('Hedda Lie’s fitness watch', 'Hedda Lie’nin akıllı saati'), text: B('Saturday 20 September: walk, 12:41–14:43. Distance 9.6 km, 12,880 steps.', '20 Eylül Cumartesi: yürüyüş, 12:41–14:43. Mesafe 9,6 km, 12.880 adım.') },
    { id: 'r2', label: B('Reserve warden', 'Koruma alanı bekçisi'), text: B('The box was full at noon. At three it was in the heather below the platform, empty.', 'Kutu öğlen doluydu. Üçte terasın altındaki fundalıkta boş yatıyordu.') },
    { id: 'r3', label: B('Another walker', 'Başka bir yürüyüşçü'), text: B('The car park was nearly empty. Two cars, a bike, and a lot of wind.', 'Otopark neredeyse boştu. İki araba, bir bisiklet, bir de bol rüzgâr.') },
  ],
  answer: 'r1',
  proof: {
    question: B('What does the watch prove?', 'Saat neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('She walked the red trail, past the lighthouse.', 'Kırmızı parkuru yürümüş, fenerin önünden geçmiş.') },
      { id: 'b', text: B('She walked the blue trail three times.', 'Mavi parkuru üç kez yürümüş.') },
      { id: 'c', text: B('She took the donation box.', 'Bağış kutusunu o aldı.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'Her watch logged 9.6 km between 12:41 and 14:43. The blue trail is 3.2 km; the red trail, past the lighthouse, is 9.5. There are no other paths, and a bad knee does not walk the short loop three times in two hours. She walked the cliffs and passed the box.',
    'Saati 12:41 ile 14:43 arasında 9,6 km kaydetmiş. Mavi parkur 3,2 km; fenerin önünden geçen kırmızı parkur 9,5. Başka yol yok; ağrıyan bir diz de kısa turu iki saatte üç kez dönmez. Falezleri yürümüş, kutunun önünden geçmiş.',
  ),
};
