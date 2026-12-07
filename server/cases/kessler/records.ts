// SERVER-ONLY. Kessler Workshop — lab analyses (with v2 delays and warrants), statements, contradictions,
// the v1 answer key and the hint ladder.
import type { CaseDefinition } from '../../engine/types.ts';
import { L } from '../text.ts';

export const analyses: CaseDefinition['analyses'] = [
  {
    id: 'a-autopsy', evidenceId: 'ev-body', discipline: 'autopsy', name: L('Full post-mortem examination', 'Tam otopsi', 'Vollständige Obduktion'), reveals: ['ev-autopsy'],
    result: [L('Dr Lind’s report has been filed.', 'Dr. Lind raporunu dosyaya ekledi.', 'Dr. Linds Bericht liegt in der Akte.')],
    conclusion: L('Single blow to the left temple from behind. Not a fall. Death 23:00–23:45.', 'Sol şakağa arkadan tek darbe. Düşme değil. Ölüm 23:00–23:45.', 'Ein Schlag von hinten gegen die linke Schläfe. Kein Sturz. Tod 23:00–23:45.'),
    v2: { minutes: 300 },
  },
  {
    id: 'a-mallet', evidenceId: 'ev-mallet', discipline: 'serology', name: L('Serology, DNA and prints', 'Seroloji, DNA ve parmak izi', 'Serologie, DNA und Fingerabdrücke'), reveals: ['ev-serology'],
    result: [L('Laboratory report filed.', 'Laboratuvar raporu dosyada.', 'Laborbericht liegt in der Akte.')],
    conclusion: L('Victim’s blood in the seam. Wiped with naphtha. Face 42 mm — matches the wound.', 'Birleşim yerinde maktulün kanı. Neftle silinmiş. Vuruş yüzü 42 mm — yarayla uyumlu.', 'Blut des Opfers in der Fuge. Mit Waschbenzin abgewischt. Schlagfläche 42 mm – passt zur Wunde.'),
    v2: { minutes: 240 },
  },
  {
    id: 'a-rag', evidenceId: 'ev-rag', discipline: 'serology', name: L('Serology', 'Seroloji', 'Serologie'),
    result: [
      L('Human blood on the folded section. DNA: Thomas Kessler.', 'Katlanmış kısımda insan kanı. DNA: Thomas Kessler.', 'Menschenblut in der Falte. DNA: Thomas Kessler.'),
      L('Solvent: naphtha, consistent with the can under the sink.', 'Çözücü: neft; lavabonun altındaki bidonla uyumlu.', 'Lösungsmittel: Waschbenzin, passend zum Kanister unter dem Spülbecken.'),
    ],
    conclusion: L('The rag was used to wipe the victim’s blood off something.', 'Bez, maktulün kanını bir şeyin üstünden silmek için kullanılmış.', 'Mit dem Lappen wurde das Blut des Opfers von etwas abgewischt.'),
    v2: { minutes: 180, facts: ['f-rag-blood'] },
  },
  {
    id: 'a-ladder', evidenceId: 'ev-ladder', discipline: 'fingerprints', name: L('Fingerprints', 'Parmak izi', 'Fingerabdrücke'),
    result: [
      L('Prints of Thomas Kessler on both rails, mid-height.', 'Merdivenin iki yan kolunda, orta yükseklikte Thomas Kessler’in izleri.', 'Abdrücke von Thomas Kessler an beiden Holmen, auf halber Höhe.'),
      L('Older prints of Leo Brandt on the lower rungs.', 'Alt basamaklarda Leo Brandt’a ait eski izler.', 'Ältere Abdrücke von Leo Brandt an den unteren Sprossen.'),
      L('No prints or shoe marks on the upper four rungs.', 'Üstteki dört basamakta ne parmak izi ne ayakkabı izi var.', 'Auf den oberen vier Sprossen weder Abdrücke noch Schuhspuren.'),
    ],
    conclusion: L('Nothing shows anyone climbed high on the ladder that night.', 'O gece kimsenin merdivende yukarı çıktığını gösteren bir şey yok.', 'Nichts deutet darauf hin, dass in jener Nacht jemand hoch auf die Leiter stieg.'),
    v2: { minutes: 120, facts: ['f-rungs-clean'] },
  },
  {
    id: 'a-earring', evidenceId: 'ev-earring', discipline: 'trace', name: L('Trace comparison', 'İz karşılaştırması', 'Spurenvergleich'),
    lockedReason: L(
      'A comparison needs someone to compare against. Place a person at the scene inside the time of death first.',
      'Karşılaştırmak için önce elinde biri olmalı. Önce birini ölüm saatinde olay yerine yerleştir.',
      'Ein Vergleich braucht jemanden, mit dem man vergleicht. Bringen Sie zuerst eine Person zur Todeszeit an den Tatort.',
    ),
    result: [
      L('9-carat gold butterfly back for a stud earring, standard size.', '9 ayar altın, standart boy, çivi küpe için kelebek arkalık.', 'Schmetterlingsverschluss für einen Ohrstecker, 9 Karat Gold, Standardgröße.'),
      L(
        'At her police interview on 14 March, Clara Kessler wore pearl studs; the officer’s photograph shows the left one fitted with a clear plastic back.',
        '14 Mart’taki ifadesinde Clara Kessler inci küpeler takıyordu; memurun çektiği fotoğrafta sol küpede şeffaf plastik bir arkalık var.',
        'Bei ihrer Vernehmung am 14. März trug Clara Kessler Perlenstecker; auf dem Foto des Beamten sitzt am linken ein durchsichtiger Kunststoffverschluss.',
      ),
    ],
    conclusion: L('Consistent with Clara Kessler’s earrings. Not conclusive: she works in this room daily.', 'Clara Kessler’in küpeleriyle uyumlu. Kesin değil: her gün bu odada çalışıyor.', 'Passt zu Clara Kesslers Ohrsteckern. Nicht beweiskräftig – sie arbeitet täglich in diesem Raum.'),
    v2: { minutes: 180, locked: true, facts: ['f-pearl-back'] },
  },
  {
    id: 'a-phone', evidenceId: 'ev-phone', discipline: 'digital', name: L('Digital extraction', 'Dijital döküm', 'Digitale Auswertung'), reveals: ['ev-calllog'],
    result: [L('Extraction complete.', 'Döküm tamamlandı.', 'Auswertung abgeschlossen.')],
    conclusion: L('Two answered calls and a text in the hour before death.', 'Ölümden önceki son saatte iki cevaplanmış arama ve bir mesaj.', 'Zwei angenommene Anrufe und eine SMS in der Stunde vor dem Tod.'),
    v2: { minutes: 120 },
  },
  {
    id: 'a-access', evidenceId: 'ev-accesspanel', discipline: 'digital', name: L('Event-log extraction', 'Olay kaydı dökümü', 'Auslesen des Ereignisprotokolls'), reveals: ['ev-accesslog'],
    result: [L('Extraction complete.', 'Döküm tamamlandı.', 'Auswertung abgeschlossen.')],
    conclusion: L('Every door event of the night, with fob identities on entry.', 'Gecenin bütün kapı olayları; girişlerde kart sahipleriyle birlikte.', 'Jedes Türereignis der Nacht, bei jedem Zutritt mit dem Inhaber des Chips.'),
    v2: { minutes: 120 },
  },
  {
    id: 'a-cctv', evidenceId: 'ev-camera', discipline: 'records', name: L('ANPR footage request', 'Plaka tanıma kaydı talebi', 'Anfrage: Kennzeichenerfassung'), reveals: ['ev-cctv'],
    lockedReason: L(
      'The traffic authority releases camera data for a murder inquiry, not for a fall. Show that this was no accident.',
      'Trafik müdürlüğü kamera kaydını cinayet soruşturmasına verir, düşme vakasına vermez. Bunun kaza olmadığını göster.',
      'Die Verkehrsbehörde gibt Kameradaten für eine Mordermittlung heraus, nicht für einen Sturz. Zeigen Sie, dass es kein Unfall war.',
    ),
    result: [L('Extract received from the traffic authority.', 'Trafik müdürlüğünden döküm geldi.', 'Auszug der Verkehrsbehörde liegt vor.')],
    conclusion: L('All vehicles in and out of Brenner Lane 21:00–00:00.', '21:00–00:00 arası Brenner Sokağı’na giren çıkan bütün araçlar.', 'Alle Fahrzeuge in die Brenner Lane und hinaus, 21:00–00:00.'),
    v2: { minutes: 180, locked: true },
  },
  {
    id: 'a-violin', evidenceId: 'ev-violin', discipline: 'trace', name: L('Specialist instrument examination', 'Uzman çalgı incelemesi', 'Fachgutachten zum Instrument'), reveals: ['ev-copyreport'],
    lockedReason: L(
      'The Conservatory’s examiner will not open a two-million-euro case on a hunch. Establish what Thomas found that night.',
      'Konservatuvarın bilirkişisi iki milyon avroluk bir kutuyu bir önseziyle açmaz. Thomas’ın o gece ne bulduğunu ortaya koy.',
      'Das Konservatorium öffnet keinen Kasten für zwei Millionen Euro auf eine bloße Ahnung hin. Klären Sie, was Thomas in jener Nacht fand.',
    ),
    result: [L('Examiner’s report filed.', 'Bilirkişi raporu dosyada.', 'Das Gutachten liegt in der Akte.')],
    conclusion: L('A modern copy. Brand "JF" inside the lower block.', 'Modern bir kopya. Alt takozun içinde “JF” damgası.', 'Eine moderne Kopie. Brandzeichen „JF“ im Unterklotz.'),
    v2: { minutes: 360, locked: true },
  },
  {
    // opened by "The violin in the vault" (d-copy) or, for a sharp player, by "Follow the money" (d-money, wave 4)
    id: 'a-finance', evidenceId: 'ev-accounts', discipline: 'financial', name: L('Financial investigation', 'Mali soruşturma', 'Finanzermittlung'), reveals: ['ev-geneva'],
    lockedReason: L(
      'The prosecutor will not authorise access to private company accounts on the strength of a business’s losses alone. Establish that a crime was committed against the business or a client.',
      'Savcı yalnızca bir şirketin zarar ettiğine bakarak özel şirket hesaplarına erişim izni vermez. Şirkete ya da bir müşteriye karşı suç işlendiğini ortaya koy.',
      'Die Staatsanwaltschaft öffnet private Firmenkonten nicht, nur weil ein Betrieb Verluste macht. Weisen Sie nach, dass gegen den Betrieb oder einen Kunden eine Straftat begangen wurde.',
    ),
    result: [L('Production order granted. Records received.', 'İbraz kararı çıktı. Kayıtlar geldi.', 'Herausgabebeschluss erteilt. Unterlagen liegen vor.')],
    conclusion: L('The original was sold to Geneva via Clara Kessler’s company.', 'Asıl keman Clara Kessler’in şirketi üzerinden Cenevre’ye satılmış.', 'Das Original wurde über Clara Kesslers Firma nach Genf verkauft.'),
    v2: { minutes: 240, locked: true },
  },
  {
    id: 'a-anchor', evidenceId: 'ev-anchor-claim', discipline: 'records', name: L('Verify alibi (card records, bartender)', 'Alibiyi doğrula (kart kayıtları, barmen)', 'Alibi prüfen (Kartenumsätze, Barkeeper)'), reveals: ['ev-anchor'],
    // wave 10: the bank releases his card records once his spare fob puts him at the door (The late visitors)
    lockedReason: L(
      'The bank releases a man’s card records when he is a suspect, not because he found a body. Put him at the door first.',
      'Banka bir adamın kart kayıtlarını, cesedi bulduğu için değil, şüpheli olduğu için verir. Önce onu o kapıya yerleştir.',
      'Die Bank gibt die Kartenumsätze eines Mannes heraus, wenn er verdächtig ist – nicht, weil er eine Leiche gefunden hat. Bringen Sie ihn zuerst an diese Tür.',
    ),
    result: [L('Records received; bartender interviewed.', 'Kayıtlar geldi; barmenin ifadesi alındı.', 'Unterlagen liegen vor; der Barkeeper ist vernommen.')],
    conclusion: L('Jonas Feld was at The Anchor from 22:30 to closing.', 'Jonas Feld 22:30’dan kapanışa kadar The Anchor’daydı.', 'Jonas Feld war von 22:30 bis zur Sperrstunde im The Anchor.'),
    v2: { minutes: 150, locked: true },
  },
  {
    id: 'a-pawn', evidenceId: 'ev-bowcabinet', discipline: 'records', name: L('Pawn registry search', 'Rehin kaydı taraması', 'Abfrage im Pfandregister'), reveals: ['ev-pawn'],
    result: [L('Match found.', 'Eşleşme bulundu.', 'Treffer.')],
    conclusion: L('The bow was pawned by Leo Brandt the morning after.', 'Yayı ertesi sabah Leo Brandt rehin bırakmış.', 'Leo Brandt hat den Bogen am Morgen danach verpfändet.'),
    v2: { minutes: 180 },
  },
  {
    id: 'a-note', evidenceId: 'ev-note', discipline: 'document', name: L('Handwriting and ink', 'El yazısı ve kalem incelemesi', 'Handschrift und Schreibmittel'),
    result: [
      L('Handwriting matches Thomas Kessler’s diary and ledger entries.', 'El yazısı Thomas Kessler’in ajanda ve defter kayıtlarıyla eşleşiyor.', 'Die Handschrift stimmt mit Thomas Kesslers Einträgen in Kalender und Ausgabebuch überein.'),
      L('Graphite from the pencil on his bench. The last line is broken off mid-stroke.', 'Grafit, tezgâhındaki kurşun kalemden. Son satır harfin ortasında kesilmiş.', 'Graphit vom Bleistift auf seiner Werkbank. Die letzte Zeile bricht mitten im Strich ab.'),
    ],
    conclusion: L('Written by the victim, at his bench, that night.', 'Maktul tarafından, tezgâhında, o gece yazılmış.', 'Vom Opfer geschrieben, an seiner Werkbank, in jener Nacht.'),
    v2: { minutes: 120, facts: ['f-note-hand'] },
  },
  {
    id: 'a-ledger', evidenceId: 'ev-ledger', discipline: 'document', name: L('Handwriting and case prints', 'El yazısı ve kutu izleri', 'Handschrift und Abdrücke am Kasten'),
    lockedReason: L(
      'Dusting a client’s case needs a reason. Show who was in the building when Thomas died.',
      'Bir müşterinin kutusunda iz aramak için gerekçe lazım. Thomas öldüğünde binada kimin olduğunu göster.',
      'Den Kasten eines Kunden einzustäuben braucht einen Grund. Zeigen Sie, wer im Haus war, als Thomas starb.',
    ),
    result: [
      L('The 21:40 entry is in Thomas Kessler’s hand.', '21:40 kaydı Thomas Kessler’in el yazısı.', 'Der Eintrag von 21:40 stammt von Thomas Kesslers Hand.'),
      L(
        'Prints on the case latches: Thomas Kessler; and a partial print of Clara Kessler on the inside of the lid, of indeterminate age.',
        'Kutunun mandallarında: Thomas Kessler’in izleri; kapağın iç yüzünde de Clara Kessler’e ait, ne zaman bırakıldığı belirlenemeyen kısmi bir iz.',
        'Abdrücke an den Verschlüssen: Thomas Kessler; dazu ein Teilabdruck von Clara Kessler innen am Deckel, Alter unbestimmt.',
      ),
    ],
    conclusion: L('Thomas took the violin out. Someone else put it back without signing it in.', 'Kemanı Thomas çıkardı. Başka biri deftere yazmadan geri koydu.', 'Thomas nahm die Geige heraus. Jemand anders legte sie zurück, ohne sie einzutragen.'),
    v2: { minutes: 180, locked: true, facts: ['f-lid-print'] },
  },
  // ── wave 4: optional jobs that compete for the two slots
  {
    id: 'a-brandl', evidenceId: 'ev-lawyerletter', discipline: 'records', name: L('Request: Galerie Brandl, Vienna', 'Talep: Galerie Brandl, Viyana', 'Anfrage: Galerie Brandl, Wien'), reveals: ['ev-brandl'],
    requires: { statements: ['s-miriam-clause'] },
    lockedReason: L(
      'A Vienna dealer will not answer the Hallstedt police about a client’s purchase on a hunch. Get Miriam to name him first.',
      'Viyanalı bir satıcı, müşterisinin alımı hakkında Hallstedt polisine bir önseziyle cevap vermez. Önce Miriam’a satıcının adını söylet.',
      'Ein Wiener Händler gibt der Polizei in Hallstedt nicht auf eine bloße Ahnung hin Auskunft über den Kauf eines Kunden. Bringen Sie Miriam dazu, den Namen zu nennen.',
    ),
    result: [L('Reply received by fax.', 'Cevap faksla geldi.', 'Antwort per Fax eingegangen.')],
    conclusion: L('Brandl had doubts: another Turin Guadagnini of 1772 is for sale in Geneva.', 'Brandl’ın şüpheleri varmış: Cenevre’de 1772 Torino yapımı başka bir Guadagnini satışta.', 'Brandl hatte Zweifel: In Genf wird eine zweite Guadagnini, Turin 1772, angeboten.'),
    v2: { minutes: 240 },
  },
  {
    id: 'a-halberd', evidenceId: 'ev-copyreport', discipline: 'records', name: L('Request: Halberd Fine Instruments, Geneva', 'Talep: Halberd Fine Instruments, Cenevre', 'Anfrage: Halberd Fine Instruments, Genf'),
    lockedReason: L(
      'A request to a Swiss dealer goes through the prosecutor. Once the order for the accounts is signed, the night desk can send it.',
      'İsviçreli bir satıcıya talep savcılık üzerinden gider. Hesaplar için ibraz kararı imzalanınca nöbet masası gönderebilir.',
      'Eine Anfrage an einen Schweizer Händler läuft über die Staatsanwaltschaft. Sobald der Beschluss für die Konten unterschrieben ist, kann die Wache sie abschicken.',
    ),
    result: [L('Halberd’s compliance office confirms the purchase: a Guadagnini, Turin 1772, bought on 3 September from CK Atelier Consulting GmbH.', 'Halberd’in uyum birimi alımı doğruluyor: 1772 Torino yapımı bir Guadagnini, 3 Eylül’de CK Atelier Consulting GmbH’den satın alınmış.', 'Die Compliance-Abteilung von Halberd bestätigt den Kauf: eine Guadagnini, Turin 1772, erworben am 3. September von der CK Atelier Consulting GmbH.')],
    conclusion: L('The real violin is in Geneva. Clara’s company sold it.', 'Asıl keman Cenevre’de. Clara’nın şirketi satmış.', 'Die echte Geige ist in Genf. Claras Firma hat sie verkauft.'),
    v2: { minutes: 180, locked: true, facts: ['f-halberd-bought'] },
  },
  {
    id: 'a-volvo', evidenceId: 'ev-volvo', discipline: 'trace', name: L('Swabs — Clara’s Volvo', 'Sürüntü örnekleri — Clara’nın Volvo’su', 'Abstriche – Claras Volvo'),
    lockedReason: L('The night team has already read these swabs.', 'Bu örnekleri gece ekibi çoktan inceledi.', 'Die Nachtschicht hat diese Abstriche schon ausgewertet.'),
    result: [
      L('Steering wheel and driver’s door handle: naphtha (white spirit), consistent with the can at the workshop sink.', 'Direksiyon ve sürücü kapısının kolu: neft; atölyedeki lavabonun altındaki bidonla uyumlu.', 'Lenkrad und Griff der Fahrertür: Waschbenzin, passend zum Kanister am Spülbecken der Werkstatt.'),
      L('No blood.', 'Kan yok.', 'Kein Blut.'),
    ],
    conclusion: L('Whoever drove this car had naphtha on their hands that night.', 'O gece bu arabayı kim sürdüyse elinde neft vardı.', 'Wer diesen Wagen in jener Nacht fuhr, hatte Waschbenzin an den Händen.'),
    v2: { minutes: 240, locked: true, facts: ['f-volvo-naphtha'] },
  },
];

