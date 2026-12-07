// SERVER-ONLY. Kessler Workshop — meta, briefing, truth, people. All people and places are fictional.
import type { CaseDefinition } from '../../engine/types.ts';
import { L } from '../text.ts';

export const meta: CaseDefinition['meta'] = {
  title: L('The Kessler Workshop', 'Kessler Atölyesi', 'Die Werkstatt Kessler'),
  caseNumber: 'HCID 13-0314',
  category: L('Family & business', 'Aile ve iş', 'Familie & Geschäft'),
  difficulty: 'intermediate',
  durationMinutes: [60, 100],
  tagline: L(
    'Thomas Kessler spent forty years listening for flaws. On his last night, he found one.',
    'Thomas Kessler kırk yıl boyunca kusur aradı. Son gecesinde bir tane buldu.',
    'Vierzig Jahre lang horchte Thomas Kessler auf Fehler. In seiner letzten Nacht fand er einen.',
  ),
  synopsis: L(
    'A master violin maker is found dead beside his workbench, a library ladder on its side. Uniform called it a fall. ' +
      'The pathologist refuses to sign. Four people were close to him that night — and a two-million-euro instrument sits in his vault.',
    'Usta bir keman yapımcısı tezgâhının dibinde ölü bulunuyor, yanında devrilmiş bir kütüphane merdiveni. Devriye “düşme” diye yazdı. ' +
      'Adli tıp uzmanı imzalamıyor. O gece dört kişi onun çevresindeydi — ve kasasında iki milyon avroluk bir çalgı duruyor.',
    'Ein Geigenbaumeister liegt tot neben seiner Werkbank, daneben eine umgekippte Bibliotheksleiter. Die Streife schrieb: Sturz. ' +
      'Die Rechtsmedizinerin unterschreibt nicht. Vier Menschen waren ihm in dieser Nacht nahe – und in seinem Tresor liegt ein Instrument für zwei Millionen Euro.',
  ),
  tier: 'free',
  contentStatus: 'final',
  setting: L(
    'Hallstedt, a northern port city. Kessler Strings, 14 Brenner Lane.',
    'Hallstedt, kuzeyde bir liman kenti. Kessler Strings, Brenner Sokağı 14.',
    'Hallstedt, eine Hafenstadt im Norden. Kessler Strings, Brenner Lane 14.',
  ),
};

