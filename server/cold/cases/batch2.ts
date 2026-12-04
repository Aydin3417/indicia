// SERVER-ONLY. Cold cases #6–#10. See batch1.ts for the rules.
import { B, type ColdCase } from '../types.ts';

export const glasses: ColdCase = {
  id: 'cc-two-glasses',
  trick: 'arithmetic',
  title: B('One glass of red', 'Bir kadeh kırmızı'),
  premise: B(
    'On Friday night a fish-quota buyer staying above the Anchor was robbed in his room: someone knocked, pushed in and took his briefcase. His rival, Jon Halvorsen, was drinking downstairs at the time. Halvorsen says he sat alone all evening.',
    'Cuma gecesi Anchor’ın üst katında kalan bir balık kotası alıcısı odasında soyulmuş: biri kapıyı çalmış, içeri dalmış, evrak çantasını almış. Rakibi Jon Halvorsen o sırada aşağıda içiyormuş. Halvorsen bütün akşam tek başına oturduğunu söylüyor.',
  ),
  document: {
    kind: 'receipt',
    title: B('The Anchor — bill for table 6', 'Anchor — 6 numaralı masanın hesabı'),
    lines: [
      { id: 'd1', text: B('THE ANCHOR · bar and rooms · Ostkai 9, Hallstedt', 'ANCHOR · bar ve pansiyon · Ostkai 9, Hallstedt') },
      { id: 'd2', text: B('Table 6 · covers: 1 · served by Maja', 'Masa 6 · kişi sayısı: 1 · garson: Maja') },
      { id: 'd3', text: B('Friday 21 November · table opened 21:12', '21 Kasım Cuma · masa açılışı 21:12') },
      { id: 'd4', text: B('House red, by the glass ........ €13.00', 'Ev şarabı, kırmızı, kadeh ........ 13,00 €') },
      { id: 'd5', text: B('Sparkling water ........ €2.50', 'Maden suyu ........ 2,50 €') },
      { id: 'd6', text: B('Salted almonds ........ €3.00', 'Tuzlu badem ........ 3,00 €') },
      { id: 'd7', text: B('Total ........ €18.50 · paid in cash · table closed 22:47', 'Toplam ........ 18,50 € · nakit ödendi · masa kapanışı 22:47') },
      { id: 'd8', text: B('Tonight in the back room: accordion from 21:30. The kitchen closes at 22:00.', 'Bu akşam arka salonda: 21:30’dan itibaren akordeon. Mutfak 22:00’de kapanır.') },
      { id: 'd9', text: B('Rooms upstairs from €60 a night, breakfast included. Ask at the bar.', 'Üst katta odalar, gecesi 60 €’dan başlayan fiyatlarla, kahvaltı dahil. Barda sorun.') },
      { id: 'd10', text: B('Service not included. Tips go in the lifeboat jar at the end of the bar — thank you!', 'Servis ücreti dahil değildir. Bahşişler barın ucundaki cankurtaran kumbarasına; teşekkürler!') },
    ],
  },
  suspect: {
    name: 'Jon Halvorsen',
    role: B('fish-quota trader, the victim’s rival', 'balık kotası tüccarı, mağdurun rakibi'),
    claim: B(
      'I sat in the corner on my own, Detective. One glass of red, a water, some almonds. I paid and I left. I didn’t talk to a soul, and I certainly didn’t bring anyone a drink upstairs.',
      'Köşede tek başıma oturdum, Komiser. Bir kadeh kırmızı, bir su, biraz badem. Hesabı ödedim, çıktım. Kimseyle tek kelime konuşmadım, yukarıya kimseye içki falan da götürmedim.',
    ),
  },
  records: [
    { id: 'r1', label: B('Chalkboard above the bar', 'Barın üstündeki kara tahta'), text: B('House red: glass €6.50, bottle €29. Sparkling water €2.50. Salted almonds €3.', 'Ev şarabı kırmızı: kadeh 6,50 €, şişe 29 €. Maden suyu 2,50 €. Tuzlu badem 3 €.') },
    { id: 'r2', label: B('Maja, waitress', 'Maja, garson'), text: B('Table 6 was a man on his own most of the night. I was run off my feet; I didn’t watch the corner.', '6 numarada akşamın çoğunda yalnız bir adam oturdu. Koşturmaktan ayağım kopuyordu, köşeye bakamadım.') },
    { id: 'r3', label: B('The buyer, room 4', 'Alıcı, 4 numaralı oda'), text: B('A knock at about half past ten. I opened, I was pushed back, the case was gone.', 'On buçuk sularında kapı çalındı. Açtım, geri itildim, çanta gitmişti.') },
    { id: 'r4', label: B('Floor plan', 'Kat planı'), text: B('The stairs to the rooms go up from the back room, behind the accordion player.', 'Odalara çıkan merdiven arka salondan, akordeoncunun arkasından yukarı çıkıyor.') },
  ],
  answer: 'd4',
  proof: {
    question: B('What does the bill show?', 'Hesap neyi gösteriyor?'),
    options: [
      { id: 'a', text: B('Two glasses of red were paid for at his table.', 'Masasında iki kadeh kırmızının parası ödenmiş.') },
      { id: 'b', text: B('He drank a whole bottle on his own.', 'Koca bir şişeyi tek başına içmiş.') },
      { id: 'c', text: B('He robbed the buyer.', 'Alıcıyı o soymuş.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'A glass of the house red costs €6.50; a bottle €29. The wine on table 6 came to €13.00: two glasses, not one and not a bottle. Halvorsen says he drank one glass alone and spoke to nobody. Somebody drank the second glass — or carried it somewhere.',
    'Ev şarabının kadehi 6,50 €, şişesi 29 €. 6 numaranın şarap tutarı 13,00 €: bir değil iki kadeh, şişe de değil. Halvorsen tek kadeh içtiğini, kimseyle konuşmadığını söylüyor. İkinci kadehi biri içmiş, ya da biri bir yere götürmüş.',
  ),
};

export const tide: ColdCase = {
  id: 'cc-kolholm-causeway',
  trick: 'tide',
  title: B('Dry sand to Kolholm', 'Kolholm’a kuru kum'),
  premise: B(
    'A crate of salvaged brass fittings went missing from the old lifeboat station on Kolholm, a little island you can walk to across the sand when the tide is out. Fisherman Arvid Sund was seen on the island that afternoon.',
    'Kolholm’daki eski cankurtaran istasyonundan, denizden çıkarılmış pirinç parçalarla dolu bir sandık kaybolmuş. Kolholm, sular çekilince kumun üstünden yürüyerek gidilebilen küçük bir ada. Balıkçı Arvid Sund o öğleden sonra adada görülmüş.',
  ),
  document: {
    kind: 'notice',
    title: B('Harbour office — today’s notices', 'Liman idaresi — günün duyuruları'),
    lines: [
      { id: 'd1', text: B('HALLSTEDT HARBOUR OFFICE · Notices for Thursday 16 October', 'HALLSTEDT LİMAN İDARESİ · 16 Ekim Perşembe duyuruları') },
      { id: 'd2', text: B('Wind south-west 4, easing this evening. Sunset 18:21. Sea temperature 11 °C.', 'Rüzgâr güneybatıdan 4 kuvvetinde, akşama doğru azalacak. Gün batımı 18:21. Deniz suyu 11 °C.') },
      { id: 'd3', text: B('Kolholm causeway open on foot today 06:40–10:40 and 19:10–23:10 only. At all other times it is under water.', 'Kolholm geçidi bugün yalnızca 06:40–10:40 ile 19:10–23:10 arasında yürünebilir. Bu saatler dışında su altındadır.') },
      { id: 'd4', text: B('Kolholm lifeboat station closed to visitors for roof repairs. The key is kept at this office.', 'Kolholm cankurtaran istasyonu çatı onarımı nedeniyle ziyarete kapalıdır. Anahtar bu bürodadır.') },
      { id: 'd5', text: B('Ostkai berth 3 closed for dredging until Monday. Use berth 5.', 'Ostkai 3 numaralı rıhtım pazartesiye kadar tarama nedeniyle kapalıdır. 5 numarayı kullanın.') },
      { id: 'd6', text: B('Found: a blue oilskin jacket, size L, at the fish market. Ask at the desk.', 'Bulundu: balık pazarında mavi bir muşamba ceket, L beden. Masaya sorun.') },
      { id: 'd7', text: B('Office open 08:00–16:00. Out of hours, ring the duty pilot.', 'Büro 08:00–16:00 arası açıktır. Mesai dışında nöbetçi kılavuz kaptanı arayın.') },
    ],
  },
  suspect: {
    name: 'Arvid Sund',
    role: B('fisherman, lives on Strandvej', 'balıkçı, Strandvej’de oturuyor'),
    claim: B(
      'I walked out at half past two, Detective, had a look round the old station from outside and walked back at three. The sand was dry the whole way. I was home before four with nothing but my boots.',
      'İki buçukta yürüyerek gittim, Komiser, eski istasyona dışarıdan bir göz attım, üçte yürüyerek döndüm. Yol boyu kum kupkuruydu. Dörtten önce evdeydim, üstümde çizmelerimden başka bir şey yoktu.',
    ),
  },
  records: [
    { id: 'r1', label: B('Neighbour, Strandvej 12', 'Komşu, Strandvej 12'), text: B('Arvid passed my window just before four, hands in his pockets. Nothing on his back.', 'Arvid dörde doğru penceremin önünden geçti, elleri cebinde. Sırtında bir şey yoktu.') },
    { id: 'r2', label: B('Station keeper', 'İstasyon bekçisi'), text: B('I locked up at noon. The crate of brass fittings was in the boat hall then.', 'Öğlen kilitledim. Pirinç parçaların sandığı o sırada tekne salonundaydı.') },
    { id: 'r3', label: B('Coastguard log', 'Sahil güvenlik kaydı'), text: B('No boats seen near Kolholm between 12:00 and 18:00.', 'Saat 12:00 ile 18:00 arasında Kolholm civarında tekne görülmedi.') },
    { id: 'r4', label: B('Harbour camera', 'Liman kamerası'), text: B('Sund’s boat, the Havørn, on her mooring all afternoon.', 'Sund’un teknesi Havørn bütün öğleden sonra şamandırasında.') },
  ],
  answer: 'd3',
  proof: {
    question: B('What does the notice prove?', 'Duyuru neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('Sund did not walk across when he says he did.', 'Sund söylediği saatte yürüyerek geçmedi.') },
      { id: 'b', text: B('Sund was never on Kolholm.', 'Sund Kolholm’a hiç gitmedi.') },
      { id: 'c', text: B('The crate left the island by boat.', 'Sandık adadan tekneyle çıkarıldı.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'That day the causeway was under water from 10:40 to 19:10. Nobody walked out at half past two or back at three on dry sand. Sund was seen on the island, so he crossed at another time — and the hours he is hiding are the hours that matter.',
    'O gün geçit 10:40’tan 19:10’a kadar su altındaydı. Kimse iki buçukta kuru kumdan gidip üçte dönemez. Sund adada görülmüş, yani başka bir saatte geçmiş; sakladığı saatler de asıl önemli olan saatler.',
  ),
};

export const twoSeater: ColdCase = {
  id: 'cc-two-seater',
  trick: 'capacity',
  title: B('Four friends, one red car', 'Dört arkadaş, bir kırmızı araba'),
  premise: B(
    'The night the auction house on Ostkai was broken into, a small red car was seen behind it. Signe Ahl owns a small red car. She says it spent the whole evening on the road to a party in Lindby, with her at the wheel and three friends inside.',
    'Ostkai’deki müzayede evine girildiği gece arkasında küçük kırmızı bir araba görülmüş. Signe Ahl’in küçük kırmızı bir arabası var. Ahl ise arabanın bütün akşam kendisinde olduğunu söylüyor: direksiyonda kendisi, içinde üç arkadaşı, Lindby’deki bir partiye gidip dönmüşler.',
  ),
  document: {
    kind: 'report',
    title: B('Vehicle registration certificate', 'Araç tescil belgesi'),
    lines: [
      { id: 'd1', text: B('VEHICLE REGISTRATION · issued by the Hallstedt licensing office', 'ARAÇ TESCİL BELGESİ · Hallstedt trafik tescil bürosu') },
      { id: 'd2', text: B('Registration: HSD 2918 · colour: red', 'Plaka: HSD 2918 · renk: kırmızı') },
      { id: 'd3', text: B('Make and model: Fiora Spider, convertible, first registered 2019', 'Marka ve model: Fiora Spider, üstü açılır, ilk tescil 2019') },
      { id: 'd4', text: B('Seats: 2 — driver and one passenger. No rear seats.', 'Koltuk sayısı: 2 — sürücü ve bir yolcu. Arka koltuk yok.') },
      { id: 'd5', text: B('Registered keeper: Signe Ahl, Strandvej 40, Hallstedt', 'Ruhsat sahibi: Signe Ahl, Strandvej 40, Hallstedt') },
      { id: 'd6', text: B('Engine: petrol, 1.4 litres. Insurance valid until 31 March.', 'Motor: benzinli, 1,4 litre. Sigorta 31 Mart’a kadar geçerli.') },
      { id: 'd7', text: B('Last inspection: passed on 12 September. Next due in two years.', 'Son muayene: 12 Eylül’de geçti. Bir sonraki iki yıl sonra.') },
      { id: 'd8', text: B('Body: two-door roadster with a fabric roof. The boot takes one small suitcase.', 'Kasa: iki kapılı roadster, bez tavan. Bagaja küçük bir valiz sığar.') },
      { id: 'd9', text: B('Keys issued: 2. Report a lost key to the licensing office within 7 days.', 'Verilen anahtar: 2. Kaybolan anahtar 7 gün içinde tescil bürosuna bildirilmeli.') },
    ],
  },
  suspect: {
    name: 'Signe Ahl',
    role: B('owner of the red car', 'kırmızı arabanın sahibi'),
    claim: B(
      'We were four in my car the whole evening, Detective: me, Kalle, Nora and Tor. We left for Lindby at nine and came back after one. I drove there and back. Ask any of them.',
      'Bütün akşam arabamda dört kişiydik, Komiser: ben, Kalle, Nora ve Tor. Dokuzda Lindby’ye çıktık, birden sonra döndük. Gidişte de dönüşte de direksiyonda bendim. Hangisine isterseniz sorun.',
    ),
  },
  records: [
    { id: 'r1', label: B('Kalle Moberg, friend', 'Kalle Moberg, arkadaşı'), text: B('Yes, we all went in Signe’s car. Bit of a squeeze, but it was fun.', 'Evet, hepimiz Signe’nin arabasıyla gittik. Biraz sıkıştık ama eğlenceliydi.') },
    { id: 'r2', label: B('Party host, Lindby', 'Partiyi veren, Lindby'), text: B('Signe got here around half past nine, I think. People came and went all night.', 'Signe dokuz buçuk gibi geldi galiba. Bütün gece gelen giden oldu.') },
    { id: 'r3', label: B('Parking warden', 'Park görevlisi'), text: B('A small red car behind the auction house at 23:40. Plate not read; it was dark.', 'Saat 23:40’ta müzayede evinin arkasında küçük kırmızı bir araba. Plaka okunamadı, karanlıktı.') },
    { id: 'r4', label: B('Lindby service station', 'Lindby benzin istasyonu'), text: B('21:52 · petrol €30 · card of S. Ahl.', '21:52 · benzin 30 € · S. Ahl’in kartı.') },
  ],
  answer: 'd4',
  proof: {
    question: B('What does the certificate prove?', 'Tescil belgesi neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('The four friends cannot all have travelled in her car.', 'Dört arkadaş onun arabasıyla birlikte yolculuk etmiş olamaz.') },
      { id: 'b', text: B('Signe Ahl broke into the auction house.', 'Müzayede evine Signe Ahl girdi.') },
      { id: 'c', text: B('Kalle was not at the party.', 'Kalle partide değildi.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'Her car has two seats and no back seat. Four people did not ride in it to Lindby and back, so the friends’ story was agreed, not lived. Who really had the red car between nine and one is now an open question.',
    'Arabası iki kişilik, arka koltuğu yok. Dört kişi onunla Lindby’ye gidip dönemez; arkadaşların anlattığı şey yaşanmış değil, sonradan kararlaştırılmış. Kırmızı arabanın dokuzla bir arasında gerçekte kimde olduğu artık açık bir soru.',
  ),
};

export const wedding: ColdCase = {
  id: 'cc-wedding-day',
  trick: 'calendar',
  title: B('The father of the bride', 'Gelinin babası'),
  premise: B(
    'A cheque for €2,400 from the sailing club’s account was cashed with a forged signature at the Saturday desk of the Savings Bank. The club treasurer, Bo Lindqvist, says he could not have been there: that Saturday he gave his daughter away in Lindby.',
    'Yelken kulübünün hesabından 2.400 €’luk bir çek, sahte imzayla Tasarruf Bankası’nın cumartesi gişesinde bozdurulmuş. Kulübün saymanı Bo Lindqvist orada olamayacağını söylüyor: o cumartesi Lindby’de kızını evlendiriyormuş.',
  ),
  document: {
    kind: 'letter',
    title: B('The wedding invitation', 'Düğün davetiyesi'),
    lines: [
      { id: 'd1', text: B('Karin Lindqvist and Elias Berg', 'Karin Lindqvist ve Elias Berg') },
      { id: 'd2', text: B('would be glad to have you with them on the happiest day of their lives,', 'hayatlarının en mutlu gününde sizi de aralarında görmekten onur duyarlar.') },
      { id: 'd3', text: B('in Lindby Church, on the 13th of June, at two in the afternoon.', 'Nikâh, 13 Haziran’da öğleden sonra ikide, Lindby Kilisesi’nde.') },
      { id: 'd4', text: B('Afterwards: dinner and dancing at the Lindby Mill until the small hours.', 'Ardından Lindby Değirmeni’nde sabaha kadar yemek ve dans.') },
      { id: 'd5', text: B('Please reply by 15 May to Karin, Strandvej 3, Hallstedt.', 'Lütfen 15 Mayıs’a kadar Karin’e haber verin: Strandvej 3, Hallstedt.') },
      { id: 'd6', text: B('Rooms are held at the Mill Inn for the night of the wedding; mention the bride’s name.', 'Düğün gecesi için Değirmen Hanı’nda odalar ayrıldı; gelinin adını söylemeniz yeterli.') },
      { id: 'd7', text: B('Dress: summer suits and dresses. No high heels on the old mill floor, please.', 'Kıyafet: yazlık takım ve elbise. Değirmenin eski tahta zemininde topuklu ayakkabı olmasın lütfen.') },
      { id: 'd8', text: B('A bus leaves the Mill for Hallstedt at 01:00 for those not staying.', 'Kalmayacak olanlar için saat 01:00’de Değirmen’den Hallstedt’e otobüs kalkacak.') },
    ],
  },
  suspect: {
    name: 'Bo Lindqvist',
    role: B('treasurer of the sailing club', 'yelken kulübünün saymanı'),
    claim: B(
      'My daughter got married that Saturday, Detective. I was in Lindby from the morning till well past midnight, with two hundred guests to swear to it. I was nowhere near a bank.',
      'Kızım o cumartesi evlendi, Komiser. Sabahtan gece yarısını epey geçene kadar Lindby’deydim, iki yüz davetli de şahidimdir. Bankanın semtine bile uğramadım.',
    ),
  },
  records: [
    { id: 'r1', label: B('Savings Bank, notice on the door', 'Tasarruf Bankası, kapıdaki duyuru'), text: B('Saturday desk open on Saturday 14 June, 09:00–12:00, for cheques and deposits.', 'Cumartesi gişesi 14 Haziran Cumartesi 09:00–12:00 arası çek ve yatırma işlemleri için açık.') },
    { id: 'r2', label: B('Bank cashier', 'Banka veznedarı'), text: B('The man with the cheque wore a summer suit and was in a hurry. I didn’t know his face.', 'Çeki getiren adam yazlık takım giymişti, aceleciydi. Yüzünü tanımadım.') },
    { id: 'r3', label: B('Mill Inn register', 'Değirmen Hanı kayıt defteri'), text: B('Room 3, B. Lindqvist, the night of the wedding, paid in advance.', 'Oda 3, B. Lindqvist, düğün gecesi, peşin ödendi.') },
    { id: 'r4', label: B('Wedding photographer', 'Düğün fotoğrafçısı'), text: B('Group photograph on the church steps at quarter past three, father of the bride in the middle.', 'Üçü çeyrek geçe kilisenin merdivenlerinde toplu fotoğraf, gelinin babası ortada.') },
  ],
  answer: 'd3',
  proof: {
    question: B('What does the invitation prove?', 'Davetiye neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('The wedding was on the Friday: it gives him no alibi for Saturday morning.', 'Düğün cuma günüydü: cumartesi sabahı için ona mazeret olmaz.') },
      { id: 'b', text: B('Lindqvist was not at his daughter’s wedding.', 'Lindqvist kızının düğününde yoktu.') },
      { id: 'c', text: B('The cheque was cashed on the Friday.', 'Çek cuma günü bozduruldu.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'The bank’s notice says Saturday was the 14th of June. The wedding was on the 13th — a Friday. Lindqvist’s room at the Mill was for the wedding night, so on Saturday morning he was free to drive back to Hallstedt before the desk closed at noon.',
    'Bankanın duyurusuna göre cumartesi 14 Haziran. Düğün 13’ündeymiş, yani cuma. Lindqvist’in Değirmen’deki odası düğün gecesi içinmiş; cumartesi sabahı gişe öğlen kapanmadan Hallstedt’e dönmek için bolca vakti vardı.',
  ),
};

export const bike: ColdCase = {
  id: 'cc-coast-path',
  trick: 'distance',
  title: B('Fourteen kilometres', 'On dört kilometre'),
  premise: B(
    'During Friday’s evening screening someone took €312 from the ticket office of the Bio Nord cinema. Projectionist Kai Ström left in the middle of the film. He says he was at his father’s hospital bed in Kroken before nine.',
    'Cuma akşamki seans sırasında biri Bio Nord sinemasının bilet gişesinden 312 € almış. Makinist Kai Ström filmin ortasında çıkıp gitmiş. Ström, dokuzdan önce Kroken’de babasının hastane yatağının başında olduğunu söylüyor.',
  ),
  document: {
    kind: 'log',
    title: B('Bio Nord — projection log, screen 1', 'Bio Nord — makine dairesi defteri, 1. salon'),
    lines: [
      { id: 'd1', text: B('BIO NORD · Projection log · Screen 1 · Friday 7 March', 'BIO NORD · Makine dairesi defteri · 1. salon · 7 Mart Cuma') },
      { id: 'd2', text: B('19:30 · “The Lighthouse Keeper” · reel 1 started · K. Ström', '19:30 · “Fener Bekçisi” · 1. makara başladı · K. Ström') },
      { id: 'd3', text: B('20:05 · reel change 1 to 2 · K. Ström', '20:05 · makara değişimi 1’den 2’ye · K. Ström') },
      { id: 'd4', text: B('20:40 · reel change 2 to 3 · K. Ström. Phone call from the hospital.', '20:40 · makara değişimi 2’den 3’e · K. Ström. Hastaneden telefon.') },
      { id: 'd5', text: B('21:15 · reel change 3 to 4 · relief: A. Berg, called in from home', '21:15 · makara değişimi 3’ten 4’e · yedek: A. Berg, evden çağrıldı') },
      { id: 'd6', text: B('21:52 · end of screening, 41 tickets sold · A. Berg', '21:52 · seans sonu, 41 bilet satıldı · A. Berg') },
      { id: 'd7', text: B('22:05 · ticket office count: €312 short. Drawer found unlocked.', '22:05 · gişe sayımı: 312 € eksik. Çekmece kilitsiz bulundu.') },
      { id: 'd8', text: B('Remarks: projectionist left during reel 3 for a family emergency.', 'Notlar: makinist 3. makara sırasında ailevi bir acil durum için ayrıldı.') },
    ],
  },
  suspect: {
    name: 'Kai Ström',
    role: B('projectionist, Bio Nord', 'makinist, Bio Nord'),
    claim: B(
      'The hospital rang to say my father had been brought in. I changed the reel at twenty to nine, got on my bike and rode to Kroken. By ten to nine I was at his bedside. I never went near the ticket office.',
      'Hastaneden aradılar, Komiser, babamı getirmişler. Dokuza yirmi kala makarayı değiştirdim, bisiklete atlayıp Kroken’e gittim. Dokuza on kala babamın başındaydım. Gişenin yanına bile yaklaşmadım.',
    ),
  },
  records: [
    { id: 'r1', label: B('Kroken hospital', 'Kroken hastanesi'), text: B('Patient H. Ström admitted 19:45. Visitors are not signed in after 20:00.', 'Hasta H. Ström 19:45’te yatırıldı. Saat 20:00’den sonra ziyaretçi kaydı tutulmaz.') },
    { id: 'r2', label: B('Hallstedt cycling club, route card', 'Hallstedt bisiklet kulübü, rota kartı'), text: B('Coast path, Bio Nord to Kroken hospital: 14 km. At an easy pace about 50 minutes; a racing cyclist about 30.', 'Sahil yolu, Bio Nord’dan Kroken hastanesine: 14 km. Rahat tempoda 50 dakika kadar; yarış bisikletçisi 30 dakika kadar.') },
    { id: 'r3', label: B('Ticket clerk', 'Gişe görevlisi'), text: B('I went out for a smoke at nine, five minutes. I’m sure I locked the drawer.', 'Saat dokuzda beş dakikalığına sigaraya çıktım. Çekmeceyi kilitlediğime eminim.') },
    { id: 'r4', label: B('Ström’s bicycle', 'Ström’ün bisikleti'), text: B('An old town bike, three gears, basket on the front, back tyre soft.', 'Eski bir şehir bisikleti, üç vites, önde sepet, arka lastiği inik.') },
  ],
  answer: 'r2',
  proof: {
    question: B('What does the route card prove?', 'Rota kartı neyi kanıtlıyor?'),
    options: [
      { id: 'a', text: B('Ström could not have been at his father’s bedside by ten to nine.', 'Ström dokuza on kala babasının başında olamazdı.') },
      { id: 'b', text: B('Ström never went to the hospital.', 'Ström hastaneye hiç gitmedi.') },
      { id: 'c', text: B('The ticket clerk took the money.', 'Parayı gişe görevlisi aldı.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'From twenty to nine to ten to nine is ten minutes. The coast path to Kroken is 14 km; even a racing cyclist needs about 30 minutes. Ström may well have reached the hospital — visitors are not signed in after eight — but not when he says, and the clerk’s five minutes at nine fall inside the time he cannot account for.',
    'Dokuza yirmi kaladan dokuza on kalaya on dakika eder. Kroken’e sahil yolu 14 km; yarış bisikletçisinin bile 30 dakikası gider. Ström hastaneye gitmiş olabilir, ziyaretçi kaydı tutulmuyor; ama söylediği saatte değil. Gişe görevlisinin dokuzdaki beş dakikası da hesabını veremediği zamanın içinde kalıyor.',
  ),
};