export const statements: CaseDefinition['statements'] = [
  { id: 's-clara-home', speakerId: 'clara', lane: 'clara', time: '19:00', truthful: false, text: L('Clara: at home in Vesterlund all evening from about 19:00; in bed before 23:00.', 'Clara: 19:00 sularından itibaren bütün akşam Vesterlund’daki evindeydi; 23:00’ten önce yattı.', 'Clara: ab etwa 19:00 den ganzen Abend zu Hause in Vesterlund; vor 23:00 im Bett.') },
  { id: 's-clara-call', speakerId: 'clara', lane: 'clara', time: '22:51', truthful: false, text: L('Clara: her father’s 22:51 call was about a family dinner on Saturday.', 'Clara: babasının 22:51’deki araması cumartesi günkü aile yemeğiyle ilgiliydi.', 'Clara: Der Anruf ihres Vaters um 22:51 ging um ein Familienessen am Samstag.') },
  { id: 's-clara-visit', speakerId: 'clara', lane: 'clara', time: '23:20', truthful: false, text: L('Clara: drove to the workshop after the call, arrived just after 23:00, walked out at about 23:20 with her father alive, then sat in her car before driving home.', 'Clara: aramadan sonra atölyeye gitti, 23:00’ü biraz geçe vardı, 23:20 sularında çıktığında babası yaşıyordu; eve dönmeden önce bir süre arabada oturdu.', 'Clara: fuhr nach dem Anruf zur Werkstatt, kam kurz nach 23:00 an, ging gegen 23:20, als ihr Vater noch lebte, und saß dann im Auto, bevor sie heimfuhr.') },
  { id: 's-clara-copy', speakerId: 'clara', lane: 'clara', truthful: false, text: L('Clara: knows nothing about a copy; Jonas has had a key for nineteen years.', 'Clara: kopyadan haberi yok; Jonas’ın on dokuz yıldır anahtarı var.', 'Clara: weiß nichts von einer Kopie; Jonas hat seit neunzehn Jahren einen Schlüssel.') },
  { id: 's-clara-sale', speakerId: 'clara', lane: 'clara', time: '03 Sep', truthful: true, text: L('Clara: sold the original Guadagnini to Halberd, Geneva, for €1.1M to cover the business’s losses.', 'Clara: şirketin zararını kapatmak için asıl Guadagnini’yi Cenevre’deki Halberd’e 1,1 milyon avroya sattı.', 'Clara: verkaufte die echte Guadagnini für 1,1 Mio. € an Halberd in Genf, um die Verluste des Betriebs zu decken.') },
  { id: 's-clara-ladder', speakerId: 'clara', lane: 'clara', truthful: false, text: L('Clara: her father must have fallen from the ladder.', 'Clara: babası merdivenden düşmüş olmalı.', 'Clara: Ihr Vater muss von der Leiter gefallen sein.') },
  { id: 's-clara-confession', speakerId: 'clara', lane: 'clara', time: '23:19', truthful: true, text: L('Clara: struck her father as he reached for the phone to call Miriam and the police.', 'Clara: babası Miriam’ı ve polisi aramak için telefona uzanırken ona vurdu.', 'Clara: schlug ihren Vater, als er zum Telefon griff, um Miriam und die Polizei anzurufen.') },
  { id: 's-jonas-nocall', speakerId: 'jonas', lane: 'jonas', time: '22:43', truthful: false, text: L('Jonas: did not speak to Thomas after leaving work at 18:10; the 22:43 call was missed.', 'Jonas: 18:10’da işten çıktıktan sonra Thomas’la konuşmadı; 22:43’teki arama cevapsız kaldı.', 'Jonas: sprach nach Feierabend um 18:10 nicht mehr mit Thomas; den Anruf um 22:43 hat er verpasst.') },
  { id: 's-jonas-call', speakerId: 'jonas', lane: 'jonas', time: '22:43', truthful: true, text: L('Jonas: at 22:43 Thomas asked whether he had made a copy of the Guadagnini, and for whom. He told him: Clara.', 'Jonas: 22:43’te Thomas, Guadagnini’nin kopyasını onun yapıp yapmadığını ve kimin için yaptığını sordu. Jonas söyledi: Clara.', 'Jonas: Um 22:43 fragte Thomas, ob er eine Kopie der Guadagnini gebaut habe, und für wen. Er sagte es ihm: Clara.') },
  { id: 's-jonas-copy', speakerId: 'jonas', lane: 'jonas', time: '12 Jul', truthful: true, text: L('Jonas: made the copy for Clara (“for an insurance exhibition”), €8,000 cash, delivered 12 July.', 'Jonas: kopyayı Clara için yaptı (“bir sigorta sergisi için”), 8.000 € nakit, 12 Temmuz’da teslim etti.', 'Jonas: baute die Kopie für Clara („für eine Versicherungsausstellung“), 8.000 € bar, geliefert am 12. Juli.') },
  { id: 's-jonas-anchor', speakerId: 'jonas', lane: 'jonas', time: '22:30', truthful: true, text: L('Jonas: at The Anchor on Kanalgade from about 22:30 until closing.', 'Jonas: 22:30 sularından kapanışa kadar Kanalgade’deki The Anchor’daydı.', 'Jonas: ab etwa 22:30 bis zur Sperrstunde im The Anchor in der Kanalgade.') },
  { id: 's-jonas-discovery', speakerId: 'jonas', lane: 'jonas', time: '07:52', truthful: true, text: L('Jonas: found the body just before 08:00; lights on; ladder on its side.', 'Jonas: cesedi 08:00’den hemen önce buldu; ışıklar açıktı, merdiven devrilmişti.', 'Jonas: fand die Leiche kurz vor 08:00; Licht an, die Leiter umgekippt.') },
  { id: 's-miriam-absent', speakerId: 'miriam', lane: 'miriam', time: '21:00', truthful: false, text: L('Miriam: only spoke to Thomas by phone at 19:30; at home all evening.', 'Miriam: Thomas’la yalnızca 19:30’da telefonda konuştu; bütün akşam evdeydi.', 'Miriam: sprach mit Thomas nur am Telefon, um 19:30; den ganzen Abend zu Hause.') },
  { id: 's-miriam-visit', speakerId: 'miriam', lane: 'miriam', time: '21:45', truthful: true, text: L('Miriam: visited 21:45–22:15, argued about the contract, left Thomas alive.', 'Miriam: 21:45–22:15 arası oradaydı, sözleşme yüzünden tartıştılar, çıktığında Thomas yaşıyordu.', 'Miriam: war von 21:45 bis 22:15 dort, stritt über den Vertrag; als sie ging, lebte Thomas.') },
  { id: 's-miriam-buyer', speakerId: 'miriam', lane: 'miriam', truthful: true, text: L('Miriam: had already promised the violin to a buyer in Vienna at €2.6M.', 'Miriam: kemanı Viyana’daki bir alıcıya 2,6 milyon avroya çoktan söz vermişti.', 'Miriam: hatte die Geige schon einem Käufer in Wien für 2,6 Mio. € zugesagt.') },
  { id: 's-miriam-2324', speakerId: 'miriam', lane: 'miriam', time: '23:24', truthful: true, text: L('Miriam: called Thomas about 23:24 to apologise; no answer.', 'Miriam: 23:24 sularında özür dilemek için Thomas’ı aradı; açan olmadı.', 'Miriam: rief Thomas gegen 23:24 an, um sich zu entschuldigen; niemand nahm ab.') },
  { id: 's-miriam-clause', speakerId: 'miriam', lane: 'miriam', truthful: true, text: L('Miriam: knew that clause 9 would return the violin within a week of Thomas’s death; her buyer is Galerie Brandl of Vienna.', 'Miriam: 9. maddenin, Thomas ölürse kemanı bir hafta içinde ona geri vereceğini biliyordu; alıcısı Viyana’daki Galerie Brandl.', 'Miriam: wusste, dass Klausel 9 ihr die Geige binnen einer Woche nach Thomas’ Tod zurückgibt; ihr Käufer ist die Galerie Brandl in Wien.') },
  { id: 's-miriam-saw-leo', speakerId: 'miriam', lane: 'miriam', time: '22:00', truthful: true, text: L('Miriam: a young man with a bicycle helmet and a bag came in the back during the argument.', 'Miriam: tartışma sırasında arkadan kasklı, çantalı genç bir adam girdi.', 'Miriam: Während des Streits kam ein junger Mann mit Fahrradhelm und Tasche hinten herein.') },
  { id: 's-leo-left', speakerId: 'leo', lane: 'leo', time: '18:25', truthful: false, text: L('Leo: left at 18:25 and went straight home for the night.', 'Leo: 18:25’te çıktı, doğruca eve gitti ve bütün gece evdeydi.', 'Leo: ging um 18:25 und fuhr direkt nach Hause, für den Rest der Nacht.') },
  { id: 's-leo-return', speakerId: 'leo', lane: 'leo', time: '22:00', truthful: false, text: L('Leo: went back about 22:00 for a phone charger; Thomas was arguing with an older woman; Thomas fine when he left.', 'Leo: 22:00 sularında şarj aleti için geri döndü; Thomas yaşlıca bir kadınla tartışıyordu; çıkarken Thomas iyiydi.', 'Leo: ging gegen 22:00 wegen eines Ladekabels zurück; Thomas stritt mit einer älteren Frau; als Leo ging, war Thomas wohlauf.') },
  { id: 's-leo-uv', speakerId: 'leo', lane: 'leo', time: '22:15', truthful: true, text: L('Leo: about 22:15 Thomas was examining the Guadagnini under the UV lamp, saying "That’s not right."', 'Leo: 22:15 sularında Thomas, Guadagnini’yi UV lambasının altında inceliyor, “Bu o değil” diyordu.', 'Leo: Gegen 22:15 untersuchte Thomas die Guadagnini unter der UV-Lampe und sagte: „Das stimmt nicht.“') },
  { id: 's-leo-bow-deny', speakerId: 'leo', lane: 'leo', truthful: false, text: L('Leo: knows nothing about the missing bow.', 'Leo: kayıp yaydan haberi yok.', 'Leo: weiß nichts von dem fehlenden Bogen.') },
  { id: 's-leo-bow', speakerId: 'leo', lane: 'leo', truthful: true, text: L('Leo: took and pawned the Sartory bow to pay debts; that is why he went back.', 'Leo: borçlarını ödemek için Sartory yayı alıp rehin bıraktı; o gece bu yüzden geri döndü.', 'Leo: nahm den Sartory-Bogen und verpfändete ihn, um Schulden zu zahlen; deshalb ging er zurück.') },
  { id: 's-leo-copy', speakerId: 'leo', lane: 'leo', truthful: true, text: L('Leo: Jonas made a study copy of the Guadagnini last summer; it went to "a client".', 'Leo: Jonas geçen yaz Guadagnini’nin bir çalışma kopyasını yaptı; kopya “bir müşteriye” gitti.', 'Leo: Jonas baute letzten Sommer eine Studienkopie der Guadagnini; sie ging an „einen Kunden“.') },
];

