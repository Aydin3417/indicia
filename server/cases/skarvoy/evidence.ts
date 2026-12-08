// SERVER-ONLY. Night Passage — evidence (documents carry {{fact|phrase}} marks; {{?fact|phrase}} is an unmarked phrase
// that can still be tapped), lab work, recorded statements, contradictions, the v1 answer key and the night desk's hints.
//
// The case turns on two things written on the gallery that night. The count sheet says the thrushes passed until half
// past twelve; the weather, the rules on the hut wall and a recorder on the heath say nobody was counting after the
// rain. The notebook says "the Cuckoo" brought the coffee and was told about Thursday morning; Rakel's own rule says
// who the Cuckoo is, and it is not the person the assistant warden named.
import type { CaseDefinition } from '../../engine/types.ts';
import { L } from '../text.ts';

export const evidence: CaseDefinition['evidence'] = [
  // ── held from the start
  {
    id: 'ev-sv-incident', code: 'S-01', name: L('First officer’s note', 'İlk gelen polisin notu', 'Vermerk des ersten Beamten'), kind: 'document', role: 'supporting', reliability: 'reliable',
    foundAt: L('Station file', 'Emniyet dosyası', 'Akte der Station'), relatedPeople: ['liv', 'jorunn', 'p-rakel'],
    description: L('What the first officer found on the island, and who said what.', 'İlk gelen polisin adada neler bulduğu, kimin ne dediği.', 'Was der erste Beamte auf der Insel vorfand, und wer was sagte.'),
    body: [
      L('HALLSTEDT POLICE · first officer’s note · Thursday 8 October, 07:40 · Skarvøy', 'HALLSTEDT EMNİYETİ · ilk gelen polisin notu · 8 Ekim Perşembe, 07:40 · Skarvøy', 'POLIZEI HALLSTEDT · Vermerk des ersten Beamten · Donnerstag, 8. Oktober, 07:40 · Skarvøy'),
      L(
        'Call 06:31 via the coastguard. {{f-sv-found-0610|R. Hovde, 63, warden, found at 06:10 at the foot of the lighthouse by L. Sandberg, volunteer}}.',
        'Çağrı 06:31, sahil güvenlik üzerinden. {{f-sv-found-0610|İstasyon müdürü R. Hovde, 63, 06:10’da fenerin dibinde gönüllü L. Sandberg tarafından bulundu}}.',
        'Anruf 06:31 über die Küstenwache. {{f-sv-found-0610|R. Hovde, 63, Leiterin, um 06:10 am Fuß des Leuchtturms gefunden von L. Sandberg, Freiwillige}}.',
      ),
      L(
        '{{f-sv-door-shut|Tower door shut on its latch; her tower key in her jacket pocket}}. Count sheet left on the gallery.',
        '{{f-sv-door-shut|Kule kapısı mandalına oturmuş, kapalı; kule anahtarı ceketinin cebinde}}. Sayım kâğıdı balkonda bırakılmış.',
        '{{f-sv-door-shut|Turmtür zugefallen, Riegel eingerastet; ihr Turmschlüssel in der Jackentasche}}. Zählbogen auf der Galerie belassen.',
      ),
      L(
        'J. Vik, assistant warden, {{?f-sv-jorunn-said|says she was in the ringing hut from half past nine until eleven, then in the common room}}.',
        'Müdür yardımcısı J. Vik {{?f-sv-jorunn-said|dokuz buçuktan on bire kadar halkalama kulübesinde, sonra ortak salonda olduğunu söylüyor}}.',
        'J. Vik, stellvertretende Leiterin, {{?f-sv-jorunn-said|gibt an, von halb zehn bis elf in der Beringungshütte gewesen zu sein, danach im Aufenthaltsraum}}.',
      ),
      // W24 (PLAYTEST_V11): the recorder is on the desk from the first minute, so a player who wanders still sends its
      // card to the lab on Thursday (it was the ideal run's last step, and a lost hour pushed the time of death to day 2)
      L(
        'Out on the heath, a small sound recorder on a stake, still running. Not ours; left where it stands.',
        'Fundalıkta bir kazığa takılmış, hâlâ çalışan küçük bir ses kayıt cihazı. Bizim değil; olduğu yerde bırakıldı.',
        'Draußen in der Heide ein kleines Aufnahmegerät an einem Pfahl, läuft noch. Nicht unseres; an Ort und Stelle belassen.',
      ),
      L('Station boat at the jetty. — PC A. Lunde', 'İstasyon teknesi iskelede. — Polis Memuru A. Lunde', 'Stationsboot am Anleger. — POM A. Lunde'),
    ],
  },
  {
    id: 'ev-sv-livstmt', code: 'S-02', name: L('Statement: Liv Sandberg, volunteer', 'İfade: Liv Sandberg, gönüllü', 'Aussage: Liv Sandberg, Freiwillige'), kind: 'testimony', role: 'supporting', reliability: 'unverified',
    foundAt: L('Taken in the common room, 07:55', 'Ortak salonda alındı, 07:55', 'Aufgenommen im Aufenthaltsraum, 07:55'), relatedPeople: ['liv', 'p-rakel', 'jorunn'],
    description: L('The volunteer who found her, the same morning.', 'Onu bulan gönüllü, aynı sabah.', 'Die Freiwillige, die sie fand, am selben Morgen.'),
    body: [
      L(
        'It was my round to open the nets. {{f-sv-found-0610|She was on the rocks under the gallery at ten past six}}. I didn’t touch her. I ran for Jorunn.',
        'Ağları açma sırası bendeydi. {{f-sv-found-0610|Altıyı on geçe balkonun altında, kayalıktaydı}}. Ona dokunmadım. Jorunn’u çağırmaya koştum.',
        'Ich war mit dem Öffnen der Netze dran. {{f-sv-found-0610|Um zehn nach sechs lag sie auf den Felsen unter der Galerie}}. Ich habe sie nicht angefasst. Ich bin zu Jorunn gerannt.',
      ),
      L(
        '{{f-sv-lamp-off|Her head torch was off. She never switched it off up there; she said the birds didn’t mind it}}.',
        '{{f-sv-lamp-off|Kafa lambası kapalıydı. Yukarıda onu hiç kapatmazdı; kuşlar aldırmıyor derdi}}.',
        '{{f-sv-lamp-off|Ihre Stirnlampe war aus. Da oben hat sie die nie ausgemacht; sie sagte, die Vögel stört das nicht}}.',
      ),
      L(
        '{{?f-sv-liv-said|The wind woke me about half past eleven. I went down; Jorunn was up and we played cribbage till one}}.',
        '{{?f-sv-liv-said|Rüzgâr beni on bir buçuk gibi uyandırdı. Aşağı indim; Jorunn uyanıktı, bire kadar kâğıt oynadık}}.',
        '{{?f-sv-liv-said|Der Wind hat mich gegen halb zwölf geweckt. Ich bin runter; Jorunn war noch auf, und wir haben bis eins Cribbage gespielt}}.',
      ),
      L('I’m sorry. I keep thinking I should have heard something.', 'Özür dilerim. Bir şey duymam gerekirdi diye düşünüp duruyorum.', 'Es tut mir leid. Ich denke die ganze Zeit, ich hätte etwas hören müssen.'),
    ],
  },
  {
    id: 'ev-sv-doctor', code: 'S-03', name: L('Duty doctor’s note', 'Nöbetçi hekimin notu', 'Vermerk des Bereitschaftsarztes'), kind: 'document', role: 'supporting', reliability: 'reliable',
    foundAt: L('Foot of the lighthouse, 08:15', 'Fenerin dibi, 08:15', 'Fuß des Leuchtturms, 08:15'), relatedPeople: ['p-rakel'],
    description: L('The first look at her, on the rocks, before any post-mortem.', 'Otopsiden önce, kayalıkta yapılan ilk inceleme.', 'Der erste Blick auf sie, auf den Felsen, vor jeder Obduktion.'),
    body: [
      L('Duty doctor · R. Hovde · Thursday 08:15 · foot of the lighthouse, Skarvøy', 'Nöbetçi hekim · R. Hovde · Perşembe 08:15 · fenerin dibi, Skarvøy', 'Bereitschaftsarzt · R. Hovde · Donnerstag 08:15 · Fuß des Leuchtturms, Skarvøy'),
      L(
        '{{f-sv-fall|Injuries of a fall from height onto rock: skull, pelvis, left arm}}. {{f-sv-height-158|Height 158 cm}}.',
        '{{f-sv-fall|Yüksekten kayalığa düşmeye uyan yaralar: kafatası, leğen kemiği, sol kol}}. {{f-sv-height-158|Boy 158 cm}}.',
        '{{f-sv-fall|Verletzungen wie nach einem Sturz aus der Höhe auf Fels: Schädel, Becken, linker Arm}}. {{f-sv-height-158|Größe 158 cm}}.',
      ),
      L(
        '{{f-sv-window|Time of death between 22:00 and 02:00; the wind and the rain make it hard to say closer}}.',
        '{{f-sv-window|Ölüm saati 22:00 ile 02:00 arası; rüzgâr ve yağmur daha yakın bir tahmini zorlaştırıyor}}.',
        '{{f-sv-window|Todeszeitpunkt zwischen 22:00 und 02:00; Wind und Regen erschweren eine engere Angabe}}.',
      ),
      L('A fall from the gallery in the dark. Post-mortem only if you want one. — Dr K. Moe', 'Karanlıkta balkondan düşme. Otopsi ancak isterseniz. — Dr. K. Moe', 'Sturz von der Galerie im Dunkeln. Obduktion nur auf Wunsch. — Dr. K. Moe'),
    ],
  },
  {
    id: 'ev-sv-weather', code: 'S-04', name: L('Station weather log: the night', 'İstasyonun hava kaydı: gece', 'Wetterprotokoll der Station: die Nacht'), kind: 'document', role: 'supporting', reliability: 'confirmed',
    foundAt: L('The station’s automatic weather mast', 'İstasyonun otomatik meteoroloji direği', 'Der automatische Wettermast der Station'), relatedPeople: [],
    description: L('Wind and rain, as the mast on the roof recorded them.', 'Çatıdaki direğin kaydettiği hâliyle rüzgâr ve yağmur.', 'Wind und Regen, wie der Mast auf dem Dach sie aufzeichnete.'),
    body: [
      L('SKARVØY STATION · automatic weather log · Wednesday 7 / Thursday 8 October', 'SKARVØY İSTASYONU · otomatik hava kaydı · 7 Ekim Çarşamba / 8 Ekim Perşembe', 'STATION SKARVØY · automatisches Wetterprotokoll · Mittwoch 7. / Donnerstag 8. Oktober'),
      L('{{f-sv-wind-s|21:00–23:10 dry; wind south, 4–6 m/s}}.', '{{f-sv-wind-s|21:00–23:10 kuru; rüzgâr güney, 4–6 m/sn}}.', '{{f-sv-wind-s|21:00–23:10 trocken; Wind Süd, 4–6 m/s}}.'),
      L('{{f-sv-rain-2315|23:15 rain, heavy; wind south-west, 15–19 m/s}}.', '{{f-sv-rain-2315|23:15 yağmur, şiddetli; rüzgâr güneybatı, 15–19 m/sn}}.', '{{f-sv-rain-2315|23:15 Regen, stark; Wind Südwest, 15–19 m/s}}.'),
      L('04:40 rain easing. 06:00 wind south-west, 12 m/s.', '04:40 yağmur hafifliyor. 06:00 rüzgâr güneybatı, 12 m/sn.', '04:40 Regen lässt nach. 06:00 Wind Südwest, 12 m/s.'),
    ],
  },

  // ── the lighthouse
  {
    id: 'ev-sv-notebook', code: 'S-05', name: L('Rakel’s field notebook', 'Rakel’in saha defteri', 'Rakels Feldbuch'), kind: 'document', role: 'decisive', reliability: 'confirmed', locationId: 'loc-sv-tower',
    foundAt: L('The breast pocket of her jacket', 'Ceketinin göğüs cebi', 'Die Brusttasche ihrer Jacke'), relatedPeople: ['p-rakel'],
    description: L('Her last pages. Not one person is named in them: only birds.', 'Son sayfaları. İçlerinde tek bir insan adı yok: yalnızca kuşlar.', 'Ihre letzten Seiten. Kein einziger Mensch wird darin genannt: nur Vögel.'),
    body: [
      L('Field notebook, R. Hovde, Skarvøy, autumn 2026. The last pages.', 'Saha defteri, R. Hovde, Skarvøy, sonbahar 2026. Son sayfalar.', 'Feldbuch, R. Hovde, Skarvøy, Herbst 2026. Die letzten Seiten.'),
      L('Mon 5. {{f-sv-nb-home|4A1133 came home. Abu Dhabi.}} I sat in the hut an hour with the letter.', 'Pzt 5. {{f-sv-nb-home|4A1133 eve döndü. Abu Dabi.}} Mektupla kulübede bir saat oturdum.', 'Mo 5. {{f-sv-nb-home|4A1133 heimgekommen. Abu Dhabi.}} Saß eine Stunde mit dem Brief in der Hütte.'),
      L('{{f-sv-nb-boat|The Cuckoo and the Wryneck off the morning boat}}. The Cuckoo all smiles.', '{{f-sv-nb-boat|Guguk Kuşu ile Boyunçeviren sabah teknesinden indi}}. Guguk Kuşu gülücükler saçıyor.', '{{f-sv-nb-boat|Der Kuckuck und der Wendehals mit dem Morgenboot}}. Der Kuckuck ganz Lächeln.'),
      L('Tue 6. {{f-sv-nb-wryneck|The Wryneck at my door again with its questions. Let it have the series; the series belongs to the birds}}.', 'Salı 6. {{f-sv-nb-wryneck|Boyunçeviren yine sorularıyla kapımda. Seriyi alsın; seri kuşlarındır}}.', 'Di 6. {{f-sv-nb-wryneck|Der Wendehals wieder mit seinen Fragen an meiner Tür. Soll er die Reihe haben; die Reihe gehört den Vögeln}}.'),
      L('{{f-sv-nb-july|Asked the Cuckoo about July again. “An eagle owl, Rakel.” Eagle owls don’t fly to Abu Dhabi}}.', '{{f-sv-nb-july|Guguk Kuşu’na temmuzu yine sordum. “Bir puhu, Rakel.” Puhular Abu Dabi’ye uçmaz}}.', '{{f-sv-nb-july|Den Kuckuck wieder nach dem Juli gefragt. „Ein Uhu, Rakel.“ Uhus fliegen nicht nach Abu Dhabi}}.'),
      L('{{f-sv-nb-warbler|The Willow Warbler out on the heath at night again with its little machine}}. Must speak to it. Not yet.', '{{f-sv-nb-warbler|Söğütbülbülü geceleyin yine küçük makinesiyle fundalıkta}}. Onunla konuşmalıyım. Şimdi değil.', '{{f-sv-nb-warbler|Der Fitis nachts wieder draußen in der Heide, mit seiner kleinen Maschine}}. Muss mit ihm reden. Noch nicht.'),
      L(
        'Wed 7. {{f-sv-nb-coffee|21:40 Coffee from the Cuckoo, up on the gallery}}. {{f-sv-nb-tomorrow|Said it plainly: tomorrow I ring the Centre, then the police}}. It cried. So did I.',
        'Çar 7. {{f-sv-nb-coffee|21:40 Guguk Kuşu’ndan kahve, balkona kadar}}. {{f-sv-nb-tomorrow|Açık açık söyledim: yarın Merkez’i, sonra polisi arıyorum}}. Ağladı. Ben de.',
        'Mi 7. {{f-sv-nb-coffee|21:40 Kaffee vom Kuckuck, oben auf der Galerie}}. {{f-sv-nb-tomorrow|Klar gesagt: Morgen rufe ich die Zentrale an, dann die Polizei}}. Er hat geweint. Ich auch.',
      ),
      L('{{f-sv-nb-2200|22:00 Thrushes beginning: redwing, song thrush. Wind S, light}}.', '{{f-sv-nb-2200|22:00 Ardıçlar başlıyor: kızıl ardıç, öter ardıç. Rüzgâr G, hafif}}.', '{{f-sv-nb-2200|22:00 Drosseln setzen ein: Rotdrossel, Singdrossel. Wind S, schwach}}.'),
    ],
  },
  {
    id: 'ev-sv-tally', code: 'S-06', name: L('Night count sheet, Wednesday', 'Gece sayım kâğıdı, çarşamba', 'Nachtzählbogen, Mittwoch'), kind: 'document', role: 'decisive', reliability: 'unverified', locationId: 'loc-sv-tower',
    foundAt: L('The clipboard on the gallery', 'Balkondaki pano', 'Das Klemmbrett auf der Galerie'), relatedPeople: ['p-rakel'],
    description: L('The night’s count, every ten minutes, in pencil, in the station’s printed boxes.', 'Gecenin sayımı; her on dakikada bir, kurşun kalemle, istasyonun basılı kutucuklarında.', 'Die Zählung der Nacht, alle zehn Minuten, mit Bleistift, in den vorgedruckten Kästchen der Station.'),
    body: [
      L('NIGHT PASSAGE COUNT · Skarvøy · Wed 7 Oct · observer R.H. · lighthouse gallery', 'GECE GÖÇÜ SAYIMI · Skarvøy · Çar 7 Eki · gözlemci R.H. · fener balkonu', 'NACHTZUGZÄHLUNG · Skarvøy · Mi 7. Okt. · Beobachterin R.H. · Galerie Leuchtturm'),
      L('22:00 redwing 34, song thrush 6 · 22:10 redwing 51 · 22:20 redwing 47 · 22:30 redwing 58 · 22:40 redwing 44', '22:00 kızıl ardıç 34, öter ardıç 6 · 22:10 kızıl ardıç 51 · 22:20 kızıl ardıç 47 · 22:30 kızıl ardıç 58 · 22:40 kızıl ardıç 44', '22:00 Rotdrossel 34, Singdrossel 6 · 22:10 Rotdrossel 51 · 22:20 Rotdrossel 47 · 22:30 Rotdrossel 58 · 22:40 Rotdrossel 44'),
      L('22:50 redwing 37 · 23:00 redwing 41 · 23:10 redwing 33', '22:50 kızıl ardıç 37 · 23:00 kızıl ardıç 41 · 23:10 kızıl ardıç 33', '22:50 Rotdrossel 37 · 23:00 Rotdrossel 41 · 23:10 Rotdrossel 33'),
      L(
        '{{f-sv-tally-rain|23:20 redwing 27 · 23:30 redwing 27 · 23:40 redwing 22 · 23:50 redwing 17 · 00:00 redwing 17 … all passing}}',
        '{{f-sv-tally-rain|23:20 kızıl ardıç 27 · 23:30 kızıl ardıç 27 · 23:40 kızıl ardıç 22 · 23:50 kızıl ardıç 17 · 00:00 kızıl ardıç 17 … hepsi geçiyor}}',
        '{{f-sv-tally-rain|23:20 Rotdrossel 27 · 23:30 Rotdrossel 27 · 23:40 Rotdrossel 22 · 23:50 Rotdrossel 17 · 00:00 Rotdrossel 17 … alle durchziehend}}',
      ),
      L('{{f-sv-tally-0030|00:10 redwing 12 · 00:20 redwing 7 · 00:30 redwing 7. Nothing after}}.', '{{f-sv-tally-0030|00:10 kızıl ardıç 12 · 00:20 kızıl ardıç 7 · 00:30 kızıl ardıç 7. Sonrası boş}}.', '{{f-sv-tally-0030|00:10 Rotdrossel 12 · 00:20 Rotdrossel 7 · 00:30 Rotdrossel 7. Danach nichts}}.'),
    ],
  },
  {
    id: 'ev-sv-ring', code: 'S-07', name: L('Bird ring 4A1135', '4A1135 numaralı kuş halkası', 'Vogelring 4A1135'), kind: 'physical', role: 'supporting', reliability: 'confirmed', locationId: 'loc-sv-tower',
    foundAt: L('Between the gallery boards', 'Balkon tahtalarının arası', 'Zwischen den Bohlen der Galerie'), relatedPeople: [],
    description: L('A falcon-size aluminium ring, open a little at the seam.', 'Doğan boyunda bir alüminyum halka; ek yerinden hafifçe açılmış.', 'Ein Aluminiumring in Falkengröße, an der Naht ein wenig aufgebogen.'),
  },

  // ── the station house
  {
    id: 'ev-sv-complaint', code: 'S-08', name: L('Draft letter to a dean', 'Bir dekana taslak mektup', 'Briefentwurf an einen Dekan'), kind: 'document', role: 'misleading', reliability: 'confirmed', locationId: 'loc-sv-house',
    foundAt: L('Top of the pile on Rakel’s desk', 'Rakel’in masasındaki yığının en üstü', 'Oben auf dem Stapel auf Rakels Schreibtisch'), relatedPeople: ['p-rakel', 'mats'],
    description: L('Typed, signed, never sent.', 'Daktiloyla yazılmış, imzalanmış, hiç gönderilmemiş.', 'Getippt, unterschrieben, nie abgeschickt.'),
    body: [
      L('Draft · to the Dean, Faculty of Biosciences, Nordvik University · 30 September', 'Taslak · Nordvik Üniversitesi Biyobilimler Fakültesi Dekanlığına · 30 Eylül', 'Entwurf · an den Dekan, Fakultät für Biowissenschaften, Universität Nordvik · 30. September'),
      L(
        '{{f-sv-complaint|I withdraw my consent to Dr M. Saltvik’s use of the Skarvøy series, 1992–2026, in his paper}}.',
        '{{f-sv-complaint|Dr. M. Saltvik’in makalesinde Skarvøy serisini, 1992–2026, kullanmasına verdiğim izni geri çekiyorum}}.',
        '{{f-sv-complaint|Ich ziehe meine Zustimmung zurück, dass Dr. M. Saltvik die Skarvøy-Reihe 1992–2026 in seinem Aufsatz verwendet}}.',
      ),
      L('The series belongs to the island, not to a career. — R. Hovde, warden', 'Seri adaya aittir, bir kariyere değil. — R. Hovde, istasyon müdürü', 'Die Reihe gehört der Insel, nicht einer Karriere. — R. Hovde, Leiterin'),
    ],
  },
  {
    id: 'ev-sv-pc', code: 'S-09', name: L('Office computer', 'Ofis bilgisayarı', 'Bürocomputer'), kind: 'digital', role: 'supporting', reliability: 'confirmed', locationId: 'loc-sv-house',
    foundAt: L('Under Rakel’s desk', 'Rakel’in masasının altı', 'Unter Rakels Schreibtisch'), relatedPeople: [],
    description: L('The station’s only computer. It logs every login, job and keystroke for the Ringing Centre’s auditors.', 'İstasyonun tek bilgisayarı. Halkalama Merkezi’nin denetçileri için her girişi, her işi ve her tuşa basışı kaydediyor.', 'Der einzige Computer der Station. Für die Prüfer der Beringungszentrale protokolliert er jede Anmeldung, jeden Auftrag und jeden Tastendruck.'),
  },
  {
    id: 'ev-sv-staffbook', code: 'S-10', name: L('Station book', 'İstasyon defteri', 'Stationsbuch'), kind: 'document', role: 'supporting', reliability: 'confirmed', locationId: 'loc-sv-house',
    foundAt: L('The hall shelf', 'Holdeki raf', 'Das Flurregal'), relatedPeople: ['arne', 'jorunn', 'mats', 'liv'],
    description: L('Who has stayed on the island, and since when, in Rakel’s hand.', 'Adada kimin kaldığı ve ne zamandan beri; Rakel’in el yazısıyla.', 'Wer auf der Insel gewohnt hat, und seit wann, in Rakels Handschrift.'),
    body: [
      L('SKARVØY BIRD OBSERVATORY · station book · who stays, and since when', 'SKARVØY KUŞ GÖZLEM İSTASYONU · istasyon defteri · kim kalıyor, ne zamandan beri', 'VOGELWARTE SKARVØY · Stationsbuch · wer hier wohnt, und seit wann'),
      L('{{f-sv-arr-arne|2 Apr 1993 · A. Rønning · boatman and caretaker}}', '{{f-sv-arr-arne|2 Nis 1993 · A. Rønning · tekneci ve bakımcı}}', '{{f-sv-arr-arne|2. Apr. 1993 · A. Rønning · Bootsmann und Hausmeister}}'),
      L('{{f-sv-arr-jorunn|14 May 2014 · J. Vik · seasonal ringer; assistant warden from 2016}}', '{{f-sv-arr-jorunn|14 May 2014 · J. Vik · mevsimlik halkalamacı; 2016’dan beri müdür yardımcısı}}', '{{f-sv-arr-jorunn|14. Mai 2014 · J. Vik · Saisonberingerin; ab 2016 stellvertretende Leiterin}}'),
      L('{{f-sv-arr-mats|9 Sep 2019 · M. Saltvik · guest researcher, Nordvik University}}', '{{f-sv-arr-mats|9 Eyl 2019 · M. Saltvik · misafir araştırmacı, Nordvik Üniversitesi}}', '{{f-sv-arr-mats|9. Sep. 2019 · M. Saltvik · Gastwissenschaftler, Universität Nordvik}}'),
      L('3 Aug 2026 · L. Sandberg · volunteer, autumn season', '3 Ağu 2026 · L. Sandberg · gönüllü, sonbahar dönemi', '3. Aug. 2026 · L. Sandberg · Freiwillige, Herbstsaison'),
    ],
  },
  {
    id: 'ev-sv-envelope', code: 'S-11', name: L('Ringing Centre envelope', 'Halkalama Merkezi zarfı', 'Umschlag der Beringungszentrale'), kind: 'physical', role: 'supporting', reliability: 'confirmed', locationId: 'loc-sv-house',
    foundAt: L('Under the stapler on Rakel’s desk', 'Rakel’in masasında, zımbanın altında', 'Unter dem Tacker auf Rakels Schreibtisch'), relatedPeople: ['p-rakel'],
    description: L('Postmarked 2 October, opened, empty. The Ringing Centre keeps a copy of everything it sends.', '2 Ekim damgalı, açılmış, boş. Halkalama Merkezi gönderdiği her şeyin bir kopyasını saklar.', 'Poststempel 2. Oktober, geöffnet, leer. Die Beringungszentrale behält von allem, was sie verschickt, eine Kopie.'),
  },

  // ── the ringing hut
  {
    id: 'ev-sv-register', code: 'S-12', name: L('Ring register, 2024–', 'Halka defteri, 2024–', 'Beringungsbuch, ab 2024'), kind: 'document', role: 'decisive', reliability: 'confirmed', locationId: 'loc-sv-hut',
    foundAt: L('The long table in the ringing hut', 'Halkalama kulübesindeki uzun masa', 'Der lange Tisch in der Beringungshütte'), relatedPeople: ['p-rakel', 'jorunn', 'liv'],
    description: L('Every bird ringed on Skarvøy since January 2024: date, species, ring, measurements, initials.', 'Ocak 2024’ten beri Skarvøy’de halkalanan her kuş: tarih, tür, halka, ölçüler, baş harfler.', 'Jeder Vogel, der seit Januar 2024 auf Skarvøy beringt wurde: Datum, Art, Ring, Maße, Kürzel.'),
    body: [
      L('RING REGISTER · Skarvøy · from January 2024', 'HALKA DEFTERİ · Skarvøy · Ocak 2024’ten itibaren', 'BERINGUNGSBUCH · Skarvøy · ab Januar 2024'),
      L('{{f-sv-chicks|12.06.2025 · north cliff · peregrine, 3 chicks · 4A1132–4A1134 · R.H., J.V.}}', '{{f-sv-chicks|12.06.2025 · kuzey yar · gökdoğan, 3 yavru · 4A1132–4A1134 · R.H., J.V.}}', '{{f-sv-chicks|12.06.2025 · Nordklippe · Wanderfalke, 3 Nestlinge · 4A1132–4A1134 · R.H., J.V.}}'),
      L(
        '{{f-sv-first-2026|03.08.2026 · 05:40 · willow warbler, first of the day · R.H. · new volunteer L. Sandberg on the 07:30 boat}}',
        '{{f-sv-first-2026|03.08.2026 · 05:40 · söğütbülbülü, günün ilki · R.H. · yeni gönüllü L. Sandberg 07:30 teknesiyle geldi}}',
        '{{f-sv-first-2026|03.08.2026 · 05:40 · Fitis, erster des Tages · R.H. · neue Freiwillige L. Sandberg mit dem Boot um 07:30}}',
      ),
      L('07.10.2026 · 41 birds · nets closed 17:30 · entered J.V.', '07.10.2026 · 41 kuş · ağlar 17:30’da kapandı · yazan J.V.', '07.10.2026 · 41 Vögel · Netze geschlossen 17:30 · eingetragen J.V.'),
    ],
  },

  // ── the jetty
  {
    id: 'ev-sv-boatlog', code: 'S-13', name: L('Station boat log', 'İstasyon teknesi defteri', 'Bootsbuch der Station'), kind: 'document', role: 'supporting', reliability: 'confirmed', locationId: 'loc-sv-jetty',
    foundAt: L('The shelf in the boathouse', 'Kayıkhanedeki raf', 'Das Regal im Bootshaus'), relatedPeople: ['arne', 'jorunn', 'mats'],
    description: L('Every crossing and net run, with the engine hours, in the boatman’s pencil.', 'Her geçiş ve ağ turu, motor saatleriyle birlikte, teknecinin kurşun kalemiyle.', 'Jede Überfahrt und jede Netzfahrt, mit Betriebsstunden, mit dem Bleistift des Bootsmanns.'),
    body: [
      L('STATION BOAT · log · A. Rønning', 'İSTASYON TEKNESİ · defter · A. Rønning', 'STATIONSBOOT · Bootsbuch · A. Rønning'),
      L('{{f-sv-boat-mon|Mon 5 Oct 07:30 Hallstedt → Skarvøy · J. Vik, M. Saltvik · post}}', '{{f-sv-boat-mon|Pzt 5 Eki 07:30 Hallstedt → Skarvøy · J. Vik, M. Saltvik · posta}}', '{{f-sv-boat-mon|Mo 5. Okt. 07:30 Hallstedt → Skarvøy · J. Vik, M. Saltvik · Post}}'),
      L('Tue 6 Oct · no crossing (wind)', 'Salı 6 Eki · geçiş yok (rüzgâr)', 'Di 6. Okt. · keine Überfahrt (Wind)'),
      L('{{f-sv-hours-wed|Wed 7 Oct 17:00 · net run, south shore · engine hours 1 412.6}}', '{{f-sv-hours-wed|Çar 7 Eki 17:00 · ağ turu, güney kıyı · motor saati 1 412,6}}', '{{f-sv-hours-wed|Mi 7. Okt. 17:00 · Netzfahrt, Südufer · Betriebsstunden 1 412,6}}'),
      L('Thu 8 Oct · —', 'Per 8 Eki · —', 'Do 8. Okt. · —'),
    ],
  },
  {
    id: 'ev-sv-plotter', code: 'S-14', name: L('The boat’s plotter', 'Teknenin rota cihazı', 'Der Kartenplotter des Boots'), kind: 'digital', role: 'supporting', reliability: 'confirmed', locationId: 'loc-sv-jetty',
    foundAt: L('The console of the station boat', 'İstasyon teknesinin konsolu', 'Die Konsole des Stationsboots'), relatedPeople: [],
    description: L('A small chart plotter that keeps a track of every trip, if someone reads it out.', 'Her seferin rotasını saklayan küçük bir harita cihazı; yeter ki biri okusun.', 'Ein kleiner Kartenplotter, der jede Fahrt aufzeichnet, wenn ihn jemand ausliest.'),
  },

  // ── the heath
  {
    id: 'ev-sv-recorder', code: 'S-15', name: L('Sound recorder on the heath', 'Fundalıktaki ses kayıt cihazı', 'Aufnahmegerät in der Heide'), kind: 'physical', role: 'supporting', reliability: 'confirmed', locationId: 'loc-sv-heath',
    foundAt: L('On a stake in the heather', 'Fundalıkta bir kazığın üstünde', 'An einem Pfahl im Heidekraut'), relatedPeople: ['liv'],
    description: L('A night-flight recorder of the kind birders leave out for migrating calls. Its card is full.', 'Kuşçuların göç eden kuşların ötüşlerini kaydetmek için dışarıda bıraktığı türden bir gece kayıt cihazı. Kartı dolu.', 'Ein Nachtzug-Rekorder, wie ihn Vogelbeobachter für die Rufe ziehender Vögel draußen lassen. Die Speicherkarte ist voll.'),
  },

  // ── the long-stay ward
  {
    id: 'ev-sv-wardlog', code: 'S-16', name: L('Ward night log', 'Servis gece defteri', 'Nachtprotokoll der Langzeitstation'), kind: 'document', role: 'supporting', reliability: 'confirmed', locationId: 'loc-sv-ward',
    foundAt: L('The nurses’ station, long-stay ward', 'Uzun süreli bakım servisinin hemşire masası', 'Das Schwesternzimmer, Langzeitstation'), relatedPeople: ['arne', 'henny'],
    description: L('The ward’s night, to the minute, in the night nurse’s hand.', 'Servisin gecesi, dakikası dakikasına, gece hemşiresinin el yazısıyla.', 'Die Nacht auf der Station, auf die Minute, in der Handschrift der Nachtschwester.'),
    body: [
      L('HALLSTEDT HOSPITAL · long-stay ward · night log · Wed 7 / Thu 8 October', 'HALLSTEDT HASTANESİ · uzun süreli bakım servisi · gece defteri · 7 Ekim Çarşamba / 8 Ekim Perşembe', 'KRANKENHAUS HALLSTEDT · Langzeitstation · Nachtprotokoll · Mi 7. / Do 8. Oktober'),
      L('22:30 Rm 6 (E. Rønning): breathing worse, sats 84 %. Doctor informed.', '22:30 Oda 6 (E. Rønning): solunum kötüleşti, satürasyon %84. Doktora haber verildi.', '22:30 Zi. 6 (E. Rønning): Atmung schlechter, Sättigung 84 %. Arzt informiert.'),
      L('{{f-sv-call-2241|22:41 rang husband (A. Rønning), Skarvøy: “tonight, possibly”}}.', '{{f-sv-call-2241|22:41 eşi (A. Rønning) arandı, Skarvøy: “bu gece olabilir”}}.', '{{f-sv-call-2241|22:41 Ehemann (A. Rønning) auf Skarvøy angerufen: „heute Nacht, möglicherweise“}}.'),
      L('{{f-sv-ward-2352|23:52 husband arrived by boat, soaked through. Sat with her}}.', '{{f-sv-ward-2352|23:52 eşi tekneyle geldi, sırılsıklam. Yanına oturdu}}.', '{{f-sv-ward-2352|23:52 Ehemann mit dem Boot eingetroffen, völlig durchnässt. Bei ihr gesessen}}.'),
      L('{{f-sv-ward-0430|04:30 Rm 6 settled, sats 91 %. Husband left for his boat}}. — H. Sørli, night nurse', '{{f-sv-ward-0430|04:30 Oda 6 sakin, satürasyon %91. Eşi teknesine gitti}}. — H. Sørli, gece hemşiresi', '{{f-sv-ward-0430|04:30 Zi. 6 stabil, Sättigung 91 %. Ehemann zu seinem Boot gegangen}}. — H. Sørli, Nachtschwester'),
    ],
  },

  // ── from the lab
  {
    id: 'ev-sv-autopsy', code: 'S-17', name: L('Post-mortem report', 'Otopsi raporu', 'Obduktionsbericht'), kind: 'forensic', role: 'decisive', reliability: 'confirmed',
    foundAt: L('Hallstedt mortuary', 'Hallstedt morgu', 'Rechtsmedizin Hallstedt'), relatedPeople: ['p-rakel'],
    description: L('The full examination, Thursday afternoon.', 'Perşembe öğleden sonra yapılan tam inceleme.', 'Die vollständige Untersuchung, Donnerstagnachmittag.'),
    body: [
      L('Post-mortem · R. Hovde · Thursday 8 October', 'Otopsi · R. Hovde · 8 Ekim Perşembe', 'Obduktion · R. Hovde · Donnerstag, 8. Oktober'),
      L('{{f-sv-grip|On both upper arms, bruises made before death by two hands, from the front}}.', '{{f-sv-grip|İki kolun üst kısmında ölümden önce oluşmuş, önden iki elle kavramaya uyan morluklar}}.', '{{f-sv-grip|An beiden Oberarmen Blutergüsse, vor dem Tod entstanden, von zwei Händen, von vorn}}.'),
      L('{{f-sv-backwards|She landed on her back: she went over the rail backwards, not head first}}.', '{{f-sv-backwards|Sırtüstü düşmüş: korkuluktan başı önde değil, geriye doğru gitmiş}}.', '{{f-sv-backwards|Sie landete auf dem Rücken: Sie ging rückwärts über das Geländer, nicht kopfüber}}.'),
      L('{{f-sv-coffee-stomach|Coffee in the stomach, drunk about an hour before death}}. {{f-sv-tod|Death between 22:00 and midnight}}.', '{{f-sv-coffee-stomach|Midede ölümden yaklaşık bir saat önce içilmiş kahve}}. {{f-sv-tod|Ölüm 22:00 ile gece yarısı arasında}}.', '{{f-sv-coffee-stomach|Kaffee im Magen, etwa eine Stunde vor dem Tod getrunken}}. {{f-sv-tod|Tod zwischen 22:00 Uhr und Mitternacht}}.'),
    ],
  },
  {
    id: 'ev-sv-pclog', code: 'S-18', name: L('Office computer: Wednesday night', 'Ofis bilgisayarı: çarşamba gecesi', 'Bürocomputer: Mittwochnacht'), kind: 'digital', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Digital lab, from the station computer', 'Dijital laboratuvar, istasyon bilgisayarından', 'Digitallabor, vom Stationscomputer'), relatedPeople: ['mats'],
    description: L('Logins, jobs and input on the station computer from Wednesday evening.', 'Çarşamba akşamından itibaren istasyon bilgisayarındaki girişler, işler ve hareketler.', 'Anmeldungen, Aufträge und Eingaben am Stationscomputer ab Mittwochabend.'),
    body: [
      L('STATION PC · audit log · Wednesday 7 / Thursday 8 October', 'İSTASYON BİLGİSAYARI · denetim kaydı · 7 Ekim Çarşamba / 8 Ekim Perşembe', 'STATIONS-PC · Prüfprotokoll · Mittwoch 7. / Donnerstag 8. Oktober'),
      L('{{f-sv-pc-copy|21:31 login M. SALTVIK · copy job, full database → external drive · finished 00:10}}', '{{f-sv-pc-copy|21:31 giriş M. SALTVIK · kopyalama işi, tüm veritabanı → harici disk · bitiş 00:10}}', '{{f-sv-pc-copy|21:31 Anmeldung M. SALTVIK · Kopierauftrag, gesamte Datenbank → externe Festplatte · beendet 00:10}}'),
      L('{{f-sv-pc-idle|Keyboard and mouse: input 21:31–21:34; none 21:34–00:08; input 00:08–00:11}}', '{{f-sv-pc-idle|Klavye ve fare: hareket 21:31–21:34; 21:34–00:08 hiç yok; hareket 00:08–00:11}}', '{{f-sv-pc-idle|Tastatur und Maus: Eingaben 21:31–21:34; keine 21:34–00:08; Eingaben 00:08–00:11}}'),
      L('00:11 logout.', '00:11 çıkış.', '00:11 Abmeldung.'),
    ],
  },
  {
    id: 'ev-sv-recording', code: 'S-19', name: L('The heath recording', 'Fundalık kaydı', 'Die Heideaufnahme'), kind: 'digital', role: 'decisive', reliability: 'confirmed',
    foundAt: L('Digital lab, from the recorder’s card', 'Dijital laboratuvar, kayıt cihazının kartından', 'Digitallabor, von der Speicherkarte des Geräts'), relatedPeople: ['liv'],
    description: L('Wednesday night on the heath, 21:50 to 23:20, with the analyst’s timestamps.', 'Çarşamba gecesi fundalıkta, 21:50’den 23:20’ye; analistin zaman damgalarıyla.', 'Mittwochnacht in der Heide, 21:50 bis 23:20, mit den Zeitmarken der Analystin.'),
    body: [
      L('Recorder “L. Sandberg” · Wednesday 7 October · 21:50–23:20 · analyst’s notes', '“L. Sandberg” kayıt cihazı · 7 Ekim Çarşamba · 21:50–23:20 · analistin notları', 'Gerät „L. Sandberg“ · Mittwoch, 7. Oktober · 21:50–23:20 · Notizen der Analystin'),
      L('{{f-sv-rec-calls|22:00 onwards: thrush calls overhead, dozens a minute}}.', '{{f-sv-rec-calls|22:00’den itibaren: tepeden geçen ardıç ötüşleri, dakikada onlarcası}}.', '{{f-sv-rec-calls|ab 22:00: Drosselrufe am Himmel, Dutzende pro Minute}}.'),
      L('{{f-sv-rec-latch|22:38 an iron latch, direction of the tower}}.', '{{f-sv-rec-latch|22:38 kule yönünden bir demir mandal}}.', '{{f-sv-rec-latch|22:38 ein eiserner Riegel, Richtung Turm}}.'),
      L('{{f-sv-rec-thud|22:46 a cry from the tower, cut off; a heavy fall}}. {{f-sv-rec-whisper|22:46, at the microphone: a girl’s whisper, “What was that?”}}', '{{f-sv-rec-thud|22:46 kule yönünden yarıda kesilen bir çığlık; ağır bir düşüş}}. {{f-sv-rec-whisper|22:46, mikrofonun dibinde: bir kızın fısıltısı, “O neydi?”}}', '{{f-sv-rec-thud|22:46 ein Schrei vom Turm, abgerissen; ein schwerer Aufprall}}. {{f-sv-rec-whisper|22:46, am Mikrofon: das Flüstern eines Mädchens, „Was war das?“}}'),
      L('{{f-sv-rec-latch2|22:52 the iron latch again}}.', '{{f-sv-rec-latch2|22:52 yine demir mandal}}.', '{{f-sv-rec-latch2|22:52 wieder der eiserne Riegel}}.'),
      L('{{f-sv-rec-quiet|Last thrush call 23:12. From 23:15 rain and wind only}}. 23:20 footsteps, running; the recorder is left on.', '{{f-sv-rec-quiet|Son ardıç ötüşü 23:12. 23:15’ten sonra yalnızca yağmur ve rüzgâr}}. 23:20 koşan ayak sesleri; cihaz açık bırakılmış.', '{{f-sv-rec-quiet|Letzter Drosselruf 23:12. Ab 23:15 nur Regen und Wind}}. 23:20 Schritte, rennend; das Gerät bleibt an.'),
    ],
  },
  {
    id: 'ev-sv-track', code: 'S-20', name: L('The boat’s track', 'Teknenin rotası', 'Die Fahrt des Boots'), kind: 'digital', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Digital lab, from the plotter', 'Dijital laboratuvar, rota cihazından', 'Digitallabor, aus dem Kartenplotter'), relatedPeople: ['arne'],
    description: L('Wednesday night’s trip, read out of the plotter.', 'Çarşamba gecesi yapılan sefer, rota cihazından okunmuş hâliyle.', 'Die Fahrt in der Mittwochnacht, aus dem Plotter ausgelesen.'),
    body: [
      L('Plotter track · station boat · Wednesday 7 / Thursday 8 October', 'Rota kaydı · istasyon teknesi · 7 Ekim Çarşamba / 8 Ekim Perşembe', 'Plotterspur · Stationsboot · Mittwoch 7. / Donnerstag 8. Oktober'),
      L('{{f-sv-track|23:05 off the Skarvøy jetty · 23:44 Hallstedt, hospital quay · 04:40 off the quay}}', '{{f-sv-track|23:05 Skarvøy iskelesinden ayrılış · 23:44 Hallstedt, hastane rıhtımı · 04:40 rıhtımdan ayrılış}}', '{{f-sv-track|23:05 ab Anleger Skarvøy · 23:44 Hallstedt, Krankenhauskai · 04:40 ab Kai}}'),
      L('{{f-sv-track-back|05:25 Skarvøy jetty}}. Top speed 11 knots, heading into a south-westerly.', '{{f-sv-track-back|05:25 Skarvøy iskelesi}}. En yüksek hız 11 knot, lodosa karşı.', '{{f-sv-track-back|05:25 Anleger Skarvøy}}. Höchstgeschwindigkeit 11 Knoten, Kurs gegen Südwestwind.'),
    ],
  },
  {
    id: 'ev-sv-recovery', code: 'S-21', name: L('Ringing Centre: recovery of 4A1133', 'Halkalama Merkezi: 4A1133’ün bulunuşu', 'Beringungszentrale: Wiederfund von 4A1133'), kind: 'document', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Ringing Centre, Hallstedt: the file copy', 'Halkalama Merkezi, Hallstedt: dosya kopyası', 'Beringungszentrale Hallstedt: die Aktenkopie'), relatedPeople: ['p-rakel'],
    description: L('The letter that was in the empty envelope, from the Centre’s own copy.', 'Boş zarfın içindeki mektup, Merkez’in kendi kopyasından.', 'Der Brief, der in dem leeren Umschlag war, aus der eigenen Kopie der Zentrale.'),
    body: [
      L('HALLSTEDT RINGING CENTRE · recovery report · to R. Hovde, Skarvøy · 2 October 2026', 'HALLSTEDT HALKALAMA MERKEZİ · bulunuş raporu · R. Hovde’ye, Skarvøy · 2 Ekim 2026', 'BERINGUNGSZENTRALE HALLSTEDT · Wiederfundmeldung · an R. Hovde, Skarvøy · 2. Oktober 2026'),
      L(
        '{{f-sv-recovery|Ring 4A1133, peregrine, ringed as a chick on Skarvøy on 12 June 2025: read alive on 2 September 2026 on a falconer’s bird at a vet in Abu Dhabi}}.',
        '{{f-sv-recovery|4A1133 numaralı halka, gökdoğan, 12 Haziran 2025’te Skarvøy’de yavruyken halkalanmış: 2 Eylül 2026’da Abu Dabi’de bir veteriner kliniğinde, bir şahincinin kuşunda canlı olarak okunmuş}}.',
        '{{f-sv-recovery|Ring 4A1133, Wanderfalke, am 12. Juni 2025 auf Skarvøy als Nestling beringt: am 2. September 2026 lebend abgelesen, an einem Falknervogel bei einem Tierarzt in Abu Dhabi}}.',
      ),
      L('Please confirm your nest record. We will have to inform the wildlife crime unit.', 'Lütfen yuva kaydınızı teyit edin. Yaban hayatı suçları birimine bildirmek zorunda kalacağız.', 'Bitte bestätigen Sie Ihre Nestdaten. Wir müssen die Stelle für Artenschutzkriminalität informieren.'),
    ],
  },
  {
    id: 'ev-sv-archive', code: 'S-22', name: L('Ringing Centre archive: first birds', 'Halkalama Merkezi arşivi: ilk kuşlar', 'Archiv der Beringungszentrale: erste Vögel'), kind: 'document', role: 'decisive', reliability: 'confirmed',
    foundAt: L('Ringing Centre, Hallstedt: the Skarvøy registers 1992–2023', 'Halkalama Merkezi, Hallstedt: Skarvøy defterleri 1992–2023', 'Beringungszentrale Hallstedt: die Skarvøy-Register 1992–2023'), relatedPeople: ['arne', 'jorunn', 'mats'],
    description: L('The first bird ringed on Skarvøy on each day you asked for.', 'İstediğin her gün için Skarvøy’de halkalanan ilk kuş.', 'Der erste Vogel, der an jedem erfragten Tag auf Skarvøy beringt wurde.'),
    body: [
      L('HALLSTEDT RINGING CENTRE · archive extract · Skarvøy · first bird of the day', 'HALLSTEDT HALKALAMA MERKEZİ · arşiv dökümü · Skarvøy · günün ilk kuşu', 'BERINGUNGSZENTRALE HALLSTEDT · Archivauszug · Skarvøy · erster Vogel des Tages'),
      L('{{f-sv-first-1993|02.04.1993 · 06:20 · eider · R.H.}}', '{{f-sv-first-1993|02.04.1993 · 06:20 · pufla · R.H.}}', '{{f-sv-first-1993|02.04.1993 · 06:20 · Eiderente · R.H.}}'),
      L('{{f-sv-first-2014|14.05.2014 · 05:10 · cuckoo · R.H.}}', '{{f-sv-first-2014|14.05.2014 · 05:10 · guguk kuşu · R.H.}}', '{{f-sv-first-2014|14.05.2014 · 05:10 · Kuckuck · R.H.}}'),
      L('{{f-sv-first-2019|09.09.2019 · 06:05 · wryneck · R.H.}}', '{{f-sv-first-2019|09.09.2019 · 06:05 · boyunçeviren · R.H.}}', '{{f-sv-first-2019|09.09.2019 · 06:05 · Wendehals · R.H.}}'),
    ],
  },
  {
    id: 'ev-sv-mast', code: 'S-23', name: L('Phone company: the Skarvøy mast', 'Telefon şirketi: Skarvøy baz istasyonu', 'Telefongesellschaft: der Mast von Skarvøy'), kind: 'digital', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Phone company, on the prosecutor’s request', 'Telefon şirketi, savcılığın talebiyle', 'Telefongesellschaft, auf Antrag der Staatsanwaltschaft'), relatedPeople: ['mats'],
    description: L('Every phone that used the island’s one mast on Wednesday night.', 'Çarşamba gecesi adanın tek baz istasyonunu kullanan her telefon.', 'Jedes Telefon, das in der Mittwochnacht den einzigen Mast der Insel nutzte.'),
    body: [
      L('Mast SKV-1 (covers the jetty only) · Wednesday 7 / Thursday 8 October · 21:00–07:00', 'SKV-1 baz istasyonu (yalnızca iskeleyi kapsar) · 7 Ekim Çarşamba / 8 Ekim Perşembe · 21:00–07:00', 'Mast SKV-1 (deckt nur den Anleger ab) · Mittwoch 7. / Donnerstag 8. Oktober · 21:00–07:00'),
      L('{{f-sv-mast-mats|22:43–22:58 · M. Saltvik · outgoing call, 15 min}}', '{{f-sv-mast-mats|22:43–22:58 · M. Saltvik · giden arama, 15 dk}}', '{{f-sv-mast-mats|22:43–22:58 · M. Saltvik · ausgehender Anruf, 15 Min.}}'),
      L('No other traffic until 06:31 · L. Sandberg · 112.', '06:31’e kadar başka trafik yok · 06:31 · L. Sandberg · 112.', 'Kein weiterer Verkehr bis 06:31 · L. Sandberg · 112.'),
    ],
  },
  {
    // granted when "The Cuckoo" is confirmed
    id: 'ev-sv-warrant', code: 'S-24', name: L('Search warrant: Jorunn Vik’s room', 'Arama kararı: Jorunn Vik’in odası', 'Durchsuchungsbeschluss: Jorunn Viks Zimmer'), kind: 'document', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Duty judge', 'Nöbetçi hâkim', 'Bereitschaftsrichter'), relatedPeople: ['jorunn'],
    description: L('Signed. Her room in the station house is open to you.', 'İmzalandı. İstasyon binasındaki odası artık sana açık.', 'Unterschrieben. Ihr Zimmer im Stationshaus steht Ihnen offen.'),
    body: [
      L('Granted: search of the room of J. Vik, Skarvøy station house, and its contents.', 'Kabul edildi: J. Vik’in Skarvøy istasyon binasındaki odasında ve eşyalarında arama.', 'Angeordnet: Durchsuchung des Zimmers von J. Vik, Stationshaus Skarvøy, samt Inhalt.'),
      L('— Duty judge, Hallstedt District Court', '— Nöbetçi hâkim, Hallstedt Asliye Ceza Mahkemesi', '— Bereitschaftsrichter, Amtsgericht Hallstedt'),
    ],
  },

  // ── what the night forks bring
  {
    // night 1, the second option: taking the boatman across to his wife
    id: 'ev-sv-arne2', code: 'S-25', name: L('Arne Rønning, on the crossing', 'Arne Rønning, geçişte', 'Arne Rønning, bei der Überfahrt'), kind: 'testimony', role: 'supporting', reliability: 'unverified',
    foundAt: L('The station boat, Thursday night', 'İstasyon teknesi, perşembe gecesi', 'Das Stationsboot, Donnerstagnacht'), relatedPeople: ['arne', 'mats'],
    description: L('What he said in the stern, with both hands on the tiller.', 'Kıçta, iki eli dümen yekesindeyken söyledikleri.', 'Was er im Heck sagte, beide Hände an der Pinne.'),
    body: [
      L('Same water as Wednesday, Detective. Worse wind then.', 'Çarşambakiyle aynı su, Komiser. O gece rüzgâr daha kötüydü.', 'Dasselbe Wasser wie am Mittwoch. Damals mehr Wind.'),
      L('{{f-sv-arne-ward|The ward rang at twenty to eleven. I took her across alone; I’ve never done that at night}}.', '{{f-sv-arne-ward|Servis on bire yirmi kala aradı. Tek başıma geçtim; geceleyin bunu hiç yapmamıştım}}.', '{{f-sv-arne-ward|Die Klinik hat um zwanzig vor elf angerufen. Ich bin allein mit ihr rüber; nachts hab ich das noch nie gemacht}}.'),
      L(
        '{{f-sv-mats-seen|Going down to the boat at ten to eleven I saw the professor at the end of the jetty, phone up in the wind like a man feeding gulls}}.',
        '{{f-sv-mats-seen|On bire on kala tekneye inerken profesörü iskelenin ucunda gördüm; telefonu rüzgârda havada, martı besleyen bir adam gibi}}.',
        '{{f-sv-mats-seen|Auf dem Weg runter zum Boot, um zehn vor elf, sah ich den Professor am Ende des Anlegers, das Handy hoch im Wind wie einer, der Möwen füttert}}.',
      ),
      L('I tied her up in the dark at half past five with whatever would hold. Rakel would have had my job.', 'Beş buçukta karanlıkta tekneyi ne tutarsa onunla bağladım. Rakel beni işten atardı.', 'Um halb sechs hab ich sie im Dunkeln festgemacht, mit allem, was hielt. Rakel hätte mich rausgeworfen.'),
    ],
  },
  {
    // night 2, the second option: listening to the recording with the volunteer
    id: 'ev-sv-liv2', code: 'S-26', name: L('Liv Sandberg, with her recording', 'Liv Sandberg, kaydıyla birlikte', 'Liv Sandberg, mit ihrer Aufnahme'), kind: 'testimony', role: 'supporting', reliability: 'unverified',
    foundAt: L('The common room, Friday night', 'Ortak salon, cuma gecesi', 'Der Aufenthaltsraum, Freitagnacht'), relatedPeople: ['liv', 'jorunn'],
    description: L('The volunteer, the headphones, and the minutes she has played forty times.', 'Gönüllü, kulaklık ve kırk kez dinlediği dakikalar.', 'Die Freiwillige, die Kopfhörer und die Minuten, die sie sich vierzigmal angehört hat.'),
    body: [
      L('Listen to 22:36, Detective. Before the latch.', '22:36’yı dinleyin, Komiser. Mandaldan önce.', 'Hören Sie sich 22:36 an. Vor dem Riegel.'),
      L(
        '{{f-sv-hut-torch|At about twenty-five to eleven a torch came out of the ringing hut and went along the boardwalk to the tower. I thought: more coffee}}.',
        '{{f-sv-hut-torch|On bire yirmi beş kala sularında halkalama kulübesinden bir el feneri çıktı, tahta yoldan kuleye gitti. Yine kahve, diye düşündüm}}.',
        '{{f-sv-hut-torch|Ungefähr um zweiundzwanzig Uhr fünfunddreißig kam eine Taschenlampe aus der Beringungshütte und ging über den Bohlenweg zum Turm. Ich dachte: noch mehr Kaffee}}.',
      ),
      L(
        '{{f-sv-liv-promise|When I ran in soaked, Jorunn was by the stove. She said: say the wind woke you, I won’t tell Rakel}}.',
        '{{f-sv-liv-promise|Sırılsıklam içeri koştuğumda Jorunn sobanın yanındaydı. Rüzgâr uyandırdı de, Rakel’e söylemem, dedi}}.',
        '{{f-sv-liv-promise|Als ich durchnässt reingerannt kam, war Jorunn am Ofen. Sie sagte: Sag, der Wind hat dich geweckt, ich sag’s Rakel nicht}}.',
      ),
      L('You can hear me say “what was that”. I said it, and I did nothing.', '“O neydi” dediğimi duyabilirsiniz. Dedim ve hiçbir şey yapmadım.', 'Man hört mich „Was war das?“ sagen. Ich hab’s gesagt, und ich hab nichts getan.'),
    ],
  },
];

