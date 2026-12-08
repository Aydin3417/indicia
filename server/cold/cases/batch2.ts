// SERVER-ONLY. Cold cases #6–#10. See batch1.ts for the rules.
import { B, type ColdCase } from '../types.ts';

export const glasses: ColdCase = {
  id: 'cc-two-glasses',
  trick: 'arithmetic',
  title: B('One glass of red', 'Bir kadeh kırmızı', 'Ein Glas Rotwein'),
  premise: B(
    'On Friday night a fish-quota buyer staying above the Anchor was robbed in his room: someone knocked, pushed in and took his briefcase. His rival, Jon Halvorsen, was drinking downstairs at the time. Halvorsen says he sat alone all evening.',
    'Cuma gecesi Anchor’ın üst katında kalan bir balık kotası alıcısı odasında soyulmuş: biri kapıyı çalmış, içeri dalmış, evrak çantasını almış. Rakibi Jon Halvorsen o sırada aşağıda içiyormuş. Halvorsen bütün akşam tek başına oturduğunu söylüyor.',
    'Am Freitagabend wurde ein Aufkäufer von Fischquoten, der über dem Anchor wohnte, in seinem Zimmer überfallen: Jemand klopfte, drängte sich hinein und nahm seine Aktentasche. Sein Konkurrent Jon Halvorsen trank zu der Zeit unten in der Bar. Halvorsen sagt, er habe den ganzen Abend allein gesessen.',
  ),
  document: {
    kind: 'receipt',
    title: B('The Anchor — bill for table 6', 'Anchor — 6 numaralı masanın hesabı', 'The Anchor – Rechnung für Tisch 6'),
    lines: [
      { id: 'd1', text: B('THE ANCHOR · bar and rooms · Ostkai 9, Hallstedt', 'ANCHOR · bar ve pansiyon · Ostkai 9, Hallstedt', 'THE ANCHOR · Bar und Zimmer · Ostkai 9, Hallstedt') },
      { id: 'd2', text: B('Table 6 · covers: 1 · served by Maja', 'Masa 6 · kişi sayısı: 1 · garson: Maja', 'Tisch 6 · Gedecke: 1 · bedient von Maja') },
      { id: 'd3', text: B('Friday 21 November · table opened 21:12', '21 Kasım Cuma · masa açılışı 21:12', 'Freitag, 21. November · Tisch geöffnet 21:12') },
      { id: 'd4', text: B('House red, by the glass ........ €13.00', 'Ev şarabı, kırmızı, kadeh ........ 13,00 €', 'Hauswein rot, glasweise: 13,00 €') },
      { id: 'd5', text: B('Sparkling water ........ €2.50', 'Maden suyu ........ 2,50 €', 'Mineralwasser: 2,50 €') },
      { id: 'd6', text: B('Salted almonds ........ €3.00', 'Tuzlu badem ........ 3,00 €', 'Gesalzene Mandeln: 3,00 €') },
      { id: 'd7', text: B('Total ........ €18.50 · paid in cash · table closed 22:47', 'Toplam ........ 18,50 € · nakit ödendi · masa kapanışı 22:47', 'Summe: 18,50 € · bar bezahlt · Tisch geschlossen 22:47') },
      { id: 'd8', text: B('Tonight in the back room: accordion from 21:30. The kitchen closes at 22:00.', 'Bu akşam arka salonda: 21:30’dan itibaren akordeon. Mutfak 22:00’de kapanır.', 'Heute im Hinterzimmer: Akkordeon ab 21:30. Die Küche schließt um 22:00.') },
      { id: 'd9', text: B('Rooms upstairs from €60 a night, breakfast included. Ask at the bar.', 'Üst katta odalar, gecesi 60 €’dan başlayan fiyatlarla, kahvaltı dahil. Barda sorun.', 'Zimmer oben ab 60 € die Nacht, mit Frühstück. Fragen Sie an der Bar.') },
      { id: 'd10', text: B('Service not included. Tips go in the lifeboat jar at the end of the bar — thank you!', 'Servis ücreti dahil değildir. Bahşişler barın ucundaki cankurtaran kumbarasına; teşekkürler!', 'Bedienung nicht inbegriffen. Trinkgeld bitte in die Rettungsboot-Spardose am Ende der Theke – danke!') },
    ],
  },
  suspect: {
    name: 'Jon Halvorsen',
    role: B('fish-quota trader, the victim’s rival', 'balık kotası tüccarı, mağdurun rakibi', 'Fischquotenhändler, Konkurrent des Opfers'),
    claim: B(
      'I sat in the corner on my own, Detective. One glass of red, a water, some almonds. I paid and I left. I didn’t talk to a soul, and I certainly didn’t bring anyone a drink upstairs.',
      'Köşede tek başıma oturdum, Komiser. Bir kadeh kırmızı, bir su, biraz badem. Hesabı ödedim, çıktım. Kimseyle tek kelime konuşmadım, yukarıya kimseye içki falan da götürmedim.',
      'Ich saß allein in der Ecke. Ein Glas Rotwein, ein Wasser, ein paar Mandeln. Ich hab bezahlt und bin gegangen. Ich hab mit keiner Menschenseele geredet, und nach oben hab ich schon gar niemandem was zu trinken gebracht.',
    ),
  },
  records: [
    { id: 'r1', label: B('Chalkboard above the bar', 'Barın üstündeki kara tahta', 'Kreidetafel über der Theke'), text: B('House red: glass €6.50, bottle €29. Sparkling water €2.50. Salted almonds €3.', 'Ev şarabı kırmızı: kadeh 6,50 €, şişe 29 €. Maden suyu 2,50 €. Tuzlu badem 3 €.', 'Hauswein rot: Glas 6,50 €, Flasche 29 €. Mineralwasser 2,50 €. Gesalzene Mandeln 3 €.') },
    { id: 'r2', label: B('Maja, waitress', 'Maja, garson', 'Maja, Kellnerin'), text: B('Table 6 was a man on his own most of the night. I was run off my feet; I didn’t watch the corner.', '6 numarada akşamın çoğunda yalnız bir adam oturdu. Koşturmaktan ayağım kopuyordu, köşeye bakamadım.', 'An Tisch 6 saß fast den ganzen Abend ein Mann allein. Ich wusste nicht, wo mir der Kopf stand; auf die Ecke hab ich nicht geachtet.') },
    { id: 'r3', label: B('The buyer, room 4', 'Alıcı, 4 numaralı oda', 'Der Aufkäufer, Zimmer 4'), text: B('A knock at about half past ten. I opened, I was pushed back, the case was gone.', 'On buçuk sularında kapı çalındı. Açtım, geri itildim, çanta gitmişti.', 'Gegen halb elf hat es geklopft. Ich hab aufgemacht, wurde zurückgestoßen, und die Tasche war weg.') },
    { id: 'r4', label: B('Floor plan', 'Kat planı', 'Grundriss'), text: B('The stairs to the rooms go up from the back room, behind the accordion player.', 'Odalara çıkan merdiven arka salondan, akordeoncunun arkasından yukarı çıkıyor.', 'Die Treppe zu den Zimmern geht vom Hinterzimmer nach oben, hinter dem Akkordeonspieler.') },
  ],
  answer: 'd4',
  proof: {
    question: B('What does the bill show?', 'Hesap neyi gösteriyor?', 'Was zeigt die Rechnung?'),
    options: [
      { id: 'a', text: B('Two glasses of red were paid for at his table.', 'Masasında iki kadeh kırmızının parası ödenmiş.', 'An seinem Tisch wurden zwei Glas Rotwein bezahlt.') },
      { id: 'b', text: B('He drank a whole bottle on his own.', 'Koca bir şişeyi tek başına içmiş.', 'Er hat allein eine ganze Flasche getrunken.') },
      { id: 'c', text: B('He robbed the buyer.', 'Alıcıyı o soymuş.', 'Er hat den Aufkäufer überfallen.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'A glass of the house red costs €6.50; a bottle €29. The wine on table 6 came to €13.00: two glasses, not one and not a bottle. Halvorsen says he drank one glass alone and spoke to nobody. Somebody drank the second glass — or carried it somewhere.',
    'Ev şarabının kadehi 6,50 €, şişesi 29 €. 6 numaranın şarap tutarı 13,00 €: bir değil iki kadeh, şişe de değil. Halvorsen tek kadeh içtiğini, kimseyle konuşmadığını söylüyor. İkinci kadehi biri içmiş, ya da biri bir yere götürmüş.',
    'Ein Glas Hauswein kostet 6,50 €, die Flasche 29 €. Der Wein an Tisch 6 machte 13,00 €: zwei Gläser, nicht eins und keine Flasche. Halvorsen sagt, er habe allein ein Glas getrunken und mit niemandem gesprochen. Das zweite Glas hat jemand getrunken – oder irgendwohin getragen.',
  ),
};

export const tide: ColdCase = {
  id: 'cc-kolholm-causeway',
  trick: 'tide',
  title: B('Dry sand to Kolholm', 'Kolholm’a kuru kum', 'Trockener Sand nach Kolholm'),
  premise: B(
    'A crate of salvaged brass fittings went missing from the old lifeboat station on Kolholm, a little island you can walk to across the sand when the tide is out. Fisherman Arvid Sund was seen on the island that afternoon.',
    'Kolholm’daki eski cankurtaran istasyonundan, denizden çıkarılmış pirinç parçalarla dolu bir sandık kaybolmuş. Kolholm, sular çekilince kumun üstünden yürüyerek gidilebilen küçük bir ada. Balıkçı Arvid Sund o öğleden sonra adada görülmüş.',
    'Aus der alten Rettungsstation auf Kolholm, einer kleinen Insel, die man bei Ebbe zu Fuß über den Sand erreicht, ist eine Kiste geborgener Messingbeschläge verschwunden. Fischer Arvid Sund wurde an jenem Nachmittag auf der Insel gesehen.',
  ),
  document: {
    kind: 'notice',
    title: B('Harbour office — today’s notices', 'Liman idaresi — günün duyuruları', 'Hafenamt – heutige Bekanntmachungen'),
    lines: [
      { id: 'd1', text: B('HALLSTEDT HARBOUR OFFICE · Notices for Thursday 16 October', 'HALLSTEDT LİMAN İDARESİ · 16 Ekim Perşembe duyuruları', 'HAFENAMT HALLSTEDT · Bekanntmachungen für Donnerstag, 16. Oktober') },
      { id: 'd2', text: B('Wind south-west 4, easing this evening. Sunset 18:21. Sea temperature 11 °C.', 'Rüzgâr güneybatıdan 4 kuvvetinde, akşama doğru azalacak. Gün batımı 18:21. Deniz suyu 11 °C.', 'Wind Südwest 4, am Abend abflauend. Sonnenuntergang 18:21. Wassertemperatur 11 °C.') },
      { id: 'd3', text: B('Kolholm causeway open on foot today 06:40–10:40 and 19:10–23:10 only. At all other times it is under water.', 'Kolholm geçidi bugün yalnızca 06:40–10:40 ile 19:10–23:10 arasında yürünebilir. Bu saatler dışında su altındadır.', 'Damm nach Kolholm heute nur 06:40–10:40 und 19:10–23:10 zu Fuß passierbar. Zu allen anderen Zeiten steht er unter Wasser.') },
      { id: 'd4', text: B('Kolholm lifeboat station closed to visitors for roof repairs. The key is kept at this office.', 'Kolholm cankurtaran istasyonu çatı onarımı nedeniyle ziyarete kapalıdır. Anahtar bu bürodadır.', 'Rettungsstation Kolholm wegen Dacharbeiten für Besucher geschlossen. Der Schlüssel liegt in diesem Büro.') },
      { id: 'd5', text: B('Ostkai berth 3 closed for dredging until Monday. Use berth 5.', 'Ostkai 3 numaralı rıhtım pazartesiye kadar tarama nedeniyle kapalıdır. 5 numarayı kullanın.', 'Ostkai Liegeplatz 3 bis Montag wegen Baggerarbeiten gesperrt. Bitte Liegeplatz 5 benutzen.') },
      { id: 'd6', text: B('Found: a blue oilskin jacket, size L, at the fish market. Ask at the desk.', 'Bulundu: balık pazarında mavi bir muşamba ceket, L beden. Masaya sorun.', 'Gefunden: eine blaue Ölzeugjacke, Größe L, auf dem Fischmarkt. Bitte am Schalter melden.') },
      { id: 'd7', text: B('Office open 08:00–16:00. Out of hours, ring the duty pilot.', 'Büro 08:00–16:00 arası açıktır. Mesai dışında nöbetçi kılavuz kaptanı arayın.', 'Büro geöffnet 08:00–16:00. Außerhalb der Zeiten den diensthabenden Lotsen anrufen.') },
    ],
  },
  suspect: {
    name: 'Arvid Sund',
    role: B('fisherman, lives on Strandvej', 'balıkçı, Strandvej’de oturuyor', 'Fischer, wohnt am Strandvej'),
    claim: B(
      'I walked out at half past two, Detective, had a look round the old station from outside and walked back at three. The sand was dry the whole way. I was home before four with nothing but my boots.',
      'İki buçukta yürüyerek gittim, Komiser, eski istasyona dışarıdan bir göz attım, üçte yürüyerek döndüm. Yol boyu kum kupkuruydu. Dörtten önce evdeydim, üstümde çizmelerimden başka bir şey yoktu.',
      'Ich bin um halb drei rübergelaufen, hab mir die alte Station von außen angesehen und bin um drei zurück. Der Sand war den ganzen Weg trocken. Vor vier war ich zu Hause, mit nichts als meinen Stiefeln.',
    ),
  },
  records: [
    { id: 'r1', label: B('Neighbour, Strandvej 12', 'Komşu, Strandvej 12', 'Nachbar, Strandvej 12'), text: B('Arvid passed my window just before four, hands in his pockets. Nothing on his back.', 'Arvid dörde doğru penceremin önünden geçti, elleri cebinde. Sırtında bir şey yoktu.', 'Arvid kam kurz vor vier an meinem Fenster vorbei, die Hände in den Taschen. Nichts auf dem Rücken.') },
    { id: 'r2', label: B('Station keeper', 'İstasyon bekçisi', 'Stationswart'), text: B('I locked up at noon. The crate of brass fittings was in the boat hall then.', 'Öğlen kilitledim. Pirinç parçaların sandığı o sırada tekne salonundaydı.', 'Ich habe mittags abgeschlossen. Die Kiste mit den Messingbeschlägen stand da noch in der Bootshalle.') },
    { id: 'r3', label: B('Coastguard log', 'Sahil güvenlik kaydı', 'Protokoll der Küstenwache'), text: B('No boats seen near Kolholm between 12:00 and 18:00.', 'Saat 12:00 ile 18:00 arasında Kolholm civarında tekne görülmedi.', 'Zwischen 12:00 und 18:00 keine Boote in der Nähe von Kolholm gesichtet.') },
    { id: 'r4', label: B('Harbour camera', 'Liman kamerası', 'Hafenkamera'), text: B('Sund’s boat, the Havørn, on her mooring all afternoon.', 'Sund’un teknesi Havørn bütün öğleden sonra şamandırasında.', 'Sunds Boot, die Havørn, den ganzen Nachmittag an ihrer Boje.') },
  ],
  answer: 'd3',
  proof: {
    question: B('What does the notice prove?', 'Duyuru neyi kanıtlıyor?', 'Was beweist die Bekanntmachung?'),
    options: [
      { id: 'a', text: B('Sund did not walk across when he says he did.', 'Sund söylediği saatte yürüyerek geçmedi.', 'Sund ist nicht zu der Zeit hinübergelaufen, die er angibt.') },
      { id: 'b', text: B('Sund was never on Kolholm.', 'Sund Kolholm’a hiç gitmedi.', 'Sund war nie auf Kolholm.') },
      { id: 'c', text: B('The crate left the island by boat.', 'Sandık adadan tekneyle çıkarıldı.', 'Die Kiste hat die Insel per Boot verlassen.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'That day the causeway was under water from 10:40 to 19:10. Nobody walked out at half past two or back at three on dry sand. Sund was seen on the island, so he crossed at another time — and the hours he is hiding are the hours that matter.',
    'O gün geçit 10:40’tan 19:10’a kadar su altındaydı. Kimse iki buçukta kuru kumdan gidip üçte dönemez. Sund adada görülmüş, yani başka bir saatte geçmiş; sakladığı saatler de asıl önemli olan saatler.',
    'An dem Tag stand der Damm von 10:40 bis 19:10 unter Wasser. Niemand ist um halb drei über trockenen Sand hinüber- und um drei zurückgelaufen. Sund wurde auf der Insel gesehen, also ist er zu einer anderen Zeit gegangen – und die Stunden, die er verschweigt, sind die, auf die es ankommt.',
  ),
};

export const twoSeater: ColdCase = {
  id: 'cc-two-seater',
  trick: 'capacity',
  title: B('Four friends, one red car', 'Dört arkadaş, bir kırmızı araba', 'Vier Freunde, ein rotes Auto'),
  premise: B(
    'The night the auction house on Ostkai was broken into, a small red car was seen behind it. Signe Ahl owns a small red car. She says it spent the whole evening on the road to a party in Lindby, with her at the wheel and three friends inside.',
    'Ostkai’deki müzayede evine girildiği gece arkasında küçük kırmızı bir araba görülmüş. Signe Ahl’in küçük kırmızı bir arabası var. Ahl ise arabanın bütün akşam kendisinde olduğunu söylüyor: direksiyonda kendisi, içinde üç arkadaşı, Lindby’deki bir partiye gidip dönmüşler.',
    'In der Nacht, in der ins Auktionshaus am Ostkai eingebrochen wurde, sah man dahinter ein kleines rotes Auto. Signe Ahl besitzt ein kleines rotes Auto. Sie sagt, es sei den ganzen Abend auf dem Weg zu einer Party in Lindby gewesen, sie am Steuer und drei Freunde mit im Wagen.',
  ),
  document: {
    kind: 'report',
    title: B('Vehicle registration certificate', 'Araç tescil belgesi', 'Zulassungsbescheinigung'),
    lines: [
      { id: 'd1', text: B('VEHICLE REGISTRATION · issued by the Hallstedt licensing office', 'ARAÇ TESCİL BELGESİ · Hallstedt trafik tescil bürosu', 'FAHRZEUGZULASSUNG · ausgestellt von der Zulassungsstelle Hallstedt') },
      { id: 'd2', text: B('Registration: HSD 2918 · colour: red', 'Plaka: HSD 2918 · renk: kırmızı', 'Kennzeichen: HSD 2918 · Farbe: rot') },
      { id: 'd3', text: B('Make and model: Fiora Spider, convertible, first registered 2019', 'Marka ve model: Fiora Spider, üstü açılır, ilk tescil 2019', 'Hersteller und Typ: Fiora Spider, Cabriolet, Erstzulassung 2019') },
      { id: 'd4', text: B('Seats: 2 — driver and one passenger. No rear seats.', 'Koltuk sayısı: 2 — sürücü ve bir yolcu. Arka koltuk yok.', 'Sitzplätze: 2 – Fahrer und ein Beifahrer. Keine Rücksitze.') },
      { id: 'd5', text: B('Registered keeper: Signe Ahl, Strandvej 40, Hallstedt', 'Ruhsat sahibi: Signe Ahl, Strandvej 40, Hallstedt', 'Halterin: Signe Ahl, Strandvej 40, Hallstedt') },
      { id: 'd6', text: B('Engine: petrol, 1.4 litres. Insurance valid until 31 March.', 'Motor: benzinli, 1,4 litre. Sigorta 31 Mart’a kadar geçerli.', 'Motor: Benzin, 1,4 Liter. Versicherung gültig bis 31. März.') },
      { id: 'd7', text: B('Last inspection: passed on 12 September. Next due in two years.', 'Son muayene: 12 Eylül’de geçti. Bir sonraki iki yıl sonra.', 'Letzte Hauptuntersuchung: bestanden am 12. September. Nächste in zwei Jahren.') },
      { id: 'd8', text: B('Body: two-door roadster with a fabric roof. The boot takes one small suitcase.', 'Kasa: iki kapılı roadster, bez tavan. Bagaja küçük bir valiz sığar.', 'Aufbau: zweitüriger Roadster mit Stoffverdeck. In den Kofferraum passt ein kleiner Koffer.') },
      { id: 'd9', text: B('Keys issued: 2. Report a lost key to the licensing office within 7 days.', 'Verilen anahtar: 2. Kaybolan anahtar 7 gün içinde tescil bürosuna bildirilmeli.', 'Ausgegebene Schlüssel: 2. Verlust eines Schlüssels binnen 7 Tagen der Zulassungsstelle melden.') },
    ],
  },
  suspect: {
    name: 'Signe Ahl',
    role: B('owner of the red car', 'kırmızı arabanın sahibi', 'Halterin des roten Autos'),
    claim: B(
      'We were four in my car the whole evening, Detective: me, Kalle, Nora and Tor. We left for Lindby at nine and came back after one. I drove there and back. Ask any of them.',
      'Bütün akşam arabamda dört kişiydik, Komiser: ben, Kalle, Nora ve Tor. Dokuzda Lindby’ye çıktık, birden sonra döndük. Gidişte de dönüşte de direksiyonda bendim. Hangisine isterseniz sorun.',
      'Wir waren den ganzen Abend zu viert in meinem Auto: ich, Kalle, Nora und Tor. Um neun sind wir los nach Lindby und nach eins zurückgekommen. Ich bin hin und zurück gefahren. Fragen Sie jeden von ihnen.',
    ),
  },
  records: [
    { id: 'r1', label: B('Kalle Moberg, friend', 'Kalle Moberg, arkadaşı', 'Kalle Moberg, Freund'), text: B('Yes, we all went in Signe’s car. Bit of a squeeze, but it was fun.', 'Evet, hepimiz Signe’nin arabasıyla gittik. Biraz sıkıştık ama eğlenceliydi.', 'Ja, wir sind alle in Signes Auto gefahren. Ein bisschen eng, aber lustig war’s.') },
    { id: 'r2', label: B('Party host, Lindby', 'Partiyi veren, Lindby', 'Gastgeber der Party, Lindby'), text: B('Signe got here around half past nine, I think. People came and went all night.', 'Signe dokuz buçuk gibi geldi galiba. Bütün gece gelen giden oldu.', 'Signe kam so gegen halb zehn, glaube ich. Die ganze Nacht sind Leute gekommen und gegangen.') },
    { id: 'r3', label: B('Parking warden', 'Park görevlisi', 'Politesse'), text: B('A small red car behind the auction house at 23:40. Plate not read; it was dark.', 'Saat 23:40’ta müzayede evinin arkasında küçük kırmızı bir araba. Plaka okunamadı, karanlıktı.', 'Ein kleines rotes Auto hinter dem Auktionshaus um 23:40. Kennzeichen nicht gelesen; es war dunkel.') },
    { id: 'r4', label: B('Lindby service station', 'Lindby benzin istasyonu', 'Tankstelle Lindby'), text: B('21:52 · petrol €30 · card of S. Ahl.', '21:52 · benzin 30 € · S. Ahl’in kartı.', '21:52 · Benzin 30 € · Karte von S. Ahl.') },
  ],
  answer: 'd4',
  proof: {
    question: B('What does the certificate prove?', 'Tescil belgesi neyi kanıtlıyor?', 'Was beweist die Zulassungsbescheinigung?'),
    options: [
      { id: 'a', text: B('The four friends cannot all have travelled in her car.', 'Dört arkadaş onun arabasıyla birlikte yolculuk etmiş olamaz.', 'Die vier Freunde können nicht alle in ihrem Auto gefahren sein.') },
      { id: 'b', text: B('Signe Ahl broke into the auction house.', 'Müzayede evine Signe Ahl girdi.', 'Signe Ahl ist ins Auktionshaus eingebrochen.') },
      { id: 'c', text: B('Kalle was not at the party.', 'Kalle partide değildi.', 'Kalle war nicht auf der Party.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'Her car has two seats and no back seat. Four people did not ride in it to Lindby and back, so the friends’ story was agreed, not lived. Who really had the red car between nine and one is now an open question.',
    'Arabası iki kişilik, arka koltuğu yok. Dört kişi onunla Lindby’ye gidip dönemez; arkadaşlarının anlattığı şey yaşanmış değil, sonradan kararlaştırılmış. Kırmızı arabanın dokuzla bir arasında gerçekte kimde olduğu artık açık bir soru.',
    'Ihr Auto hat zwei Sitze und keine Rückbank. Vier Leute sind darin nicht nach Lindby und zurück gefahren; die Geschichte der Freunde wurde abgesprochen, nicht erlebt. Wer das rote Auto zwischen neun und eins wirklich hatte, ist jetzt eine offene Frage.',
  ),
};

export const wedding: ColdCase = {
  id: 'cc-wedding-day',
  trick: 'calendar',
  title: B('The father of the bride', 'Gelinin babası', 'Der Brautvater'),
  premise: B(
    'A cheque for €2,400 from the sailing club’s account was cashed with a forged signature at the Saturday desk of the Savings Bank. The club treasurer, Bo Lindqvist, says he could not have been there: that Saturday he gave his daughter away in Lindby.',
    'Yelken kulübünün hesabından 2.400 €’luk bir çek, sahte imzayla Tasarruf Bankası’nın cumartesi gişesinde bozdurulmuş. Kulübün saymanı Bo Lindqvist orada olamayacağını söylüyor: o cumartesi Lindby’de kızını evlendiriyormuş.',
    'Ein Scheck über 2.400 € vom Konto des Segelvereins wurde mit gefälschter Unterschrift am Samstagsschalter der Sparkasse eingelöst. Der Kassenwart des Vereins, Bo Lindqvist, sagt, er könne nicht dort gewesen sein: An jenem Samstag habe er in Lindby seine Tochter zum Altar geführt.',
  ),
  document: {
    kind: 'letter',
    title: B('The wedding invitation', 'Düğün davetiyesi', 'Die Hochzeitseinladung'),
    lines: [
      { id: 'd1', text: B('Karin Lindqvist and Elias Berg', 'Karin Lindqvist ve Elias Berg', 'Karin Lindqvist und Elias Berg') },
      { id: 'd2', text: B('would be glad to have you with them on the happiest day of their lives,', 'hayatlarının en mutlu gününde sizi de aralarında görmekten onur duyarlar.', 'würden sich freuen, Sie am glücklichsten Tag ihres Lebens bei sich zu haben,') },
      { id: 'd3', text: B('in Lindby Church, on the 13th of June, at two in the afternoon.', 'Nikâh, 13 Haziran’da öğleden sonra ikide, Lindby Kilisesi’nde.', 'in der Kirche von Lindby, am 13. Juni, um zwei Uhr nachmittags.') },
      { id: 'd4', text: B('Afterwards: dinner and dancing at the Lindby Mill until the small hours.', 'Ardından Lindby Değirmeni’nde sabaha kadar yemek ve dans.', 'Danach: Essen und Tanz in der Lindby-Mühle bis in die frühen Morgenstunden.') },
      { id: 'd5', text: B('Please reply by 15 May to Karin, Strandvej 3, Hallstedt.', 'Lütfen 15 Mayıs’a kadar Karin’e haber verin: Strandvej 3, Hallstedt.', 'Bitte antworten Sie bis zum 15. Mai an Karin, Strandvej 3, Hallstedt.') },
      { id: 'd6', text: B('Rooms are held at the Mill Inn for the night of the wedding; mention the bride’s name.', 'Düğün gecesi için Değirmen Hanı’nda odalar ayrıldı; gelinin adını söylemeniz yeterli.', 'Für die Hochzeitsnacht sind Zimmer im Mühlengasthof reserviert; nennen Sie den Namen der Braut.') },
      { id: 'd7', text: B('Dress: summer suits and dresses. No high heels on the old mill floor, please.', 'Kıyafet: yazlık takım ve elbise. Değirmenin eski tahta zemininde topuklu ayakkabı olmasın lütfen.', 'Kleidung: Sommeranzug und Sommerkleid. Bitte keine hohen Absätze auf dem alten Mühlenboden.') },
      { id: 'd8', text: B('A bus leaves the Mill for Hallstedt at 01:00 for those not staying.', 'Kalmayacak olanlar için saat 01:00’de Değirmen’den Hallstedt’e otobüs kalkacak.', 'Für alle, die nicht übernachten, fährt um 01:00 ein Bus von der Mühle nach Hallstedt.') },
    ],
  },
  suspect: {
    name: 'Bo Lindqvist',
    role: B('treasurer of the sailing club', 'yelken kulübünün saymanı', 'Kassenwart des Segelvereins'),
    claim: B(
      'My daughter got married that Saturday, Detective. I was in Lindby from the morning till well past midnight, with two hundred guests to swear to it. I was nowhere near a bank.',
      'Kızım o cumartesi evlendi, Komiser. Sabahtan gece yarısını epey geçene kadar Lindby’deydim, iki yüz davetli de şahidimdir. Bankanın semtine bile uğramadım.',
      'Meine Tochter hat an dem Samstag geheiratet. Ich war von morgens bis weit nach Mitternacht in Lindby, und zweihundert Gäste können das beschwören. In die Nähe einer Bank bin ich nicht gekommen.',
    ),
  },
  records: [
    { id: 'r1', label: B('Savings Bank, notice on the door', 'Tasarruf Bankası, kapıdaki duyuru', 'Sparkasse, Aushang an der Tür'), text: B('Saturday desk open on Saturday 14 June, 09:00–12:00, for cheques and deposits.', 'Cumartesi gişesi 14 Haziran Cumartesi 09:00–12:00 arası çek ve yatırma işlemleri için açık.', 'Samstagsschalter geöffnet am Samstag, 14. Juni, 09:00–12:00, für Schecks und Einzahlungen.') },
    { id: 'r2', label: B('Bank cashier', 'Banka veznedarı', 'Kassierer der Bank'), text: B('The man with the cheque wore a summer suit and was in a hurry. I didn’t know his face.', 'Çeki getiren adam yazlık takım giymişti, aceleciydi. Yüzünü tanımadım.', 'Der Mann mit dem Scheck trug einen Sommeranzug und hatte es eilig. Das Gesicht kannte ich nicht.') },
    { id: 'r3', label: B('Mill Inn register', 'Değirmen Hanı kayıt defteri', 'Gästebuch des Mühlengasthofs'), text: B('Room 3, B. Lindqvist, the night of the wedding, paid in advance.', 'Oda 3, B. Lindqvist, düğün gecesi, peşin ödendi.', 'Zimmer 3, B. Lindqvist, Hochzeitsnacht, im Voraus bezahlt.') },
    { id: 'r4', label: B('Wedding photographer', 'Düğün fotoğrafçısı', 'Hochzeitsfotograf'), text: B('Group photograph on the church steps at quarter past three, father of the bride in the middle.', 'Üçü çeyrek geçe kilisenin merdivenlerinde toplu fotoğraf, gelinin babası ortada.', 'Gruppenfoto auf den Kirchenstufen um Viertel nach drei, der Brautvater in der Mitte.') },
  ],
  answer: 'd3',
  proof: {
    question: B('What does the invitation prove?', 'Davetiye neyi kanıtlıyor?', 'Was beweist die Einladung?'),
    options: [
      { id: 'a', text: B('The wedding was on the Friday: it gives him no alibi for Saturday morning.', 'Düğün cuma günüydü: cumartesi sabahı için ona mazeret olmaz.', 'Die Hochzeit war am Freitag: Für Samstagvormittag hat er damit kein Alibi.') },
      { id: 'b', text: B('Lindqvist was not at his daughter’s wedding.', 'Lindqvist kızının düğününde yoktu.', 'Lindqvist war nicht auf der Hochzeit seiner Tochter.') },
      { id: 'c', text: B('The cheque was cashed on the Friday.', 'Çek cuma günü bozduruldu.', 'Der Scheck wurde am Freitag eingelöst.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'The bank’s notice says Saturday was the 14th of June. The wedding was on the 13th — a Friday. Lindqvist’s room at the Mill was for the wedding night, so on Saturday morning he was free to drive back to Hallstedt before the desk closed at noon.',
    'Bankanın duyurusuna göre cumartesi 14 Haziran. Düğün 13’ündeymiş, yani cuma. Lindqvist’in Değirmen’deki odası düğün gecesi içinmiş; cumartesi sabahı gişe öğlen kapanmadan Hallstedt’e dönmek için bolca vakti vardı.',
    'Laut Aushang der Bank war der Samstag der 14. Juni. Die Hochzeit war am 13. – einem Freitag. Lindqvists Zimmer in der Mühle galt der Hochzeitsnacht; am Samstagvormittag konnte er also gut nach Hallstedt zurückfahren, bevor der Schalter mittags schloss.',
  ),
};

export const bike: ColdCase = {
  id: 'cc-coast-path',
  trick: 'distance',
  title: B('Fourteen kilometres', 'On dört kilometre', 'Vierzehn Kilometer'),
  premise: B(
    'During Friday’s evening screening someone took €312 from the ticket office of the Bio Nord cinema. Projectionist Kai Ström left in the middle of the film. He says he was at his father’s hospital bed in Kroken before nine.',
    'Cuma akşamki seans sırasında biri Bio Nord sinemasının bilet gişesinden 312 € almış. Makinist Kai Ström filmin ortasında çıkıp gitmiş. Ström, dokuzdan önce Kroken’de babasının hastane yatağının başında olduğunu söylüyor.',
    'Während der Abendvorstellung am Freitag hat jemand 312 € aus der Kasse des Kinos Bio Nord genommen. Filmvorführer Kai Ström ist mitten im Film gegangen. Er sagt, er sei vor neun in Kroken am Krankenbett seines Vaters gewesen.',
  ),
  document: {
    kind: 'log',
    title: B('Bio Nord — projection log, screen 1', 'Bio Nord — makine dairesi defteri, 1. salon', 'Bio Nord – Vorführbuch, Saal 1'),
    lines: [
      { id: 'd1', text: B('BIO NORD · Projection log · Screen 1 · Friday 7 March', 'BIO NORD · Makine dairesi defteri · 1. salon · 7 Mart Cuma', 'BIO NORD · Vorführbuch · Saal 1 · Freitag, 7. März') },
      { id: 'd2', text: B('19:30 · “The Lighthouse Keeper” · reel 1 started · K. Ström', '19:30 · “Fener Bekçisi” · 1. makara başladı · K. Ström', '19:30 · „Der Leuchtturmwärter“ · Akt 1 gestartet · K. Ström') },
      { id: 'd3', text: B('20:05 · reel change 1 to 2 · K. Ström', '20:05 · makara değişimi 1’den 2’ye · K. Ström', '20:05 · Aktwechsel 1 auf 2 · K. Ström') },
      { id: 'd4', text: B('20:40 · reel change 2 to 3 · K. Ström. Phone call from the hospital.', '20:40 · makara değişimi 2’den 3’e · K. Ström. Hastaneden telefon.', '20:40 · Aktwechsel 2 auf 3 · K. Ström. Anruf aus dem Krankenhaus.') },
      { id: 'd5', text: B('21:15 · reel change 3 to 4 · relief: A. Berg, called in from home', '21:15 · makara değişimi 3’ten 4’e · yedek: A. Berg, evden çağrıldı', '21:15 · Aktwechsel 3 auf 4 · Vertretung: A. Berg, von zu Hause gerufen') },
      { id: 'd6', text: B('21:52 · end of screening, 41 tickets sold · A. Berg', '21:52 · seans sonu, 41 bilet satıldı · A. Berg', '21:52 · Ende der Vorstellung, 41 Karten verkauft · A. Berg') },
      { id: 'd7', text: B('22:05 · ticket office count: €312 short. Drawer found unlocked.', '22:05 · gişe sayımı: 312 € eksik. Çekmece kilitsiz bulundu.', '22:05 · Kassensturz: 312 € fehlen. Schublade unverschlossen vorgefunden.') },
      { id: 'd8', text: B('Remarks: projectionist left during reel 3 for a family emergency.', 'Notlar: makinist 3. makara sırasında ailevi bir acil durum için ayrıldı.', 'Bemerkungen: Vorführer hat während Akt 3 wegen eines familiären Notfalls das Haus verlassen.') },
    ],
  },
  suspect: {
    name: 'Kai Ström',
    role: B('projectionist, Bio Nord', 'makinist, Bio Nord', 'Filmvorführer, Bio Nord'),
    claim: B(
      'The hospital rang to say my father had been brought in. I changed the reel at twenty to nine, got on my bike and rode to Kroken. By ten to nine I was at his bedside. I never went near the ticket office.',
      'Hastaneden aradılar, Komiser, babamı getirmişler. Dokuza yirmi kala makarayı değiştirdim, bisiklete atlayıp Kroken’e gittim. Dokuza on kala babamın başındaydım. Gişenin yanına bile yaklaşmadım.',
      'Das Krankenhaus rief an, mein Vater sei eingeliefert worden. Ich hab um zwanzig vor neun den Akt gewechselt, mich aufs Rad gesetzt und bin nach Kroken gefahren. Um zehn vor neun war ich an seinem Bett. Der Kasse bin ich nicht nahe gekommen.',
    ),
  },
  records: [
    { id: 'r1', label: B('Kroken hospital', 'Kroken hastanesi', 'Krankenhaus Kroken'), text: B('Patient H. Ström admitted 19:45. Visitors are not signed in after 20:00.', 'Hasta H. Ström 19:45’te yatırıldı. Saat 20:00’den sonra ziyaretçi kaydı tutulmaz.', 'Patient H. Ström aufgenommen 19:45. Besucher werden nach 20:00 nicht mehr eingetragen.') },
    { id: 'r2', label: B('Hallstedt cycling club, route card', 'Hallstedt bisiklet kulübü, rota kartı', 'Radsportverein Hallstedt, Routenkarte'), text: B('Coast path, Bio Nord to Kroken hospital: 14 km. At an easy pace about 50 minutes; a racing cyclist about 30.', 'Sahil yolu, Bio Nord’dan Kroken hastanesine: 14 km. Rahat tempoda 50 dakika kadar; yarış bisikletçisi 30 dakika kadar.', 'Küstenweg, Bio Nord bis Krankenhaus Kroken: 14 km. In gemütlichem Tempo etwa 50 Minuten; ein Rennradfahrer etwa 30.') },
    { id: 'r3', label: B('Ticket clerk', 'Gişe görevlisi', 'Kassiererin'), text: B('I went out for a smoke at nine, five minutes. I’m sure I locked the drawer.', 'Saat dokuzda beş dakikalığına sigaraya çıktım. Çekmeceyi kilitlediğime eminim.', 'Ich bin um neun fünf Minuten rauchen gegangen. Die Schublade hab ich abgeschlossen, da bin ich sicher.') },
    { id: 'r4', label: B('Ström’s bicycle', 'Ström’ün bisikleti', 'Ströms Fahrrad'), text: B('An old town bike, three gears, basket on the front, back tyre soft.', 'Eski bir şehir bisikleti, üç vites, önde sepet, arka lastiği inik.', 'Ein altes Stadtrad, drei Gänge, Korb vorn, wenig Luft im Hinterreifen.') },
  ],
  answer: 'r2',
  proof: {
    question: B('What does the route card prove?', 'Rota kartı neyi kanıtlıyor?', 'Was beweist die Routenkarte?'),
    options: [
      { id: 'a', text: B('Ström could not have been at his father’s bedside by ten to nine.', 'Ström dokuza on kala babasının başında olamazdı.', 'Ström kann um zehn vor neun nicht am Bett seines Vaters gewesen sein.') },
      { id: 'b', text: B('Ström never went to the hospital.', 'Ström hastaneye hiç gitmedi.', 'Ström war nie im Krankenhaus.') },
      { id: 'c', text: B('The ticket clerk took the money.', 'Parayı gişe görevlisi aldı.', 'Die Kassiererin hat das Geld genommen.') },
    ],
    answer: 'a',
  },
  explanation: B(
    'From twenty to nine to ten to nine is ten minutes. The coast path to Kroken is 14 km; even a racing cyclist needs about 30 minutes. Ström may well have reached the hospital — visitors are not signed in after eight — but not when he says, and the clerk’s five minutes at nine fall inside the time he cannot account for.',
    'Dokuza yirmi kaladan dokuza on kalaya on dakika eder. Kroken’e sahil yolu 14 km; yarış bisikletçisinin bile 30 dakikası gider. Ström hastaneye gitmiş olabilir, ziyaretçi kaydı tutulmuyor; ama söylediği saatte değil. Gişe görevlisinin dokuzdaki beş dakikası da hesabını veremediği zamanın içinde kalıyor.',
    'Von zwanzig vor neun bis zehn vor neun sind es zehn Minuten. Der Küstenweg nach Kroken ist 14 km lang; selbst ein Rennradfahrer braucht etwa 30 Minuten. Ström mag das Krankenhaus durchaus erreicht haben – nach acht werden Besucher nicht eingetragen –, aber nicht, wann er sagt. Und die fünf Minuten der Kassiererin um neun fallen in die Zeit, über die er keine Rechenschaft geben kann.',
  ),
};