export const contradictions: CaseDefinition['contradictions'] = [
  { id: 'c-clara-home-cctv', statementId: 's-clara-home', evidenceId: 'ev-cctv', summary: L('Clara says she was home all evening. Her Volvo entered Brenner Lane at 23:02 and left at 23:41.', 'Clara bütün akşam evde olduğunu söylüyor. Volvo’su 23:02’de Brenner Sokağı’na girmiş, 23:41’de çıkmış.', 'Clara sagt, sie sei den ganzen Abend zu Hause gewesen. Ihr Volvo fuhr um 23:02 in die Brenner Lane und um 23:41 wieder hinaus.') },
  { id: 'c-clara-home-access', statementId: 's-clara-home', evidenceId: 'ev-accesslog', summary: L('Clara says she was home all evening. Her fob opened the back door at 23:04.', 'Clara bütün akşam evde olduğunu söylüyor. Kartı arka kapıyı 23:04’te açmış.', 'Clara sagt, sie sei den ganzen Abend zu Hause gewesen. Ihr Chip öffnete um 23:04 die Hintertür.') },
  { id: 'c-clara-visit-access', statementId: 's-clara-visit', evidenceId: 'ev-accesslog', summary: L('Clara says she walked out at about 23:20 and never went back in. After her fob at 23:04 the only entry is Jonas’s spare at 23:27 — and Jonas was across the river. Whoever pressed the last exit at 23:38 was already inside.', 'Clara 23:20 sularında çıktığını, bir daha girmediğini söylüyor. 23:04’teki kartından sonraki tek giriş 23:27’de Jonas’ın yedek kartı — Jonas ise nehrin karşısındaydı. 23:38’de son çıkış butonuna basan zaten içerideydi.', 'Clara sagt, sie sei gegen 23:20 gegangen und nicht mehr hinein. Nach ihrem Chip um 23:04 gibt es nur einen Zutritt: Jonas’ Ersatzchip um 23:27 – und Jonas war auf der anderen Flussseite. Wer um 23:38 den letzten Ausgang drückte, war schon drinnen.') },
  { id: 'c-clara-visit-cctv', statementId: 's-clara-visit', evidenceId: 'ev-cctv', summary: L('Clara says she walked out at about 23:20. Her car did not leave the lane until 23:41.', 'Clara 23:20 sularında çıktığını söylüyor. Arabası sokaktan ancak 23:41’de çıktı.', 'Clara sagt, sie sei gegen 23:20 gegangen. Ihr Wagen verließ die Straße erst um 23:41.') },
  { id: 'c-clara-visit-autopsy', statementId: 's-clara-visit', evidenceId: 'ev-autopsy', summary: L('Clara says her father was alive when she walked out at about 23:20. He died between 23:00 and 23:45, and nobody but her crossed the courtyard in that time.', 'Clara 23:20 sularında çıkarken babasının yaşadığını söylüyor. Ölüm 23:00 ile 23:45 arasında; o sürede avluyu ondan başka kimse geçmedi.', 'Clara sagt, ihr Vater habe noch gelebt, als sie gegen 23:20 ging. Er starb zwischen 23:00 und 23:45, und in dieser Zeit ging außer ihr niemand über den Hof.') },
  { id: 'c-clara-call-log', statementId: 's-clara-call', evidenceId: 'ev-calllog', summary: L('Clara says the 22:51 call was about dinner. Four minutes later he texted: "I know about the Guadagnini… Come now or I call the police tonight."', 'Clara 22:51’deki aramanın yemekle ilgili olduğunu söylüyor. Dört dakika sonra babası şu mesajı atmış: “Guadagnini’yi biliyorum… Hemen gel, yoksa bu gece polisi ararım.”', 'Clara sagt, der Anruf um 22:51 sei ums Essen gegangen. Vier Minuten später schrieb er: „Ich weiß von der Guadagnini … Komm sofort, oder ich rufe heute Nacht die Polizei.“') },
  { id: 'c-clara-copy-workbook', statementId: 's-clara-copy', evidenceId: 'ev-workbook', summary: L('Clara denies knowing of a copy. Jonas’s workbook records the copy commissioned and paid for by "C.K.".', 'Clara kopyadan haberi olmadığını söylüyor. Jonas’ın iş defterinde kopyayı “C.K.”nin ısmarlayıp ödediği yazıyor.', 'Clara bestreitet, von einer Kopie zu wissen. In Jonas’ Werkbuch steht die Kopie, bestellt und bezahlt von „C.K.“.') },
  { id: 'c-clara-copy-geneva', statementId: 's-clara-copy', evidenceId: 'ev-geneva', summary: L('Clara denies knowing of a copy. Her company was paid €1.1M by Halberd for the original.', 'Clara kopyadan haberi olmadığını söylüyor. Halberd, asıl keman için onun şirketine 1,1 milyon avro ödemiş.', 'Clara bestreitet, von einer Kopie zu wissen. Halberd zahlte ihrer Firma 1,1 Mio. € für das Original.') },
  { id: 'c-clara-ladder-autopsy', statementId: 's-clara-ladder', evidenceId: 'ev-autopsy', summary: L('Clara insists her father fell from the ladder. The post-mortem finds a single blow from behind and no fall injuries.', 'Clara babasının merdivenden düştüğünde ısrar ediyor. Otopsi arkadan tek bir darbe buluyor, düşme yaralanması yok.', 'Clara beharrt darauf, ihr Vater sei von der Leiter gefallen. Die Obduktion findet einen einzigen Schlag von hinten und keine Sturzverletzungen.') },
  { id: 'c-jonas-nocall-log', statementId: 's-jonas-nocall', evidenceId: 'ev-calllog', summary: L('Jonas says the 22:43 call was missed. It lasted 3 minutes 12 seconds.', 'Jonas 22:43’teki aramanın cevapsız kaldığını söylüyor. Arama 3 dakika 12 saniye sürmüş.', 'Jonas sagt, er habe den Anruf um 22:43 verpasst. Das Gespräch dauerte 3 Minuten 12 Sekunden.') },
  { id: 'c-miriam-absent-cctv', statementId: 's-miriam-absent', evidenceId: 'ev-cctv', summary: L('Miriam says she was home all evening. Her Jaguar was in Brenner Lane 21:44–22:15.', 'Miriam bütün akşam evde olduğunu söylüyor. Jaguar’ı 21:44–22:15 arası Brenner Sokağı’ndaymış.', 'Miriam sagt, sie sei den ganzen Abend zu Hause gewesen. Ihr Jaguar stand von 21:44 bis 22:15 in der Brenner Lane.') },
  { id: 'c-miriam-absent-diary', statementId: 's-miriam-absent', evidenceId: 'ev-diary', summary: L('Miriam says she was home all evening. Thomas’s diary has her booked at the workshop at 21:45.', 'Miriam bütün akşam evde olduğunu söylüyor. Thomas’ın ajandasında 21:45’te atölyede randevusu var.', 'Miriam sagt, sie sei den ganzen Abend zu Hause gewesen. In Thomas’ Kalender steht sie für 21:45 in der Werkstatt.') },
  { id: 'c-leo-left-access', statementId: 's-leo-left', evidenceId: 'ev-accesslog', summary: L('Leo says he went home at 18:25 for the night. His fob opened the back door at 21:58.', 'Leo 18:25’te eve gidip bir daha çıkmadığını söylüyor. Kartı arka kapıyı 21:58’de açmış.', 'Leo sagt, er sei um 18:25 nach Hause gegangen und dort geblieben. Sein Chip öffnete um 21:58 die Hintertür.') },
  { id: 'c-leo-left-cctv', statementId: 's-leo-left', evidenceId: 'ev-cctv', summary: L('Leo says he stayed home. A cyclist matching him entered the lane at 21:55 and left at 22:22.', 'Leo evde kaldığını söylüyor. Ona uyan bir bisikletli 21:55’te sokağa girmiş, 22:22’de çıkmış.', 'Leo sagt, er sei zu Hause geblieben. Ein Radfahrer, auf den seine Beschreibung passt, fuhr um 21:55 in die Straße und um 22:22 hinaus.') },
  { id: 'c-leo-return-pawn', statementId: 's-leo-return', evidenceId: 'ev-pawn', summary: L('Leo says he went back for a phone charger. He pawned the Sartory bow from that cabinet at 09:10 the next morning.', 'Leo şarj aleti için döndüğünü söylüyor. Ertesi sabah 09:10’da o vitrindeki Sartory yayı rehin bırakmış.', 'Leo sagt, er sei wegen eines Ladekabels zurückgegangen. Am nächsten Morgen um 09:10 verpfändete er den Sartory-Bogen aus genau dieser Vitrine.') },
  { id: 'c-leo-bow-pawn', statementId: 's-leo-bow-deny', evidenceId: 'ev-pawn', summary: L('Leo denies knowing about the bow. He pawned it at 09:10 the next morning.', 'Leo yaydan haberi olmadığını söylüyor. Ertesi sabah 09:10’da yayı rehin bırakmış.', 'Leo bestreitet, etwas von dem Bogen zu wissen. Er verpfändete ihn am nächsten Morgen um 09:10.') },
];