export const analyses: CaseDefinition['analyses'] = [
  {
    id: 'a-sv-autopsy', evidenceId: 'ev-sv-doctor', discipline: 'autopsy', name: L('Full post-mortem', 'Tam otopsi', 'Vollständige Obduktion'),
    lockedReason: L('The coroner orders a full post-mortem only for a suspicious death.', 'Adli tıp tam otopsiyi yalnızca şüpheli bir ölümde ister.', 'Die Staatsanwaltschaft ordnet eine vollständige Obduktion nur bei einem verdächtigen Todesfall an.'),
    result: [L('The full examination, done on Thursday afternoon.', 'Perşembe öğleden sonra yapılan tam inceleme.', 'Die vollständige Untersuchung, am Donnerstagnachmittag durchgeführt.')],
    conclusion: L('She was held by the arms before she fell.', 'Düşmeden önce kollarından tutulmuş.', 'Man hielt sie an den Armen fest, bevor sie stürzte.'),
    reveals: ['ev-sv-autopsy'],
    v2: { minutes: 240, locked: true },
  },
  {
    id: 'a-sv-pclog', evidenceId: 'ev-sv-pc', discipline: 'digital', name: L('Station computer: audit log', 'İstasyon bilgisayarı: denetim kaydı', 'Stationscomputer: Prüfprotokoll'),
    result: [L('Logins, jobs and input from Wednesday evening to Thursday morning.', 'Çarşamba akşamından perşembe sabahına kadar girişler, işler ve hareketler.', 'Anmeldungen, Aufträge und Eingaben von Mittwochabend bis Donnerstagmorgen.')],
    conclusion: L('Someone copied the whole database, and did not sit with it.', 'Biri bütün veritabanını kopyalamış ve başında oturmamış.', 'Jemand hat die ganze Datenbank kopiert und ist nicht dabeigeblieben.'),
    reveals: ['ev-sv-pclog'],
    v2: { minutes: 180 },
  },
  {
    id: 'a-sv-audio', evidenceId: 'ev-sv-recorder', discipline: 'digital', name: L('The recorder’s card (audio)', 'Kayıt cihazının kartı (ses)', 'Die Speicherkarte des Geräts (Audio)'),
    result: [L('An hour and a half of the heath on Wednesday night, listened to and timed.', 'Çarşamba gecesi fundalıkta geçen bir buçuk saat; dinlenip dakikası dakikasına işlenmiş.', 'Anderthalb Stunden Heide in der Mittwochnacht, abgehört und mit Zeitmarken versehen.')],
    conclusion: L('The heath heard the tower.', 'Fundalık kuleyi duymuş.', 'Die Heide hat den Turm gehört.'),
    reveals: ['ev-sv-recording'],
    // W24: the analyst times every sound in it overnight. Sent on Thursday morning it comes back with the night (the
    // clock breaks on Friday, as designed); missed on Thursday, Liv hands it over herself once the label or her boots
    // break her story (see skarvoy.test.ts, "a player who missed the recorder")
    v2: { minutes: 360 },
  },
  {
    // the night fork's default option starts it overnight; "The boat went out" unlocks it for everyone else
    id: 'a-sv-plotter', evidenceId: 'ev-sv-plotter', discipline: 'digital', name: L('The boat’s plotter', 'Teknenin rota cihazı', 'Der Kartenplotter des Boots'),
    lockedReason: L('The boat is not part of the case until something says it moved.', 'Hareket ettiğini gösteren bir şey olmadıkça tekne dosyanın parçası değil.', 'Das Boot gehört erst zum Fall, wenn etwas dafür spricht, dass es bewegt wurde.'),
    result: [L('The plotter’s track for Wednesday night.', 'Rota cihazının çarşamba gecesi kaydı.', 'Die Plotterspur der Mittwochnacht.')],
    conclusion: L('The boat crossed to Hallstedt and came back.', 'Tekne Hallstedt’e geçmiş ve geri dönmüş.', 'Das Boot fuhr nach Hallstedt und kam zurück.'),
    reveals: ['ev-sv-track'],
    v2: { minutes: 120, locked: true },
  },
  {
    // "A quarter to eleven" makes the prosecutor ask the Ringing Centre what was in the envelope
    id: 'a-sv-centre', evidenceId: 'ev-sv-envelope', discipline: 'records', name: L('Ringing Centre: the letter’s copy', 'Halkalama Merkezi: mektubun kopyası', 'Beringungszentrale: die Kopie des Briefs'),
    lockedReason: L('The Ringing Centre opens its files to the police only once the death is a crime.', 'Halkalama Merkezi dosyalarını polise ancak ölüm bir suç olduğunda açar.', 'Die Beringungszentrale öffnet der Polizei ihre Akten erst, wenn der Tod ein Verbrechen ist.'),
    result: [L('The Centre’s file copy of its letter of 2 October to Skarvøy.', 'Merkez’in 2 Ekim’de Skarvøy’e yazdığı mektubun dosya kopyası.', 'Die Aktenkopie des Schreibens der Zentrale vom 2. Oktober an Skarvøy.')],
    conclusion: L('A ring came home from a falconer.', 'Bir halka bir şahincinin elinden geri geldi.', 'Ein Ring kam von einem Falkner heim.'),
    reveals: ['ev-sv-recovery'],
    v2: { minutes: 240, locked: true },
  },
  {
    // "The rule of her books" tells you which days to ask for
    id: 'a-sv-archive', evidenceId: 'ev-sv-staffbook', discipline: 'records', name: L('Ringing Centre archive: first birds', 'Halkalama Merkezi arşivi: ilk kuşlar', 'Archiv der Beringungszentrale: erste Vögel'),
    lockedReason: L('You do not yet know what to ask the archive for.', 'Arşivden ne isteyeceğini henüz bilmiyorsun.', 'Sie wissen noch nicht, wonach Sie das Archiv fragen sollen.'),
    result: [L('The first bird ringed on Skarvøy on 2 April 1993, 14 May 2014 and 9 September 2019.', '2 Nisan 1993, 14 Mayıs 2014 ve 9 Eylül 2019’da Skarvøy’de halkalanan ilk kuşlar.', 'Der erste Vogel, der am 2. April 1993, am 14. Mai 2014 und am 9. September 2019 auf Skarvøy beringt wurde.')],
    conclusion: L('Three days, three first birds.', 'Üç gün, üç ilk kuş.', 'Drei Tage, drei erste Vögel.'),
    reveals: ['ev-sv-archive'],
    v2: { minutes: 300, locked: true },
  },
  {
    // the second night fork's default option starts it; "A quarter to eleven" unlocks it for everyone else
    id: 'a-sv-mast', evidenceId: 'ev-sv-incident', discipline: 'records', name: L('Phone company: the island mast', 'Telefon şirketi: ada baz istasyonu', 'Telefongesellschaft: der Inselmast'),
    lockedReason: L('The phone company wants a time of death before it reads a mast.', 'Telefon şirketi bir baz istasyonunu okumadan önce bir ölüm saati istiyor.', 'Die Telefongesellschaft will einen Todeszeitpunkt, bevor sie einen Mast ausliest.'),
    result: [L('Every phone that used the Skarvøy mast on Wednesday night.', 'Çarşamba gecesi Skarvøy baz istasyonunu kullanan her telefon.', 'Jedes Telefon, das in der Mittwochnacht den Mast von Skarvøy nutzte.')],
    conclusion: L('One call from the jetty during the night.', 'Gece boyunca iskeleden tek bir arama.', 'Ein einziger Anruf vom Anleger in der Nacht.'),
    reveals: ['ev-sv-mast'],
    v2: { minutes: 300, locked: true },
  },
  {
    id: 'a-sv-ring', evidenceId: 'ev-sv-ring', discipline: 'trace', name: L('Ring 4A1135 (trace)', '4A1135 numaralı halka (iz)', 'Ring 4A1135 (Spuren)'),
    result: [L('The ring under the microscope, inside and out.', 'Halka mikroskop altında, içi ve dışı.', 'Der Ring unter dem Mikroskop, innen und außen.')],
    conclusion: L('It was worn, not lost from a string.', 'Bir diziden düşmemiş, takılmış.', 'Er wurde getragen, nicht von einer Schnur verloren.'),
    v2: { minutes: 180, facts: ['f-sv-ring-worn'] },
  },
];

