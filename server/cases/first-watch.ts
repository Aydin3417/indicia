// SERVER-ONLY. Tutorial case — "First Watch" / "İlk Nöbet". 6–8 minutes, one scene, two people,
// one deduction, one presentation, a four-round confrontation. Teaches, in this order:
//   1. torch search (open close-ups)  2. tap an underlined phrase to collect a fact  3. press a claim
//   4. present a fact against a claim  5. file a deduction  6. the confrontation.
// A theft, not a death: nobody is hurt. All people and places are fictional.
// DE (W33): "Erste Wache"; Vitrine, Werkbank, Paravent, Besucherbuch (Nils: "mein Buch"), Schlüsselbuch, Wachtisch;
// Ada's private word "tolerance" = "Toleranz"; pocket = Manteltasche (bag = Tasche/Segeltuchtasche, never mixed).
import type { CaseDefinition } from '../engine/types.ts';
import { L } from './text.ts';

export const FIRST_WATCH_ID = 'first-watch';

export const firstWatch: CaseDefinition = {
  id: FIRST_WATCH_ID,
  version: 1,
  meta: {
    title: L('First Watch', 'İlk Nöbet', 'Erste Wache'),
    caseNumber: 'HCID 03-0211',
    category: L('Tutorial · theft', 'Eğitim · hırsızlık', 'Einführung · Diebstahl'),
    difficulty: 'beginner',
    durationMinutes: [8, 15],
    tagline: L('Your first night shift. A clock that has kept time since 1851 is gone.', 'İlk gece nöbetin. 1851’den beri zamanı tutan bir saat ortadan kayboldu.', 'Ihre erste Nachtschicht. Eine Uhr, die seit 1851 die Zeit hält, ist verschwunden.'),
    synopsis: L(
      'At 01:40 the night guard of the Hallstedt Maritime Museum finds a display case empty. Two people were in the building. The day shift arrives at seven.',
      'Saat 01:40’ta Hallstedt Denizcilik Müzesi’nin gece bekçisi bir vitrini boş buluyor. Binada iki kişi vardı. Gündüz vardiyası yedide geliyor.',
      'Um 01:40 findet der Nachtwächter des Schifffahrtsmuseums Hallstedt eine Vitrine leer. Zwei Menschen waren im Haus. Die Tagschicht kommt um sieben.',
    ),
    tier: 'free',
    contentStatus: 'final',
    tutorial: true,
    // verdict and debrief wording: a thief, not a killer
    crime: 'theft',
    setting: L('Hallstedt Maritime Museum, Ostkai. Gallery 2.', 'Hallstedt Denizcilik Müzesi, Ostkai. 2 numaralı salon.', 'Schifffahrtsmuseum Hallstedt, Ostkai. Saal 2.'),
  },

  briefing: {
    issuedBy: L('Hallstedt Station — night desk', 'Hallstedt Emniyeti — nöbet masası', 'Wache Hallstedt — Nachtdienst'),
    date: L('Tuesday 11 February, 02:00', '11 Şubat Salı, 02:00', 'Dienstag, 11. Februar, 02:00'),
    location: L('Hallstedt Maritime Museum, Ostkai 4', 'Hallstedt Denizcilik Müzesi, Ostkai 4', 'Schifffahrtsmuseum Hallstedt, Ostkai 4'),
    victim: {
      personId: 'p-saar',
      summary: L(
        'The Hallstedt Chronometer: a brass ship’s clock from 1851, insured at €45,000. The director, Hendrik Saar, reported it missing at 01:52.',
        'Hallstedt Kronometresi: 1851 yapımı, pirinç bir gemi saati; sigorta bedeli 45.000 €. Müdür Hendrik Saar kaybolduğunu 01:52’de bildirdi.',
        'Der Hallstedt-Chronometer: eine Schiffsuhr aus Messing von 1851, versichert für 45.000 €. Museumsdirektor Hendrik Saar meldete ihn um 01:52 als vermisst.',
      ),
    },
    incidentReport: [
      L(
        'Night guard Nils Brekke found the chronometer’s case in Gallery 2 closed but empty on his 01:40 round. On his 00:30 round it had been there.',
        'Gece bekçisi Nils Brekke 01:40 turunda 2 numaralı salondaki kronometre vitrinini kapalı ama boş buldu. 00:30 turunda saat yerindeydi.',
        'Nachtwächter Nils Brekke fand die Vitrine des Chronometers in Saal 2 bei seiner Runde um 01:40 geschlossen, aber leer. Bei der Runde um 00:30 war die Uhr noch da.',
      ),
      L(
        'No alarm sounded. The building has one public door, watched from the guard’s desk.',
        'Alarm çalmadı. Binanın tek bir giriş kapısı var; bekçi masasından görülüyor.',
        'Kein Alarm. Das Haus hat eine einzige Publikumstür, und die hat man vom Wachtisch aus im Blick.',
      ),
    ],
    preliminaryFindings: [
      L('The day shift arrives at 07:00. By then the chronometer could be anywhere.', 'Gündüz vardiyası 07:00’de geliyor. O saate kadar kronometre her yerde olabilir.', 'Die Tagschicht kommt um 07:00. Bis dahin kann der Chronometer überall sein.'),
    ],
    knownWitnesses: [],
    objectives: [
      L('Search Gallery 2 with your torch.', '2 numaralı salonu fenerinle ara.', 'Durchsuchen Sie Saal 2 mit der Taschenlampe.'),
      L('Find out who opened the case.', 'Vitrini kimin açtığını bul.', 'Finden Sie heraus, wer die Vitrine geöffnet hat.'),
      L('Prove it to the thief’s face before the day shift arrives.', 'Gündüz vardiyası gelmeden bunu hırsızın yüzüne karşı kanıtla.', 'Beweisen Sie es, Auge in Auge, bevor die Tagschicht kommt.'),
    ],
    startingEvidence: [],
    startingStatements: ['s-ada-home'],
    startingFacts: ['f-rounds'],
  },

  truth: {
    killerId: 'ada',
    motiveId: 'm-sell',
    methodId: 'x-key',
    weaponEvidenceId: 'ev-keyregister',
    timeOfDeath: { from: '00:30', to: '01:40', actual: '01:15' },
    events: [
      { time: '9 Feb', description: 'A private collector emails Ada Lund offering €40,000 for the chronometer, "no questions asked".', actors: ['ada'] },
      { time: '10 Feb', description: 'Ada signs out case key #2 "for cleaning".', actors: ['ada'] },
      { time: '00:30', description: 'Nils Brekke’s round: the chronometer is in its case.', actors: ['nils'] },
      { time: '01:10', description: 'Ada rings the bell, tells Nils she forgot her glasses, and is signed in. Her canvas bag is folded flat under her arm.', actors: ['ada', 'nils'] },
      { time: '01:15', description: 'Ada opens the case with key #2, puts the chronometer in her bag and locks the case again. She never goes behind the screen to her bench: her glasses stay in their case, under the evening’s dust.', actors: ['ada'] },
      { time: '01:25', description: 'Ada leaves with the bag heavy on her shoulder, patting her coat pocket for Nils: “Found them.”', actors: ['ada'] },
      { time: '01:40', description: 'Nils finds the case empty.', actors: ['nils'] },
    ],
    // W31-D: the debrief's reconstruction, beat by beat (same story as `events` and `narrative`)
    beats: [
      {
        time: L('10 February', '10 Şubat', '10. Februar'), place: 'loc-gallery', who: ['ada'],
        text: L(
          'Ada signs out key 2, the key to the chronometer’s case, “for cleaning”. She does not bring it back.',
          'Ada, kronometre vitrininin 2 numaralı anahtarını “temizlik için” teslim alıyor. Anahtarı geri getirmiyor.',
          'Ada trägt sich für Schlüssel 2 ein, den Schlüssel zur Vitrine des Chronometers – „zur Reinigung“. Sie bringt ihn nicht zurück.',
        ),
        clues: [
          { label: L('Key 2 signed out to Ada Lund', '2 numaralı anahtar Ada Lund’da', 'Schlüssel 2 an Ada Lund ausgegeben'), ids: ['f-key-register', 'ev-keyregister'] },
        ],
      },
      {
        time: L('Tuesday 00:30', 'Salı 00:30', 'Dienstag, 00:30'), place: 'loc-gallery', who: ['nils'],
        text: L(
          'Nils walks his round through Gallery 2. The chronometer is in its case.',
          'Nils 2 numaralı salonda turunu atıyor. Kronometre vitrininde duruyor.',
          'Nils macht seine Runde durch Saal 2. Der Chronometer steht in seiner Vitrine.',
        ),
        clues: [
          { label: L('At 00:30 the clock was still there', '00:30’da saat hâlâ yerindeydi', 'Um 00:30 war die Uhr noch da'), ids: ['f-rounds'] },
        ],
      },
      {
        time: L('Tuesday 01:10', 'Salı 01:10', 'Dienstag, 01:10'), place: 'loc-gallery', who: ['ada', 'nils'],
        text: L(
          'Ada rings the bell: she has forgotten her glasses. Nils signs her in. Her canvas bag is folded flat under her arm.',
          'Ada zili çalıyor: gözlüğünü unutmuş. Nils onu deftere yazıyor. Bez çantası katlanmış, koltuğunun altında.',
          'Ada klingelt: Sie hat ihre Brille vergessen. Nils trägt sie ein. Ihre Segeltuchtasche hat sie flach gefaltet unter dem Arm.',
        ),
        clues: [
          { label: L('In at 01:10, out at 01:25', '01:10’da giriş, 01:25’te çıkış', 'Rein um 01:10, raus um 01:25'), ids: ['f-lund-0110', 'ev-logbook'] },
        ],
      },
      {
        time: L('Tuesday 01:15', 'Salı 01:15', 'Dienstag, 01:15'), place: 'loc-gallery', who: ['ada'],
        text: L(
          'She opens case 7 with key 2, puts the chronometer in her bag and locks the case again. She never goes behind the screen to her bench.',
          '7 numaralı vitrini 2 numaralı anahtarla açıyor, kronometreyi çantasına koyup vitrini yeniden kilitliyor. Paravanın ardındaki tezgâhına hiç gitmiyor.',
          'Sie öffnet Vitrine 7 mit Schlüssel 2, legt den Chronometer in ihre Tasche und schließt wieder ab. Hinter den Paravent, an ihre Werkbank, geht sie nicht.',
        ),
        clues: [
          { label: L('No scratch: a key, then locked again', 'Çizik yok: anahtarla açılıp kilitlenmiş', 'Kein Kratzer: ein Schlüssel, dann wieder abgeschlossen'), ids: ['f-case-key', 'ev-case'] },
          { label: L('Brass polish by the keyhole', 'Anahtar deliğinin yanında pirinç cilası', 'Messingpolitur am Schlüsselloch'), ids: ['f-polish'] },
          { label: L('Her glasses, under the evening’s dust', 'Gözlüğü, akşamdan kalma tozun altında', 'Ihre Brille, unter dem Staub des Abends'), ids: ['f-glasses-left', 'ev-glasses'] },
        ],
      },
      {
        time: L('Tuesday 01:25', 'Salı 01:25', 'Dienstag, 01:25'), place: 'loc-gallery', who: ['ada', 'nils'],
        text: L(
          'She leaves with the bag heavy on her shoulder and pats her coat pocket for Nils: “Found them.” At 01:40 Nils finds the case empty.',
          'Omzunda ağırlaşmış çantayla çıkıyor; paltosunun cebine vurup Nils’e “Buldum” diyor. Nils 01:40’ta vitrini boş buluyor.',
          'Sie geht, die Tasche schwer auf der Schulter, und klopft für Nils auf ihre Manteltasche: „Gefunden.“ Um 01:40 findet Nils die Vitrine leer.',
        ),
        clues: [
          { label: L('A flat bag in, a heavy bag out', 'Çanta katlı girdi, ağır çıktı', 'Die Tasche: flach hinein, schwer hinaus'), ids: ['f-bag-heavy'] },
          { label: L('A pat on the pocket: “Found them.”', 'Cebe bir vuruş: “Buldum.”', 'Ein Klaps auf die Manteltasche: „Gefunden.“'), ids: ['f-pocket-pat'] },
        ],
      },
      {
        time: L('9 February', '9 Şubat', '9. Februar'), place: 'loc-gallery', who: ['ada'], motive: true,
        text: L(
          'Why: since the museum cut her hours, Ada has been behind on her rent. On 9 February a collector writes to her: forty thousand euros, cash, no questions asked.',
          'Neden: Müze çalışma saatlerini kıstığından beri Ada kirasını yetiştiremiyor. 9 Şubat’ta bir koleksiyoncu ona yazıyor: kırk bin avro, nakit, soru sorulmadan.',
          'Warum: Seit das Museum ihre Stunden gekürzt hat, ist Ada mit der Miete im Rückstand. Am 9. Februar schreibt ihr ein Sammler: vierzigtausend Euro, bar, keine Fragen.',
        ),
        clues: [
          { label: L('The collector’s email: €40,000', 'Koleksiyoncunun e-postası: 40.000 €', 'Die E-Mail des Sammlers: 40.000 €'), ids: ['f-offer', 'ev-email'] },
        ],
      },
    ],
    narrative: [
      L(
        'Ada Lund had looked after the chronometer for six years. On 9 February a collector wrote to her: forty thousand euros, no questions asked. The next day she signed out the key to its case “for cleaning”.',
        'Ada Lund altı yıldır kronometrenin bakımını yapıyordu. 9 Şubat’ta bir koleksiyoncu ona yazdı: kırk bin avro, soru sorulmadan. Ertesi gün vitrinin anahtarını “temizlik için” teslim aldı.',
        'Ada Lund pflegte den Chronometer seit sechs Jahren. Am 9. Februar schrieb ihr ein Sammler: vierzigtausend Euro, keine Fragen. Am nächsten Tag trug sie sich für den Schlüssel zur Vitrine ein – „zur Reinigung“.',
      ),
      L(
        'At ten past one she rang the bell and told Nils she had forgotten her glasses. Five minutes later the chronometer was in her bag and the case was locked again. On her way out she patted her coat pocket for Nils — “Found them.” Her glasses were still in their case on her bench, under the evening’s dust.',
        'Saat biri on geçe zili çaldı ve Nils’e gözlüğünü unuttuğunu söyledi. Beş dakika sonra kronometre çantasındaydı, vitrin yeniden kilitlenmişti. Çıkarken paltosunun cebine vurup Nils’e “Buldum” dedi. Oysa gözlüğü bütün gece kutusunun içinde, tezgâhının üstünde, akşamdan kalma tozun altında durdu.',
        'Um zehn nach eins klingelte sie und sagte Nils, sie habe ihre Brille vergessen. Fünf Minuten später lag der Chronometer in ihrer Tasche, und die Vitrine war wieder verschlossen. Beim Gehen klopfte sie für Nils auf die Manteltasche – „Gefunden.“ Ihre Brille lag noch im Etui auf ihrer Werkbank, unter dem Staub des Abends.',
      ),
      L(
        'Nils wrote her in and out himself. That honest line in his log is what caught her.',
        'Nils onun giriş çıkışını kendi eliyle yazdı. Onu yakalatan, defterdeki o dürüst satır oldu.',
        'Nils hat sie selbst ein- und ausgetragen. Diese ehrliche Zeile in seinem Buch hat sie überführt.',
      ),
    ],
  },

  people: [
    {
      id: 'p-saar', name: 'Hendrik Saar', role: L('Museum director (reported the theft)', 'Müze müdürü (hırsızlığı bildiren)', 'Museumsdirektor (hat den Diebstahl gemeldet)'),
      description: L('Sixty, in a coat thrown over his pyjamas. Has already called the insurer twice.', 'Altmış yaşında, pijamasının üstüne bir palto geçirmiş. Sigortacıyı şimdiden iki kez aradı.', 'Sechzig, einen Mantel über den Schlafanzug geworfen. Hat schon zweimal bei der Versicherung angerufen.'),
    },
  ],

  suspects: [
    {
      id: 'nils',
      name: 'Nils Brekke',
      age: 61,
      occupation: L('Night guard, Hallstedt Maritime Museum', 'Gece bekçisi, Hallstedt Denizcilik Müzesi', 'Nachtwächter, Schifffahrtsmuseum Hallstedt'),
      relationship: L('On duty all night; found the empty case', 'Bütün gece görevdeydi; boş vitrini o buldu', 'Die ganze Nacht im Dienst; fand die leere Vitrine'),
      initials: 'NB',
      portraitTone: '#3c4652',
      background: 'Twenty years of night shifts. Writes everything down; trusts his log more than his memory.',
      personality: 'Slow, honest, embarrassed that it happened on his watch.',
      speakingStyle: 'Plain, a little formal, refers to his log. Tic: turns the logbook round to face you.',
      vulnerabilities: 'Afraid he will be blamed for dozing.',
      publicProfile: L('Night guard for twenty years. Found the empty case at 01:40.', 'Yirmi yıldır gece bekçisi. Boş vitrini 01:40’ta buldu.', 'Seit zwanzig Jahren Nachtwächter. Fand die leere Vitrine um 01:40.'),
      claimedAlibi: L('At his desk all night except his rounds.', 'Turları dışında bütün gece masasındaymış.', 'Die ganze Nacht am Wachtisch, außer bei seinen Runden.'),
      actualWhereabouts: 'At his desk; rounds at 00:30 and 01:40.',
      motive: 'None.',
      secrets: [],
      knows: ['Ada came in at 01:10 and left at 01:25 with a heavy bag', 'She patted her coat pocket at the door: “Found them.”'],
      doesNotKnow: ['What was in the bag'],
      baseline: { trust: 60, stress: 35 },
      shutdownStress: 90,
      opening: L('Twenty years, and not so much as a pin went missing. And now this, on my round. Ask me anything.', 'Yirmi yıldır buradan bir iğne kaybolmadı. Şimdi benim nöbetimde… Ne isterseniz sorun.', 'Zwanzig Jahre, und nicht einmal eine Stecknadel ist weggekommen. Und jetzt das, in meiner Schicht. Fragen Sie, was Sie wollen.'),
      deflections: [L('I’m not sure, Detective.', 'Emin değilim, Komiser.', 'Das weiß ich nicht recht.'), L('It’s all in my log.', 'Hepsi defterimde yazıyor.', 'Es steht alles in meinem Buch.')],
      dismissals: [
        L('I don’t know about that.', 'Onu bilmem.', 'Davon weiß ich nichts.'),
        L('(He turns the log round so you can read it.) Nothing about that in here, Detective.', '(Defteri sana doğru çevirir.) Burada onunla ilgili bir şey yok, Komiser.', '(Er dreht das Buch zu Ihnen herum.) Davon steht hier nichts drin.'),
        L('I only know what I wrote down.', 'Ben yalnızca yazdığımı bilirim.', 'Ich weiß nur, was ich aufgeschrieben habe.'),
        L('Sorry. I wouldn’t know what to make of that.', 'Kusura bakmayın, ben bundan bir şey çıkaramam.', 'Tut mir leid. Damit kann ich nichts anfangen.'),
      ],
      pushback: [L('I did my rounds. Both of them.', 'Turlarımı attım. İkisini de.', 'Ich habe meine Runden gemacht. Beide.')],
      shutdownLines: [L('I need a coffee.', 'Bir kahve lazım bana.', 'Ich brauche einen Kaffee.')],
      guarded: [],
      topics: [
        {
          id: 't-night', label: L('His night', 'O gece', 'Seine Nacht'),
          keywords: [['night', 'round', 'visitor', 'came', 'anyone', 'who', 'gece', 'tur', 'ziyaretçi', 'geldi', 'kimse', 'ziyaret', 'gelen', 'nöbet',
            'nacht', 'runde', 'rundgang', 'besuch', 'jemand', 'niemand', 'wer kam', 'gekommen', 'herein']],
          description: 'Nils’s rounds and who came in.',
          tiers: [{
            stance: 'truth', emotion: 'calm', statements: ['s-nils-visitor'],
            line: L(
              'Rounds at half past twelve and twenty to two. In between, only Ms Lund came in — she’d forgotten her glasses. I signed her in myself. She found them, she said.',
              'Turlarım yarımda ve ikiye yirmi kala. Arada sadece Lund Hanım geldi — gözlüğünü unutmuş. Girişini kendim yazdım. Çıkarken bulduğunu söyledi.',
              'Runden um halb eins und um zwanzig vor zwei. Dazwischen kam nur Frau Lund – sie hatte ihre Brille vergessen. Ich habe sie selbst eingetragen. Sie hat sie gefunden, sagte sie.',
            ),
            facts: ['Rounds at 00:30 and 01:40', 'Only Ada Lund came in between, for her glasses'],
            claims: [
              {
                id: 'c-nils-visitor', text: L('Only Ms Lund came in, for her glasses.', 'Sadece Lund Hanım geldi, gözlüğü için.', 'Nur Frau Lund kam herein, wegen ihrer Brille.'),
                press: {
                  line: L(
                    'She came in with that big canvas bag folded flat under her arm. When she left at twenty-five past one, it was on her shoulder — and heavy. I remember thinking: that’s a lot of glasses.',
                    'Geldiğinde o büyük bez çantası katlanmış, koltuğunun altındaydı. Biri yirmi beş geçe çıkarken omzundaydı — hem de ağır. “Gözlük değil, taş taşıyor sanki” dedim içimden.',
                    'Sie kam mit dieser großen Segeltuchtasche, flach gefaltet unter dem Arm. Als sie um fünfundzwanzig nach eins ging, hing die Tasche über ihrer Schulter – und schwer. Ich dachte noch: Das ist aber viel Brille.',
                  ),
                  facts: ['f-bag-heavy'],
                },
              },
              {
                id: 'c-nils-found', text: L('She found her glasses and went.', 'Gözlüğünü bulup gitti.', 'Sie hat ihre Brille gefunden und ist gegangen.'), anchor: L('She found them, she said.', 'Çıkarken bulduğunu söyledi.', 'Sie hat sie gefunden, sagte sie.'),
                press: { line: L('At the door she patted her coat pocket. “Found them.” I never saw them, and I didn’t ask.', 'Kapıda paltosunun cebine vurdu. “Buldum.” Gözlüğü görmedim, ben de sormadım.', 'An der Tür klopfte sie auf ihre Manteltasche. „Gefunden.“ Gesehen habe ich die Brille nicht, und ich habe nicht gefragt.'), facts: ['f-pocket-pat'] },
              },
              { id: 'c-nils-rounds', text: L('At half past twelve the chronometer was in its case.', 'Yarımdaki turda kronometre vitrinindeydi.', 'Um halb eins stand der Chronometer in seiner Vitrine.'), anchor: L('Rounds at half past twelve and twenty to two.', 'Turlarım yarımda ve ikiye yirmi kala.', 'Runden um halb eins und um zwanzig vor zwei.') },
            ],
          }],
        },
      ],
      v2: { patience: 4 },
    },
    {
      id: 'ada',
      name: 'Ada Lund',
      age: 38,
      occupation: L('Conservator, Hallstedt Maritime Museum', 'Restoratör, Hallstedt Denizcilik Müzesi', 'Restauratorin, Schifffahrtsmuseum Hallstedt'),
      relationship: L('Looks after the chronometer; holds key #2', 'Kronometrenin bakımını yapıyor; 2 numaralı anahtar onda', 'Pflegt den Chronometer; hat Schlüssel Nr. 2'),
      initials: 'AL',
      portraitTone: '#4a3a4f',
      background: 'Six years at the museum. Careful hands, short temper with bureaucracy. Behind on the rent since the museum cut her hours.',
      personality: 'Brisk and confident until a detail she did not plan for appears; then she over-explains.',
      speakingStyle: 'Quick, practical sentences; technical words about brass, lacquer and tolerances; a little condescending to police. Tic: taps two fingers on a surface as if testing it.',
      vulnerabilities: 'Being seen as a thief by colleagues she respects.',
      publicProfile: L('Museum conservator for six years. Responsible for the chronometer’s care.', 'Altı yıldır müzenin restoratörü. Kronometrenin bakımından o sorumlu.', 'Seit sechs Jahren Restauratorin am Museum. Zuständig für die Pflege des Chronometers.'),
      claimedAlibi: L('Left at 18:00, home all night.', '18:00’de çıkmış, bütün gece evdeymiş.', 'Um 18:00 gegangen, die ganze Nacht zu Hause.'),
      actualWhereabouts: 'Home until 00:50; at the museum 01:10–01:25; took the chronometer.',
      motive: 'A collector offered €40,000, no questions asked.',
      secrets: ['Took the chronometer at 01:15 with key #2', 'Has an email offer from a private collector'],
      knows: ['Where the chronometer is (her car)'],
      doesNotKnow: ['That Nils wrote her into the log', 'That the dust on her spectacle case shows nobody touched it all night'],
      baseline: { trust: 50, stress: 30 },
      shutdownStress: 85,
      opening: L('It’s the middle of the night, Detective. Let’s be quick.', 'Gecenin bu saatinde, Komiser… Çabuk olalım.', 'Es ist mitten in der Nacht. Machen wir es kurz.'),
      deflections: [L('I don’t follow.', 'Neyi soruyorsunuz, anlamadım.', 'Ich kann Ihnen nicht folgen.'), L('Ask me something about the museum.', 'Müzeyle ilgili bir şey sorun.', 'Fragen Sie mich etwas über das Museum.')],
      dismissals: [
        L('(Two fingers tap the desk.) And?', '(İki parmağıyla masaya vurur.) Ee?', '(Zwei Finger tippen auf den Tisch.) Und?'),
        L('That’s a smudge, Detective. Not a story.', 'Bu bir leke, Komiser. Hikâye değil.', 'Das ist ein Fleck. Keine Geschichte.'),
        L('(She folds her arms.) And what is that supposed to prove?', '(Kollarını kavuşturur.) Bu neyi kanıtlıyor şimdi?', '(Sie verschränkt die Arme.) Und was soll das beweisen?'),
        L('I work to a tenth of a millimetre. That isn’t even close.', 'Ben milimetrenin onda biriyle çalışırım. Bu yanından bile geçmiyor.', 'Ich arbeite auf den Zehntelmillimeter. Das ist nicht einmal in der Nähe.'),
        L('Is that really the best you have at three in the morning?', 'Sabahın üçünde bulabildiğiniz bu mu?', 'Ist das wirklich alles, was Sie um drei Uhr morgens haben?'),
        L('Wrong drawer. Try another.', 'Yanlış çekmece. Başkasını açın.', 'Falsche Schublade. Versuchen Sie eine andere.'),
      ],
      resists: [
        L('(Her eyes stay on it a second too long.) Bring me something with my name on it.', '(Gözü bir saniye fazla takılı kalır.) Üstünde adım yazan bir şey getirin.', '(Ihr Blick bleibt eine Sekunde zu lange daran hängen.) Bringen Sie mir etwas, auf dem mein Name steht.'),
        L('Out of tolerance, Detective. Measure again.', 'Ölçü tutmuyor, Komiser. Bir daha ölçün.', 'Außerhalb der Toleranz. Messen Sie noch einmal.'),
      ],
      pushback: [L('Don’t raise your voice at me.', 'Bana sesinizi yükseltmeyin.', 'Werden Sie mir gegenüber nicht laut.')],
      shutdownLines: [L('I’m done for tonight.', 'Bu gecelik bu kadar.', 'Für heute Nacht bin ich fertig.')],
      guarded: [],
      topics: [
        {
          id: 't-night', label: L('Her night', 'O gece', 'Ihre Nacht'),
          keywords: [['where', 'night', 'home', 'came', 'back', 'glasses', 'nerede', 'gece', 'evde', 'geldi', 'gözlük', 'dön', 'gelmiş',
            'nacht', 'zuhause', 'hause', 'zurück', 'brille', 'gekommen', 'wo waren']],
          description: 'Where Ada was during the night and why she came back.',
          tiers: [
            {
              stance: 'lie', emotion: 'guarded', statements: ['s-ada-home'],
              line: L('I left at six and I was home all night. I only heard about this when Hendrik called.', 'Altıda çıktım, bütün gece evdeydim. Hendrik arayınca öğrendim.', 'Ich bin um sechs gegangen und war die ganze Nacht zu Hause. Erfahren habe ich es erst, als Hendrik anrief.'),
              facts: ['Claims she left at 18:00 and stayed home'],
              claims: [{
                id: 'c-ada-home', text: L('I was home all night.', 'Bütün gece evdeydim.', 'Ich war die ganze Nacht zu Hause.'),
                press: { line: L('Home. Tea, a report, bed. (She glances at the guard’s desk, then away.)', 'Evdeydim. Çay, bir rapor, yatak. (Gözü bekçi masasına kayar, sonra kaçar.)', 'Zu Hause. Tee, ein Bericht, ins Bett. (Ihr Blick streift den Wachtisch und weicht aus.)') },
                breaks: [{ by: ['f-lund-0110', 'ev-logbook', 'd-fw-who'] }],
                // W41-D: Nils's eyewitness facts are right too; she waves them off towards the log, the tutorial's lesson
                caught: L('(Her eyes flick to the guard’s desk.) Nils sees all sorts of things at one in the morning, Detective. Show me where he wrote it down.', '(Gözü bekçi masasına kayar.) Nils gecenin birinde neler neler görür, Komiser. Nereye yazdığını gösterin.', '(Ihr Blick huscht zum Wachtisch.) Nils sieht um ein Uhr nachts so allerlei. Zeigen Sie mir, wo er es aufgeschrieben hat.'),
              }],
            },
            {
              stance: 'lie', emotion: 'anxious', requires: { presentedAny: ['ev-logbook'] }, statements: ['s-ada-glasses'], stress: 20,
              line: L(
                '(A short laugh.) Fine. I popped in for my glasses — I needed them for a report. Ten minutes. I never went near the clock.',
                '(Kısa bir gülüş.) Peki. Gözlüğüm için uğradım — bir rapor için lazımdı. On dakika. Saatin yanına bile gitmedim.',
                '(Ein kurzes Lachen.) Schön. Ich war kurz wegen meiner Brille hier – ich brauchte sie für einen Bericht. Zehn Minuten. In die Nähe der Uhr bin ich nicht gekommen.',
              ),
              facts: ['Now says she came back at about 01:10 for her glasses', 'Says she never went near the chronometer'],
              claims: [
                {
                  id: 'c-ada-glasses', text: L('I only came back for my glasses.', 'Sadece gözlüğüm için geri geldim.', 'Ich bin nur wegen meiner Brille zurückgekommen.'), anchor: L('I popped in for my glasses — I needed them for a report.', 'Gözlüğüm için uğradım — bir rapor için lazımdı.', 'Ich war kurz wegen meiner Brille hier – ich brauchte sie für einen Bericht.'),
                  press: { line: L('Reading glasses. Tortoiseshell. Found them where I left them. (Her hand pats her coat pocket.)', 'Okuma gözlüğü. Bağa çerçeve. Bıraktığım yerde buldum. (Eli paltosunun cebine gider.)', 'Lesebrille. Schildpatt. Sie lag, wo ich sie gelassen hatte. (Ihre Hand klopft auf die Manteltasche.)') },
                  // the tutorial teaches that the right item works: the glasses on the bench break this lie here too
                  breaks: [{ by: ['f-glasses-left', 'ev-glasses'] }],
                },
                {
                  id: 'c-ada-gallery', text: L('I never went near the clock.', 'Saatin yanına bile gitmedim.', 'Ich war nicht einmal in der Nähe der Uhr.'),
                  press: { line: L('The clock stands in the middle of the room. My bench is behind the screen. (Two fingers tap the desk.)', 'Saat salonun ortasında duruyor. Benim tezgâhım paravanın arkasında. (İki parmağıyla masaya vurur.)', 'Die Uhr steht mitten im Saal. Meine Werkbank ist hinter dem Paravent. (Zwei Finger tippen auf den Tisch.)') },
                  breaks: [{ by: ['f-polish'] }],
                },
              ],
            },
            {
              stance: 'lie', emotion: 'irritated', stress: 15,
              line: L(
                '(The tapping stops.) All right. I looked in on the clock. I always look in on it — that lacquer cracks if the heating comes on. It was in its case when I left.',
                '(Parmakları durur.) Peki. Saate bir göz attım. Her zaman atarım — kalorifer yanarsa o lake çatlar. Çıktığımda vitrinindeydi.',
                '(Das Tippen hört auf.) Also gut. Ich habe nach der Uhr gesehen. Das tue ich immer – der Lack reißt, wenn die Heizung anspringt. Als ich ging, stand sie in der Vitrine.',
              ),
              facts: ['Now admits she looked in on the chronometer', 'Says it was in its case when she left'],
              claims: [{
                id: 'c-ada-looked', text: L('It was in its case when I left.', 'Çıktığımda vitrinindeydi.', 'Als ich ging, stand sie in der Vitrine.'),
                press: { line: L('I checked the lacquer and went. My bag was empty, if that’s what you’re asking.', 'Lakeye baktım, çıktım. Çantam boştu, onu soruyorsanız.', 'Ich habe den Lack geprüft und bin gegangen. Meine Tasche war leer, falls Sie das wissen wollen.') },
                breaks: [{ by: ['f-bag-heavy'] }],
              }],
            },
            {
              stance: 'partial', emotion: 'hostile', stress: 20,
              line: L(
                '(She pulls the bag strap tight across her chest.) Whatever you think you have, say it in front of the director.',
                '(Çantasının askısını göğsüne doğru sıkar.) Elinizde ne olduğunu sanıyorsanız müdürün önünde söyleyin.',
                '(Sie zieht den Taschengurt fest über die Brust.) Was immer Sie zu haben glauben – sagen Sie es vor dem Direktor.',
              ),
              facts: ['Refuses to say more until the director is present'],
            },
          ],
        },
        {
          id: 't-key', label: L('The case key', 'Vitrin anahtarı', 'Der Vitrinenschlüssel'),
          keywords: [['key', 'case', 'lock', 'open', 'anahtar', 'vitrin', 'kilit', 'açtı', 'kilid', 'aç',
            'schlüssel', 'vitrine', 'schloss', 'geöffnet', 'öffne', 'aufgeschlossen', 'aufgesperrt']],
          description: 'Who has keys to the chronometer case.',
          tiers: [
            {
              stance: 'lie', emotion: 'guarded', statements: ['s-ada-nokey'],
              line: L('Nils has the keys. All of them. Ask him.', 'Anahtarlar Nils’te. Hepsi. Ona sorun.', 'Nils hat die Schlüssel. Alle. Fragen Sie ihn.'),
              facts: ['Says Nils holds all the keys'],
              claims: [{
                id: 'c-ada-nokey', text: L('Only the guard has keys to the cases.', 'Vitrinlerin anahtarı sadece bekçide.', 'Nur der Wächter hat Schlüssel zu den Vitrinen.'), anchor: L('Nils has the keys. All of them.', 'Anahtarlar Nils’te. Hepsi.', 'Nils hat die Schlüssel. Alle.'),
                press: { line: L('That’s his job, isn’t it? Keys and rounds. (She doesn’t look at the key cabinet.)', 'Onun işi bu, değil mi? Anahtar ve tur. (Anahtar dolabına bakmaz.)', 'Das ist doch seine Arbeit, oder? Schlüssel und Runden. (Sie sieht nicht zum Schlüsselschrank.)') },
                // optional (wave 4): one more lie to catch before the confrontation
                breaks: [{ by: ['f-key-register', 'ev-keyregister'] }],
                caught: L('(Her thumb rubs at nothing.) Polish is all over this building, Detective. That is not a key.', '(Başparmağıyla olmayan bir lekeyi ovalar.) Bu binanın her yeri cila, Komiser. O bir anahtar değil.', '(Ihr Daumen reibt an nichts.) Politur ist überall in diesem Haus. Das ist kein Schlüssel.'),
              }],
            },
            {
              stance: 'partial', emotion: 'irritated', stress: 10,
              line: L(
                '(She clicks her tongue.) Key two. Yes, I signed it out — for cleaning. I clean that case every month, Detective. That’s not a crime.',
                '(Dilini şaklatır.) İki numara. Evet, ben aldım — temizlik için. O vitrini her ay temizlerim, Komiser. Bu suç değil.',
                '(Sie schnalzt mit der Zunge.) Schlüssel zwei. Ja, ich habe mich dafür eingetragen – zur Reinigung. Ich reinige diese Vitrine jeden Monat. Das ist kein Verbrechen.',
              ),
              facts: ['Admits she signed out key 2, says it was for cleaning'],
              claims: [{
                id: 'c-ada-cleaning', text: L('I had key 2 for cleaning, that’s all.', 'İki numaralı anahtar bende temizlik için, o kadar.', 'Ich hatte Schlüssel 2 zur Reinigung, sonst nichts.'),
                anchor: L('Yes, I signed it out — for cleaning.', 'Evet, ben aldım — temizlik için.', 'Ja, ich habe mich dafür eingetragen – zur Reinigung.'),
                press: { line: L('Brass needs looking after. Not that anyone here notices.', 'Pirincin bakıma ihtiyacı var. Burada fark eden olmasa da.', 'Messing will gepflegt werden. Nicht, dass das hier jemand merkt.') },
              }],
            },
          ],
        },
      ],
      v2: { patience: 4 },
    },
  ],

  locations: [
    {
      id: 'loc-gallery', name: L('Gallery 2', '2 numaralı salon', 'Saal 2'),
      summary: L('A long dark gallery of ship’s instruments. The guard’s desk by the door, a key cabinet, a conservator’s bench behind a screen.', 'Gemi aletlerinin durduğu uzun, karanlık bir salon. Kapının yanında bekçi masası, bir anahtar dolabı, bir paravanın ardında restoratör tezgâhı.', 'Ein langer, dunkler Saal voller Schiffsinstrumente. Der Wachtisch an der Tür, ein Schlüsselschrank, hinter einem Paravent die Werkbank der Restauratorin.'),
      plan: [
        { t: 'wall', x1: 0.05, y1: 0.08, x2: 0.95, y2: 0.08 },
        { t: 'wall', x1: 0.95, y1: 0.08, x2: 0.95, y2: 0.92 },
        { t: 'wall', x1: 0.95, y1: 0.92, x2: 0.05, y2: 0.92 },
        { t: 'wall', x1: 0.05, y1: 0.92, x2: 0.05, y2: 0.08 },
        { t: 'rect', x: 0.42, y: 0.38, w: 0.16, h: 0.14, label: L('CHRONOMETER', 'KRONOMETRE', 'CHRONOMETER') },
        { t: 'rect', x: 0.08, y: 0.70, w: 0.20, h: 0.12, label: L('GUARD’S DESK', 'BEKÇİ MASASI', 'WACHTISCH') },
        { t: 'rect', x: 0.08, y: 0.14, w: 0.08, h: 0.14, label: L('KEYS', 'ANAHTARLAR', 'SCHLÜSSEL') },
        { t: 'rect', x: 0.72, y: 0.14, w: 0.20, h: 0.16, label: L('BENCH', 'TEZGÂH', 'WERKBANK') },
        { t: 'door', x: 0.05, y: 0.60, r: 0.07, angle: 0 },
        { t: 'text', x: 0.08, y: 0.56, text: L('← ENTRANCE', '← GİRİŞ', '← EINGANG') },
      ],
      hotspots: [
        { id: 'h-case', label: L('Chronometer case', 'Kronometre vitrini', 'Chronometer-Vitrine'), x: 0.5, y: 0.45, reveals: ['ev-case'], description: L('Closed, locked, empty. A brass-coloured ring in the dust where the clock stood.', 'Kapalı, kilitli, boş. Saatin durduğu yerde tozda pirinç renkli bir halka.', 'Geschlossen, verschlossen, leer. Ein messingfarbener Ring im Staub, wo die Uhr stand.') },
        { id: 'h-desk', label: L('Guard’s desk', 'Bekçi masası', 'Wachtisch'), x: 0.18, y: 0.76, reveals: ['ev-logbook'], description: L('A thermos, a radio, and a visitor log in careful capitals.', 'Bir termos, bir radyo ve özenli büyük harflerle tutulmuş bir ziyaretçi defteri.', 'Eine Thermoskanne, ein Radio und ein Besucherbuch in sorgfältigen Großbuchstaben.') },
        { id: 'h-keys', label: L('Key cabinet', 'Anahtar dolabı', 'Schlüsselschrank'), x: 0.12, y: 0.2, reveals: ['ev-keyregister'], description: L('Hooks numbered 1 to 12. Hook 2 is empty; a register hangs beside it.', '1’den 12’ye numaralı kancalar. 2 numaralı kanca boş; yanında bir kayıt defteri asılı.', 'Haken, nummeriert von 1 bis 12. Haken 2 ist leer; daneben hängt ein Schlüsselbuch.') },
        { id: 'h-bench', label: L('Conservator’s bench', 'Restoratör tezgâhı', 'Werkbank der Restauratorin'), x: 0.82, y: 0.22, reveals: ['ev-glasses', 'ev-email'], description: L('Brass polish, cotton gloves, a spectacle case — and a printed email.', 'Pirinç cilası, pamuk eldivenler, bir gözlük kutusu — ve çıktısı alınmış bir e-posta.', 'Messingpolitur, Baumwollhandschuhe, ein Brillenetui – und eine ausgedruckte E-Mail.') },
      ],
    },
  ],

  evidence: [
    {
      id: 'ev-case', code: 'T-01', name: L('The empty case', 'Boş vitrin', 'Die leere Vitrine'), kind: 'physical', role: 'decisive', reliability: 'confirmed', locationId: 'loc-gallery',
      foundAt: L('Gallery 2', '2 numaralı salon', 'Saal 2'), relatedPeople: ['ada', 'nils'],
      description: L('Locked, unscratched, empty. Whoever opened it had a key and locked it again.', 'Kilitli, çiziksiz, boş. Kim açtıysa anahtarı vardı ve yeniden kilitledi.', 'Verschlossen, ohne Kratzer, leer. Wer sie geöffnet hat, hatte einen Schlüssel und hat wieder abgeschlossen.'),
    },
    {
      id: 'ev-logbook', code: 'T-02', name: L('Night visitor log', 'Gece ziyaretçi defteri', 'Besucherbuch der Nacht'), kind: 'document', role: 'decisive', reliability: 'confirmed', locationId: 'loc-gallery',
      foundAt: L('Guard’s desk', 'Bekçi masası', 'Wachtisch'), relatedPeople: ['ada', 'nils'],
      description: L('Nils Brekke’s log for the night, in his own hand.', 'Nils Brekke’nin o geceki defteri, kendi el yazısıyla.', 'Nils Brekkes Buch für diese Nacht, in seiner eigenen Handschrift.'),
      body: [
        L('00:30  ROUND — all cases secure. N.B.', '00:30  TUR — tüm vitrinler sağlam. N.B.', '00:30 RUNDE — alle Vitrinen gesichert. N.B.'),
        L('{{f-lund-0110|01:10  IN — A. LUND (conservator), “forgot glasses”}}', '{{f-lund-0110|01:10  GİRİŞ — A. LUND (restoratör), “gözlüğünü unutmuş”}}', '{{f-lund-0110|01:10 EIN — A. LUND (Restauratorin), „Brille vergessen“}}'),
        L('01:25  OUT — A. LUND', '01:25  ÇIKIŞ — A. LUND', '01:25 AUS — A. LUND'),
        L('01:40  ROUND — CASE 7 EMPTY. Director called 01:52.', '01:40  TUR — 7 NUMARALI VİTRİN BOŞ. Müdür 01:52’de arandı.', '01:40 RUNDE — VITRINE 7 LEER. Direktor angerufen 01:52.'),
      ],
    },
    {
      id: 'ev-keyregister', code: 'T-03', name: L('Key register', 'Anahtar kayıt defteri', 'Schlüsselbuch'), kind: 'document', role: 'decisive', reliability: 'confirmed', locationId: 'loc-gallery',
      foundAt: L('Key cabinet', 'Anahtar dolabı', 'Schlüsselschrank'), relatedPeople: ['ada'],
      description: L('Who took which key, and when.', 'Hangi anahtarı kim, ne zaman aldı.', 'Wer welchen Schlüssel genommen hat, und wann.'),
      body: [L('10/02  {{f-key-register|Key 2 (case 7) — out to A. Lund, “cleaning”}}. Not returned.', '10/02  {{f-key-register|2 no.lu anahtar (7 no.lu vitrin) — A. Lund aldı, “temizlik”}}. İade edilmedi.', '10.02. {{f-key-register|Schlüssel 2 (Vitrine 7) — an A. Lund, „Reinigung“}}. Nicht zurückgegeben.')],
    },
    {
      id: 'ev-glasses', code: 'T-04', name: L('Spectacle case', 'Gözlük kutusu', 'Brillenetui'), kind: 'physical', role: 'decisive', reliability: 'confirmed', locationId: 'loc-gallery',
      foundAt: L('Conservator’s bench', 'Restoratör tezgâhı', 'Werkbank der Restauratorin'), relatedPeople: ['ada'],
      description: L('Tortoiseshell reading glasses in their case on Ada Lund’s bench. A film of dust on the lid.', 'Ada Lund’un tezgâhında, kutusunun içinde bağa çerçeveli bir okuma gözlüğü. Kapağın üstünde ince bir toz tabakası.', 'Eine Lesebrille mit Schildpattgestell im Etui auf Ada Lunds Werkbank. Eine dünne Staubschicht auf dem Deckel.'),
    },
    {
      id: 'ev-email', code: 'T-05', name: L('Printed email', 'E-posta çıktısı', 'Ausgedruckte E-Mail'), kind: 'document', role: 'decisive', reliability: 'confirmed', locationId: 'loc-gallery',
      foundAt: L('Conservator’s bench', 'Restoratör tezgâhı', 'Werkbank der Restauratorin'), relatedPeople: ['ada'],
      description: L('An email to Ada Lund from a private address, dated 9 February.', 'Ada Lund’a özel bir adresten gelmiş, 9 Şubat tarihli bir e-posta.', 'Eine E-Mail an Ada Lund von einer privaten Adresse, datiert auf den 9. Februar.'),
      body: [
        L('“Dear Ms Lund — further to our conversation: {{f-offer|forty thousand for the Hallstedt piece, cash, no questions asked}}.”', '“Sayın Lund — konuşmamıza istinaden: {{f-offer|Hallstedt parçası için kırk bin, nakit, soru sorulmadan}}.”', '„Sehr geehrte Frau Lund, wie besprochen: {{f-offer|vierzigtausend für das Hallstedt-Stück, bar, keine Fragen}}.“'),
      ],
    },
  ],

  analyses: [],

  statements: [
    { id: 's-ada-home', speakerId: 'ada', lane: 'ada', time: '18:00', truthful: false, text: L('Ada: left at 18:00 and stayed home all night.', 'Ada: 18:00’de çıktı, bütün gece evdeydi.', 'Ada: um 18:00 gegangen und die ganze Nacht zu Hause geblieben.') },
    { id: 's-ada-nokey', speakerId: 'ada', lane: 'ada', truthful: false, text: L('Ada: only the guard has keys to the cases.', 'Ada: vitrinlerin anahtarı yalnızca bekçide.', 'Ada: nur der Wächter hat Schlüssel zu den Vitrinen.') },
    { id: 's-ada-glasses', speakerId: 'ada', lane: 'ada', time: '01:10', truthful: false, text: L('Ada: came back only for her glasses; never went near the chronometer.', 'Ada: sadece gözlüğü için döndü; kronometrenin yanına gitmedi.', 'Ada: nur wegen ihrer Brille zurückgekommen; nie in der Nähe des Chronometers gewesen.') },
    { id: 's-nils-visitor', speakerId: 'nils', lane: 'nils', time: '01:10', truthful: true, text: L('Nils: only Ada Lund came in during the night, at 01:10.', 'Nils: gece boyunca sadece Ada Lund geldi, 01:10’da.', 'Nils: in der Nacht kam nur Ada Lund, um 01:10.') },
  ],

  contradictions: [
    { id: 'c-ada-home-log', statementId: 's-ada-home', evidenceId: 'ev-logbook', summary: L('Ada says she was home all night. The log signs her in at 01:10.', 'Ada bütün gece evde olduğunu söylüyor. Defter onu 01:10’da içeri yazmış.', 'Ada sagt, sie war die ganze Nacht zu Hause. Das Besucherbuch trägt sie um 01:10 ein.') },
    { id: 'c-ada-glasses', statementId: 's-ada-glasses', evidenceId: 'ev-glasses', summary: L('Ada says she came back for her glasses. They are still on her bench.', 'Ada gözlüğü için döndüğünü söylüyor. Gözlük hâlâ tezgâhında.', 'Ada sagt, sie kam wegen ihrer Brille zurück. Die liegt noch auf ihrer Werkbank.') },
  ],

  accusation: {
    motives: [
      { id: 'm-sell', text: L('To sell it to a private collector', 'Özel bir koleksiyoncuya satmak', 'Um ihn an einen privaten Sammler zu verkaufen') },
      { id: 'm-grudge', text: L('A grudge against the director', 'Müdüre duyulan kin', 'Ein Groll gegen den Direktor') },
    ],
    methods: [
      { id: 'x-key', text: L('Opened the case with key #2 and locked it again', 'Vitrini 2 numaralı anahtarla açıp yeniden kilitledi', 'Öffnete die Vitrine mit Schlüssel Nr. 2 und schloss wieder ab') },
      { id: 'x-force', text: L('Forced the lock', 'Kilidi zorladı', 'Brach das Schloss auf') },
    ],
    windows: [
      { id: 'w-0030', text: L('Before 00:30', '00:30’dan önce', 'Vor 00:30') },
      { id: 'w-0110', text: L('01:10 – 01:25', '01:10 – 01:25', '01:10 – 01:25') },
    ],
    correctWindowId: 'w-0110',
    decisiveEvidence: ['ev-case', 'ev-logbook', 'ev-keyregister', 'ev-glasses', 'ev-email'],
    clearing: { nils: ['ev-logbook'], ada: [] },
    keyContradictions: ['c-ada-home-log', 'c-ada-glasses'],
    weights: { culprit: 30, motive: 15, method: 10, window: 10, evidence: 20, contradictions: 5, alternatives: 10 },
  },

  hints: [
    { id: 'fw-h1', until: { evidence: ['ev-logbook'] }, text: L('Shine your torch on the guard’s desk. Guards write things down.', 'Fenerini bekçi masasına tut. Bekçiler her şeyi yazar.', 'Leuchten Sie mit der Taschenlampe auf den Wachtisch. Wächter schreiben alles auf.') },
    { id: 'fw-h2', requires: { evidence: ['ev-logbook'] }, until: { facts: ['f-lund-0110'] }, text: L('Tap the underlined line in the log to put it in your notebook.', 'Ziyaretçi defterindeki altı çizili satıra dokun; senin defterine geçsin.', 'Tippen Sie auf die unterstrichene Zeile im Besucherbuch – so landet sie in Ihrem Notizbuch.') },
    { id: 'fw-h3', requires: { facts: ['f-lund-0110'] }, until: { facts: ['f-bag-heavy'] }, text: L('Ask Nils about the visitor and press him for details.', 'Nils’e ziyaretçiyi sor ve ayrıntı için üstele.', 'Fragen Sie Nils nach dem nächtlichen Besuch und haken Sie bei den Einzelheiten nach.') },
    { id: 'fw-h4', requires: { facts: ['f-bag-heavy'] }, until: { statements: ['s-ada-glasses'] }, text: L('Ada says she was home. Show her the line from the log.', 'Ada evde olduğunu söylüyor. Ona defterdeki satırı göster.', 'Ada sagt, sie war zu Hause. Zeigen Sie ihr die Zeile aus dem Besucherbuch.') },
    { id: 'fw-h5', text: L('Everything she says can be checked against something in this room.', 'Söylediği her şey bu odadaki bir şeyle sınanabilir.', 'Alles, was sie sagt, lässt sich an etwas in diesem Raum überprüfen.') },
  ],

  v2: {
    clock: {
      days: 1,
      minutesPerDay: 300,
      dayStart: '02:00',
      labSlots: 2,
      startLocationId: 'loc-gallery',
    },
    facts: [
      { id: 'f-rounds', time: '00:30', text: L('At the 00:30 round the chronometer was in its case; at 01:40 it was gone.', '00:30 turunda kronometre vitrinindeydi; 01:40’ta yoktu.', 'Bei der Runde um 00:30 stand der Chronometer in seiner Vitrine; um 01:40 war er weg.') },
      { id: 'f-case-key', text: L('The case was opened with a key and locked again — no scratches.', 'Vitrin anahtarla açılıp yeniden kilitlenmiş — çizik yok.', 'Die Vitrine wurde mit einem Schlüssel geöffnet und wieder verschlossen – keine Kratzer.') },
      { id: 'f-lund-0110', text: L('Ada Lund was signed in at 01:10 and out at 01:25.', 'Ada Lund 01:10’da giriş, 01:25’te çıkış yapmış.', 'Ada Lund wurde um 01:10 ein- und um 01:25 ausgetragen.'), time: '01:10', about: ['ada'] },
      { id: 'f-bag-heavy', text: L('Ada came in with her bag folded flat and left with it heavy on her shoulder.', 'Ada çantası katlanmış geldi, omzunda ağır bir çantayla çıktı.', 'Ada kam mit flach gefalteter Tasche und ging mit der Tasche schwer auf der Schulter.'), about: ['ada'] },
      { id: 'f-key-register', text: L('Key 2, for the chronometer case, was signed out to Ada Lund.', 'Kronometre vitrininin 2 numaralı anahtarını Ada Lund almış.', 'Schlüssel 2 für die Chronometer-Vitrine wurde an Ada Lund ausgegeben.'), about: ['ada'] },
      { id: 'f-glasses-left', text: L('Ada’s reading glasses are still in their case on her bench, dust on the lid.', 'Ada’nın okuma gözlüğü hâlâ tezgâhında, kutusunda; kapağı tozlu.', 'Adas Lesebrille liegt noch im Etui auf ihrer Werkbank, Staub auf dem Deckel.'), about: ['ada'] },
      { id: 'f-pocket-pat', text: L('Leaving, Ada patted her coat pocket for Nils: “Found them.”', 'Ada çıkarken paltosunun cebine vurup Nils’e “Buldum” dedi.', 'Beim Gehen klopfte Ada für Nils auf ihre Manteltasche: „Gefunden.“'), time: '01:25', about: ['ada'] },
      // wave 7 (PLAYTEST_V4 §7.6): no `about` — found on the case, it would file the polish under Ada before she is a
      // suspect; the text already points at the bench, which is enough
      { id: 'f-polish', text: L('A thumbprint of fresh brass polish by the keyhole of the case.', 'Vitrinin anahtar deliğinin yanında taze pirinç cilasından bir başparmak izi.', 'Ein Daumenabdruck aus frischer Messingpolitur am Schlüsselloch der Vitrine.') },
      { id: 'f-offer', text: L('A collector offered Ada €40,000 for the chronometer, no questions asked.', 'Bir koleksiyoncu Ada’ya kronometre için 40.000 € teklif etmiş, soru sorulmadan.', 'Ein Sammler bot Ada 40.000 € für den Chronometer, keine Fragen.'), about: ['ada'] },
    ],
    scenes: [
      {
        locationId: 'loc-gallery', art: 'first-watch/gallery',
        zones: [
          {
            id: 'z-fw-case', label: L('Chronometer case', 'Kronometre vitrini', 'Chronometer-Vitrine'), hotspotId: 'h-case', shape: { kind: 'rect', x: 0.42, y: 0.38, w: 0.16, h: 0.14 },
            closeUp: { art: 'first-watch/vitrine', text: L('Locked. Empty. A ring in the dust where the clock stood.', 'Kilitli. Boş. Saatin durduğu yerde tozda bir halka.', 'Verschlossen. Leer. Ein Ring im Staub, wo die Uhr stand.') },
            details: [
              { id: 'd-fw-lock', label: L('The lock', 'Kilit', 'Das Schloss'), text: L('Not a scratch. Opened with a key, and locked again.', 'Tek çizik yok. Anahtarla açılmış, yeniden kilitlenmiş.', 'Kein Kratzer. Mit einem Schlüssel geöffnet und wieder verschlossen.'), x: 0.42, y: 0.67, facts: ['f-case-key'] },
              // optional (wave 4): a second way to answer "I can't open that case"
              { id: 'd-fw-polish', label: L('Smear on the glass', 'Camdaki leke', 'Fleck auf dem Glas'), text: L('A thumbprint of brass polish by the keyhole, still tacky.', 'Anahtar deliğinin yanında pirinç cilasından bir başparmak izi, hâlâ yapış yapış.', 'Ein Daumenabdruck aus Messingpolitur am Schlüsselloch, noch klebrig.'), x: 0.7, y: 0.4, facts: ['f-polish'] },
            ],
          },
          {
            id: 'z-fw-desk', label: L('Guard’s desk', 'Bekçi masası', 'Wachtisch'), hotspotId: 'h-desk', shape: { kind: 'rect', x: 0.08, y: 0.7, w: 0.2, h: 0.12 },
            closeUp: { art: 'first-watch/desk', text: L('A thermos, a radio, and the visitor log open at tonight.', 'Bir termos, bir radyo ve bu gecenin sayfasında açık ziyaretçi defteri.', 'Eine Thermoskanne, ein Radio und das Besucherbuch, aufgeschlagen bei dieser Nacht.') },
            details: [],
          },
          {
            id: 'z-fw-keys', label: L('Key cabinet', 'Anahtar dolabı', 'Schlüsselschrank'), hotspotId: 'h-keys', shape: { kind: 'rect', x: 0.08, y: 0.14, w: 0.08, h: 0.14 },
            closeUp: { art: 'first-watch/key-cabinet', text: L('Hook 2 is empty. The register hangs on a string beside it.', '2 numaralı kanca boş. Kayıt defteri yanında bir ipe asılı.', 'Haken 2 ist leer. Daneben hängt das Schlüsselbuch an einer Schnur.') },
            details: [],
          },
          {
            id: 'z-fw-bench', label: L('Conservator’s bench', 'Restoratör tezgâhı', 'Werkbank der Restauratorin'), hotspotId: 'h-bench', shape: { kind: 'rect', x: 0.72, y: 0.14, w: 0.2, h: 0.16 },
            closeUp: { art: 'first-watch/bench', text: L('Brass polish, cotton gloves, a spectacle case, a printed email.', 'Pirinç cilası, pamuk eldivenler, bir gözlük kutusu, bir e-posta çıktısı.', 'Messingpolitur, Baumwollhandschuhe, ein Brillenetui, eine ausgedruckte E-Mail.') },
            details: [{ id: 'd-fw-glasses', label: L('Spectacle case', 'Gözlük kutusu', 'Brillenetui'), text: L('Reading glasses, folded inside. A film of dust on the lid, unbroken.', 'İçinde katlı bir okuma gözlüğü. Kapakta ince, el değmemiş bir toz tabakası.', 'Darin eine Lesebrille, zusammengeklappt. Auf dem Deckel eine dünne Staubschicht, unberührt.'), x: 0.26, y: 0.41, facts: ['f-glasses-left'] }],
          },
        ],
      },
    ],
    deductions: [
      {
        id: 'd-fw-who', kind: 'fill',
        title: L('Who opened the case', 'Vitrini kim açtı', 'Wer die Vitrine geöffnet hat'),
        prompt: L(
          'Who opened the case between the rounds: {who}. In at {time}. What gives it away: {proof}',
          'Vitrini iki tur arasında açan: {who}. Geliş saati: {time}. Onu ele veren: {proof}',
          'Wer die Vitrine zwischen den Runden geöffnet hat: {who}. Gekommen um {time}. Verraten durch: {proof}',
        ),
        blanks: [
          { id: 'who', type: 'person', label: L('who', 'kim', 'wer'), accept: ['ada'] },
          { id: 'time', type: 'time', label: L('when', 'saat', 'wann'), accept: ['01:10'] },
          // W41-D (P1 #2): any of the three things that give her away, not only the bag
          { id: 'proof', type: 'fact', label: L('proof', 'kanıt', 'Beweis'), accept: ['f-bag-heavy', 'f-glasses-left', 'f-key-register'] },
        ],
        requires: { facts: ['f-lund-0110'] },
        // W17: the newcomer reaches this card with a name and a time but nothing that gives her away; say where to look
        notYet: L(
          'Not yet. You have a name and a time, but nothing that gives her away. Nils sat at the door all night: ask him about his night and press him for details.',
          'Henüz değil. Bir isim ve bir saat var, onu ele veren bir şey yok. Nils bütün gece kapıdaydı: ona gecesini sor, ayrıntı için üstele.',
          'Noch nicht. Sie haben einen Namen und eine Uhrzeit, aber nichts, was sie verrät. Nils saß die ganze Nacht an der Tür: Fragen Sie ihn nach seiner Nacht und haken Sie bei den Einzelheiten nach.',
        ),
        conclusion: L('Ada came back at 01:10 and opened the case.', 'Vitrini 01:10’da geri gelen Ada açtı.', 'Ada kam um 01:10 zurück und hat die Vitrine geöffnet.'),
        // W17: the stamp says what comes next (the room first, then the door: W37-C), not only "prove it"
        confirmText: L(
          'The only visitor, and she gave herself away. Before you charge her, make sure nothing in the room is left unlooked at. Then the door, top right.',
          'Tek ziyaretçi o ve kendini ele verdi. Suçlamadan önce odada bakmadığın bir yer kalmasın. Sonra sağ üstteki kapı.',
          'Die einzige Besucherin, und sie hat sich verraten. Bevor Sie Anklage erheben: Lassen Sie im Raum nichts ungesehen. Dann die Tür, oben rechts.',
        ),
      },
    ],
    finale: {
      intro: L(
        'Before the day shift arrives, the person you name sits across the guard’s desk. Four answers, two tries each — show them the room.',
        'Gündüz vardiyası gelmeden, adını verdiğin kişi bekçi masasının karşısına oturacak. Dört cevap, her birine iki hak — ona odayı göster.',
        'Bevor die Tagschicht kommt, sitzt Ihnen die Person, die Sie benennen, am Wachtisch gegenüber. Vier Antworten, je zwei Versuche – halten Sie ihr den Raum entgegen.',
      ),
      // a tutorial forgives a few wrong moves: the Clock star needs 15 % of the night left, not 25 %
      stars: { clockRemaining: 0.15 },
      rounds: [
        {
          id: 'r-fw-there', kind: 'opportunity',
          defence: L('I wasn’t even here tonight.', 'Bu gece burada bile değildim.', 'Ich war heute Nacht nicht einmal hier.'),
          prompt: L('Show that she was in the building.', 'Binada olduğunu göster.', 'Zeigen Sie, dass sie im Haus war.'),
          // W41-D (P1 #2): Nils saw her come and go, so his bag and pocket facts put her in the building as well as the log
          accept: ['d-fw-who', 'f-lund-0110', 'ev-logbook', 'f-bag-heavy', 'f-pocket-pat'], assist: ['d-fw-who'], refutes: ['s-ada-home'],
          win: L('(Her eyes go to the guard’s desk.) … Fine. I was here.', '(Gözü bekçi masasına kayar.) … Peki. Buradaydım.', '(Ihr Blick geht zum Wachtisch.) … Schön. Ich war hier.'),
          lose: L('A tired old man at a desk at one in the morning. He sees what he wants to see.', 'Gecenin birinde masasında yorgun bir ihtiyar. Ne görmek isterse onu görür.', 'Ein müder alter Mann um ein Uhr nachts am Tisch. Er sieht, was er sehen will.'),
        },
        {
          id: 'r-fw-glasses', kind: 'lie',
          defence: L('I came back for my glasses. That’s all.', 'Gözlüğüm için döndüm. Hepsi bu.', 'Ich bin wegen meiner Brille zurückgekommen. Sonst nichts.'),
          prompt: L('Show that she did not come for her glasses.', 'Gözlüğü için gelmediğini göster.', 'Zeigen Sie, dass sie nicht wegen der Brille kam.'),
          accept: ['f-glasses-left', 'ev-glasses'], refutes: ['s-ada-glasses'],
          win: L('(Her hand goes to her empty pocket.) … I never even went to the bench.', '(Eli boş cebine gider.) … Tezgâha uğramadım bile.', '(Ihre Hand geht zur leeren Manteltasche.) … Ich war nicht einmal an der Werkbank.'),
          lose: L('I found them and I left. Simple.', 'Buldum ve çıktım. Bu kadar basit.', 'Ich habe sie gefunden und bin gegangen. Ganz einfach.'),
        },
        {
          id: 'r-fw-key', kind: 'means',
          defence: L('I can’t open that case. Nils has the keys.', 'O vitrini açamam. Anahtarlar Nils’te.', 'Diese Vitrine kann ich gar nicht öffnen. Nils hat die Schlüssel.'),
          prompt: L('Show that she had a key to the case.', 'Vitrinin anahtarının onda olduğunu göster.', 'Zeigen Sie, dass sie einen Schlüssel zur Vitrine hatte.'),
          accept: ['f-key-register', 'ev-keyregister', 'f-polish'], refutes: ['s-ada-nokey'],
          win: L('“Cleaning.” Yes. I signed for it.', '“Temizlik.” Evet. İmzayı ben attım.', '„Reinigung.“ Ja. Ich habe dafür unterschrieben.'),
          lose: L('You can’t show me a key.', 'Bana bir anahtar gösteremezsiniz.', 'Einen Schlüssel können Sie mir nicht zeigen.'),
        },
        {
          id: 'r-fw-why', kind: 'motive',
          defence: L('Why would I steal from my own museum?', 'Kendi müzemden neden çalayım?', 'Warum sollte ich mein eigenes Museum bestehlen?'),
          prompt: L('Show why she took it.', 'Neden aldığını göster.', 'Zeigen Sie, warum sie ihn genommen hat.'),
          accept: ['f-offer', 'ev-email'],
          win: L('Forty thousand. They cut my hours in October.', 'Kırk bin. Ekim’de çalışma saatlerimi kestiler.', 'Vierzigtausend. Im Oktober haben sie mir die Stunden gekürzt.'),
          lose: L('You have no reason. Neither did I.', 'Bir sebebiniz yok. Benim de yoktu.', 'Sie haben keinen Grund. Ich hatte auch keinen.'),
        },
      ],
      confession: {
        line: L(
          'He said nobody would ever ask. … It’s in my car, under a blanket. It’s not even scratched. I was careful. I’m always careful.',
          'Kimse sormaz dedi. … Arabamda, bir battaniyenin altında. Çizik bile yok. Dikkat ettim. Hep dikkat ederim.',
          'Er sagte, niemand würde je fragen. … Die Uhr liegt in meinem Auto, unter einer Decke. Nicht ein Kratzer. Ich war vorsichtig. Ich bin immer vorsichtig.',
        ),
      },
      innocents: {
        nils: {
          defence: L('I wrote her in myself. Why would I write down the person who robbed me?', 'Onun girişini ben yazdım. Beni soyan kişiyi neden deftere yazayım?', 'Ich habe sie selbst eingetragen. Warum sollte ich den Menschen aufschreiben, der mich bestohlen hat?'),
          collapse: L(
            'The only line that names a visitor is in Nils’s own hand. The prosecutor sends you back to the gallery, and Ada Lund drives home.',
            'Bir ziyaretçinin adını veren tek satır Nils’in kendi el yazısıyla. Savcı seni salona geri gönderiyor; Ada Lund ise arabasıyla evine gidiyor.',
            'Die einzige Zeile, die einen Besuch beim Namen nennt, steht in Nils’ eigener Handschrift. Die Staatsanwaltschaft schickt Sie zurück in den Saal, und Ada Lund fährt nach Hause.',
          ),
        },
      },
    },
    // a first-timer: looks at the key cabinet before the log, talks to Ada first and shows her the wrong thing once
    newcomerPath: {
      firstWinBy: 220,
      firstWinRealMinutes: 10,
      minConfirmedDay1: 1,
      steps: [
        { do: 'inspect', zone: 'z-fw-case' },
        { do: 'detail', zone: 'z-fw-case', detail: 'd-fw-lock' },
        { do: 'inspect', zone: 'z-fw-keys' },
        { do: 'inspect', zone: 'z-fw-desk' },
        { do: 'collect', evidence: 'ev-logbook', fact: 'f-lund-0110' },
        { do: 'interview', suspect: 'ada' },
        { do: 'topic', suspect: 'ada', topic: 't-night' },
        { do: 'wrongPresent', suspect: 'ada', claim: 'c-ada-home', item: 'f-case-key' },
        { do: 'present', suspect: 'ada', claim: 'c-ada-home', item: 'f-lund-0110' },
        { do: 'leave', suspect: 'ada' },
        { do: 'interview', suspect: 'nils' },
        { do: 'topic', suspect: 'nils', topic: 't-night' },
        { do: 'press', suspect: 'nils', claim: 'c-nils-visitor' },
        { do: 'leave', suspect: 'nils' },
        { do: 'deduce', deduction: 'd-fw-who', fills: { who: 'ada', time: '01:10', proof: 'f-bag-heavy' } },
      ],
    },
    idealPath: [
      { do: 'inspect', zone: 'z-fw-case' },
      { do: 'detail', zone: 'z-fw-case', detail: 'd-fw-lock' },
      { do: 'inspect', zone: 'z-fw-desk' },
      { do: 'collect', evidence: 'ev-logbook', fact: 'f-lund-0110' },
      { do: 'interview', suspect: 'nils' },
      { do: 'topic', suspect: 'nils', topic: 't-night' },
      { do: 'press', suspect: 'nils', claim: 'c-nils-visitor' },
      { do: 'leave', suspect: 'nils' },
      { do: 'interview', suspect: 'ada' },
      { do: 'topic', suspect: 'ada', topic: 't-night' },
      { do: 'present', suspect: 'ada', claim: 'c-ada-home', item: 'f-lund-0110' },
      { do: 'leave', suspect: 'ada' },
      { do: 'deduce', deduction: 'd-fw-who', fills: { who: 'ada', time: '01:10', proof: 'f-bag-heavy' } },
      { do: 'inspect', zone: 'z-fw-bench' },
      { do: 'detail', zone: 'z-fw-bench', detail: 'd-fw-glasses' },
      { do: 'collect', evidence: 'ev-email', fact: 'f-offer' },
      { do: 'inspect', zone: 'z-fw-keys' },
      { do: 'collect', evidence: 'ev-keyregister', fact: 'f-key-register' },
      { do: 'finale', accused: 'ada', answers: ['d-fw-who', 'f-glasses-left', 'f-key-register', 'f-offer'] },
    ],
  },
};