export const briefing: CaseDefinition['briefing'] = {
  issuedBy: L(
    'Hallstedt Criminal Investigation Department — Serious Crime Desk',
    'Hallstedt Emniyet Müdürlüğü — Ağır Suçlar Büro Amirliği',
    'Kriminalpolizei Hallstedt — Dezernat für schwere Kriminalität',
  ),
  date: L('Friday 14 March', '14 Mart Cuma', 'Freitag, 14. März'),
  location: L(
    'Kessler Strings, 14 Brenner Lane, Hallstedt (old harbour quarter)',
    'Kessler Strings, Brenner Sokağı 14, Hallstedt (eski liman mahallesi)',
    'Kessler Strings, Brenner Lane 14, Hallstedt (altes Hafenviertel)',
  ),
  victim: {
    personId: 'p-thomas',
    summary: L(
      'Thomas Kessler, 61. Master violin maker and dealer, founder and sole owner of Kessler Strings (est. 1986). Widowed. One daughter.',
      'Thomas Kessler, 61 yaşında. Usta keman yapımcısı ve satıcısı; Kessler Strings’in kurucusu ve tek sahibi (1986). Dul, bir kızı var.',
      'Thomas Kessler, 61. Geigenbaumeister und Händler, Gründer und alleiniger Inhaber von Kessler Strings (gegr. 1986). Verwitwet. Eine Tochter.',
    ),
  },
  incidentReport: [
    L(
      'At 07:54 on Friday 14 March, Jonas Feld (47), senior luthier, called emergency services from Kessler Strings, reporting that his employer Thomas Kessler was unresponsive on the workshop floor. Paramedics pronounced death at 08:06.',
      '14 Mart Cuma günü saat 07:54’te kıdemli usta Jonas Feld (47), Kessler Strings’ten acil hattı aradı; işvereni Thomas Kessler’in atölyede yerde yattığını ve tepki vermediğini bildirdi. Sağlık ekibi 08:06’da ölümü tespit etti.',
      'Am Freitag, dem 14. März, um 07:54 Uhr wählte Jonas Feld (47), erster Geigenbauer bei Kessler Strings, den Notruf: Sein Arbeitgeber Thomas Kessler liege reglos auf dem Werkstattboden. Der Notarzt stellte um 08:06 Uhr den Tod fest.',
    ),
    L(
      'Responding officers found the victim on his left side beside his workbench with a wound to the left side of the head. A wheeled library ladder lay on its side nearby. Workshop lights were on. No sign of forced entry at either door.',
      'Olay yerine gelen ekip maktulü tezgâhının yanında, sol yanına dönmüş hâlde, başının sol tarafında bir yarayla buldu. Yakında tekerlekli bir kütüphane merdiveni yan yatmıştı. Atölyenin ışıkları açıktı. İki kapıda da zorlama izi yok.',
      'Die eintreffenden Beamten fanden den Toten in linker Seitenlage neben seiner Werkbank, mit einer Wunde an der linken Kopfseite. Daneben lag eine fahrbare Bibliotheksleiter auf der Seite. In der Werkstatt brannte Licht. Keine Einbruchspuren an den beiden Türen.',
    ),
    L(
      'The scene was initially recorded as a probable accidental fall from the ladder.',
      'Olay ilk tutanakta “merdivenden kaza sonucu düşme olasılığı” olarak kayda geçti.',
      'Aufgenommen wurde der Fall zunächst als vermutlicher Unfall: Sturz von der Leiter.',
    ),
  ],
  preliminaryFindings: [
    L(
      'Dr Hanne Lind, forensic pathologist, has declined to sign a certificate of accidental death and has requested a full post-mortem examination.',
      'Adli tıp uzmanı Dr. Hanne Lind kaza sonucu ölüm raporunu imzalamayı reddetti ve tam otopsi istedi.',
      'Die Rechtsmedizinerin Dr. Hanne Lind weigert sich, einen Unfalltod zu bescheinigen, und hat eine vollständige Obduktion beantragt.',
    ),
    L(
      'Brenner Lane is a cul-de-sac. All vehicle access passes a municipal traffic camera at the Ostwall junction.',
      'Brenner Sokağı çıkmaz sokak. Giren çıkan her araç Ostwall kavşağındaki belediye trafik kamerasının önünden geçiyor.',
      'Die Brenner Lane ist eine Sackgasse. Jedes Fahrzeug passiert die städtische Verkehrskamera an der Kreuzung Ostwall.',
    ),
    L(
      'Both doors are fitted with an electronic access-control system. Staff carry personal key fobs.',
      'İki kapıda da elektronik geçiş kontrol sistemi var. Çalışanlar kişiye özel kartla giriyor.',
      'Beide Türen sind elektronisch zugangsgesichert. Die Mitarbeiter haben persönliche Schlüsselchips.',
    ),
    L(
      'The vault holds instruments on consignment, the most valuable a violin by G.B. Guadagnini (Turin, 1772), owned by collector Miriam Achterberg and insured at €2.4 million.',
      'Kasa odasında konsinye çalgılar duruyor. En değerlisi G.B. Guadagnini imzalı bir keman (Torino, 1772): sahibi koleksiyoncu Miriam Achterberg, sigorta bedeli 2,4 milyon avro.',
      'Im Tresorraum liegen Instrumente in Kommission, das wertvollste eine Geige von G.B. Guadagnini (Turin, 1772). Sie gehört der Sammlerin Miriam Achterberg und ist mit 2,4 Millionen € versichert.',
    ),
    L(
      'Uniformed officers took short initial statements from the four people closest to the victim on the morning of 14 March. They are attached.',
      'Devriye ekibi 14 Mart sabahı maktule en yakın dört kişiden kısa ilk ifadeler aldı. Ekte.',
      'Die Streife hat am Morgen des 14. März kurze erste Aussagen der vier Menschen aufgenommen, die dem Toten am nächsten standen. Sie liegen bei.',
    ),
  ],
  knownWitnesses: ['p-varga'],
  objectives: [
    L('Determine whether Thomas Kessler’s death was an accident.', 'Thomas Kessler’in ölümünün kaza olup olmadığını belirle.', 'Klären Sie, ob Thomas Kessler durch einen Unfall starb.'),
    L('If it was not: establish who killed him, how, when and why.', 'Kaza değilse: onu kimin, nasıl, ne zaman ve neden öldürdüğünü ortaya çıkar.', 'Wenn nicht: Ermitteln Sie, wer ihn getötet hat, wie, wann und warum.'),
    L('Prove it. A name without evidence will not survive a prosecutor.', 'Kanıtla. Kanıtsız bir isim savcının masasından geri döner.', 'Beweisen Sie es. Ein Name ohne Beweise übersteht keine Staatsanwaltschaft.'),
  ],
  startingEvidence: ['ev-neighbour', 'ev-camera'],
  startingStatements: ['s-clara-home', 's-jonas-nocall', 's-miriam-absent', 's-leo-left'],
};