export const statements: CaseDefinition['statements'] = [
  { id: 's-sv-liv-found', speakerId: 'liv', lane: 'liv', time: '06:10', truthful: true, text: L('Liv: found Rakel at the foot of the tower at 06:10 on her way to open the nets.', 'Liv: ağları açmaya giderken 06:10’da Rakel’i kulenin dibinde buldu.', 'Liv: fand Rakel um 06:10 am Fuß des Turms, auf dem Weg zum Öffnen der Netze.') },
  { id: 's-sv-liv-slept', speakerId: 'liv', lane: 'liv', time: '23:30', truthful: false, text: L('Liv: was asleep until the wind woke her at 23:30.', 'Liv: rüzgâr onu 23:30’da uyandırana kadar uyuyordu.', 'Liv: schlief, bis der Wind sie um 23:30 weckte.') },
  { id: 's-sv-liv-heath', speakerId: 'liv', lane: 'liv', time: '21:50', truthful: true, text: L('Liv: was out on the heath with her recorder from 21:50 to 23:20; heard a cry and a fall at 22:46.', 'Liv: 21:50’den 23:20’ye kadar kayıt cihazıyla fundalıktaydı; 22:46’da bir çığlık ve bir düşüş sesi duydu.', 'Liv: war von 21:50 bis 23:20 mit ihrem Aufnahmegerät in der Heide; hörte um 22:46 einen Schrei und einen Sturz.') },

  { id: 's-sv-jorunn-hut', speakerId: 'jorunn', lane: 'jorunn', time: '21:30', truthful: false, text: L('Jorunn: was in the ringing hut from 21:30 to 23:00, writing up the day.', 'Jorunn: 21:30’dan 23:00’e kadar halkalama kulübesinde günü yazıyordu.', 'Jorunn: war von 21:30 bis 23:00 in der Beringungshütte und trug den Tag ein.') },
  { id: 's-sv-jorunn-once', speakerId: 'jorunn', lane: 'jorunn', time: '22:00', truthful: false, text: L('Jorunn: took Rakel coffee at 21:40, came down at ten and never went up the tower again.', 'Jorunn: Rakel’e 21:40’ta kahve götürdü, onda indi ve kuleye bir daha hiç çıkmadı.', 'Jorunn: brachte Rakel um 21:40 Kaffee, war um zehn wieder unten und ging nie wieder auf den Turm.') },
  { id: 's-sv-jorunn-key', speakerId: 'jorunn', lane: 'jorunn', truthful: false, text: L('Jorunn: Rakel’s “Cuckoo” is Mats Saltvik.', 'Jorunn: Rakel’in “Guguk Kuşu” Mats Saltvik.', 'Jorunn: Rakels „Kuckuck“ ist Mats Saltvik.') },
  { id: 's-sv-jorunn-owl', speakerId: 'jorunn', lane: 'jorunn', truthful: false, text: L('Jorunn: the peregrine chicks were taken by an eagle owl in July 2025.', 'Jorunn: gökdoğan yavrularını Temmuz 2025’te bir puhu kaptı.', 'Jorunn: Die jungen Wanderfalken holte im Juli 2025 ein Uhu.') },
  { id: 's-sv-jorunn-confession', speakerId: 'jorunn', lane: 'jorunn', time: '22:46', truthful: true, text: L('Jorunn: forced Rakel over the gallery rail to stop her reporting the sold falcon chicks, and wrote the rest of her count.', 'Jorunn: satılan doğan yavrularını bildirmesin diye Rakel’i balkon korkuluğundan attı ve sayımının geri kalanını kendisi yazdı.', 'Jorunn: stieß Rakel über das Galeriegeländer, damit sie die verkauften Falkenjungen nicht meldete, und schrieb ihre Zählung zu Ende.') },

  { id: 's-sv-mats-bed', speakerId: 'mats', lane: 'mats', time: '22:00', truthful: false, text: L('Mats: was asleep in the dormitory from ten.', 'Mats: saat ondan itibaren yatakhanede uyuyordu.', 'Mats: schlief ab zehn im Schlafsaal.') },
  { id: 's-sv-mats-sat', speakerId: 'mats', lane: 'mats', time: '21:31', truthful: false, text: L('Mats: sat at the office computer the whole time the copy ran.', 'Mats: kopyalama sürdüğü müddetçe ofis bilgisayarının başında oturdu.', 'Mats: saß die ganze Zeit, während die Kopie lief, am Bürocomputer.') },
  { id: 's-sv-mats-jetty', speakerId: 'mats', lane: 'mats', time: '22:43', truthful: true, text: L('Mats: phoned his wife from the end of the jetty from 22:43 to 22:58; passed the empty ringing hut at 22:40.', 'Mats: 22:43’ten 22:58’e kadar iskelenin ucundan karısını aradı; 22:40’ta boş halkalama kulübesinin önünden geçti.', 'Mats: rief von 22:43 bis 22:58 vom Ende des Anlegers seine Frau an; kam um 22:40 an der leeren Beringungshütte vorbei.') },

  { id: 's-sv-arne-boat', speakerId: 'arne', lane: 'arne', time: '22:00', truthful: false, text: L('Arne: the boat never left the jetty; he slept in his cabin.', 'Arne: tekne iskeleden hiç ayrılmadı; o da kulübesinde uyudu.', 'Arne: Das Boot hat den Anleger nie verlassen; er schlief in seiner Hütte.') },
  { id: 's-sv-arne-round', speakerId: 'arne', lane: 'arne', time: '23:00', truthful: false, text: L('Arne: took the boat round the island to the lee to bring the south nets in.', 'Arne: güney ağlarını toplamak için tekneyle adanın rüzgâraltına dolandı.', 'Arne: fuhr mit dem Boot um die Insel ins Lee, um die Südnetze einzuholen.') },
  { id: 's-sv-arne-ward', speakerId: 'arne', lane: 'arne', time: '22:41', truthful: true, text: L('Arne: the ward rang at 22:41; he crossed alone to his wife and sat with her until 04:30.', 'Arne: servis 22:41’de aradı; karısına tek başına geçti ve 04:30’a kadar yanında oturdu.', 'Arne: Die Klinik rief um 22:41 an; er fuhr allein zu seiner Frau hinüber und saß bis 04:30 bei ihr.') },
];

