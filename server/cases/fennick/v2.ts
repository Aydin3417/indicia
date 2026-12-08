// SERVER-ONLY. Ash and Glaze — v2 game layer: clock, availability, finale, night events and forks, the newcomer's
// first day and the scripted ideal run.
import type { CaseV2 } from '../../engine/types.ts';
import { L } from '../text.ts';
import { facts } from './facts.ts';
import { scenes } from './scenes.ts';
import { deductions } from './deductions.ts';

export const fennickV2Layer: CaseV2 = {
  clock: {
    // Saturday, Sunday, Monday — the salvage crew comes on Monday morning
    days: 3,
    // W38-F: 460 (09:00-16:40, was 420) puts the ideal path at 59 % of the budget, inside the intermediate band (≤ 60 %)
    minutesPerDay: 460,
    dayStart: '09:00',
    labSlots: 2,
    // raising a topic is a question too (as in Kessler): keeps "doing everything" above the budget
    costs: { openTopic: 5 },
    startLocationId: null,
    availability: {
      selma: [
        { day: 1, to: 330, note: L('At the yard until 14:30, helping the fire crew carry out what is left', '14:30’a kadar avluda; itfaiyeyle birlikte enkazı taşıyor', 'Bis 14:30 im Hof, hilft der Feuerwehr, die Reste hinauszutragen') },
        { day: 2, from: 120, note: L('Sunday morning at the prize office, begging for an extension; free from 11:00', 'Pazar sabahı ödül ofisinde süre uzatımı için yalvarıyor; 11:00’den sonra müsait', 'Sonntagvormittag im Büro des Preises, bettelt um Aufschub; ab 11:00 frei') },
        { day: 3 },
      ],
      bram: [
        { day: 1, from: 180, note: L('With his mother until noon', 'Öğlene kadar annesinin yanında', 'Bis Mittag bei seiner Mutter') },
        { day: 2 },
        { day: 3 },
      ],
      oskar: [
        { day: 1, from: 120, note: L('With the insurer’s adjuster until 11:00', '11:00’e kadar sigortacının eksperiyle', 'Bis 11:00 beim Gutachter der Versicherung') },
        { day: 2, to: 240, note: L('Until 13:00; Sunday lunch with his solicitor', '13:00’e kadar; pazar öğle yemeği avukatıyla', 'Bis 13:00; Sonntagsessen mit seinem Anwalt') },
        { day: 3, to: 120, note: L('Until 11:00; then at the insurer’s', '11:00’e kadar; sonra sigorta şirketinde', 'Bis 11:00; danach bei der Versicherung') },
      ],
    },
  },

  facts,
  scenes,
  deductions,

  finale: {
    intro: L(
      'The prosecutor gives you one hour with the accused and a solicitor. Five defences, two tries each. A confirmed deduction speaks louder than a single fact.',
      'Savcı sana sanık ve avukatıyla bir saat veriyor. Beş savunma, her birine iki hak. Doğrulanmış bir çıkarım tek bir bulgudan daha ağır basar.',
      'Die Staatsanwaltschaft gibt Ihnen eine Stunde mit dem Beschuldigten und seinem Anwalt. Fünf Verteidigungslinien, je zwei Versuche. Eine bestätigte Schlussfolgerung wiegt schwerer als ein einzelner Befund.',
    ),
    rounds: [
      {
        id: 'r-fy-opportunity', kind: 'opportunity',
        defence: L('I took a taxi from the club at half past one and was in bed by two. I was nowhere near that yard.', 'Bir buçukta kulüpten taksiye bindim, ikide yataktaydım. O avlunun yakınından bile geçmedim.', 'Ich habe um halb zwei am Club ein Taxi genommen und lag um zwei im Bett. Ich war nicht einmal in der Nähe dieses Hofs.'),
        prompt: L('Show that he was at Fennick Yard when the gate opened at 01:36.', 'Kapı 01:36’da açıldığında Fennick Avlusu’nda olduğunu göster.', 'Zeigen Sie, dass er in Fennick Yard war, als das Tor um 01:36 aufging.'),
        accept: ['d-timeline', 'd-walk', 'd-shoes', 'f-teo-foot', 'f-walker-0131', 'f-no-taxi', 'f-oskar-knew', 'f-oskar-passed', 'f-oskar-inside', 'f-ash-sole', 'f-walker-0149', 'ev-ashes', 'f-coat-figure'],
        assist: ['d-timeline', 'd-walk', 'd-shoes'], refutes: ['s-oskar-taxi'],
        win: L('(He smooths his tie. Then again.) … I may have walked. The air was good.', '(Kravatını düzeltir. Bir daha.) … Yürümüş olabilirim. Hava güzeldi.', '(Er streicht seine Krawatte glatt. Noch einmal.) … Vielleicht bin ich gelaufen. Die Luft war gut.'),
        lose: L('Hallstedt is full of men in coats at that hour, Detective. You can’t put me in that lane.', 'O saatte Hallstedt paltolu adamlarla dolu, Komiser. Beni o sokağa koyamazsınız.', 'Um diese Zeit ist Hallstedt voller Männer in Mänteln. Mich in diese Gasse stellen können Sie nicht.'),
      },
      {
        id: 'r-fy-lie', kind: 'lie',
        defence: L('I haven’t set foot in Agnes’s studio for months. It’s her kingdom.', 'Aylardır Agnes’in atölyesine adım atmadım. Orası onun krallığı.', 'Ich habe Agnes’ Werkstatt seit Monaten nicht betreten. Es ist ihr Königreich.'),
        prompt: L('Show that he was inside Unit 4 the day before the fire.', 'Yangından bir gün önce 4 numaranın içinde olduğunu göster.', 'Zeigen Sie, dass er am Tag vor dem Feuer in Nr. 4 war.'),
        accept: ['f-inspection', 'ev-notice', 'f-selma-ladder', 'f-prints-oskar', 'd-alarm', 'f-oskar-battery'],
        assist: ['d-alarm'], refutes: ['s-oskar-notinside'],
        win: L('Friday. The inspection. Yes. A landlord inspects, Detective; it’s in every lease.', 'Cuma. Denetim. Evet. Ev sahibi denetler, Komiser; her kira sözleşmesinde yazar.', 'Freitag. Die Begehung. Ja. Ein Vermieter sieht nach dem Rechten; das steht in jedem Mietvertrag.'),
        lose: L('I own the building, Detective. I go where I like in it.', 'Bina benim, Komiser. İçinde istediğim yere girerim.', 'Das Gebäude gehört mir. Ich gehe darin, wohin ich will.'),
      },
      {
        id: 'r-fy-motive', kind: 'motive',
        defence: L('Why would I burn my own yard? That studio is the heart of the place.', 'Kendi avlumu neden yakayım? O atölye buranın kalbi.', 'Warum sollte ich meinen eigenen Hof anzünden? Diese Werkstatt ist das Herz des Ganzen.'),
        prompt: L('Show why he needed Unit 4 empty.', '4 numaranın boşalmasına neden ihtiyacı olduğunu göster.', 'Zeigen Sie, warum er Nr. 4 leer brauchte.'),
        accept: ['d-motive', 'f-norrhavn', 'f-clause14', 'f-margin', 'f-bridging', 'f-nyberg-monday', 'ev-lease'],
        assist: ['d-motive'], refutes: ['s-oskar-nodeal'],
        win: L('(The solicitor puts a hand on his sleeve. He shakes it off.) Thirty-first of December. Everything fell due on the thirty-first.', '(Avukat elini onun koluna koyar; Dahl silkeleyip atar.) Otuz bir Aralık. Her şeyin vadesi otuz bir Aralık’tı.', '(Der Anwalt legt ihm eine Hand auf den Ärmel. Er schüttelt sie ab.) Einunddreißigster Dezember. Alles war am Einunddreißigsten fällig.'),
        lose: L('Landlords sell buildings every day. That is not arson.', 'Ev sahipleri her gün bina satar. Bu kundaklama değil.', 'Vermieter verkaufen jeden Tag Häuser. Das ist keine Brandstiftung.'),
      },
      {
        id: 'r-fy-means', kind: 'means',
        defence: L('Lamp oil? That shed is open to every tenant. Anyone could have taken a bottle.', 'Gaz yağı mı? O kulübe bütün kiracılara açık. Bir şişeyi herkes alabilirdi.', 'Lampenöl? Der Schuppen steht jedem Mieter offen. Jeder hätte eine Flasche nehmen können.'),
        prompt: L('Show where the fire came from and who could reach it.', 'Yangının neyle çıktığını ve ona kimin ulaşabildiğini göster.', 'Zeigen Sie, womit das Feuer gelegt wurde und wer da herankam.'),
        accept: ['d-oil', 'd-alarm', 'f-shed-landlord', 'f-oskar-shedkey', 'f-battery-found', 'f-coat-oil', 'ev-battery', 'f-oskar-battery'],
        assist: ['d-oil', 'd-alarm'], refutes: ['s-oskar-shed'],
        win: L('(He looks at the keys on his belt as if they belonged to someone else.) My yard. My keys.', '(Kemerindeki anahtarlara başkasınınmış gibi bakar.) Benim avlum. Benim anahtarlarım.', '(Er sieht auf die Schlüssel an seinem Gürtel, als gehörten sie einem anderen.) Mein Hof. Meine Schlüssel.'),
        lose: L('Lamp oil is sold in every hardware shop in Hallstedt, Detective.', 'Gaz yağı Hallstedt’teki her nalburda satılır, Komiser.', 'Lampenöl gibt es in jedem Eisenwarenladen in Hallstedt.'),
      },
      {
        id: 'r-fy-staging', kind: 'staging',
        defence: L('That old heater should have gone to the tip years ago. Every tenant in the yard told her so.', 'O eski ısıtıcı yıllar önce hurdaya gitmeliydi. Avludaki bütün kiracılar ona söyledi.', 'Der alte Radiator hätte schon vor Jahren auf den Müll gehört. Jeder Mieter im Hof hat ihr das gesagt.'),
        prompt: L('Show that the heater was a stage prop.', 'Isıtıcının bir sahne aksesuarı olduğunu göster.', 'Zeigen Sie, dass der Radiator eine Requisite war.'),
        // wave 10: two pieces — the conclusion and a fact that shows it
        accept: ['d-staged'],
        pair: {
          accept: ['f-socket-off', 'f-heater-cold', 'f-heater-corner', 'f-warning-letter'],
          half: L('(The solicitor leans in.) A theory, Detective. Show my client one thing in that room that bears it out.', '(Avukat öne eğilir.) Bir teori, Komiser. Müvekkilime o odada bunu doğrulayan tek bir şey gösterin.', '(Der Anwalt beugt sich vor.) Eine Theorie. Zeigen Sie meinem Mandanten eine einzige Sache in diesem Raum, die sie stützt.'),
        },
        assist: ['d-staged'], refutes: ['s-oskar-heater'],
        win: L('… It never ran? (For the first time he looks old.) I turned the dial all the way up.', '… Hiç çalışmadı mı? (İlk kez yaşlı görünür.) Düğmeyi sonuna kadar çevirmiştim.', '… Der lief nie? (Zum ersten Mal sieht er alt aus.) Ich hatte den Regler ganz aufgedreht.'),
        lose: L('Heaters fail. Ask the fire service.', 'Isıtıcılar arızalanır. İtfaiyeye sorun.', 'Radiatoren gehen kaputt. Fragen Sie die Feuerwehr.'),
      },
    ],
    // wave 10: the accused's counter-move — the solicitor's taxi receipt, after the walk home is proven
    counter: {
      afterRound: 'r-fy-opportunity',
      defence: L('(The solicitor slides a slip across the table.) My client kept his receipt. A man does not walk home with a taxi receipt in his pocket.', '(Avukat masanın üstünden bir fiş kaydırır.) Müvekkilim fişini saklamış. Cebinde taksi fişi olan bir adam eve yürümez.', '(Der Anwalt schiebt einen Beleg über den Tisch.) Mein Mandant hat seine Quittung aufbewahrt. Wer zu Fuß nach Hause geht, hat keine Taxiquittung in der Tasche.'),
      exhibit: L('A taxi receipt: Ostkai Taxi, 01:30, Harbour Club → Strandvej, 14.50, no driver number.', 'Bir taksi fişi: Ostkai Taksi, 01:30, Harbour Club → Strandvej, 14,50, sürücü numarası yok.', 'Eine Taxiquittung: Ostkai Taxi, 01:30, Harbour Club → Strandvej, 14,50, keine Fahrernummer.'),
      accept: ['f-no-taxi', 'ev-taxibook', 'f-teo-foot', 'ev-teo'],
      win: L('(Dahl does not look at the slip again.) … A souvenir. From another night.', '(Dahl fişe bir daha bakmaz.) … Bir hatıra. Başka bir geceden.', '(Dahl sieht den Beleg nicht mehr an.) … Ein Andenken. Von einer anderen Nacht.'),
      lose: L('(The solicitor smiles.) Then we agree my client was in a taxi at half past one.', '(Avukat gülümser.) O hâlde müvekkilimin bir buçukta takside olduğu konusunda anlaştık.', '(Der Anwalt lächelt.) Dann sind wir uns einig, dass mein Mandant um halb zwei in einem Taxi saß.'),
    },
    confession: {
      line: L(
        'Twenty-two years I kept that yard standing, and she wanted nine more. The kiln was still ticking, the girl’s form lay on the bench — good, I thought, they’ll blame the kiln. I never felt the bottle leak. I only meant the racks. I never once thought about what was standing on them. … Forty pieces. She’ll make forty more. She always does.',
        'Yirmi iki yıl o avluyu ayakta tuttum; o ise dokuz yıl daha istiyordu. Fırın hâlâ tıkırdıyordu, kızın formu tezgâhın üstündeydi — iyi, dedim, suçu fırına atarlar. Şişenin sızdırdığını hiç fark etmedim. Sadece raflar yansın istemiştim. Üstlerinde ne durduğunu bir kez bile düşünmedim. … Kırk parça. Kırk tane daha yapar. Hep yapar.',
        'Zweiundzwanzig Jahre habe ich diesen Hof am Leben gehalten, und sie wollte noch neun. Der Ofen tickte noch, das Formular des Mädchens lag auf dem Tisch – gut, dachte ich, dann war es der Ofen. Dass die Flasche leckte, habe ich nie gemerkt. Ich wollte nur die Regale. An das, was darauf stand, habe ich kein einziges Mal gedacht. … Vierzig Stücke. Sie macht vierzig neue. Das tut sie immer.',
      ),
      statementId: 's-oskar-confession',
    },
    innocents: {
      bram: {
        defence: L('I left at ten to midnight with a crate of Mum’s rejects. Check the camera — and ring Kranz.', 'Gece yarısına on kala annemin ıskartalarıyla dolu bir kasayla çıktım. Kameraya bakın — Kranz’ı da arayın.', 'Ich bin um zehn vor zwölf mit einer Kiste von Mamas Ausschuss weg. Sehen Sie auf die Kamera – und rufen Sie Kranz an.'),
        collapse: L(
          'The Ostkai camera has Bram’s van leaving at 23:53 and never coming back, and Kranz’s door camera has him at the back table until two. The charge falls apart; whoever walked through the gate at 01:36 is still out there.',
          'Ostkai kamerası Bram’ın minibüsünü 23:53’te çıkarken gösteriyor ve minibüs bir daha dönmüyor; Kranz’ın kapı kamerası da onu saat ikiye kadar arka masada gösteriyor. Suçlama dağılıyor; 01:36’da o kapıdan giren hâlâ dışarıda.',
          'Die Kamera am Ostkai zeigt Brams Transporter um 23:53 hinausfahren, und er kommt nie zurück; Kranz’ Türkamera zeigt ihn bis zwei am hinteren Tisch. Die Anklage fällt in sich zusammen; wer um 01:36 durch das Tor ging, ist noch da draußen.',
        ),
      },
      selma: {
        defence: L('I fired my pots and walked home at twenty to one. The kiln did nothing wrong, and neither did I.', 'Parçalarımı pişirdim, bire yirmi kala yürüyerek eve gittim. Fırın bir yanlış yapmadı, ben de yapmadım.', 'Ich habe meine Stücke gebrannt und bin um zwanzig vor eins nach Hause gegangen. Der Ofen hat nichts falsch gemacht, und ich auch nicht.'),
        collapse: L(
          'Selma pushed her bicycle past the Ostkai junction at 00:44; the kiln’s programme ended cleanly at 00:55, and the fire began under the racks an hour later. The prosecutor withdraws the charge before her lawyer has finished reading it.',
          'Selma bisikletini iterek 00:44’te Ostkai kavşağından geçti; fırının programı 00:55’te sorunsuz bitti, yangın ise bir saat sonra rafların altında başladı. Savcı, avukatı okumayı bitirmeden suçlamayı geri çekiyor.',
          'Selma schob ihr Fahrrad um 00:44 an der Kreuzung Ostkai vorbei; das Ofenprogramm endete um 00:55 sauber, und das Feuer begann eine Stunde später unter den Regalen. Die Staatsanwaltschaft zieht die Anklage zurück, bevor ihre Anwältin sie zu Ende gelesen hat.',
        ),
      },
    },
    // 10 of the 12 questions: the airtight case may skip two (side questions, or an innocent's)
    // wave 13: the desk and the files are Monday's work now (the warrant is signed overnight), so the Clock star moves
    // from day 3 10:45 to 11:10 (23 % left instead of 25 %); with 25 % a three-player team running the ideal path missed
    // it by 7 minutes on Dahl's last interview
    stars: { proofDeductions: 0.8, clockRemaining: 0.23 },
  },

  // shared investigations: the club’s cloakroom attendant and the house search show their books to one investigator;
  // what they find stays in that investigator’s notes until read out
  coop: { private: { locations: ['loc-club', 'loc-house'] } },

  // The first story event whose requirement is met fires; forks (with `choice`) are a separate channel.
  nightEvents: [
    {
      // the fork after day 1: talk to the doorman tonight, or let the airport police take a written statement
      id: 'n1-teo', afterDay: 1, requires: { deductions: ['d-origin'] },
      title: L('The doorman’s early flight', 'Kapı görevlisinin sabah uçuşu', 'Der frühe Flug des Portiers'),
      text: L(
        'At 22:40 the Harbour Club’s manager rings back: the doorman who kept last night’s taxi book, Teo Varela, flies home to Lisbon at ten past six and will be gone a week. He lives above a shop on Kanalgade and goes to bed early.',
        'Saat 22:40’ta Harbour Club’ın müdürü geri arıyor: dün geceki taksi defterini tutan kapı görevlisi Teo Varela sabah altıyı on geçe Lizbon’a, memleketine uçuyor ve bir hafta yok. Kanalgade’de bir dükkânın üstünde oturuyor, erken yatıyor.',
        'Um 22:40 Uhr ruft der Geschäftsführer des Harbour Club zurück: Teo Varela, der Portier, der gestern Nacht das Taxibuch führte, fliegt um zehn nach sechs nach Hause, nach Lissabon, und ist eine Woche weg. Er wohnt über einem Laden in der Kanalgade und geht früh schlafen.',
      ),
      choice: {
        prompt: L('Who talks to the doorman?', 'Kapı görevlisiyle kim konuşsun?', 'Wer spricht mit dem Portier?'),
        options: [
          {
            id: 'fk-teo-written', label: L('Let the airport police take it', 'Havalimanı polisi alsın', 'Flughafenpolizei übernimmt'),
            text: L(
              'You sleep. The airport police take a written statement at the gate; the transcript ties up one of your lab lines until about one in the afternoon.',
              'Uyursun. Havalimanı polisi kapıda yazılı ifadesini alır; tutanak öğleden sonra bire kadar laboratuvar hatlarından birini meşgul eder.',
              'Sie schlafen. Die Flughafenpolizei nimmt am Gate eine schriftliche Aussage auf; das Protokoll belegt eine Ihrer Laborlinien bis etwa ein Uhr nachmittags.',
            ),
            lab: 'a-teo',
          },
          {
            id: 'fk-teo-tonight', label: L('Knock on his door tonight', 'Bu gece kapısını çal', 'Heute Nacht klingeln'), minutes: 60,
            // the option is read before choosing: it says what the night costs, not what the doorman says
            text: L(
              'You climb the stairs on Kanalgade at eleven and sit in his kitchen while he packs. You get home late and start the day an hour behind.',
              'Saat on birde Kanalgade’deki merdivenleri çıkarsın; o bavulunu toplarken mutfağında oturursun. Eve geç dönersin ve güne bir saat geriden başlarsın.',
              'Sie steigen um elf in der Kanalgade die Treppe hinauf und sitzen in seiner Küche, während er packt. Sie kommen spät nach Hause und beginnen den Tag eine Stunde im Rückstand.',
            ),
            grants: { evidence: ['ev-teo'], facts: ['f-teo-foot'] },
          },
        ],
      },
    },
    {
      // the son already admitted the crate: the dealer comes forward on his own
      id: 'n1-kranz', afterDay: 1, requires: { statements: ['s-bram-seconds'] },
      title: L('A dealer at the front desk', 'Ön bankoda bir antikacı', 'Ein Händler am Empfang'),
      text: L(
        'At 20:15 Emil Kranz walks into the station with a carrier bag: a crate of Vos seconds, a receipt for eleven hundred euros and a memory stick from his door camera. “Bram says you’ll want this. I want it on record that I paid him.”',
        'Saat 20:15’te Emil Kranz elinde bir naylon torbayla emniyete giriyor: bir kasa Vos ıskartası, bin yüz avroluk bir makbuz ve kapı kamerasının kayıtlarını taşıyan bir bellek. “Bram bunu isteyeceğinizi söyledi. Ona para ödediğim tutanağa geçsin.”',
        'Um 20:15 Uhr kommt Emil Kranz mit einer Plastiktüte auf die Wache: eine Kiste Vos-Ausschuss, eine Quittung über elfhundert Euro und ein USB-Stick mit den Aufnahmen seiner Türkamera. „Bram sagt, Sie wollen das haben. Ich will zu Protokoll geben, dass ich ihn bezahlt habe.“',
      ),
      grants: { evidence: ['ev-kranz'] },
    },
    {
      id: 'n1-solicitor', afterDay: 1, requires: { statements: ['s-oskar-taxi'] },
      title: L('A solicitor rings', 'Bir avukat arıyor', 'Ein Anwalt ruft an'),
      text: L(
        'At 21:00 Dahl’s solicitor rings the desk, pleasant and unhurried: his client will gladly help again tomorrow, but only until one o’clock — Sunday lunch is a family matter. Before he rings off he spells his client’s name for you. Twice.',
        'Saat 21:00’de Dahl’ın avukatı emniyeti arıyor; kibar ve acelesiz: müvekkili yarın da memnuniyetle yardımcı olur, ama yalnızca saat bire kadar — pazar yemeği aile meselesiymiş. Kapatmadan önce müvekkilinin adını sana harf harf söylüyor. İki kez.',
        'Um 21:00 Uhr ruft Dahls Anwalt auf der Wache an, freundlich und ohne Eile: Sein Mandant helfe morgen gern wieder, aber nur bis ein Uhr – das Sonntagsessen sei Familiensache. Bevor er auflegt, buchstabiert er Ihnen den Namen seines Mandanten. Zweimal.',
      ),
    },
    {
      id: 'n-day1', afterDay: 1,
      title: L('Night desk', 'Gece nöbeti', 'Nachtdienst'),
      text: L(
        'The duty sergeant leaves a note: Agnes Vos rang twice to ask whether the pieces on the seconds shelf survived. Underneath, in another hand: “Holm says the room stays sealed until Monday.”',
        'Nöbetçi amir bir not bırakmış: Agnes Vos iki kez arayıp ıskarta rafındaki parçaların kurtulup kurtulmadığını sormuş. Altında başka bir el yazısıyla: “Holm, oda pazartesiye kadar mühürlü kalacak diyor.”',
        'Der Wachhabende hat eine Notiz hinterlassen: Agnes Vos hat zweimal angerufen und gefragt, ob die Stücke im Ausschussregal überstanden haben. Darunter, in anderer Schrift: „Holm sagt, der Raum bleibt bis Montag versiegelt.“',
      ),
    },
    {
      // the fork after day 2: the insurer's adjuster wants the heater for his own lab before the room is cleared
      id: 'n2-salvage', afterDay: 2, requires: { deductions: ['d-staged'] },
      title: L('The adjuster wants the heater', 'Eksper ısıtıcıyı istiyor', 'Der Gutachter will den Radiator'),
      text: L(
        'At 21:10 the insurer’s adjuster rings: before the salvage crew clears Unit 4 at four tomorrow — “as the landlord requested” — he wants the heater for the insurer’s own lab. Holm can keep it back for yours, or open it at seven at the yard with you and the adjuster watching.',
        'Saat 21:10’da sigortacının eksperi arıyor: enkaz ekibi yarın saat dörtte 4 numarayı — “ev sahibinin talebi üzerine” — boşaltmadan önce ısıtıcıyı sigortanın kendi laboratuvarına götürmek istiyor. Holm onu senin laboratuvarın için alıkoyabilir ya da sabah yedide avluda, sen ve eksper başındayken açabilir.',
        'Um 21:10 Uhr ruft der Gutachter der Versicherung an: Bevor der Räumtrupp morgen um vier Nr. 4 ausräumt – „auf Wunsch des Vermieters“ –, will er den Radiator für das eigene Labor der Versicherung. Holm kann ihn für Ihr Labor zurückhalten oder ihn um sieben im Hof öffnen, vor Ihren Augen und denen des Gutachters.',
      ),
      choice: {
        prompt: L('Who opens the heater?', 'Isıtıcıyı kim açsın?', 'Wer öffnet den Radiator?'),
        options: [
          {
            id: 'fk-seal', label: L('Holm keeps it for your lab', 'Holm senin laboratuvarına ayırsın', 'Holm hält ihn zurück'),
            text: L('You sleep. The heater goes to your lab in the morning; one of your lines is busy until about noon.', 'Uyursun. Isıtıcı sabah laboratuvarına gider; hatlarından biri öğlene kadar meşgul.', 'Sie schlafen. Der Radiator geht morgens in Ihr Labor; eine Ihrer Linien ist bis gegen Mittag belegt.'),
            lab: 'a-heater',
          },
          {
            id: 'fk-salvage', label: L('Be at the yard at seven', 'Yedide avluda ol', 'Um sieben im Hof sein'), minutes: 60,
            text: L(
              'You stand in the cold with the adjuster and the salvage foreman, his job sheet on a clipboard, while Holm opens the heater on a trestle. You start the last day an hour late.',
              'Eksper ve enkaz ustabaşısıyla, ustabaşının elinde iş emri, soğukta beklersin; Holm da ısıtıcıyı bir sehpanın üstünde açar. Son güne bir saat geç başlarsın.',
              'Sie stehen mit dem Gutachter und dem Vorarbeiter des Räumtrupps in der Kälte, sein Arbeitszettel auf dem Klemmbrett, während Holm den Radiator auf einem Bock öffnet. Sie beginnen den letzten Tag eine Stunde zu spät.',
            ),
            grants: { evidence: ['ev-salvage'], facts: ['f-heater-cold'] },
          },
        ],
      },
    },
    {
      id: 'n2-nyberg', afterDay: 2, requires: { deductions: ['d-motive'] },
      title: L('The developer rings', 'Müteahhit arıyor', 'Der Projektentwickler ruft an'),
      text: L(
        'At 22:00 Karl Nyberg of Norrhavn rings the desk to say the purchase is suspended “pending your inquiry”. He adds, unasked, that at Friday’s dinner Dahl told him Unit 4 “won’t be a problem by Monday”. He put it down to the brandy.',
        'Saat 22:00’de Norrhavn’dan Karl Nyberg emniyeti arayıp satın almanın “soruşturmanız sonuçlanana kadar” askıya alındığını söylüyor. Kimse sormadan da ekliyor: cuma akşamki yemekte Dahl ona 4 numaranın “pazartesiye sorun olmaktan çıkacağını” söylemiş. O da konyağın etkisiyle söyledi sanmış.',
        'Um 22:00 Uhr ruft Karl Nyberg von Norrhavn auf der Wache an: Der Kauf sei „bis zum Abschluss Ihrer Ermittlungen“ ausgesetzt. Ungefragt fügt er hinzu, Dahl habe ihm beim Essen am Freitag gesagt, Nr. 4 sei „bis Montag kein Problem mehr“. Er hatte es dem Weinbrand zugeschrieben.',
      ),
      grants: { facts: ['f-nyberg-monday'] },
    },
    {
      // wave 13: the usual Sunday night — the timeline is filed, the judge signs overnight, the papers are Monday's.
      // Points at Dahl's 11:00 (he is at the insurer's after that) without saying what the desk holds.
      id: 'n2-warrant', afterDay: 2, requires: { deductions: ['d-timeline'] },
      title: L('The prosecutor calls', 'Savcı arıyor', 'Die Staatsanwaltschaft ruft an'),
      grants: { evidence: ['ev-warrant'] },
      text: L(
        '“The judge has signed: his desk, his lease files, his house. Start there in the morning — he sees the insurer at eleven, and I’d rather he saw you first. The crew clears that room at four. Bring me a name before then, with the means, the motive and the night.”',
        '“Hâkim imzaladı: masası, kira dosyaları, evi. Sabah oradan başla — on birde sigortacıyla görüşecek, ondan önce seni görmesini isterim. Ekip saat dörtte o odayı boşaltıyor. O saate kadar bana bir isim getir; yöntemiyle, saikiyle ve o geceyle birlikte.”',
        '„Der Richter hat unterschrieben: sein Schreibtisch, seine Mietakten, sein Haus. Fangen Sie morgen früh dort an – um elf trifft er die Versicherung, und mir wäre lieber, er sieht vorher Sie. Der Trupp räumt den Raum um vier. Bringen Sie mir bis dahin einen Namen, mit Tatmittel, Motiv und der Nacht.“',
      ),
    },
    {
      id: 'n-day2', afterDay: 2,
      title: L('The prosecutor calls', 'Savcı arıyor', 'Die Staatsanwaltschaft ruft an'),
      text: L(
        '“The crew clears that room at four tomorrow and the insurer pays on Tuesday. Bring me a name before the crew gets there — with the means, the motive and the night.”',
        '“Ekip yarın saat dörtte o odayı boşaltıyor, sigorta da salı günü ödüyor. Ekip gelmeden bana bir isim getir — yöntemiyle, saikiyle ve o geceyle birlikte.”',
        '„Der Trupp räumt den Raum morgen um vier, und am Dienstag zahlt die Versicherung. Bringen Sie mir einen Namen, bevor der Trupp da ist – mit Tatmittel, Motiv und der Nacht.“',
      ),
    },
  ],

  // A sensible first-timer's day 1: reads the kiln before the wall, files the obvious-but-wrong place once, follows the
  // first confirmation to the gate and the gutter. Early win: "Where it began" at 10:40 (~6 real minutes).
  newcomerPath: {
    firstWinBy: 150,
    firstWinRealMinutes: 10,
    minConfirmedDay1: 2,
    steps: [
      { do: 'travel', to: 'loc-studio' },
      { do: 'inspect', zone: 'z-fy-racks' },
      { do: 'detail', zone: 'z-fy-racks', detail: 'd-fy-straw' },
      { do: 'inspect', zone: 'z-fy-kiln' },
      { do: 'detail', zone: 'z-fy-kiln', detail: 'd-fy-controller' },
      { do: 'wrongDeduce', deduction: 'd-origin', fills: { where: 'o-kiln', proof: 'f-kiln-0055' } },
      { do: 'detail', zone: 'z-fy-racks', detail: 'd-fy-vee' },
      { do: 'deduce', deduction: 'd-origin', fills: { where: 'o-racks', proof: 'f-v-pattern' } },
      { do: 'lab', analysis: 'a-ostkai' },
      { do: 'detail', zone: 'z-fy-kiln', detail: 'd-fy-load' },
      { do: 'inspect', zone: 'z-fy-heater' },
      { do: 'detail', zone: 'z-fy-heater', detail: 'd-fy-plug' },
      { do: 'inspect', zone: 'z-fy-alarm' },
      { do: 'detail', zone: 'z-fy-alarm', detail: 'd-fy-slot' },
      { do: 'inspect', zone: 'z-fy-backdoor' },
      { do: 'detail', zone: 'z-fy-backdoor', detail: 'd-fy-lock' },
      { do: 'inspect', zone: 'z-fy-trail' },
      { do: 'travel', to: 'loc-yard' },
      { do: 'inspect', zone: 'z-fy-gate' },
      { do: 'collect', evidence: 'ev-gatelog', fact: 'f-gate-2115' },
      { do: 'collect', evidence: 'ev-gatelog', fact: 'f-gate-0136' },
      { do: 'inspect', zone: 'z-fy-gutter' },
      { do: 'detail', zone: 'z-fy-gutter', detail: 'd-fy-cap' },
      { do: 'wrongDeduce', deduction: 'd-oil', fills: { what: 'o-petrol', trail: 'f-uv-trail', bottle: 'f-cap' } },
      { do: 'deduce', deduction: 'd-oil', fills: { what: 'o-lampoil', trail: 'f-uv-trail', bottle: 'f-cap' } },
      { do: 'inspect', zone: 'z-fy-shed' },
      { do: 'detail', zone: 'z-fy-shed', detail: 'd-fy-oilshelf' },
      { do: 'interview', suspect: 'selma' },
      { do: 'topic', suspect: 'selma', topic: 't-night' },
      { do: 'wrongPresent', suspect: 'selma', claim: 'c-selma-home', item: 'f-gate-2115' },
      { do: 'present', suspect: 'selma', claim: 'c-selma-home', item: 'f-sa-pots' },
      { do: 'leave', suspect: 'selma' },
      { do: 'endDay' },
    ],
  },

  // A scripted perfect run (all three stars). The validator replays it under the real rules.
  idealPath: [
    // ── day 1 (Saturday): the room, the gate, the two who lied for small reasons
    { do: 'travel', to: 'loc-studio' },
    { do: 'inspect', zone: 'z-fy-racks' },
    { do: 'detail', zone: 'z-fy-racks', detail: 'd-fy-vee' },
    { do: 'deduce', deduction: 'd-origin', fills: { where: 'o-racks', proof: 'f-v-pattern' } },
    { do: 'lab', analysis: 'a-ostkai' },
    { do: 'inspect', zone: 'z-fy-heater' },
    { do: 'detail', zone: 'z-fy-heater', detail: 'd-fy-plug' },
    { do: 'detail', zone: 'z-fy-heater', detail: 'd-fy-socket' },
    { do: 'inspect', zone: 'z-fy-kiln' },
    { do: 'detail', zone: 'z-fy-kiln', detail: 'd-fy-controller' },
    { do: 'detail', zone: 'z-fy-kiln', detail: 'd-fy-load' },
    { do: 'inspect', zone: 'z-fy-trail' },
    { do: 'inspect', zone: 'z-fy-backdoor' },
    { do: 'collect', evidence: 'ev-notice', fact: 'f-inspection' },
    { do: 'inspect', zone: 'z-fy-shelves' },
    { do: 'detail', zone: 'z-fy-shelves', detail: 'd-fy-gap' },
    { do: 'travel', to: 'loc-yard' },
    { do: 'inspect', zone: 'z-fy-gate' },
    { do: 'collect', evidence: 'ev-gatelog', fact: 'f-gate-2115' },
    { do: 'collect', evidence: 'ev-gatelog', fact: 'f-gate-2318' },
    { do: 'collect', evidence: 'ev-gatelog', fact: 'f-gate-2351' },
    { do: 'collect', evidence: 'ev-gatelog', fact: 'f-gate-0040' },
    { do: 'collect', evidence: 'ev-gatelog', fact: 'f-gate-0136' },
    { do: 'inspect', zone: 'z-fy-gutter' },
    { do: 'detail', zone: 'z-fy-gutter', detail: 'd-fy-cap' },
    { do: 'deduce', deduction: 'd-oil', fills: { what: 'o-lampoil', trail: 'f-uv-trail', bottle: 'f-cap' } },
    { do: 'inspect', zone: 'z-fy-shed' },
    { do: 'detail', zone: 'z-fy-shed', detail: 'd-fy-battery' },
    { do: 'interview', suspect: 'selma' },
    { do: 'topic', suspect: 'selma', topic: 't-night' },
    { do: 'present', suspect: 'selma', claim: 'c-selma-home', item: 'f-sa-pots' },
    { do: 'present', suspect: 'selma', claim: 'c-selma-touched', item: 'f-heater-plugged' },
    { do: 'leave', suspect: 'selma' },
    { do: 'deduce', deduction: 'd-staged', fills: { time: '00:40', corner: 'f-heater-corner', socket: 'f-socket-off' } },
    { do: 'labCollect' },
    { do: 'collect', evidence: 'ev-ostkai', fact: 'f-van-in' },
    { do: 'collect', evidence: 'ev-ostkai', fact: 'f-bike-0044' },
    { do: 'collect', evidence: 'ev-ostkai', fact: 'f-walker-0131' },
    { do: 'deduce', deduction: 'd-selma', fills: { who: 'selma', time: '21:15', pots: 'f-sa-pots', gone: 'f-bike-0044' } },
    { do: 'interview', suspect: 'bram' },
    { do: 'topic', suspect: 'bram', topic: 't-evening' },
    { do: 'present', suspect: 'bram', claim: 'c-bram-home', item: 'f-van-in' },
    { do: 'present', suspect: 'bram', claim: 'c-bram-kiln', item: 'f-crate-gap' },
    { do: 'leave', suspect: 'bram' },
    { do: 'interview', suspect: 'oskar' },
    { do: 'topic', suspect: 'oskar', topic: 't-night' },
    { do: 'leave', suspect: 'oskar' },
    { do: 'endDay' },

    // ── day 2 (Sunday): the doorman last night, the recorder, the club, the landlord before lunch, the warrants
    // (the fork: the perfect player knocks on the doorman's door — it answers a side question and the opportunity round)
    { do: 'nightChoice', option: 'fk-teo-tonight' },
    { do: 'collect', evidence: 'ev-kranz', fact: 'f-kranz' },
    { do: 'deduce', deduction: 'd-bram', fills: { who: 'bram', time: '23:18', crate: 'f-crate-gap', where: 'f-kranz' } },
    { do: 'travel', to: 'loc-office' },
    { do: 'inspect', zone: 'z-ho-recorder' },
    { do: 'lab', analysis: 'a-dvr' },
    { do: 'travel', to: 'loc-club' },
    { do: 'inspect', zone: 'z-hc-cloak' },
    { do: 'collect', evidence: 'ev-cloakbook', fact: 'f-coat-0108' },
    { do: 'inspect', zone: 'z-hc-door' },
    { do: 'collect', evidence: 'ev-taxibook', fact: 'f-no-taxi' },
    { do: 'interview', suspect: 'oskar' },
    { do: 'present', suspect: 'oskar', claim: 'c-oskar-taxi', item: 'f-no-taxi' },
    { do: 'topic', suspect: 'oskar', topic: 't-unit4' },
    { do: 'present', suspect: 'oskar', claim: 'c-oskar-notinside', item: 'f-inspection' },
    { do: 'topic', suspect: 'oskar', topic: 't-codes' },
    { do: 'collect', evidence: 'ev-ruth', fact: 'f-codes-reset' },
    { do: 'present', suspect: 'oskar', claim: 'c-oskar-owncodes', item: 'f-codes-reset' },
    { do: 'leave', suspect: 'oskar' },
    { do: 'deduce', deduction: 'd-gate', fills: { time: '01:36', who: 'oskar', proof: 'f-codes-reset' } },
    { do: 'deduce', deduction: 'd-walk', fills: { how: 'o-foot', time: '01:10', proof: 'f-teo-foot', seen: '01:31' } },
    // the recorder's log is due at 13:50: walk back to the office meanwhile, where tomorrow's search starts
    { do: 'travel', to: 'loc-office' },
    { do: 'labCollect' },
    { do: 'collect', evidence: 'ev-dvrlog', fact: 'f-dvr-paused' },
    { do: 'deduce', deduction: 'd-timeline', order: ['k1', 'k2', 'k3', 'k4', 'k5', 'k6'], outlier: 'k7' },
    { do: 'deduce', deduction: 'd-recorder', fills: { log: 'f-dvr-paused', who: 'oskar', club: 'f-coat-0108' } },
    // wave 13: the timeline sends the application to the duty judge, who signs overnight (n2-warrant) — no lab line
    { do: 'endDay' },

    // ── day 3 (Monday): the heater is the lab's business; the warrant opens his desk and files; Dahl sees his own
    // paperwork before he leaves for the insurer at 11:00; then the prosecutor at 10:30 (Clock star: by 11:10)
    { do: 'nightChoice', option: 'fk-seal' },
    { do: 'inspect', zone: 'z-ho-desk' },
    { do: 'collect', evidence: 'ev-contract', fact: 'f-norrhavn' },
    { do: 'inspect', zone: 'z-ho-files' },
    { do: 'collect', evidence: 'ev-lease', fact: 'f-clause14' },
    { do: 'collect', evidence: 'ev-agnes', fact: 'f-oskar-offer' },
    { do: 'deduce', deduction: 'd-motive', fills: { who: 'oskar', deal: 'f-norrhavn', clause: 'f-clause14', offer: 'f-oskar-offer' } },
    { do: 'collect', evidence: 'ev-firereport', fact: 'f-alarm-silent' },
    { do: 'deduce', deduction: 'd-alarm', fills: { empty: 'f-alarm-silent', battery: 'f-battery-found', who: 'oskar', when: 'f-inspection' } },
    { do: 'interview', suspect: 'oskar' },
    { do: 'topic', suspect: 'oskar', topic: 't-deal' },
    { do: 'present', suspect: 'oskar', claim: 'c-oskar-notforsale', item: 'f-norrhavn' },
    { do: 'leave', suspect: 'oskar' },
    { do: 'finale', accused: 'oskar', answers: ['d-timeline', 'f-no-taxi', 'f-inspection', 'd-motive', 'd-oil', 'd-staged', 'f-socket-off'] },
  ],
};
