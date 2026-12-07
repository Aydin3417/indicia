// SERVER-ONLY. Kessler Workshop — evidence. Document bodies carry v2 fact markup in both languages:
// {{f-id|phrase}} underlined, {{?f-id|phrase}} plain (the player has to notice it). Same facts, same order per line.
// DE terms: fob = Chip/Schlüsselchip · mallet = Hammer (Pockholzhammer) · naphtha = Waschbenzin · earring back =
// Ohrringverschluss · brand = Brandzeichen · lower block = Unterklotz · courtyard lamp = Hoflampe · vault = Tresor.
import type { CaseDefinition } from '../../engine/types.ts';
import { L } from '../text.ts';

export const evidence: CaseDefinition['evidence'] = [
  {
    id: 'ev-neighbour', code: 'E-01', name: L('Statement — Ilse Varga (neighbour)', 'İfade — Ilse Varga (komşu)', 'Vernehmungsprotokoll – Ilse Varga (Nachbarin)'), kind: 'testimony', role: 'supporting', reliability: 'unverified',
    foundAt: L('Taken by PC Moen, 14 March 10:20', 'Polis memuru Moen tarafından alındı, 14 Mart 10:20', 'Aufgenommen von Polizeimeister Moen, 14. März, 10:20 Uhr'), relatedPeople: ['p-varga'],
    description: L('The neighbour across the courtyard heard two things on the night of 13 March.', 'Avlunun karşısındaki komşu 13 Mart gecesi iki şey duydu.', 'Die Nachbarin auf der anderen Hofseite hat in der Nacht des 13. März zwei Dinge gehört.'),
    body: [
      L(
        '"At about ten o’clock {{f-shout-2200|I heard a woman shouting in the workshop}}. Not words — just a raised voice, angry. It went on for a few minutes and then a door banged."',
        '“Saat on sularında {{f-shout-2200|atölyeden bir kadının bağırdığını duydum}}. Kelimeleri seçemedim — yükselmiş, öfkeli bir ses. Birkaç dakika sürdü, sonra bir kapı çarptı.”',
        '„Gegen zehn Uhr {{f-shout-2200|hörte ich in der Werkstatt eine Frau schreien}}. Keine Worte – nur eine laute Stimme, wütend. Das ging ein paar Minuten so, dann knallte eine Tür.“',
      ),
      L(
        '"Later I was watching the late news. It had just started — so a little after a quarter past eleven — and {{f-thump-2320|I heard a heavy thump from the workshop}}. Like something dropped. I thought: Thomas and his wood. I didn’t look out."',
        '“Sonra gece haberlerini izliyordum. Yeni başlamıştı — yani on biri çeyrek biraz geçiyordu — {{f-thump-2320|atölyeden ağır bir gümleme duydum}}. Bir şey düşmüş gibi. Thomas yine tahtalarıyla uğraşıyor, dedim. Dışarı bakmadım.”',
        '„Später sah ich die Spätnachrichten. Die hatten gerade angefangen – also kurz nach Viertel nach elf –, und {{f-thump-2320|ich hörte einen schweren, dumpfen Schlag aus der Werkstatt}}. Als wäre etwas heruntergefallen. Ich dachte: Thomas und sein Holz. Ich habe nicht hinausgesehen.“',
      ),
      L('"I didn’t hear anything after that. I went to bed at midnight."', '“Ondan sonra bir şey duymadım. Gece yarısı yattım.”', '„Danach habe ich nichts mehr gehört. Um Mitternacht bin ich ins Bett.“'),
    ],
    timeline: [
      { time: '22:00', text: L('Woman’s raised voice heard in workshop (Varga)', 'Atölyede yükselen kadın sesi (Varga)', 'Laute Frauenstimme in der Werkstatt (Varga)'), lane: 'scene' },
      { time: '23:20', text: L('Heavy thump heard, just after 23:15 news began (Varga)', '23:15 haberleri başladıktan hemen sonra ağır gümleme (Varga)', 'Schwerer Schlag, kurz nach Beginn der Nachrichten um 23:15 (Varga)'), lane: 'scene' },
    ],
  },
  {
    id: 'ev-camera', code: 'E-02', name: L('Traffic camera — Ostwall junction', 'Trafik kamerası — Ostwall kavşağı', 'Verkehrskamera – Kreuzung Ostwall'), kind: 'document', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Municipal traffic authority', 'Belediye trafik müdürlüğü', 'Städtische Verkehrsbehörde'), relatedPeople: [],
    description: L(
      'Brenner Lane is a cul-de-sac. Every vehicle entering or leaving passes the municipal ANPR camera at the Ostwall junction. Footage is held for 30 days and can be requested.',
      'Brenner Sokağı çıkmaz sokak. Giren çıkan her araç Ostwall kavşağındaki belediyenin plaka tanıma kamerasından geçiyor. Kayıtlar 30 gün saklanıyor ve talep edilebiliyor.',
      'Die Brenner Lane ist eine Sackgasse. Jedes Fahrzeug, das hinein- oder hinausfährt, passiert die städtische Kennzeichenerfassung an der Kreuzung Ostwall. Die Aufnahmen werden 30 Tage gespeichert und können angefordert werden.',
    ),
  },
  {
    id: 'ev-body', code: 'E-03', name: L('The body of Thomas Kessler', 'Thomas Kessler’in cesedi', 'Die Leiche von Thomas Kessler'), kind: 'physical', role: 'supporting', reliability: 'confirmed', locationId: 'loc-workshop',
    foundAt: L('Workshop floor, between bench and ladder', 'Atölye zemini, tezgâhla merdiven arası', 'Werkstattboden, zwischen Werkbank und Leiter'), relatedPeople: ['p-thomas'],
    description: L(
      'Single wound above the left ear. Little external bleeding. No visible injuries to the hands or wrists. Rigor established. A full post-mortem can be requested.',
      'Sol kulağın üstünde tek yara. Dış kanama az. Ellerde ya da bileklerde görünür bir yaralanma yok. Ölü katılığı oluşmuş. Tam otopsi istenebilir.',
      'Eine einzige Wunde über dem linken Ohr. Kaum äußere Blutung. Keine sichtbaren Verletzungen an Händen oder Handgelenken. Totenstarre voll ausgebildet. Eine Obduktion kann angefordert werden.',
    ),
  },
  {
    id: 'ev-phone', code: 'E-04', name: L('Victim’s mobile phone', 'Maktulün cep telefonu', 'Mobiltelefon des Opfers'), kind: 'digital', role: 'supporting', reliability: 'confirmed', locationId: 'loc-workshop',
    foundAt: L('Apron pocket of the victim', 'Maktulün önlük cebi', 'Schürzentasche des Opfers'), relatedPeople: ['p-thomas'],
    description: L(
      'A locked smartphone, 31% battery. Three missed-call notifications on the lock screen from the morning. Digital forensics can extract the call log and messages.',
      'Kilitli bir akıllı telefon, şarjı %31. Kilit ekranında sabahtan üç cevapsız arama bildirimi. Dijital inceleme birimi arama kaydını ve mesajları çıkarabilir.',
      'Ein gesperrtes Smartphone, Akku 31 %. Auf dem Sperrbildschirm drei verpasste Anrufe vom Morgen. Die digitale Forensik kann Anrufliste und Nachrichten auslesen.',
    ),
  },
  {
    id: 'ev-ladder', code: 'E-05', name: L('Overturned library ladder', 'Devrilmiş kütüphane merdiveni', 'Umgestürzte Bibliotheksleiter'), kind: 'physical', role: 'misleading', reliability: 'confirmed', locationId: 'loc-workshop',
    foundAt: L('On its side, one metre from the body', 'Cesetten bir metre ötede, yan yatmış', 'Auf der Seite liegend, einen Meter von der Leiche'), relatedPeople: ['p-thomas'],
    description: L(
      'The ladder that supports the "fall" theory. It reaches the top shelves of tonewood — where the dust is undisturbed. Nothing up there has been moved in months.',
      '“Düşme” teorisini destekleyen merdiven. Tonluk ağaçların durduğu en üst raflara uzanıyor — ki orada toz hiç bozulmamış. Yukarıdaki hiçbir şeye aylardır dokunulmamış.',
      'Die Leiter, auf die sich die „Sturz“-Theorie stützt. Sie reicht bis zu den obersten Regalen mit Tonholz – wo der Staub unberührt ist. Dort oben ist seit Monaten nichts bewegt worden.',
    ),
  },
  {
    id: 'ev-mallet', code: 'E-06', name: L('Lignum vitae mallet', 'Gayak ağacı tokmak', 'Hammer aus Pockholz'), kind: 'physical', role: 'supporting', reliability: 'confirmed', locationId: 'loc-workshop',
    foundAt: L('Tool wall, hanging slightly askew', 'Alet duvarı, askısında hafif yamuk', 'Werkzeugwand, hängt leicht schief'), relatedPeople: [],
    description: L(
      'A heavy mallet of lignum vitae, about 1.1 kg, with a round striking face. Cleaner than the other five on the wall. Can be sent for fingerprints and serology.',
      'Gayak ağacından ağır bir tokmak, yaklaşık 1,1 kg, yuvarlak vuruş yüzlü. Duvardaki diğer beşinden daha temiz. Parmak izi ve seroloji için gönderilebilir.',
      'Ein schwerer Hammer aus Pockholz, etwa 1,1 kg, mit runder Schlagfläche. Sauberer als die anderen fünf an der Wand. Kann auf Fingerabdrücke und serologisch untersucht werden.',
    ),
  },
  {
    id: 'ev-uvlamp', code: 'E-07', name: L('UV inspection lamp (switched on)', 'UV inceleme lambası (açık)', 'UV-Prüflampe (eingeschaltet)'), kind: 'physical', role: 'supporting', reliability: 'confirmed', locationId: 'loc-workshop',
    foundAt: L('Thomas Kessler’s bench', 'Thomas Kessler’in tezgâhı', 'Werkbank von Thomas Kessler'), relatedPeople: ['p-thomas'],
    description: L(
      'A long-wave UV lamp used to read varnish: old varnish fluoresces a dull green-amber, new varnish stays dark or glows evenly. It was still on in the morning, aimed at an empty instrument cradle. Beside it, an inspection mirror on a stalk — the kind used to read labels and brands inside a body.',
      'Verniği okumak için kullanılan uzun dalga bir UV lambası: eski vernik mat, yeşilimsi kehribar bir ışıkla parlar; yeni vernik karanlık kalır ya da düz bir ışık verir. Sabah hâlâ açıktı, boş bir çalgı beşiğine çevrilmişti. Yanında saplı bir inceleme aynası — gövdenin içindeki etiketleri ve damgaları okumak için kullanılan türden.',
      'Eine langwellige UV-Lampe, mit der man Lack liest: Alter Lack fluoresziert stumpf grünlich-bernsteinfarben, neuer bleibt dunkel oder leuchtet gleichmäßig. Sie brannte am Morgen noch, auf eine leere Instrumentenauflage gerichtet. Daneben ein Inspektionsspiegel am Stiel – wie man ihn braucht, um Zettel und Brandzeichen im Inneren eines Korpus zu lesen.',
    ),
  },
  {
    id: 'ev-note', code: 'E-08', name: L('Pencilled note', 'Kurşun kalem not', 'Notiz in Bleistift'), kind: 'document', role: 'supporting', reliability: 'confirmed', locationId: 'loc-workshop',
    foundAt: L('Under papers on Thomas Kessler’s bench', 'Thomas Kessler’in tezgâhında, kâğıtların altında', 'Unter Papieren auf Thomas Kesslers Werkbank'), relatedPeople: ['p-thomas', 'jonas', 'clara'],
    description: L('A sheet torn from a notepad, in Thomas Kessler’s hand, pencil, unfinished.', 'Not defterinden koparılmış bir sayfa; Thomas Kessler’in el yazısı, kurşun kalem, yarım kalmış.', 'Ein Blatt, aus einem Notizblock gerissen, in Thomas Kesslers Handschrift, Bleistift, unvollendet.'),
    body: [
      L('G.B.G. 1772 —', 'G.B.G. 1772 —', 'G.B.G. 1772 –'),
      L('{{f-note-varnish|varnish WRONG under UV}}. Even. No crackle fluorescence.', '{{f-note-varnish|UV’de vernik YANLIŞ}}. Düz. Çatlak ışıması yok.', '{{f-note-varnish|Lack unter UV FALSCH}}. Gleichmäßig. Keine Fluoreszenz im Craquelé.'),
      L('{{f-note-jf|Lower block: brand. "JF"??}}', '{{f-note-jf|Alt takoz: damga. “JF”??}}', '{{f-note-jf|Unterklotz: Brandzeichen. „JF“??}}'),
      L('Ask J.', 'J.’ye sor.', 'J. fragen.'),
      L('{{?f-note-then-c|then C.}} —', '{{?f-note-then-c|sonra C.}} —', '{{?f-note-then-c|dann C.}} –'),
    ],
  },
  {
    id: 'ev-earring', code: 'E-09', name: L('Gold earring back', 'Altın küpe arkalığı', 'Goldener Ohrringverschluss'), kind: 'physical', role: 'supporting', reliability: 'confirmed', locationId: 'loc-workshop',
    foundAt: L('Floor near the victim’s shoulder', 'Zemin, maktulün omzunun yanı', 'Boden neben der Schulter des Opfers'), relatedPeople: [],
    description: L(
      'A small gold butterfly clasp for a stud earring. Clean, no dust, lying on top of the shavings.',
      'Çivi küpe için küçük, altın, kelebek tipi bir arkalık. Temiz, tozsuz; talaşların üstünde duruyor.',
      'Ein kleiner goldener Schmetterlingsverschluss für einen Ohrstecker. Sauber, kein Staub, liegt obenauf auf den Spänen.',
    ),
  },
  {
    id: 'ev-rag', code: 'E-10', name: L('Damp rag (naphtha)', 'Nemli bez (neft)', 'Feuchter Lappen (Waschbenzin)'), kind: 'physical', role: 'supporting', reliability: 'confirmed', locationId: 'loc-workshop',
    foundAt: L('Lidded bin at the cleaning station', 'Temizlik köşesindeki kapaklı kova', 'Abfalleimer mit Deckel an der Putzecke'), relatedPeople: [],
    description: L(
      'A cotton rag still damp with naphtha. Faint brownish streaks in one fold. Can be sent for serology.',
      'Hâlâ neftle nemli bir pamuk bez. Kıvrımlarından birinde soluk kahverengi çizgiler. Seroloji için gönderilebilir.',
      'Ein Baumwolllappen, noch feucht von Waschbenzin. In einer Falte schwache bräunliche Schlieren. Kann serologisch untersucht werden.',
    ),
  },
  {
    id: 'ev-bowcabinet', code: 'E-11', name: L('Empty slot — Sartory bow', 'Boş yuva — Sartory yay', 'Leerer Platz – Sartory-Bogen'), kind: 'physical', role: 'misleading', reliability: 'confirmed', locationId: 'loc-workshop',
    foundAt: L('Bow display cabinet', 'Yay vitrini', 'Bogenvitrine'), relatedPeople: ['leo'],
    description: L(
      'One velvet slot is empty. The card reads "E. Sartory, Paris c.1912 — €18,500". The cabinet is unlocked during working hours. A robbery theory starts here. Pawn registries can be checked.',
      'Kadife yuvalardan biri boş. Kartında “E. Sartory, Paris y.1912 — 18.500 €” yazıyor. Vitrin mesai saatlerinde kilitsiz. Bir hırsızlık teorisi buradan başlar. Rehin kayıtlarına bakılabilir.',
      'Ein Samtplatz ist leer. Auf dem Kärtchen steht „E. Sartory, Paris um 1912 – 18.500 €“. Die Vitrine ist während der Arbeitszeit nicht abgeschlossen. Hier beginnt eine Raubtheorie. Die Pfandregister lassen sich prüfen.',
    ),
  },
  {
    id: 'ev-consignment', code: 'E-12', name: L('Consignment agreement — Achterberg', 'Konsinye sözleşmesi — Achterberg', 'Kommissionsvertrag – Achterberg'), kind: 'document', role: 'misleading', reliability: 'confirmed', locationId: 'loc-office',
    foundAt: L('Desk drawer, front office', 'Ön ofis, masa çekmecesi', 'Schreibtischschublade, vorderes Büro'), relatedPeople: ['miriam', 'p-thomas'],
    description: L(
      'Agreement dated 9 January last year: Miriam Achterberg consigns a violin by G.B. Guadagnini, Turin 1772, to Kessler Strings for sale. Reserve €2,400,000; commission 10%.',
      'Geçen yıl 9 Ocak tarihli sözleşme: Miriam Achterberg, G.B. Guadagnini imzalı bir kemanı (Torino, 1772) satılmak üzere Kessler Strings’e emanet ediyor. Taban fiyat 2.400.000 €; komisyon %10.',
      'Vertrag vom 9. Januar letzten Jahres: Miriam Achterberg gibt Kessler Strings eine Geige von G.B. Guadagnini, Turin 1772, in Kommission zum Verkauf. Mindestpreis 2.400.000 €; Provision 10 %.',
    ),
    body: [
      L(
        '§7 Withdrawal: the Consignor may withdraw the instrument on thirty (30) days’ written notice.',
        '§7 Geri çekme: Emanet eden, otuz (30) gün önceden yazılı bildirimde bulunarak çalgıyı geri çekebilir.',
        '§ 7 Rücknahme: Die Kommittentin kann das Instrument mit einer schriftlichen Frist von dreißig (30) Tagen zurücknehmen.',
      ),
      L(
        'Clipped to it: a letter from Miriam Achterberg dated 4 March giving notice of withdrawal. Thomas has written across it in red: "30 days. {{f-notice|Not before 3 April.}}"',
        'Ekine iliştirilmiş: Miriam Achterberg’in 4 Mart tarihli geri çekme bildirimi. Thomas üstüne kırmızıyla yazmış: “30 gün. {{f-notice|3 Nisan’dan önce olmaz.}}”',
        'Angeheftet: ein Schreiben von Miriam Achterberg vom 4. März, mit dem sie die Rücknahme ankündigt. Thomas hat quer darüber in Rot geschrieben: „30 Tage. {{f-notice|Nicht vor dem 3. April.}}“',
      ),
    ],
  },
  {
    id: 'ev-diary', code: 'E-13', name: L('Desk diary — Thursday 13 March', 'Masa ajandası — 13 Mart Perşembe', 'Tischkalender – Donnerstag, 13. März'), kind: 'document', role: 'supporting', reliability: 'reliable', locationId: 'loc-office',
    foundAt: L('Thomas Kessler’s desk', 'Thomas Kessler’in masası', 'Schreibtisch von Thomas Kessler'), relatedPeople: ['miriam', 'p-thomas'],
    description: L('Thomas’s appointments for the day.', 'Thomas’ın o günkü randevuları.', 'Thomas’ Termine an diesem Tag.'),
    body: [
      L('09:00 Bridge — Lindqvist cello', '09:00 Köprü — Lindqvist çellosu', '09:00 Steg – Cello Lindqvist'),
      L('{{?f-diary-bank|11:30 Bank?? (C.)}}', '{{?f-diary-bank|11:30 Banka?? (C.)}}', '{{?f-diary-bank|11:30 Bank?? (C.)}}'),
      L('14:00 Leo — purfling', '14:00 Leo — fileto', '14:00 Leo – Randeinlage'),
      L('{{f-diary-miriam|21:45 M.A. here — show her the G.}}', '{{f-diary-miriam|21:45 M.A. burada — G.’yi göster.}}', '{{f-diary-miriam|21:45 M.A. hier – ihr die G. zeigen.}}'),
    ],
    timeline: [{ time: '21:45', text: L('Diary: "M.A. here — show her the G."', 'Ajanda: “M.A. burada — G.’yi göster.”', 'Kalender: „M.A. hier – ihr die G. zeigen.“'), lane: 'miriam' }],
  },
  {
    id: 'ev-frontdoor', code: 'E-14', name: L('Front door — no forced entry', 'Ön kapı — zorlama yok', 'Vordertür – keine Einbruchspuren'), kind: 'physical', role: 'supporting', reliability: 'confirmed', locationId: 'loc-office',
    foundAt: L('Front office', 'Ön ofis', 'Vorderes Büro'), relatedPeople: [],
    description: L(
      'No damage to frame, lock or strike plate. Whoever came in that night was let in or had a fob. The lock can be opened from inside by the thumb-turn.',
      'Kasada, kilitte ya da karşılık sacında hasar yok. O gece kim girdiyse ya biri onu içeri aldı ya da kartı vardı. Kilit içeriden mandalla açılabiliyor.',
      'Keine Schäden an Rahmen, Schloss oder Schließblech. Wer in dieser Nacht hereinkam, wurde eingelassen oder hatte einen Chip. Das Schloss lässt sich von innen mit dem Drehknauf öffnen.',
    ),
  },
  {
    id: 'ev-violin', code: 'E-15', name: L('The Guadagnini (as found)', 'Guadagnini (bulunduğu hâliyle)', 'Die Guadagnini (Fundzustand)'), kind: 'physical', role: 'supporting', reliability: 'unverified', locationId: 'loc-vault',
    foundAt: L('Rosewood case, vault centre shelf', 'Gül ağacı kutu, kasa odası orta raf', 'Palisanderkasten, Tresorraum, mittleres Regal'), relatedPeople: ['miriam'],
    description: L(
      'Amber varnish, two-piece back, label "Joannes Baptista Guadagnini fecit Taurini 1772". To an untrained eye it is a two-million-euro violin. It can be sent for specialist examination.',
      'Kehribar vernik, iki parça sırt, etiket: “Joannes Baptista Guadagnini fecit Taurini 1772”. Eğitimsiz bir göz için iki milyon avroluk bir keman. Uzman incelemesine gönderilebilir.',
      'Bernsteinfarbener Lack, zweiteiliger Boden, Zettel „Joannes Baptista Guadagnini fecit Taurini 1772“. Für ein ungeschultes Auge eine Geige für zwei Millionen Euro. Sie kann einem Sachverständigen vorgelegt werden.',
    ),
  },
  {
    id: 'ev-ledger', code: 'E-16', name: L('Vault sign-out ledger', 'Kasa çıkış defteri', 'Ausgabebuch des Tresorraums'), kind: 'document', role: 'supporting', reliability: 'confirmed', locationId: 'loc-vault',
    foundAt: L('Vault lectern', 'Kasa odası kürsüsü', 'Pult im Tresorraum'), relatedPeople: ['p-thomas'],
    description: L(
      'The last entry is in Thomas’s hand. The "in" column for it is blank — yet the violin was found back in its case in the vault.',
      'Son kayıt Thomas’ın el yazısıyla. “Giriş” sütunu boş — oysa keman kasadaki kutusunda bulundu.',
      'Der letzte Eintrag ist in Thomas’ Handschrift. Die Spalte „zurück“ ist leer – dabei lag die Geige wieder in ihrem Kasten im Tresor.',
    ),
    body: [L('13/03 — G.B.G. 1772 — {{f-ledger-noin|OUT 21:40 — IN ______}} — TK', '13/03 — G.B.G. 1772 — {{f-ledger-noin|ÇIKIŞ 21:40 — GİRİŞ ______}} — TK', '13.03. – G.B.G. 1772 – {{f-ledger-noin|AUS 21:40 – ZURÜCK ______}} – TK')],
    timeline: [{ time: '21:40', text: L('Guadagnini signed out of vault by Thomas (no return entry)', 'Guadagnini Thomas tarafından kasadan çıkarıldı (dönüş kaydı yok)', 'Guadagnini von Thomas aus dem Tresor ausgetragen (kein Rückeintrag)'), lane: 'victim' }],
  },
  {
    id: 'ev-accesspanel', code: 'E-17', name: L('Access-control system', 'Geçiş kontrol sistemi', 'Zugangskontrollsystem'), kind: 'digital', role: 'supporting', reliability: 'confirmed', locationId: 'loc-back',
    foundAt: L('Back entrance', 'Arka giriş', 'Hintereingang'), relatedPeople: [],
    description: L(
      'HALSEC controller for both doors. Logs every fob entry and every exit-button press for 90 days. Digital forensics can extract the event log.',
      'İki kapının da HALSEC kontrol ünitesi. Her kart girişini ve her çıkış butonu basışını 90 gün kaydediyor. Dijital inceleme birimi olay kaydını çıkarabilir.',
      'HALSEC-Steuerung für beide Türen. Protokolliert 90 Tage lang jeden Zutritt per Chip und jeden Druck auf den Ausgangstaster. Die digitale Forensik kann das Ereignisprotokoll auslesen.',
    ),
  },
  {
    id: 'ev-tracks', code: 'E-18', name: L('Bicycle tracks in the frost', 'Kırağıda bisiklet izleri', 'Fahrradspuren im Reif'), kind: 'physical', role: 'misleading', reliability: 'reliable', locationId: 'loc-back',
    foundAt: L('Courtyard', 'Avlu', 'Hof'), relatedPeople: ['leo'],
    description: L(
      'A single set of narrow tyre marks, in and out, laid down after the frost began to form. Someone came by bicycle in the evening. Only one member of staff cycles: Leo Brandt.',
      'Tek bir bisikletin ince lastik izleri, gidiş ve dönüş; kırağı oluşmaya başladıktan sonra bırakılmış. Akşam biri bisikletle gelmiş. Çalışanlardan bisiklete binen tek kişi var: Leo Brandt.',
      'Eine einzige Spur schmaler Reifen, hinein und hinaus, entstanden, nachdem sich Reif zu bilden begann. Am Abend kam jemand mit dem Fahrrad. Nur einer aus der Belegschaft fährt Rad: Leo Brandt.',
    ),
  },
  {
    id: 'ev-accounts', code: 'E-19', name: L('Quarterly accounts binder', 'Üç aylık hesap klasörü', 'Ordner Quartalsabschlüsse'), kind: 'financial', role: 'supporting', reliability: 'reliable', locationId: 'loc-office',
    foundAt: L('Filing cabinet, front office', 'Ön ofis, dosya dolabı', 'Aktenschrank, vorderes Büro'), relatedPeople: ['clara'],
    description: L(
      'Six consecutive quarters of losses. A €900,000 loan secured on the premises appears in March last year and is marked "settled" on 4 September. There is no entry for where the settlement money came from. A financial investigation would need grounds.',
      'Üst üste altı çeyrek zarar. Geçen yılın Mart ayında işyeri teminatlı 900.000 €’luk bir kredi görünüyor; 4 Eylül’de “kapandı” diye işaretlenmiş. Kapatma parasının nereden geldiğine dair kayıt yok. Mali soruşturma için gerekçe lazım.',
      'Sechs Quartale Verlust in Folge. Ein Kredit über 900.000 €, besichert mit dem Geschäftshaus, taucht im März letzten Jahres auf und ist am 4. September als „getilgt“ markiert. Woher das Geld für die Tilgung kam, ist nirgends verbucht. Für eine Finanzermittlung bräuchte es einen Anlass.',
    ),
    // wave 12: a second route to "no exhibition" (Jonas also says it, pressed on the copy)
    body: [
      L(
        'Exhibitions, loans to exhibitions, special insurance cover: {{?f-no-exhibition|nothing booked in six quarters}}.',
        'Sergiler, sergiye ödünç verilen çalgılar, özel sigorta teminatı: {{?f-no-exhibition|altı çeyrekte tek bir kayıt yok}}.',
        'Ausstellungen, Leihgaben an Ausstellungen, besondere Versicherungsdeckung: {{?f-no-exhibition|in sechs Quartalen nichts gebucht}}.',
      ),
    ],
  },

  // ── produced by the lab / interviews
  {
    id: 'ev-autopsy', code: 'E-20', name: L('Post-mortem report', 'Otopsi raporu', 'Obduktionsbericht'), kind: 'forensic', role: 'decisive', reliability: 'confirmed',
    foundAt: L('Institute of Forensic Medicine — Dr H. Lind', 'Adli Tıp Enstitüsü — Dr. H. Lind', 'Institut für Rechtsmedizin – Dr. H. Lind'), relatedPeople: ['p-thomas', 'p-lind'],
    description: L('Death was caused by a single blow, not a fall.', 'Ölüme düşme değil, tek bir darbe yol açtı.', 'Todesursache war ein einziger Schlag, kein Sturz.'),
    body: [
      L(
        'Cause of death: depressed fracture of the left temporal bone with underlying haemorrhage, from {{f-single-blow|a single blow with a heavy object with a round flat face approx. 42 mm in diameter}}.',
        'Ölüm nedeni: sol temporal kemikte çökme kırığı ve altında kanama; {{f-single-blow|yaklaşık 42 mm çapında, yuvarlak ve düz yüzlü ağır bir cisimle indirilmiş tek darbe}}.',
        'Todesursache: Impressionsfraktur des linken Schläfenbeins mit darunterliegender Blutung, verursacht durch {{f-single-blow|einen einzigen Schlag mit einem schweren Gegenstand mit runder, flacher Schlagfläche von ca. 42 mm Durchmesser}}.',
      ),
      L(
        '{{f-no-fall|No injuries consistent with a fall from height}}: no wrist, forearm or shoulder fractures, no secondary impact sites, no grazes on the palms.',
        '{{f-no-fall|Yüksekten düşmeyle uyumlu yaralanma yok}}: bilek, önkol ya da omuz kırığı yok, ikincil çarpma bölgesi yok, avuç içlerinde sıyrık yok.',
        '{{f-no-fall|Keine Verletzungen, die zu einem Sturz aus der Höhe passen}}: keine Frakturen an Handgelenk, Unterarm oder Schulter, keine weiteren Aufprallstellen, keine Schürfungen an den Handflächen.',
      ),
      L(
        'The angle of the wound indicates {{?f-from-behind|a blow delivered from behind and to the left of the victim}} while he was standing.',
        'Yaranın açısı, darbenin maktul ayaktayken {{?f-from-behind|arkasından ve solundan indirildiğini}} gösteriyor.',
        'Der Wundwinkel spricht für {{?f-from-behind|einen Schlag von hinten links}}, ausgeführt, während das Opfer stand.',
      ),
      L(
        'Time of death estimated {{f-tod|between 23:00 and 23:45 on 13 March}} (body temperature, rigor, gastric contents).',
        'Tahmini ölüm zamanı: {{f-tod|13 Mart, 23:00 ile 23:45 arası}} (vücut ısısı, ölü katılığı, mide içeriği).',
        'Todeszeitpunkt geschätzt {{f-tod|zwischen 23:00 und 23:45 Uhr am 13. März}} (Körpertemperatur, Totenstarre, Mageninhalt).',
      ),
      L('Toxicology: blood alcohol 0.0. No drugs.', 'Toksikoloji: kanda alkol 0,0. Uyuşturucu ya da ilaç yok.', 'Toxikologie: Blutalkohol 0,0. Keine Drogen.'),
    ],
    timeline: [
      { time: '23:00', text: L('Estimated time of death window opens (23:00–23:45)', 'Tahmini ölüm aralığı başlıyor (23:00–23:45)', 'Geschätzter Todeszeitraum beginnt (23:00–23:45)'), lane: 'victim' },
      { time: '23:45', text: L('Estimated time of death window closes', 'Tahmini ölüm aralığı bitiyor', 'Geschätzter Todeszeitraum endet'), lane: 'victim' },
    ],
  },
  {
    id: 'ev-serology', code: 'E-21', name: L('Lab report — mallet', 'Laboratuvar raporu — tokmak', 'Laborbericht – Hammer'), kind: 'forensic', role: 'decisive', reliability: 'confirmed',
    foundAt: L('Forensic laboratory', 'Kriminal laboratuvar', 'Kriminaltechnisches Labor'), relatedPeople: ['p-thomas'],
    description: L('The lignum vitae mallet is the weapon.', 'Cinayet aleti gayak ağacı tokmak.', 'Der Pockholzhammer ist die Tatwaffe.'),
    body: [
      L('{{f-mallet-42|Striking face diameter: 42 mm}}. Consistent with the wound described in the post-mortem.', '{{f-mallet-42|Vuruş yüzeyi çapı: 42 mm}}. Otopside tarif edilen yarayla uyumlu.', '{{f-mallet-42|Durchmesser der Schlagfläche: 42 mm}}. Vereinbar mit der im Obduktionsbericht beschriebenen Wunde.'),
      L('Luminol: positive in the seam between head and handle and in the grain of the face.', 'Luminol: baş ile sapın birleştiği yerde ve vuruş yüzeyinin damarlarında pozitif.', 'Luminol: positiv in der Fuge zwischen Kopf und Stiel und in der Maserung der Schlagfläche.'),
      L('DNA from the seam: {{f-mallet-blood|full profile matching Thomas Kessler}}.', 'Birleşim yerinden alınan DNA: {{f-mallet-blood|Thomas Kessler ile eşleşen tam profil}}.', 'DNA aus der Fuge: {{f-mallet-blood|vollständiges Profil, übereinstimmend mit Thomas Kessler}}.'),
      L('Surface residue: naphtha. {{f-mallet-wiped|The mallet was wiped with solvent after use}}.', 'Yüzey kalıntısı: neft. {{f-mallet-wiped|Tokmak kullanıldıktan sonra çözücüyle silinmiş}}.', 'Oberflächenrückstand: Waschbenzin. {{f-mallet-wiped|Der Hammer wurde nach Gebrauch mit Lösungsmittel abgewischt}}.'),
      L('Fingerprints: none usable — wiped.', 'Parmak izi: kullanılabilir iz yok — silinmiş.', 'Fingerabdrücke am Asservat: keine verwertbaren – abgewischt.'),
    ],
  },
  {
    id: 'ev-calllog', code: 'E-22', name: L('Phone extraction — victim', 'Telefon dökümü — maktul', 'Handyauswertung – Opfer'), kind: 'digital', role: 'decisive', reliability: 'confirmed',
    foundAt: L('Digital forensics unit', 'Dijital inceleme birimi', 'Digitale Forensik'), relatedPeople: ['p-thomas', 'jonas', 'clara', 'miriam'],
    description: L('Call log and messages from Thomas Kessler’s phone, evening of 13 March.', 'Thomas Kessler’in telefonundan 13 Mart akşamına ait arama kaydı ve mesajlar.', 'Anrufliste und Nachrichten von Thomas Kesslers Handy, Abend des 13. März.'),
    body: [
      L('19:31  OUT  → Miriam Achterberg   1 min 04 s', '19:31  GİDEN  → Miriam Achterberg   1 dk 04 sn', '19:31 AUSG → Miriam Achterberg · 1 Min. 04 s'),
      // wave 12: two texts after the visits — second routes to Leo's and Miriam's accounts (each also told in interview)
      L(
        '22:26  SMS  ← Leo Brandt          "sorry sorry, literally only came back for my charger. {{f-leo-sms|didnt mean to walk in on you and the lady}}. see you tmrw"',
        '22:26  SMS  ← Leo Brandt          “pardon pardon, resmen sadece şarj aletim için gelmiştim. {{f-leo-sms|hanımefendiyle konuşurken araya girmek istemedim}}. yarın görüşürüz usta”',
        '22:26 SMS ← Leo Brandt · „sorry sorry, bin echt nur wegen meinem ladekabel zurück. {{f-leo-sms|wollte nicht bei dir und der dame reinplatzen}}. bis morgen“',
      ),
      L(
        '22:31  SMS  ← Miriam Achterberg   "{{f-miriam-sms|I said what I came to say, Thomas. My lawyer writes again tomorrow.}} I will not cross town at night to hear ‘April’ twice."',
        '22:31  SMS  ← Miriam Achterberg   “{{f-miriam-sms|Söyleyeceğimi söyledim, Thomas. Avukatım yarın yine yazacak.}} ‘Nisan’ lafını bir kez daha duymak için gecenin bu saatinde şehri boydan boya geçmem.”',
        '22:31 SMS ← Miriam Achterberg · „{{f-miriam-sms|Ich habe gesagt, was ich zu sagen hatte, Thomas. Mein Anwalt schreibt morgen wieder.}} Ich fahre nicht nachts quer durch die Stadt, um zweimal ‚April‘ zu hören.“',
      ),
      L('22:43  OUT  → Jonas Feld          {{f-call-jonas|3 min 12 s}}', '22:43  GİDEN  → Jonas Feld          {{f-call-jonas|3 dk 12 sn}}', '22:43 AUSG → Jonas Feld · {{f-call-jonas|3 Min. 12 s}}'),
      L('22:51  OUT  → Clara Kessler       {{?f-call-clara|2 min 40 s}}', '22:51  GİDEN  → Clara Kessler       {{?f-call-clara|2 dk 40 sn}}', '22:51 AUSG → Clara Kessler · {{?f-call-clara|2 Min. 40 s}}'),
      L(
        '22:55  SMS  → Clara Kessler       "I know about the Guadagnini. Jonas told me. {{f-sms|Come now or I call the police tonight.}}"',
        '22:55  SMS  → Clara Kessler       “Guadagnini’yi biliyorum. Jonas söyledi. {{f-sms|Hemen gel, yoksa bu gece polisi ararım.}}”',
        '22:55 SMS → Clara Kessler · „Ich weiß von der Guadagnini. Jonas hat es mir gesagt. {{f-sms|Komm sofort, oder ich rufe heute Nacht die Polizei.}}“',
      ),
      L('23:24  IN   ← Miriam Achterberg   {{f-miriam-2324|missed}}', '23:24  GELEN  ← Miriam Achterberg   {{f-miriam-2324|cevapsız}}', '23:24 EING ← Miriam Achterberg · {{f-miriam-2324|nicht angenommen}}'),
      L('07:31, 07:40, 07:47  IN  ← Lindqvist (client)  missed', '07:31, 07:40, 07:47  GELEN  ← Lindqvist (müşteri)  cevapsız', '07:31, 07:40, 07:47 EING ← Lindqvist (Kunde) · nicht angenommen'),
    ],
    timeline: [
      { time: '19:31', text: L('Thomas → Miriam, call 1:04', 'Thomas → Miriam, arama 1:04', 'Thomas → Miriam, Anruf 1:04'), lane: 'victim' },
      { time: '22:43', text: L('Thomas → Jonas, call 3:12 (answered)', 'Thomas → Jonas, arama 3:12 (cevaplandı)', 'Thomas → Jonas, Anruf 3:12 (angenommen)'), lane: 'victim' },
      { time: '22:51', text: L('Thomas → Clara, call 2:40 (answered)', 'Thomas → Clara, arama 2:40 (cevaplandı)', 'Thomas → Clara, Anruf 2:40 (angenommen)'), lane: 'victim' },
      { time: '22:55', text: L('Thomas → Clara, SMS: "…Come now or I call the police tonight."', 'Thomas → Clara, SMS: “…Hemen gel, yoksa bu gece polisi ararım.”', 'Thomas → Clara, SMS: „…Komm sofort, oder ich rufe heute Nacht die Polizei.“'), lane: 'victim' },
      { time: '23:24', text: L('Miriam → Thomas, missed call', 'Miriam → Thomas, cevapsız arama', 'Miriam → Thomas, Anruf nicht angenommen'), lane: 'miriam' },
    ],
  },
  {
    id: 'ev-accesslog', code: 'E-23', name: L('Access-control event log', 'Geçiş kontrol olay kaydı', 'Ereignisprotokoll der Zugangskontrolle'), kind: 'digital', role: 'decisive', reliability: 'confirmed',
    foundAt: L('Digital forensics unit — HALSEC controller', 'Dijital inceleme birimi — HALSEC ünitesi', 'Digitale Forensik – HALSEC-Steuerung'), relatedPeople: ['clara', 'leo', 'jonas'],
    description: L(
      'Every door event at 14 Brenner Lane, 13–14 March. Each fob is registered to one member of staff; exits by button are not attributed to anyone.',
      'Brenner Sokağı 14’teki 13–14 Mart tarihli bütün kapı olayları. Her kart bir çalışana kayıtlı; butonla yapılan çıkışlar kimseye bağlanmıyor.',
      'Alle Türereignisse in der Brenner Lane 14, 13.–14. März. Jeder Chip ist einem Mitarbeiter zugeordnet; Ausgänge per Taster werden niemandem zugeordnet.',
    ),
    body: [
      L('13/03 07:58  FRONT  unlock   fob #01 T. KESSLER', '13/03 07:58  ÖN     açılış   kart #01 T. KESSLER', '13.03. 07:58 · VORNE · Öffnung · Chip #01 T. KESSLER'),
      L('13/03 08:41  BACK   entry    fob #04 L. BRANDT', '13/03 08:41  ARKA   giriş    kart #04 L. BRANDT', '13.03. 08:41 · HINTEN · Zutritt · Chip #04 L. BRANDT'),
      L('13/03 08:55  BACK   entry    fob #03 J. FELD', '13/03 08:55  ARKA   giriş    kart #03 J. FELD', '13.03. 08:55 · HINTEN · Zutritt · Chip #03 J. FELD'),
      L('13/03 09:30  FRONT  entry    fob #02 C. KESSLER', '13/03 09:30  ÖN     giriş    kart #02 C. KESSLER', '13.03. 09:30 · VORNE · Zutritt · Chip #02 C. KESSLER'),
      L('13/03 18:10  BACK   exit     (button)', '13/03 18:10  ARKA   çıkış    (buton)', '13.03. 18:10 · HINTEN · Ausgang · (Taster)'),
      L('13/03 18:25  BACK   exit     (button)', '13/03 18:25  ARKA   çıkış    (buton)', '13.03. 18:25 · HINTEN · Ausgang · (Taster)'),
      L('13/03 18:40  FRONT  exit     (button)', '13/03 18:40  ÖN     çıkış    (buton)', '13.03. 18:40 · VORNE · Ausgang · (Taster)'),
      L('13/03 21:46  FRONT  unlock   {{?f-front-2146|(interior thumb-turn)}}', '13/03 21:46  ÖN     açılış   {{?f-front-2146|(içeriden mandal)}}', '13.03. 21:46 · VORNE · Öffnung · {{?f-front-2146|(Drehknauf innen)}}'),
      L('13/03 21:58  BACK   entry    {{f-leo-2158|fob #04 L. BRANDT}}', '13/03 21:58  ARKA   giriş    {{f-leo-2158|kart #04 L. BRANDT}}', '13.03. 21:58 · HINTEN · Zutritt · {{f-leo-2158|Chip #04 L. BRANDT}}'),
      L('13/03 22:12  FRONT  unlock   {{?f-front-2212|(interior thumb-turn)}}', '13/03 22:12  ÖN     açılış   {{?f-front-2212|(içeriden mandal)}}', '13.03. 22:12 · VORNE · Öffnung · {{?f-front-2212|(Drehknauf innen)}}'),
      L('13/03 22:19  BACK   exit     {{?f-exit-2219|(button)}}', '13/03 22:19  ARKA   çıkış    {{?f-exit-2219|(buton)}}', '13.03. 22:19 · HINTEN · Ausgang · {{?f-exit-2219|(Taster)}}'),
      L('13/03 23:04  BACK   entry    {{f-clara-2304|fob #02 C. KESSLER}}', '13/03 23:04  ARKA   giriş    {{f-clara-2304|kart #02 C. KESSLER}}', '13.03. 23:04 · HINTEN · Zutritt · {{f-clara-2304|Chip #02 C. KESSLER}}'),
      L('13/03 23:23  BACK   exit     {{f-exit-2323|(button)}}', '13/03 23:23  ARKA   çıkış    {{f-exit-2323|(buton)}}', '13.03. 23:23 · HINTEN · Ausgang · {{f-exit-2323|(Taster)}}'),
      L('13/03 23:27  BACK   entry    {{f-spare-2327|fob #05 J. FELD (spare)}}', '13/03 23:27  ARKA   giriş    {{f-spare-2327|kart #05 J. FELD (yedek)}}', '13.03. 23:27 · HINTEN · Zutritt · {{f-spare-2327|Chip #05 J. FELD (Ersatz)}}'),
      L('13/03 23:38  BACK   exit     {{f-exit-2338|(button)}}', '13/03 23:38  ARKA   çıkış    {{f-exit-2338|(buton)}}', '13.03. 23:38 · HINTEN · Ausgang · {{f-exit-2338|(Taster)}}'),
      L('14/03 07:52  BACK   entry    fob #03 J. FELD', '14/03 07:52  ARKA   giriş    kart #03 J. FELD', '14.03. 07:52 · HINTEN · Zutritt · Chip #03 J. FELD'),
    ],
    timeline: [
      { time: '21:46', text: L('Front door opened from inside', 'Ön kapı içeriden açıldı', 'Vordertür von innen geöffnet'), lane: 'scene' },
      { time: '21:58', text: L('Back door: fob L. Brandt — entry', 'Arka kapı: L. Brandt kartı — giriş', 'Hintertür: Chip L. Brandt – Zutritt'), lane: 'leo' },
      { time: '22:12', text: L('Front door opened from inside', 'Ön kapı içeriden açıldı', 'Vordertür von innen geöffnet'), lane: 'scene' },
      { time: '22:19', text: L('Back door: exit (button)', 'Arka kapı: çıkış (buton)', 'Hintertür: Ausgang (Taster)'), lane: 'scene' },
      { time: '23:04', text: L('Back door: fob C. Kessler — entry', 'Arka kapı: C. Kessler kartı — giriş', 'Hintertür: Chip C. Kessler – Zutritt'), lane: 'clara' },
      { time: '23:23', text: L('Back door: exit (button)', 'Arka kapı: çıkış (buton)', 'Hintertür: Ausgang (Taster)'), lane: 'scene' },
      { time: '23:27', text: L('Back door: fob #05 J. Feld (spare) — entry', 'Arka kapı: #05 J. Feld yedek kartı — giriş', 'Hintertür: Chip #05 J. Feld (Ersatz) – Zutritt'), lane: 'jonas' },
      { time: '23:38', text: L('Back door: exit (button) — last event of the night', 'Arka kapı: çıkış (buton) — gecenin son olayı', 'Hintertür: Ausgang (Taster) – letztes Ereignis der Nacht'), lane: 'scene' },
    ],
  },
  {
    id: 'ev-cctv', code: 'E-24', name: L('ANPR extract — Ostwall junction', 'Plaka tanıma dökümü — Ostwall kavşağı', 'Kennzeichenerfassung – Kreuzung Ostwall'), kind: 'footage', role: 'decisive', reliability: 'confirmed',
    foundAt: L('Municipal traffic authority', 'Belediye trafik müdürlüğü', 'Städtische Verkehrsbehörde'), relatedPeople: ['miriam', 'clara', 'leo'],
    description: L('All movements in and out of Brenner Lane, 21:00–00:00, 13 March.', '13 Mart, 21:00–00:00 arası Brenner Sokağı’na bütün giriş çıkışlar.', 'Alle Ein- und Ausfahrten der Brenner Lane, 13. März, 21:00–00:00 Uhr.'),
    body: [
      L('21:44  IN   dark green Jaguar XF   HS-MA 562  {{f-jaguar-in|(reg. M. Achterberg)}}', '21:44  GİRİŞ  koyu yeşil Jaguar XF   HS-MA 562  {{f-jaguar-in|(ruhsat: M. Achterberg)}}', '21:44 · EIN · dunkelgrüner Jaguar XF · HS-MA 562 {{f-jaguar-in|(Halterin M. Achterberg)}}'),
      L('21:55  IN   {{f-cyclist-in|cyclist, dark jacket, helmet, shoulder bag}} — face not visible', '21:55  GİRİŞ  {{f-cyclist-in|bisikletli, koyu mont, kask, omuz çantası}} — yüz seçilemiyor', '21:55 · EIN · {{f-cyclist-in|Radfahrer, dunkle Jacke, Helm, Umhängetasche}} – Gesicht nicht erkennbar'),
      L('22:15  OUT  dark green Jaguar XF   {{?f-jaguar-out|HS-MA 562}}', '22:15  ÇIKIŞ  koyu yeşil Jaguar XF   {{?f-jaguar-out|HS-MA 562}}', '22:15 · AUS · dunkelgrüner Jaguar XF · {{?f-jaguar-out|HS-MA 562}}'),
      L('22:22  OUT  cyclist, same clothing, {{f-cyclist-out|bag now visibly heavier}}', '22:22  ÇIKIŞ  bisikletli, aynı kıyafet, {{f-cyclist-out|çanta artık gözle görülür biçimde ağır}}', '22:22 · AUS · Radfahrer, gleiche Kleidung, {{f-cyclist-out|Tasche jetzt sichtbar schwerer}}'),
      L(
        '23:02  IN   grey Volvo V60         HS-CK 1190 {{f-volvo-in|(reg. Kessler Strings; driver C. Kessler per insurance)}}',
        '23:02  GİRİŞ  gri Volvo V60         HS-CK 1190 {{f-volvo-in|(ruhsat: Kessler Strings; sigortaya göre sürücü C. Kessler)}}',
        '23:02 · EIN · grauer Volvo V60 · HS-CK 1190 {{f-volvo-in|(Halter Kessler Strings; Fahrerin laut Versicherung C. Kessler)}}',
      ),
      L('23:41  OUT  grey Volvo V60         {{f-volvo-out|HS-CK 1190}}', '23:41  ÇIKIŞ  gri Volvo V60         {{f-volvo-out|HS-CK 1190}}', '23:41 · AUS · grauer Volvo V60 · {{f-volvo-out|HS-CK 1190}}'),
      L(
        'No other vehicles. Pedestrians are captured only at the near kerb and are not reliably identifiable.',
        'Başka araç yok. Yayalar yalnızca yakın kaldırımda görüntüleniyor, güvenilir biçimde tanınamıyor.',
        'Keine weiteren Fahrzeuge. Fußgänger werden nur am nahen Bordstein erfasst und sind nicht verlässlich zu identifizieren.',
      ),
    ],
    timeline: [
      { time: '21:44', text: L('Miriam’s Jaguar enters the lane', 'Miriam’ın Jaguar’ı sokağa giriyor', 'Miriams Jaguar fährt in die Brenner Lane ein'), lane: 'miriam' },
      { time: '21:55', text: L('Cyclist enters the lane', 'Bisikletli sokağa giriyor', 'Radfahrer fährt in die Brenner Lane ein'), lane: 'leo' },
      { time: '22:15', text: L('Miriam’s Jaguar leaves the lane', 'Miriam’ın Jaguar’ı sokaktan çıkıyor', 'Miriams Jaguar verlässt die Brenner Lane'), lane: 'miriam' },
      { time: '22:22', text: L('Cyclist leaves the lane', 'Bisikletli sokaktan çıkıyor', 'Radfahrer verlässt die Brenner Lane'), lane: 'leo' },
      { time: '23:02', text: L('Clara’s Volvo enters the lane', 'Clara’nın Volvo’su sokağa giriyor', 'Claras Volvo fährt in die Brenner Lane ein'), lane: 'clara' },
      { time: '23:41', text: L('Clara’s Volvo leaves the lane', 'Clara’nın Volvo’su sokaktan çıkıyor', 'Claras Volvo verlässt die Brenner Lane'), lane: 'clara' },
    ],
  },
  {
    id: 'ev-copyreport', code: 'E-25', name: L('Expert report — the "Guadagnini" is a copy', 'Bilirkişi raporu — “Guadagnini” bir kopya', 'Gutachten – die „Guadagnini“ ist eine Kopie'), kind: 'forensic', role: 'decisive', reliability: 'confirmed',
    foundAt: L('Instrument examiner, Hallstedt Conservatory', 'Çalgı bilirkişisi, Hallstedt Konservatuvarı', 'Instrumentensachverständiger, Konservatorium Hallstedt'), relatedPeople: ['jonas', 'miriam'],
    description: L('The violin in the vault is a skilled modern copy.', 'Kasadaki keman ustalıkla yapılmış modern bir kopya.', 'Die Geige im Tresor ist eine gekonnte moderne Kopie.'),
    body: [
      L(
        'UV examination: varnish fluoresces evenly; no layered historical varnish, no retouch history. Consistent with oil varnish {{f-copy-modern|applied within the last two years}} and artificially distressed.',
        'UV incelemesi: vernik düzgün ışıyor; katman katman tarihî vernik yok, rötuş geçmişi yok. Yapay olarak eskitilmiş, {{f-copy-modern|son iki yıl içinde sürülmüş}} yağlı vernikle uyumlu.',
        'UV-Untersuchung: Der Lack fluoresziert gleichmäßig; keine historischen Lackschichten, keine Retuschen. Vereinbar mit einem Öllack, {{f-copy-modern|aufgetragen innerhalb der letzten zwei Jahre}} und künstlich gealtert.',
      ),
      L('Dendrochronology of the top: youngest ring 1983.', 'Kapak tablasının dendrokronolojisi: en genç yıllık halka 1983.', 'Dendrochronologie der Decke: jüngster Jahresring 1983.'),
      L('Inspection mirror, lower block: maker’s {{f-copy-jf|brand "JF" in a circle}}.', 'İnceleme aynası, alt takoz: {{f-copy-jf|daire içinde “JF” yapımcı damgası}}.', 'Inspektionsspiegel, Unterklotz: Erbauerzeichen, {{f-copy-jf|Brandzeichen „JF“ im Kreis}}.'),
      L('Conclusion: not the instrument described in the consignment agreement. {{f-is-copy|A high-quality copy}}.', 'Sonuç: konsinye sözleşmesinde tarif edilen çalgı değildir. {{f-is-copy|Yüksek kaliteli bir kopyadır}}.', 'Ergebnis: nicht das im Kommissionsvertrag beschriebene Instrument. {{f-is-copy|Eine hochwertige Kopie}}.'),
      // wave 12: a second route to the owner's answer (she also gives it in interview, once shown the copy)
      L(
        'Notice: the consignor’s solicitor was told by telephone. {{f-miriam-shock|He states his client knew of no copy and agreed to no sale.}}',
        'Bildirim: bulgular emanet edenin avukatına telefonla iletildi. {{f-miriam-shock|Avukat, müvekkilinin hiçbir kopyadan haberi olmadığını, hiçbir satışa da onay vermediğini söylüyor.}}',
        'Mitteilung: Der Anwalt der Kommittentin wurde telefonisch unterrichtet. {{f-miriam-shock|Er erklärt, seine Mandantin habe von keiner Kopie gewusst und keinem Verkauf zugestimmt.}}',
      ),
    ],
  },
  {
    id: 'ev-geneva', code: 'E-26', name: L('Financial record — Halberd sale', 'Mali kayıt — Halberd satışı', 'Finanzunterlagen – Verkauf an Halberd'), kind: 'financial', role: 'decisive', reliability: 'confirmed',
    foundAt: L('Financial investigation unit', 'Mali suçlar birimi', 'Abteilung Finanzermittlungen'), relatedPeople: ['clara'],
    description: L('Where the original went.', 'Asıl kemanın gittiği yer.', 'Wohin das Original ging.'),
    body: [
      L(
        '03/09  CREDIT €1,100,000.00 to {{f-halberd-paid|CK Atelier Consulting GmbH (sole director: Clara Kessler)}}, from Halberd Fine Instruments SA, Geneva.',
        '03/09  ALACAK 1.100.000,00 € → {{f-halberd-paid|CK Atelier Consulting GmbH (tek müdür: Clara Kessler)}}; gönderen Halberd Fine Instruments SA, Cenevre.',
        '03.09. · GUTSCHRIFT 1.100.000,00 € an {{f-halberd-paid|CK Atelier Consulting GmbH (alleinige Geschäftsführerin: Clara Kessler)}}, von Halberd Fine Instruments SA, Genf.',
      ),
      L(
        'Halberd invoice ref. H-2291: "{{f-halberd-bought|Violin, G.B. Guadagnini, Turin 1772, with certificate.}}"',
        'Halberd faturası, no. H-2291: “{{f-halberd-bought|Keman, G.B. Guadagnini, Torino 1772, sertifikalı.}}”',
        'Rechnung Halberd, Nr. H-2291: „{{f-halberd-bought|Violine, G.B. Guadagnini, Turin 1772, mit Zertifikat.}}“',
      ),
      L(
        '04/09  DEBIT €903,410.00 from CK Atelier Consulting GmbH to Nordbank — {{f-loan-repaid|settlement of Kessler Strings loan 77-41}}.',
        '04/09  BORÇ 903.410,00 € — CK Atelier Consulting GmbH’den Nordbank’a: {{f-loan-repaid|Kessler Strings’in 77-41 sayılı kredisinin kapatılması}}.',
        '04.09. · BELASTUNG 903.410,00 € von CK Atelier Consulting GmbH an Nordbank – {{f-loan-repaid|Ablösung des Kredits 77-41 der Kessler Strings}}.',
      ),
      L(
        'Clara Kessler holds signing authority for Kessler Strings. Thomas Kessler is not connected to CK Atelier Consulting GmbH.',
        'Kessler Strings adına imza yetkilisi Clara Kessler. Thomas Kessler’in CK Atelier Consulting GmbH ile hiçbir bağı yok.',
        'Clara Kessler ist für Kessler Strings zeichnungsberechtigt. Thomas Kessler hat keine Verbindung zur CK Atelier Consulting GmbH.',
      ),
    ],
  },
  {
    id: 'ev-anchor-claim', code: 'E-27', name: L('Jonas Feld’s alibi — The Anchor', 'Jonas Feld’in alibisi — The Anchor', 'Alibi von Jonas Feld – The Anchor'), kind: 'testimony', role: 'supporting', reliability: 'unverified',
    foundAt: L('Interview with Jonas Feld', 'Jonas Feld ile görüşme', 'Vernehmung von Jonas Feld'), relatedPeople: ['jonas', 'p-okafor'],
    description: L(
      'Jonas says he was at The Anchor on Kanalgade from about 22:30 until closing at 00:30, and that the bartender, Ruben, will confirm it. Can be verified.',
      'Jonas 22:30 sularından kapanış saati 00:30’a kadar Kanalgade’deki The Anchor’da olduğunu, barmen Ruben’in bunu doğrulayacağını söylüyor. Doğrulanabilir.',
      'Jonas sagt, er sei von etwa 22:30 Uhr bis zur Sperrstunde um 00:30 Uhr im The Anchor in der Kanalgade gewesen; der Barkeeper Ruben werde das bestätigen. Überprüfbar.',
    ),
  },
  {
    id: 'ev-anchor', code: 'E-28', name: L('Alibi verified — The Anchor', 'Alibi doğrulandı — The Anchor', 'Alibi bestätigt – The Anchor'), kind: 'testimony', role: 'supporting', reliability: 'unverified',
    foundAt: L('Card records & statement of Ruben Okafor', 'Kart kayıtları ve Ruben Okafor’un ifadesi', 'Kartendaten und Vernehmungsprotokoll Ruben Okafor'), relatedPeople: ['jonas', 'p-okafor'],
    description: L('Jonas Feld was at The Anchor through the time of death.', 'Jonas Feld ölüm saati boyunca The Anchor’daydı.', 'Jonas Feld war über den gesamten Todeszeitraum im The Anchor.'),
    body: [
      L('Card payment, Jonas Feld: {{f-anchor-2312|The Anchor, 23:12, €14.50}}. Second payment 00:21, €9.00.', 'Kartla ödeme, Jonas Feld: {{f-anchor-2312|The Anchor, 23:12, 14,50 €}}. İkinci ödeme 00:21, 9,00 €.', 'Kartenzahlung Jonas Feld: {{f-anchor-2312|The Anchor, 23:12, 14,50 €}}. Zweite Zahlung 00:21, 9,00 €.'),
      L(
        'Ruben Okafor: "Jonas came in about half ten, sat at the end of the bar like always. {{?f-ruben-call|Went outside to take a call, quarter to eleven maybe, came back in grey and didn’t touch his pint for an hour}}. Didn’t leave till I put the chairs up."',
        'Ruben Okafor: “Jonas on buçuk gibi geldi, her zamanki gibi barın ucuna oturdu. {{?f-ruben-call|On bire çeyrek vardı herhalde, telefonla konuşmaya dışarı çıktı, rengi atmış geri geldi, bir saat birasına el sürmedi}}. Ben sandalyeleri masalara kaldırana kadar da kalkmadı.”',
        'Ruben Okafor: „Jonas kam gegen halb elf, hat sich wie immer ans Ende der Theke gesetzt. {{?f-ruben-call|Ist rausgegangen zum Telefonieren, so um Viertel vor elf, kam aschgrau wieder rein und hat sein Bier eine Stunde nicht angerührt}}. Gegangen ist er erst, als ich die Stühle hochgestellt hab.“',
      ),
      L('{{f-anchor-distance|The Anchor is a 25-minute walk from Brenner Lane}}.', '{{f-anchor-distance|The Anchor ile Brenner Sokağı arası yürüyerek 25 dakika}}.', '{{f-anchor-distance|Vom The Anchor zur Brenner Lane sind es 25 Minuten zu Fuß}}.'),
    ],
    timeline: [
      { time: '22:30', text: L('Jonas arrives at The Anchor (Okafor)', 'Jonas The Anchor’a geliyor (Okafor)', 'Jonas kommt im The Anchor an (Okafor)'), lane: 'jonas' },
      { time: '23:12', text: L('Jonas card payment at The Anchor', 'Jonas The Anchor’da kartla ödüyor', 'Kartenzahlung von Jonas im The Anchor'), lane: 'jonas' },
      { time: '00:21', text: L('Jonas card payment at The Anchor', 'Jonas The Anchor’da kartla ödüyor', 'Kartenzahlung von Jonas im The Anchor'), lane: 'jonas' },
    ],
  },
  {
    id: 'ev-pawn', code: 'E-29', name: L('Pawn registry — Sartory bow', 'Rehin kaydı — Sartory yay', 'Pfandregister – Sartory-Bogen'), kind: 'document', role: 'misleading', reliability: 'confirmed',
    foundAt: L('Police pawn registry', 'Emniyet rehin kayıtları', 'Polizeiliches Pfandregister'), relatedPeople: ['leo'],
    description: L('The missing bow, found.', 'Kayıp yay bulundu.', 'Der fehlende Bogen – gefunden.'),
    body: [
      L(
        '14/03 09:10 — Kaiser Pfand, Hafenstraße. Item: violin bow, stamped "E. SARTORY A PARIS". {{f-pawn-leo|Pledged by: Leo Brandt (ID checked)}}. Loan: €2,200.',
        '14/03 09:10 — Kaiser Pfand, Hafenstraße. Eşya: keman yayı, damgası “E. SARTORY A PARIS”. {{f-pawn-leo|Rehin bırakan: Leo Brandt (kimlik kontrol edildi)}}. Verilen tutar: 2.200 €.',
        '14.03. 09:10 – Kaiser Pfand, Hafenstraße. Gegenstand: Geigenbogen, gestempelt „E. SARTORY A PARIS“. {{f-pawn-leo|Verpfändet von: Leo Brandt (Ausweis geprüft)}}. Darlehen: 2.200 €.',
      ),
    ],
    timeline: [{ time: '09:10 (14/03)', text: L('Leo pawns the Sartory bow', 'Leo, Sartory yayı rehin bırakıyor', 'Leo verpfändet den Sartory-Bogen'), lane: 'leo' }],
  },
  {
    id: 'ev-workbook', code: 'E-30', name: L('Jonas Feld’s workbook', 'Jonas Feld’in iş defteri', 'Werkbuch von Jonas Feld'), kind: 'document', role: 'supporting', reliability: 'reliable',
    foundAt: L('Handed over by Jonas Feld', 'Jonas Feld teslim etti', 'Von Jonas Feld übergeben'), relatedPeople: ['jonas', 'clara'],
    description: L('Jonas’s bench diary of commissions.', 'Jonas’ın tezgâhta tuttuğu sipariş defteri.', 'Jonas’ Auftragsbuch von der Werkbank.'),
    body: [
      L('14/05 — Study copy, G.B.G. 1772 pattern. {{f-workbook-ck|For C.K. (display/insurance)}}. €8,000 agreed.', '14/05 — Çalışma kopyası, G.B.G. 1772 modeli. {{f-workbook-ck|C.K. için (sergi/sigorta)}}. 8.000 € anlaşıldı.', '14.05. – Studienkopie, Modell G.B.G. 1772. {{f-workbook-ck|Für C.K. (Ausstellung/Versicherung)}}. 8.000 € vereinbart.'),
      L('12/07 — Delivered to C.K. Paid in full (cash). Brand in lower block as usual.', '12/07 — C.K.’ye teslim edildi. Tamamı ödendi (nakit). Damga her zamanki gibi alt takozda.', '12.07. – An C.K. geliefert. Vollständig bezahlt (bar). Brandzeichen wie üblich im Unterklotz.'),
    ],
  },

  // ── wave 4: side leads. Each records something that happened in the truth above; none adds an event.
  {
    id: 'ev-lightbook', code: 'E-31', name: L('Ilse Varga’s lamp list', 'Ilse Varga’nın lamba listesi', 'Ilse Vargas Lampenliste'), kind: 'document', role: 'supporting', reliability: 'reliable', locationId: 'loc-varga',
    foundAt: L('Kitchen windowsill, Varga flat', 'Varga’nın dairesi, mutfak pencere pervazı', 'Küchenfensterbank, Wohnung Varga'), relatedPeople: ['p-varga'],
    description: L(
      'Since January the landlord’s new courtyard lamp has kept Ilse Varga awake. She writes down every time it comes on, to send him the list.',
      'Ocak’tan beri ev sahibinin taktırdığı yeni avlu lambası Varga Hanım’ı uyutmuyor. Her yanışını not ediyor; listeyi ev sahibine gönderecek.',
      'Seit Januar hält die neue Hoflampe des Vermieters Ilse Varga wach. Sie schreibt jedes Mal auf, wenn sie angeht, um ihm die Liste zu schicken.',
    ),
    body: [
      L('13/3 — 18:12 on (Jonas, going home). 18:26 on (the boy with the bicycle).', '13/3 — 18:12 yandı (Jonas, eve gidiyor). 18:26 yandı (bisikletli oğlan).', '13.3. – 18:12 an (Jonas, geht heim). 18:26 an (der Junge mit dem Fahrrad).'),
      L('21:56 on — bicycle again! 22:20 on — the bicycle, going.', '21:56 yandı — yine bisiklet! 22:20 yandı — bisiklet, gidiyor.', '21:56 an – schon wieder das Fahrrad! 22:20 an – das Fahrrad, fährt weg.'),
      L('{{f-light-2303|23:03 on — a woman, pale coat, in a hurry}}.', '{{f-light-2303|23:03 yandı — bir kadın, açık renk palto, aceleyle}}.', '{{f-light-2303|23:03 an – eine Frau, heller Mantel, in Eile}}.'),
      L('{{f-light-2339|23:39 on — same woman, coming out. Slowly. No hurry now.}}', '{{f-light-2339|23:39 yandı — aynı kadın, çıkıyor. Ağır ağır. Acelesi kalmamış.}}', '{{f-light-2339|23:39 an – dieselbe Frau, kommt raus. Langsam. Jetzt keine Eile mehr.}}'),
      L('{{?f-light-dark|That makes six times in one evening.}} Six!', '{{?f-light-dark|Bir akşamda altı kere.}} Altı!', '{{?f-light-dark|Macht sechsmal an einem Abend.}} Sechsmal!'),
    ],
    timeline: [
      { time: '23:03', text: L('Courtyard lamp: a woman in a pale coat goes in (Varga)', 'Avlu lambası: açık renk paltolu bir kadın giriyor (Varga)', 'Hoflampe: eine Frau in hellem Mantel geht hinein (Varga)'), lane: 'scene' },
      { time: '23:39', text: L('Courtyard lamp: the same woman comes out (Varga)', 'Avlu lambası: aynı kadın çıkıyor (Varga)', 'Hoflampe: dieselbe Frau kommt heraus (Varga)'), lane: 'scene' },
    ],
  },
  {
    id: 'ev-lawyerletter', code: 'E-32', name: L('Letter — Miriam Achterberg’s lawyer', 'Mektup — Miriam Achterberg’in avukatı', 'Schreiben – Anwalt von Miriam Achterberg'), kind: 'document', role: 'misleading', reliability: 'confirmed', locationId: 'loc-office',
    foundAt: L('Letter tray, front office (opened)', 'Ön ofis, mektup sepeti (açılmış)', 'Postablage, vorderes Büro (geöffnet)'), relatedPeople: ['miriam'],
    description: L(
      'Dated 10 March, from Achterberg’s lawyers to Thomas Kessler, about the withdrawal of the Guadagnini.',
      'Achterberg’in avukatlarından Thomas Kessler’e, 10 Mart tarihli; Guadagnini’nin geri çekilmesi hakkında.',
      'Vom 10. März, von Achterbergs Anwälten an Thomas Kessler, betreffend die Rücknahme der Guadagnini.',
    ),
    body: [
      L(
        '“…we would remind you of clause 9 of the agreement: {{f-clause-death|should the consignee die or cease to trade, the instrument is to be returned to the consignor within seven days}}.”',
        '“…sözleşmenin 9. maddesini hatırlatırız: {{f-clause-death|emanet alan ölür ya da faaliyetini durdurursa çalgı yedi gün içinde emanet edene iade edilir}}.”',
        '„…wir erinnern an § 9 des Vertrags: {{f-clause-death|Sollte der Kommissionär versterben oder seinen Geschäftsbetrieb einstellen, ist das Instrument binnen sieben Tagen an die Kommittentin zurückzugeben}}.“',
      ),
      L(
        '“Our client’s purchaser, {{f-brandl|Galerie Brandl of Vienna, will not wait beyond 31 March}}. We trust you will not oblige us to go to court.”',
        '“Müvekkilimizin alıcısı {{f-brandl|Viyana’daki Galerie Brandl, 31 Mart’tan sonrasını beklemeyecektir}}. Bizi mahkemeye gitmek zorunda bırakmayacağınıza güveniyoruz.”',
        '„Der Käufer unserer Mandantin, {{f-brandl|die Galerie Brandl in Wien, wird nicht über den 31. März hinaus warten}}. Wir gehen davon aus, dass Sie uns nicht zwingen werden, die Gerichte zu bemühen.“',
      ),
    ],
  },
  {
    id: 'ev-brandl', code: 'E-33', name: L('Galerie Brandl, Vienna — reply', 'Galerie Brandl, Viyana — cevap', 'Galerie Brandl, Wien – Antwort'), kind: 'document', role: 'supporting', reliability: 'reliable',
    foundAt: L('Answered to the Hallstedt police', 'Hallstedt emniyetine verilen cevap', 'Antwort an die Kripo Hallstedt'), relatedPeople: ['miriam'],
    description: L(
      'The Vienna dealer explains why the sale was stalling on his side too.',
      'Viyanalı satıcı, satışın kendi tarafında da neden ilerlemediğini anlatıyor.',
      'Der Wiener Händler erklärt, warum der Verkauf auch auf seiner Seite stockte.',
    ),
    body: [
      L(
        '“We asked Mme Achterberg for a fresh certificate because {{f-halberd-listed|a Turin Guadagnini of 1772 has been offered in the Geneva catalogue of Halberd Fine Instruments since October}}.”',
        '“Achterberg Hanım’dan yeni bir sertifika istedik; çünkü {{f-halberd-listed|Ekim’den beri Cenevre’deki Halberd Fine Instruments’ın kataloğunda 1772 Torino yapımı bir Guadagnini satışta}}.”',
        '„Wir baten Frau Achterberg um ein neues Zertifikat, da {{f-halberd-listed|seit Oktober im Genfer Katalog von Halberd Fine Instruments eine Turiner Guadagnini von 1772 angeboten wird}}.“',
      ),
      L('“Two such instruments are not impossible. We merely wished to know which one we were buying.”', '“Böyle iki çalgının bulunması imkânsız değil. Yalnızca hangisini aldığımızı bilmek istedik.”', '„Zwei solche Instrumente sind nicht unmöglich. Wir wollten lediglich wissen, welches wir kaufen.“'),
    ],
  },
  {
    id: 'ev-volvo', code: 'E-34', name: L('Clara Kessler’s Volvo — swabs', 'Clara Kessler’in Volvo’su — sürüntü örnekleri', 'Volvo von Clara Kessler – Abstriche'), kind: 'forensic', role: 'supporting', reliability: 'confirmed',
    foundAt: L('Seized outside her flat in Vesterlund', 'Vesterlund’daki dairesinin önünde el konuldu', 'Vor ihrer Wohnung in Vesterlund sichergestellt'), relatedPeople: ['clara'],
    description: L(
      'Swabs from the steering wheel and the driver’s door of the car Clara drove to the workshop and back.',
      'Clara’nın atölyeye gidip döndüğü arabanın direksiyonundan ve sürücü kapısından alınan sürüntü örnekleri.',
      'Abstriche von Lenkrad und Fahrertür des Wagens, mit dem Clara zur Werkstatt und zurück fuhr.',
    ),
  },
];