export const contradictions: CaseDefinition['contradictions'] = [
  { id: 'c-sv-once', statementId: 's-sv-jorunn-once', evidenceId: 'ev-sv-tally', summary: L('Jorunn says she never went up again after ten. From 22:50 on, the count sheet is in a hand that crosses its sevens.', 'Jorunn saat ondan sonra kuleye bir daha çıkmadığını söylüyor. Sayım kâğıdı 22:50’den itibaren yedilerini çizen bir el yazısıyla yazılmış.', 'Jorunn sagt, nach zehn sei sie nie wieder hinaufgegangen. Ab 22:50 ist der Zählbogen in einer Handschrift, die ihre Siebenen streicht.') },
  { id: 'c-sv-key', statementId: 's-sv-jorunn-key', evidenceId: 'ev-sv-archive', summary: L('Jorunn says the Cuckoo is Mats. The first bird ringed the day Mats came was a wryneck; the day Jorunn came, a cuckoo.', 'Jorunn Guguk Kuşu’nun Mats olduğunu söylüyor. Mats’ın geldiği gün halkalanan ilk kuş bir boyunçevirendi; Jorunn’un geldiği gün bir guguk kuşu.', 'Jorunn sagt, der Kuckuck sei Mats. Der erste Vogel, der am Tag von Mats’ Ankunft beringt wurde, war ein Wendehals; am Tag von Jorunns Ankunft ein Kuckuck.') },
  { id: 'c-sv-bed', statementId: 's-sv-mats-bed', evidenceId: 'ev-sv-pclog', summary: L('Mats says he was asleep from ten. At 21:31 he logged in to the office computer and started a copy of the whole database.', 'Mats saat ondan itibaren uyuduğunu söylüyor. 21:31’de ofis bilgisayarına girip bütün veritabanının kopyasını başlattı.', 'Mats sagt, er habe ab zehn geschlafen. Um 21:31 meldete er sich am Bürocomputer an und startete eine Kopie der gesamten Datenbank.') },
  { id: 'c-sv-boat', statementId: 's-sv-arne-boat', evidenceId: 'ev-sv-track', summary: L('Arne says the boat never left the jetty. Its plotter took it to the hospital quay and back.', 'Arne teknenin iskeleden hiç ayrılmadığını söylüyor. Rota cihazına göre hastane rıhtımına gidip gelmiş.', 'Arne sagt, das Boot habe den Anleger nie verlassen. Sein Plotter führt es zum Krankenhauskai und zurück.') },
  { id: 'c-sv-slept', statementId: 's-sv-liv-slept', evidenceId: 'ev-sv-recording', summary: L('Liv says she slept until 23:30. Her own recorder on the heath has her whisper at 22:46.', 'Liv 23:30’a kadar uyuduğunu söylüyor. Fundalıktaki kendi kayıt cihazında 22:46’da onun fısıltısı var.', 'Liv sagt, sie habe bis 23:30 geschlafen. Ihr eigenes Gerät in der Heide hat ihr Flüstern um 22:46.') },
];