export const truth: CaseDefinition['truth'] = {
  killerId: 'clara',
  motiveId: 'm-cover-sale',
  methodId: 'x-mallet',
  weaponEvidenceId: 'ev-mallet',
  timeOfDeath: { from: '23:00', to: '23:45', actual: '23:19' },
  events: [
    { time: '12 Jul', description: 'Jonas Feld delivers a study copy of the Guadagnini to Clara Kessler, who commissioned it for €8,000 cash ("for an insurance exhibition"). His brand "JF" is inside the lower block.', actors: ['jonas', 'clara'] },
    { time: '03 Sep', description: 'Clara secretly sells the real Guadagnini to Halberd Fine Instruments SA, Geneva, for €1.1M paid to CK Atelier Consulting GmbH, her company. The copy goes into the vault. The money repays a €900k business loan Thomas never knew about.', actors: ['clara'] },
    { time: '21:40', description: 'Thomas signs the Guadagnini (the copy) out of the vault for Miriam Achterberg’s visit.', actors: ['thomas'] },
    { time: '21:46', description: 'Thomas lets Miriam in by the front door. They argue in the office: she wants the violin back for a buyer in Vienna; he refuses until the notice period ends.', actors: ['thomas', 'miriam'] },
    { time: '21:58', description: 'Leo Brandt enters by the back door with his fob and takes a Sartory bow from the display cabinet to pawn.', actors: ['leo'] },
    { time: '22:12', description: 'Miriam leaves by the front door. Thomas carries the violin to his bench and switches on the UV lamp.', actors: ['miriam', 'thomas'] },
    { time: '22:19', description: 'Leo leaves by the back door. On his way out he sees Thomas at the lamp, muttering that something is "not right".', actors: ['leo', 'thomas'] },
    { time: '22:20', description: 'Thomas finds the varnish fluoresces wrongly and, with an inspection mirror, finds the brand "JF" inside. He writes a note.', actors: ['thomas'] },
    { time: '22:43', description: 'Thomas calls Jonas (3 min 12 s). Jonas admits making the copy for Clara.', actors: ['thomas', 'jonas'] },
    { time: '22:51', description: 'Thomas calls Clara (2 min 40 s). She denies everything.', actors: ['thomas', 'clara'] },
    { time: '22:55', description: 'Thomas texts Clara: "I know about the Guadagnini. Jonas told me. Come now or I call the police tonight."', actors: ['thomas', 'clara'] },
    { time: '23:04', description: 'Clara enters by the back door with her fob.', actors: ['clara'] },
    { time: '23:19', description: 'After a long argument Thomas turns to the desk phone, saying he will call Miriam and then the police. Clara takes the lignum vitae mallet from the tool wall and strikes him once on the left temple. He dies within minutes.', actors: ['clara', 'thomas'] },
    { time: '23:20', description: 'Clara wipes the mallet with a naphtha rag and rehangs it, tips the ladder over beside him, returns the copy to the vault without a ledger entry, and misses the note under the papers. She loses an earring back near the body.', actors: ['clara'] },
    { time: '23:23', description: 'Clara takes Jonas’s spare fob from the key box in the office. Standing in the back doorway, never stepping into the courtyard, she presses the exit button and holds the door, so the log shows someone leaving.', actors: ['clara'] },
    { time: '23:24', description: 'Miriam calls Thomas from home to apologise. No answer.', actors: ['miriam'] },
    { time: '23:27', description: 'From the same doorway Clara swipes Jonas’s spare on the outside reader, so the log shows him arriving after she “left”. She wipes the fob with naphtha and hangs it back on its hook.', actors: ['clara'] },
    { time: '23:38', description: 'Clara leaves by the back door.', actors: ['clara'] },
    { time: '07:52', description: 'Jonas arrives and finds the body.', actors: ['jonas'] },
  ],
  // W31-D: the debrief's reconstruction, beat by beat (same story as `events` and `narrative`)
  beats: [
    {
      time: L('3 September', '3 Eylül', '3. September'), place: 'loc-vault', who: ['clara', 'jonas'],
      text: L(
        'Clara sells the real Guadagnini to Halberd in Geneva: €1.1 million, paid to her own company. Into the vault goes the copy Jonas made her in July for €8,000 cash.',
        'Clara gerçek Guadagnini’yi Cenevre’deki Halberd’e satıyor: 1,1 milyon avro, kendi şirketine. Kasaya da Jonas’ın temmuzda ona 8.000 avro nakit karşılığı yaptığı kopya giriyor.',
        'Clara verkauft die echte Guadagnini an Halberd in Genf: 1,1 Millionen €, gezahlt an ihre eigene Firma. In den Tresor kommt die Kopie, die Jonas ihr im Juli für 8.000 € bar gebaut hat.',
      ),
      clues: [
        { label: L('€1.1M from Halberd to CK Atelier', 'Halberd’den CK Atelier’ye 1,1 milyon €', '1,1 Mio. € von Halberd an CK Atelier'), ids: ['f-halberd-paid', 'f-halberd-bought', 'f-halberd-listed', 'ev-geneva'] },
        { label: L('The copy, ordered by “C.K.”', 'Kopyayı “C.K.” ısmarlamış', 'Die Kopie, bestellt von „C.K.“'), ids: ['f-workbook-ck', 'f-jonas-ck', 'ev-workbook'] },
        { label: L('No insurance exhibition, ever', 'Öyle bir sergi hiç olmadı', 'Nie eine Versicherungsausstellung'), ids: ['f-no-exhibition', 'ev-accounts'] },
      ],
    },
    {
      time: L('Thursday 21:40', 'Perşembe 21:40', 'Donnerstag, 21:40'), place: 'loc-office', who: ['p-thomas', 'miriam'],
      text: L(
        'Thomas signs the Guadagnini out of the vault. Miriam comes at 21:46: a buyer waits in Vienna, she wants her violin back. He says not before April. She leaves at 22:12.',
        'Thomas Guadagnini’yi kasadan çıkarıp deftere yazıyor. Miriam 21:46’da geliyor: Viyana’da bir alıcı bekliyor, kemanını geri istiyor. Thomas Nisan’dan önce olmaz diyor. Miriam 22:12’de çıkıyor.',
        'Thomas holt die Guadagnini aus dem Tresor und trägt sie im Buch aus. Um 21:46 kommt Miriam: In Wien wartet ein Käufer, sie will ihre Geige zurück. Er sagt: nicht vor April. Sie geht um 22:12.',
      ),
      clues: [
        { label: L('Signed out at 21:40, never back in', '21:40’ta çıktı, dönüşü yazılmadı', 'Um 21:40 ausgetragen, nie zurück'), ids: ['f-ledger-noin', 'ev-ledger'] },
        { label: L('The Jaguar: in 21:44, out 22:15', 'Jaguar: 21:44’te girdi, 22:15’te çıktı', 'Der Jaguar: rein 21:44, raus 22:15'), ids: ['f-jaguar-in', 'f-jaguar-out', 'ev-cctv'] },
        { label: L('A woman shouting around 22:00', '22:00 sularında bağıran bir kadın', 'Eine Frau schreit, gegen 22:00'), ids: ['f-shout-2200', 'ev-neighbour'] },
      ],
    },
    {
      time: L('Thursday 22:20', 'Perşembe 22:20', 'Donnerstag, 22:20'), place: 'loc-workshop', who: ['p-thomas'],
      text: L(
        'Alone at his bench, Thomas puts the violin under the UV lamp. The varnish glows wrong. With a mirror he reads a brand inside the lower block: “JF”. He writes it down.',
        'Tezgâhında yalnız kalan Thomas kemanı UV lambasının altına koyuyor. Vernik yanlış parlıyor. Aynayla alt takozun içine bakıyor: “JF” damgası. Bunu not ediyor.',
        'Allein an seiner Werkbank legt Thomas die Geige unter die UV-Lampe. Der Lack leuchtet falsch. Mit einem Spiegel liest er ein Brandzeichen im Unterklotz: „JF“. Er schreibt es auf.',
      ),
      clues: [
        { label: L('His note: wrong varnish, “JF”', 'Notu: yanlış vernik, “JF”', 'Seine Notiz: falscher Lack, „JF“'), ids: ['f-note-varnish', 'f-note-jf', 'f-note-hand', 'ev-note'] },
        { label: L('The vault violin is a copy', 'Kasadaki keman bir kopya', 'Die Geige im Tresor ist eine Kopie'), ids: ['f-is-copy', 'f-copy-jf', 'f-copy-modern', 'f-varnish-even', 'ev-copyreport'] },
        { label: L('Leo saw him at the lamp', 'Leo onu lambanın başında gördü', 'Leo sah ihn an der Lampe'), ids: ['f-leo-uv'] },
      ],
    },
    {
      time: L('Thursday 22:43', 'Perşembe 22:43', 'Donnerstag, 22:43'), place: 'loc-workshop', who: ['jonas', 'clara'],
      text: L(
        'He calls Jonas, who tells him: Clara ordered the copy. At 22:51 Clara denies it. At 22:55 he texts her: “Come now or I call the police tonight.”',
        'Jonas’ı arıyor; Jonas söylüyor: kopyayı Clara ısmarladı. 22:51’de Clara inkâr ediyor. 22:55’te Thomas ona yazıyor: “Hemen gel, yoksa bu gece polisi ararım.”',
        'Er ruft Jonas an, und Jonas sagt es ihm: Clara hat die Kopie bestellt. Um 22:51 leugnet Clara. Um 22:55 schreibt er ihr: „Komm sofort, oder ich rufe heute Nacht die Polizei.“',
      ),
      clues: [
        { label: L('Three minutes with Jonas at 22:43', '22:43’te Jonas’la üç dakika', 'Drei Minuten mit Jonas, 22:43'), ids: ['f-call-jonas', 'f-jonas-told', 'f-ruben-call', 'ev-calllog'] },
        { label: L('“Ask J. first, then C.”', '“Önce J.’ye, sonra C.’ye”', '„Erst J. fragen, dann C.“'), ids: ['f-note-then-c', 'ev-note'] },
        { label: L('The 22:55 text: come now', '22:55 mesajı: hemen gel', 'Die SMS von 22:55: komm sofort'), ids: ['f-sms', 'f-call-clara', 'f-clara-threat', 'ev-calllog'] },
      ],
    },
    {
      time: L('Thursday 23:19', 'Perşembe 23:19', 'Donnerstag, 23:19'), place: 'loc-workshop', who: ['clara', 'p-thomas'],
      text: L(
        'Clara came in at 23:04. Now her father turns to the phone to call Miriam and the police. She takes the heaviest mallet off the wall and strikes once, at his left temple.',
        'Clara 23:04’te geldi. Şimdi babası Miriam’ı ve polisi aramak için telefona dönüyor. Clara alet duvarındaki en ağır tokmağı alıp sol şakağına tek bir darbe indiriyor.',
        'Clara kam um 23:04. Jetzt wendet sich ihr Vater zum Telefon, um Miriam und die Polizei anzurufen. Sie nimmt den schwersten Holzhammer von der Wand und schlägt einmal zu, gegen seine linke Schläfe.',
      ),
      clues: [
        { label: L('Her fob at 23:04, her Volvo at 23:02', 'Kartı 23:04’te, Volvo’su 23:02’de', 'Ihr Chip um 23:04, ihr Volvo um 23:02'), ids: ['f-clara-2304', 'f-volvo-in', 'f-light-2303'] },
        { label: L('One blow, from behind; no fall', 'Arkadan tek darbe; düşme yok', 'Ein Schlag, von hinten; kein Sturz'), ids: ['f-single-blow', 'f-no-fall', 'f-from-behind', 'ev-autopsy'] },
        { label: L('His blood in the mallet’s seam', 'Tokmağın birleşim yerinde onun kanı', 'Sein Blut in der Fuge des Hammers'), ids: ['f-mallet-blood', 'f-mallet-42', 'ev-serology'] },
      ],
    },
    {
      time: L('Thursday 23:20', 'Perşembe 23:20', 'Donnerstag, 23:20'), place: 'loc-workshop', who: ['clara'],
      text: L(
        'She wipes the mallet with naphtha and hangs it back, tips the ladder over beside him, and puts the copy in the vault, forgetting the ledger. An earring back falls in the shavings.',
        'Tokmağı neftle silip yerine asıyor, merdiveni babasının yanına deviriyor, kopyayı kasaya koyuyor — deftere yazmayı unutuyor. Talaşların üstüne bir küpe arkalığı düşüyor.',
        'Sie wischt den Hammer mit Waschbenzin ab und hängt ihn zurück, kippt die Leiter neben ihm um und stellt die Kopie in den Tresor – das Buch vergisst sie. Ein Ohrringverschluss fällt in die Späne.',
      ),
      clues: [
        { label: L('A naphtha rag with his blood', 'Neftli bezde onun kanı', 'Ein Benzinlappen mit seinem Blut'), ids: ['f-rag-damp', 'f-rag-blood', 'f-mallet-wiped', 'f-peg-wiped', 'f-mallet-crooked', 'ev-rag'] },
        { label: L('No prints on the upper rungs', 'Üst basamaklarda hiç iz yok', 'Keine Spuren auf den oberen Sprossen'), ids: ['f-rungs-clean', 'f-dust-unbroken'] },
        { label: L('Her gold earring back', 'Altın küpe arkalığı', 'Ihr goldener Ohrringverschluss'), ids: ['f-earring-fresh', 'f-pearl-back', 'f-clara-earring', 'ev-earring'] },
      ],
    },
    {
      time: L('Thursday 23:23', 'Perşembe 23:23', 'Donnerstag, 23:23'), place: 'loc-back', who: ['clara', 'jonas'],
      text: L(
        'She takes Jonas’s spare fob from the office. From the back doorway she makes the log show a woman leaving at 23:23 and Jonas arriving at 23:27. She really leaves at 23:38.',
        'Ofisten Jonas’ın yedek kartını alıyor. Arka kapının eşiğinden kayda istediğini yazdırıyor: 23:23’te çıkan bir kadın, 23:27’de gelen Jonas. Gerçekten 23:38’de çıkıyor.',
        'Sie nimmt Jonas’ Ersatzchip aus dem Büro. Von der Schwelle der Hintertür aus schreibt sie ins Protokoll, was sie braucht: um 23:23 geht eine Frau, um 23:27 kommt Jonas. Wirklich geht sie um 23:38.',
      ),
      clues: [
        { label: L('Jonas’s spare at 23:27, wiped', 'Jonas’ın yedek kartı 23:27’de, silinmiş', 'Jonas’ Ersatzchip um 23:27, abgewischt'), ids: ['f-spare-2327', 'f-spare-wiped', 'f-exit-2323', 'f-spare-kept', 'ev-accesslog'] },
        { label: L('The courtyard lamp dark until 23:39', 'Avlu lambası 23:39’a kadar sönük', 'Die Hoflampe dunkel bis 23:39'), ids: ['f-light-dark', 'f-light-2339', 'f-light-sensor', 'ev-lightbook'] },
        { label: L('The Volvo out at 23:41', 'Volvo 23:41’de çıktı', 'Der Volvo fährt um 23:41 raus'), ids: ['f-volvo-out', 'f-exit-2338', 'ev-cctv'] },
      ],
    },
    {
      time: L('Thursday night', 'Perşembe gecesi', 'Donnerstagnacht'), place: 'loc-back', who: ['leo', 'miriam', 'jonas'],
      text: L(
        'Everyone else lies, each for a reason. Leo hides his 21:58 return: he took a Sartory bow. Miriam hides a visit that broke her contract. Jonas hides the 22:43 call.',
        'Diğerleri de kendi sebepleriyle yalan söylüyor. Leo 21:58’de geri döndüğünü saklıyor: vitrinden bir Sartory yay almıştı. Miriam, sözleşmesini çiğneyen ziyaretini saklıyor. Jonas da 22:43’teki aramayı.',
        'Alle anderen lügen, jeder aus seinem Grund. Leo verschweigt, dass er um 21:58 zurückkam: Er hat einen Sartory-Bogen genommen. Miriam verschweigt einen Besuch, der gegen ihren Vertrag verstieß. Jonas verschweigt den Anruf um 22:43.',
      ),
      clues: [
        { label: L('Leo’s fob at 21:58, the bow pawned', 'Leo’nun kartı 21:58’de, yay rehinde', 'Leos Chip um 21:58, der Bogen versetzt'), ids: ['f-leo-2158', 'f-pawn-leo', 'f-leo-bow', 'ev-pawn'] },
        { label: L('Miriam there from 21:45 to 22:15', 'Miriam 21:45 ile 22:15 arası atölyede', 'Miriam dort von 21:45 bis 22:15'), ids: ['f-miriam-visit', 'f-miriam-sms'] },
        { label: L('Jonas at The Anchor at 23:12', 'Jonas 23:12’de The Anchor’da', 'Jonas um 23:12 im The Anchor'), ids: ['f-anchor-2312', 'f-anchor-distance', 'ev-anchor'] },
      ],
    },
    {
      time: L('For eighteen months', 'On sekiz aydır', 'Seit achtzehn Monaten'), place: 'loc-office', who: ['clara'], motive: true,
      text: L(
        'Why: Kessler Strings had lost money for eighteen months. Clara hid it and had her father sign a €900,000 loan unread. The Guadagnini paid it off. His call to the police would have ended it.',
        'Neden: Kessler Strings on sekiz aydır zarar ediyordu. Clara bunu babasından sakladı, 900.000 avroluk krediyi ona okutmadan imzalattı. Krediyi Guadagnini kapattı. Thomas’ın polisi araması her şeyi bitirecekti.',
        'Warum: Kessler Strings schrieb seit achtzehn Monaten Verluste. Clara verbarg es und ließ ihren Vater einen Kredit über 900.000 € ungelesen unterschreiben. Die Guadagnini hat ihn getilgt. Sein Anruf bei der Polizei hätte alles beendet.',
      ),
      clues: [
        { label: L('The loan settled on 4 September', 'Kredi 4 Eylül’de kapandı', 'Kredit getilgt am 4. September'), ids: ['f-loan', 'f-loan-repaid', 'ev-geneva'] },
        { label: L('Clara drew up the loan papers', 'Kredi evrakını Clara hazırladı', 'Clara setzte die Kreditpapiere auf'), ids: ['f-clara-loan', 'f-bank-papers', 'f-bank-calls', 'f-diary-bank', 'ev-diary'] },
        { label: L('Clara admits the sale', 'Clara satışı kabul ediyor', 'Clara gibt den Verkauf zu'), ids: ['f-clara-sold'] },
      ],
    },
  ],
  narrative: [
    L(
      'Kessler Strings had been losing money for eighteen months. Clara Kessler, who ran the business side, hid the losses from her father and took a €900,000 loan against the company in his name.',
      'Kessler Strings on sekiz aydır zarar ediyordu. İşin mali tarafını yöneten Clara Kessler zararları babasından sakladı ve şirket adına, babasının imzasıyla 900.000 avroluk bir kredi çekti.',
      'Kessler Strings schrieb seit achtzehn Monaten Verluste. Clara Kessler, die das Kaufmännische führte, verbarg sie vor ihrem Vater und nahm in seinem Namen einen Kredit über 900.000 € auf die Firma auf.',
    ),
    L(
      'Last summer she commissioned Jonas Feld to make a study copy of the Guadagnini consigned by Miriam Achterberg — "for an insurance exhibition". On 3 September she sold the real violin to Halberd Fine Instruments in Geneva for €1.1 million through her own company and put Jonas’s copy in the vault. The loan was repaid. Nobody noticed.',
      'Geçen yaz Jonas Feld’den, Miriam Achterberg’in emanet bıraktığı Guadagnini’nin bir çalışma kopyasını istedi — “bir sigorta sergisi için”. 3 Eylül’de gerçek kemanı kendi şirketi üzerinden Cenevre’deki Halberd Fine Instruments’a 1,1 milyon avroya sattı, Jonas’ın kopyasını da kasaya koydu. Kredi kapandı. Kimse fark etmedi.',
      'Im vergangenen Sommer bestellte sie bei Jonas Feld eine Studienkopie der Guadagnini, die Miriam Achterberg in Kommission gegeben hatte – „für eine Versicherungsausstellung“. Am 3. September verkaufte sie die echte Geige über ihre eigene Firma für 1,1 Millionen € an Halberd Fine Instruments in Genf und legte Jonas’ Kopie in den Tresor. Der Kredit war getilgt. Niemand merkte etwas.',
    ),
    L(
      'On 13 March Miriam forced the issue: she had a buyer in Vienna and wanted her violin back. Thomas brought it out to show her it was safe. After she left, he looked at it properly under ultraviolet light for the first time in months. The varnish glowed wrong. Inside the lower block he found Jonas’s brand.',
      '13 Mart’ta Miriam işi zora soktu: Viyana’da bir alıcısı vardı ve kemanını geri istiyordu. Thomas, güvende olduğunu göstermek için kemanı kasadan çıkardı. Miriam gidince aylardır ilk kez ona morötesi ışıkta dikkatle baktı. Vernik yanlış parlıyordu. Alt takozun içinde Jonas’ın damgasını buldu.',
      'Am 13. März machte Miriam Druck: Sie hatte einen Käufer in Wien und wollte ihre Geige zurück. Thomas holte sie aus dem Tresor, um ihr zu zeigen, dass sie in Sicherheit war. Als Miriam gegangen war, sah er sie sich zum ersten Mal seit Monaten richtig unter UV-Licht an. Der Lack leuchtete falsch. Im Unterklotz fand er Jonas’ Brandzeichen.',
    ),
    L(
      'At 22:43 he called Jonas, who told him the truth: Clara had commissioned it. At 22:51 he called Clara, who denied it. At 22:55 he texted her: come now, or I call the police tonight.',
      '22:43’te Jonas’ı aradı; Jonas gerçeği söyledi: kopyayı Clara ısmarlamıştı. 22:51’de Clara’yı aradı; Clara inkâr etti. 22:55’te ona mesaj attı: ya hemen gel ya da bu gece polisi ararım.',
      'Um 22:43 rief er Jonas an, und Jonas sagte ihm die Wahrheit: Clara hatte die Kopie bestellt. Um 22:51 rief er Clara an; sie leugnete. Um 22:55 schrieb er ihr: Komm sofort, oder ich rufe heute Nacht die Polizei.',
    ),
    L(
      'Clara arrived at 23:04. They argued for a quarter of an hour. When Thomas turned to the phone to call Miriam and the police, she struck him once on the left temple with the heaviest mallet on the tool wall. The neighbour heard the thud just after the 23:15 news began.',
      'Clara 23:04’te geldi. Çeyrek saat tartıştılar. Thomas, Miriam’ı ve polisi aramak için telefona döndüğünde Clara alet duvarındaki en ağır tokmakla onun sol şakağına tek bir darbe indirdi. Komşu gümlemeyi 23:15 haberleri başladıktan hemen sonra duydu.',
      'Clara kam um 23:04. Eine Viertelstunde lang stritten sie. Als Thomas sich zum Telefon wandte, um Miriam und die Polizei anzurufen, schlug sie ihn mit dem schwersten Holzhammer der Werkzeugwand, ein einziges Mal, gegen die linke Schläfe. Die Nachbarin hörte den dumpfen Schlag kurz nach Beginn der Nachrichten um 23:15.',
    ),
    L(
      'She wiped the mallet with naphtha, rehung it, pushed the ladder over beside him, and put the copy back in the vault — forgetting the ledger. She did not find the note under the papers.',
      'Tokmağı neftle sildi, yerine astı, merdiveni babasının yanına devirdi ve kopyayı kasaya geri koydu — deftere yazmayı unuttu. Kâğıtların altındaki notu bulamadı.',
      'Sie wischte den Hammer mit Waschbenzin ab, hängte ihn zurück, stieß die Leiter neben ihm um und stellte die Kopie wieder in den Tresor – das Buch vergaß sie. Die Notiz unter den Papieren fand sie nicht.',
    ),
    L(
      'Then she thought like a manager. She took Jonas’s spare fob from the office, and from the back doorway made the log say what she needed: a woman leaving at 23:23, Jonas arriving at 23:27. She never set foot in the courtyard, so the neighbour’s lamp never came on. It came on once more, at 23:39, when she really left. The camera caught her car at 23:41.',
      'Sonra bir yönetici gibi düşündü. Ofisten Jonas’ın yedek kartını aldı ve arka kapının eşiğinden kayda istediğini yazdırdı: 23:23’te çıkan bir kadın, 23:27’de gelen Jonas. Avluya hiç adım atmadı; komşunun lambası da hiç yanmadı. Lamba bir kez daha, 23:39’da, Clara gerçekten çıkarken yandı. Kamera arabasını 23:41’de yakaladı.',
      'Dann dachte sie wie eine Geschäftsführerin. Sie nahm Jonas’ Ersatzchip aus dem Büro und ließ das Protokoll von der Hintertür aus sagen, was sie brauchte: um 23:23 geht eine Frau, um 23:27 kommt Jonas. Den Hof betrat sie nie, also sprang die Lampe unter dem Fenster der Nachbarin nie an. Sie sprang erst wieder an, um 23:39, als Clara wirklich ging. Die Kamera erfasste ihren Wagen um 23:41.',
    ),
    L(
      'Everyone else lied too, for their own reasons. Jonas hid the call because he was afraid of what the copy made him. Miriam hid her visit because she was breaching her consignment contract. Leo hid his return because he had stolen a bow. None of those lies was the murder.',
      'Diğerleri de kendi sebepleriyle yalan söyledi. Jonas aramayı sakladı; çünkü o kopyanın onu ne hâle soktuğundan korkuyordu. Miriam ziyaretini sakladı; çünkü konsinye sözleşmesini çiğniyordu. Leo geri döndüğünü sakladı; çünkü bir yay çalmıştı. Bu yalanların hiçbiri cinayet değildi.',
      'Auch die anderen logen, jeder aus eigenen Gründen. Jonas verschwieg den Anruf, weil er Angst hatte vor dem, was die Kopie aus ihm machte. Miriam verschwieg ihren Besuch, weil sie damit ihren Kommissionsvertrag brach. Leo verschwieg seine Rückkehr, weil er einen Bogen gestohlen hatte. Keine dieser Lügen war der Mord.',
    ),
  ],
};