export const accusation: CaseDefinition['accusation'] = {
  motives: [
    { id: 'm-cover-sale', text: L('To stop him exposing that the consigned Guadagnini had been secretly sold and replaced with a copy', 'Emanet Guadagnini’nin gizlice satılıp yerine kopya konduğunu ortaya çıkarmasını engellemek', 'Um zu verhindern, dass er aufdeckt, dass die Kommissions-Guadagnini heimlich verkauft und durch eine Kopie ersetzt worden war') },
    { id: 'm-inherit', text: L('To inherit the business and his estate', 'Şirkete ve mal varlığına mirasçı olmak', 'Um den Betrieb und sein Vermögen zu erben') },
    { id: 'm-consignment', text: L('Rage over the stalled sale and his refusal to release the violin', 'Satışın sürüncemede kalmasına ve kemanı vermemesine duyulan öfke', 'Wut über den stockenden Verkauf und seine Weigerung, die Geige herauszugeben') },
    { id: 'm-theft', text: L('He caught the killer stealing from the workshop', 'Katili atölyeden hırsızlık yaparken yakaladı', 'Er erwischte den Täter beim Stehlen in der Werkstatt') },
    { id: 'm-credit', text: L('Years of resentment over him taking credit for the killer’s work', 'Katilin emeğini yıllarca sahiplenmesine duyulan kin', 'Jahrelanger Groll, weil er sich mit der Arbeit des Täters schmückte') },
  ],
  methods: [
    { id: 'x-mallet', text: L('A single blow to the left temple from behind with the lignum vitae mallet; the ladder fall was staged', 'Gayak ağacı tokmakla arkadan sol şakağa tek darbe; merdivenden düşme sahnelendi', 'Ein einziger Schlag mit dem Pockholzhammer von hinten gegen die linke Schläfe; der Sturz von der Leiter war inszeniert') },
    { id: 'x-pushed', text: L('Pushed from the library ladder', 'Kütüphane merdiveninden itildi', 'Von der Bibliotheksleiter gestoßen') },
    { id: 'x-accident', text: L('An accidental fall from the ladder', 'Merdivenden kaza sonucu düştü', 'Ein unglücklicher Sturz von der Leiter') },
    { id: 'x-lamp', text: L('Struck with the UV inspection lamp during a struggle', 'Boğuşma sırasında UV inceleme lambasıyla vuruldu', 'Bei einem Handgemenge mit der UV-Prüflampe erschlagen') },
  ],
  windows: [
    { id: 'w-2145', text: L('21:45 – 22:15', '21:45 – 22:15', '21:45 – 22:15') },
    { id: 'w-2215', text: L('22:15 – 22:45', '22:15 – 22:45', '22:15 – 22:45') },
    { id: 'w-2305', text: L('23:04 – 23:38', '23:04 – 23:38', '23:04 – 23:38') },
    { id: 'w-2340', text: L('After 23:40', '23:40’tan sonra', 'Nach 23:40') },
  ],
  correctWindowId: 'w-2305',
  decisiveEvidence: ['ev-autopsy', 'ev-serology', 'ev-calllog', 'ev-accesslog', 'ev-cctv', 'ev-copyreport', 'ev-geneva'],
  clearing: {
    jonas: ['ev-anchor'],
    miriam: ['ev-cctv', 'ev-calllog'],
    leo: ['ev-accesslog', 'ev-cctv', 'ev-calllog'],
    clara: [],
  },
  keyContradictions: ['c-clara-visit-access', 'c-clara-call-log', 'c-clara-home-access', 'c-clara-home-cctv', 'c-clara-visit-autopsy'],
  weights: { culprit: 30, motive: 15, method: 10, window: 10, evidence: 20, contradictions: 5, alternatives: 10 },
};