export const accusation: CaseDefinition['accusation'] = {
  motives: [
    { id: 'm-sv-rings', text: L('To keep the sold falcon chicks secret: in the morning she would have rung the Ringing Centre and the police', 'Satılan doğan yavrularını gizli tutmak: sabah Halkalama Merkezi’ni ve polisi arayacaktı', 'Um die verkauften Falkenjungen geheim zu halten: Am Morgen hätte sie die Beringungszentrale und die Polizei angerufen') },
    { id: 'm-sv-data', text: L('To keep the station’s data for a paper she had refused', 'Reddettiği bir makale için istasyonun verilerini elde tutmak', 'Um die Daten der Station für einen Aufsatz zu behalten, den sie verweigert hatte') },
    { id: 'm-sv-heir', text: L('To take over the station sooner', 'İstasyonu daha erken devralmak', 'Um die Station früher zu übernehmen') },
  ],
  methods: [
    { id: 'x-sv-rail', text: L('Held by the arms and forced backwards over the gallery rail', 'Kollarından tutulup balkon korkuluğundan geriye doğru atıldı', 'An den Armen gepackt und rückwärts über das Galeriegeländer gestoßen') },
    { id: 'x-sv-lean', text: L('Leaned out too far over the rail in the wind', 'Rüzgârda korkuluktan fazla sarktı', 'Lehnte sich im Wind zu weit über das Geländer') },
    { id: 'x-sv-stairs', text: L('Fell on the tower stair and crawled outside', 'Kule merdiveninde düştü ve sürünerek dışarı çıktı', 'Stürzte auf der Turmtreppe und kroch nach draußen') },
  ],
  windows: [
    { id: 'w-sv-2246', text: L('22:38 – 22:52', '22:38 – 22:52', '22:38 – 22:52') },
    { id: 'w-sv-0030', text: L('About 00:30, when the count stops', '00:30 sularında, sayımın bittiği saat', 'Gegen 00:30, als die Zählung endet') },
    { id: 'w-sv-2140', text: L('21:40 – 22:02', '21:40 – 22:02', '21:40 – 22:02') },
  ],
  correctWindowId: 'w-sv-2246',
  decisiveEvidence: ['ev-sv-tally', 'ev-sv-recording', 'ev-sv-autopsy', 'ev-sv-archive', 'ev-sv-register', 'ev-sv-notebook'],
  clearing: { mats: ['ev-sv-mast'], arne: ['ev-sv-wardlog', 'ev-sv-track'], liv: ['ev-sv-recording'], jorunn: [] },
  keyContradictions: ['c-sv-once', 'c-sv-key', 'c-sv-bed'],
  weights: { culprit: 30, motive: 15, method: 10, window: 10, evidence: 20, contradictions: 5, alternatives: 10 },
};