export const people: CaseDefinition['people'] = [
  {
    id: 'p-thomas', name: 'Thomas Kessler', role: L('Victim', 'Maktul', 'Opfer'),
    description: L(
      '61. Master violin maker and dealer. Founded Kessler Strings in 1986. Exacting, proud, famously honest about instruments, less so about his own health. Widowed in 2009.',
      '61 yaşında. Usta keman yapımcısı ve satıcısı. Kessler Strings’i 1986’da kurdu. Titiz, gururlu; çalgılar konusunda dürüstlüğüyle ünlü, kendi sağlığı konusunda o kadar değil. 2009’da eşini kaybetti.',
      '61. Geigenbaumeister und Händler. Gründete Kessler Strings 1986. Penibel, stolz, berühmt für seine Ehrlichkeit bei Instrumenten, weniger bei der eigenen Gesundheit. Seit 2009 verwitwet.',
    ),
  },
  {
    id: 'p-varga', name: 'Ilse Varga', role: L('Neighbour', 'Komşu', 'Nachbarin'),
    description: L(
      '74. Retired schoolteacher. Lives on the first floor across the courtyard from the workshop’s back windows.',
      '74 yaşında, emekli öğretmen. Avlunun karşısında, atölyenin arka pencerelerine bakan birinci katta oturuyor.',
      '74. Lehrerin im Ruhestand. Wohnt im ersten Stock, über den Hof hinweg gegenüber den hinteren Fenstern der Werkstatt.',
    ),
  },
  {
    id: 'p-okafor', name: 'Ruben Okafor', role: L('Bartender, The Anchor', 'Barmen, The Anchor', 'Barkeeper, The Anchor'),
    description: L(
      'Works the late shift at The Anchor, a pub on Kanalgade, across the river from Brenner Lane.',
      'Brenner Sokağı’nın nehir karşısında, Kanalgade’deki The Anchor adlı birahanede gece vardiyasında çalışıyor.',
      'Arbeitet die Spätschicht im The Anchor, einer Kneipe in der Kanalgade, auf der anderen Flussseite gegenüber der Brenner Lane.',
    ),
  },
  {
    id: 'p-lind', name: 'Dr Hanne Lind', role: L('Forensic pathologist', 'Adli tıp uzmanı', 'Rechtsmedizinerin'),
    description: L('Hallstedt Institute of Forensic Medicine.', 'Hallstedt Adli Tıp Enstitüsü.', 'Institut für Rechtsmedizin Hallstedt.'),
  },
];