/**
 * The desk sergeant's hint ladder (45 minutes each). The first unused hint whose `requires` is met and whose
 * `until` is not yet reached is given, so the order is the order of urgency: long lab jobs and closing
 * interview windows come before things that can wait.
 */
export const hints: CaseDefinition['hints'] = [
  {
    id: 'h-body', until: { evidence: ['ev-body'] },
    text: L('Start with the body. Everything else in that room is arranged around it.', 'Cesetten başla. O odadaki her şey onun etrafına dizilmiş.', 'Fangen Sie mit der Leiche an. Alles andere in dem Raum ist um sie herum angeordnet.'),
  },
  {
    id: 'h-phone', requires: { evidence: ['ev-phone'] }, until: { analyses: ['a-phone'] },
    text: L(
      'He had his phone on him. The extraction takes two hours and the lab works while you do — send it before anything else.',
      'Telefonu üstündeydi. Döküm iki saat sürer, sen çalışırken laboratuvar da çalışır — her şeyden önce onu gönder.',
      'Er hatte sein Handy bei sich. Die Auswertung dauert zwei Stunden, und das Labor arbeitet, während Sie arbeiten – schicken Sie es vor allem anderen los.',
    ),
  },
  {
    id: 'h-fall', requires: { evidence: ['ev-body'] }, until: { deductions: ['d-not-fall'] },
    text: L(
      'Uniform called it a fall. Whoever climbs a ladder leaves something on the rungs. A pinch of powder is quicker than a post-mortem.',
      'Devriye düşme dedi. Merdivene çıkan, basamaklarda bir iz bırakır. Bir tutam toz, otopsiden çabuktur.',
      'Die Streife sagt Sturz. Wer auf eine Leiter steigt, hinterlässt etwas auf den Sprossen. Eine Prise Pulver geht schneller als eine Obduktion.',
    ),
  },
  {
    id: 'h-access', until: { analyses: ['a-access'] },
    text: L(
      'Both doors log every fob. The controller is at the back entrance; the extraction takes two hours, so send it in the morning, not at three.',
      'İki kapı da her kartı kaydediyor. Kontrol ünitesi arka girişte; döküm iki saat sürer — üçte değil, sabahtan gönder.',
      'Beide Türen protokollieren jeden Chip. Die Steuereinheit sitzt am Hintereingang; das Auslesen dauert zwei Stunden, also morgens losschicken, nicht um drei.',
    ),
  },
  {
    id: 'h-jonas', requires: { facts: ['f-call-jonas'] }, until: { statements: ['s-jonas-call'] },
    text: L(
      'Jonas told the police the 22:43 call was missed. It lasted three minutes. He is at the workshop only until 13:00 on the first day.',
      'Jonas polise 22:43’teki aramanın cevapsız kaldığını söyledi. Arama üç dakika sürmüş. İlk gün yalnızca 13:00’e kadar atölyede.',
      'Jonas hat der Polizei gesagt, er habe den Anruf um 22:43 verpasst. Das Gespräch dauerte drei Minuten. Am ersten Tag ist er nur bis 13 Uhr in der Werkstatt.',
    ),
  },
  {
    id: 'h-note', requires: { evidence: ['ev-uvlamp'] }, until: { evidence: ['ev-note'] },
    text: L(
      'The lamp was still on, aimed at an empty cradle. A man who finds something at midnight writes it down. Look under what is on the bench.',
      'Lamba hâlâ açıktı, boş bir beşiğe çevrilmişti. Gece yarısı bir şey bulan adam onu not eder. Tezgâhtakilerin altına bak.',
      'Die Lampe brannte noch, auf eine leere Halterung gerichtet. Wer um Mitternacht etwas findet, schreibt es auf. Sehen Sie unter dem nach, was auf der Werkbank liegt.',
    ),
  },
  {
    id: 'h-varnish', requires: { evidence: ['ev-note'] }, until: { deductions: ['d-varnish'] },
    text: L(
      'The note says the varnish was wrong. When did the violin leave the vault — and who saw him at the lamp before he wrote it?',
      'Not, verniğin yanlış olduğunu söylüyor. Keman kasadan ne zaman çıktı — ve bunu yazmadan önce onu lambanın başında kim gördü?',
      'Laut Notiz stimmte der Lack nicht. Wann kam die Geige aus dem Tresor – und wer sah ihn an der Lampe, bevor er das schrieb?',
    ),
  },
  {
    id: 'h-clara', requires: { facts: ['f-sms'] }, until: { statements: ['s-clara-visit'] },
    text: L(
      'Clara says her father rang about dinner. He wrote "come now". Ask where she went after that, and have the door log in your hand when you do.',
      'Clara babasının yemek için aradığını söylüyor. Babası “hemen gel” yazmış. Sonra nereye gittiğini sor — ama sorarken kapı kaydı elinde olsun.',
      'Clara sagt, ihr Vater habe wegen eines Essens angerufen. Er schrieb „komm sofort“. Fragen Sie, wohin sie danach fuhr – und halten Sie dabei das Ereignisprotokoll in der Hand.',
    ),
  },
  {
    // wave 10: the false trail through Jonas's spare fob
    id: 'h-spare', requires: { facts: ['f-spare-2327'] }, until: { deductions: ['d-alibi'] },
    text: L(
      'The log puts Jonas’s spare fob at the back door at 23:27. He named a bar and a barman for that hour. Check the bar before you charge the man.',
      'Kayıt, Jonas’ın yedek kartını 23:27’de arka kapıda gösteriyor. Jonas o saat için bir bar ve bir barmen adı vermişti. Adamı suçlamadan önce barı kontrol et.',
      'Laut Protokoll war Jonas’ Ersatzchip um 23:27 an der Hintertür. Für diese Stunde hat er eine Bar und einen Barkeeper genannt. Prüfen Sie die Bar, bevor Sie den Mann anklagen.',
    ),
  },
  {
    id: 'h-copy', requires: { evidence: ['ev-copyreport'] }, until: { deductions: ['d-copy'] },
    text: L(
      'A copy carries its maker’s brand, and its maker knows who paid. The owner should hear it from you — she only sees the police until 13:00.',
      'Kopya, yapanın damgasını taşır; yapan da parayı kimin ödediğini bilir. Sahibi bunu senden duymalı — polisi yalnızca 13:00’e kadar kabul ediyor.',
      'Eine Kopie trägt das Zeichen ihres Erbauers, und der weiß, wer bezahlt hat. Die Eigentümerin sollte es von Ihnen hören – sie empfängt die Polizei nur bis 13 Uhr.',
    ),
  },
  {
    id: 'h-money', requires: { deductions: ['d-copy'] }, until: { analyses: ['a-finance'] },
    text: L(
      'The prosecutor has signed the production order. Four hours: send the financial investigation now and use the time.',
      'Savcı ibraz kararını imzaladı. Dört saat: mali soruşturmayı hemen gönder, beklerken boş durma.',
      'Die Staatsanwaltschaft hat den Herausgabebeschluss unterschrieben. Vier Stunden: Schicken Sie die Finanzermittlung jetzt los und nutzen Sie die Zeit.',
    ),
  },
  {
    id: 'h-motive', requires: { evidence: ['ev-geneva'] }, until: { deductions: ['d-motive'] },
    text: L(
      'The money explains the sale. The accounts explain the need. Miriam’s letter explains why it had to come out now.',
      'Para satışı açıklıyor, hesaplar da ihtiyacı. Miriam’ın mektubu ise işin neden tam şimdi patladığını.',
      'Das Geld erklärt den Verkauf. Die Bücher erklären die Not. Miriams Brief erklärt, warum es gerade jetzt herauskommen musste.',
    ),
  },
  {
    id: 'h-finale', requires: { deductions: ['d-timeline', 'd-motive', 'd-weapon'] },
    text: L(
      'You have opportunity, motive and means. Every hour you keep digging costs you the Clock star. The prosecutor will see you now.',
      'Fırsat, sebep, yöntem: üçü de elinde. Oyalandığın her saat Saat yıldızından yer. Savcı seni şimdi kabul eder.',
      'Gelegenheit, Motiv, Tatmittel – Sie haben alle drei. Jede weitere Stunde kostet Sie den Uhr-Stern. Die Staatsanwaltschaft empfängt Sie jetzt.',
    ),
  },
  {
    id: 'h-labs',
    text: L(
      'Let the lab set your day: long jobs first, both slots busy before you go home. The night works for you.',
      'Gününü laboratuvar belirlesin: uzun işler önce, eve gitmeden iki hat da dolu olsun. Gece senin için çalışır.',
      'Lassen Sie das Labor Ihren Tag bestimmen: lange Aufträge zuerst, beide Laborplätze belegt, bevor Sie heimgehen. Die Nacht arbeitet für Sie.',
    ),
  },
];