export const hints: CaseDefinition['hints'] = [
  {
    id: 'sv-h1', until: { deductions: ['d-sv-pushed'] },
    text: L('Go up the tower. A rail has a height, and so did she.', 'Kuleye çık. Bir korkuluğun bir yüksekliği vardır; onun da bir boyu vardı.', 'Steigen Sie auf den Turm. Ein Geländer hat eine Höhe, und sie hatte auch eine.'),
  },
  {
    id: 'sv-h2', requires: { deductions: ['d-sv-pushed'] }, until: { deductions: ['d-sv-birds'] },
    text: L('Her notebook names nobody. Set its Monday beside the boat that came that morning.', 'Defterinde kimsenin adı yok. Pazartesi sayfasını o sabah gelen teknenin yanına koy.', 'Ihr Notizbuch nennt niemanden. Legen Sie seinen Montag neben das Boot, das an diesem Morgen kam.'),
  },
  {
    id: 'sv-h3', requires: { deductions: ['d-sv-birds'] }, until: { deductions: ['d-sv-count'] },
    text: L('Her sheet says the thrushes passed all night. Ask the weather, the rules on the hut wall, and anything else that was listening.', 'Kâğıdına göre ardıç kuşları bütün gece geçmiş. Havaya, kulübe duvarındaki kurallara ve o gece dinleyen başka ne varsa ona sor.', 'Laut ihrem Bogen zogen die Drosseln die ganze Nacht. Fragen Sie das Wetter, die Regeln an der Hüttenwand und alles andere, was zugehört hat.'),
  },
  {
    id: 'sv-h4', requires: { deductions: ['d-sv-count'] }, until: { deductions: ['d-sv-time'] },
    text: L('If nobody was counting, the sheet is not a clock. Something on the heath kept better time.', 'Sayan kimse yoksa o kâğıt bir saat değildir. Fundalıktaki bir şey saati daha iyi tuttu.', 'Wenn niemand gezählt hat, ist der Bogen keine Uhr. Etwas in der Heide hat die Zeit besser gehalten.'),
  },
  {
    id: 'sv-h5', requires: { deductions: ['d-sv-time'] }, until: { deductions: ['d-sv-key'] },
    text: L('Whoever tells you which bird is whom is guessing, or wants you to. She had a rule, and she wrote it down at the very start.', 'Hangi kuşun kim olduğunu sana söyleyen ya tahmin yürütüyor ya da öyle düşünmeni istiyor. Onun bir kuralı vardı ve bunu en başta yazdı.', 'Wer Ihnen sagt, welcher Vogel wer ist, rät – oder will, dass Sie raten. Sie hatte eine Regel, und die schrieb sie ganz am Anfang auf.'),
  },
  {
    id: 'sv-h6', requires: { deductions: ['d-sv-key'] }, until: { deductions: ['d-sv-cuckoo'] },
    // W24: the Wryneck is filed on day 2 from the scientist's own memory; the Cuckoo still needs the archive
    text: L('The rule needs two things for every bird: the day the person first came, and the first bird ringed that day. Some of them remember what she called them; for the rest there is the Ringing Centre’s archive.', 'Kuralın her kuş için iki şeye ihtiyacı var: kişinin ilk geldiği gün ve o gün halkalanan ilk kuş. Bazıları Rakel’in onlara ne dediğini hatırlıyor; ötekiler için Halkalama Merkezi’nin arşivi var.', 'Die Regel braucht für jeden Vogel zwei Dinge: den Tag, an dem der Mensch zum ersten Mal kam, und den ersten Vogel, der an diesem Tag beringt wurde. Manche wissen noch, wie sie sie nannte; für den Rest gibt es das Archiv der Beringungszentrale.'),
  },
  {
    id: 'sv-h7',
    text: L('Every story about Wednesday night can be checked against something that kept count: the sheet, the recorder, the computer, the plotter, the ward’s night log.', 'Çarşamba gecesine dair her hikâye kayıt tutan bir şeyle sınanabilir: sayım kâğıdı, kayıt cihazı, bilgisayar, rota cihazı, servisin gece defteri.', 'Jede Geschichte über die Mittwochnacht lässt sich an etwas prüfen, das mitgezählt hat: am Bogen, am Gerät, am Computer, am Plotter, am Nachtprotokoll der Klinik.'),
  },
];
