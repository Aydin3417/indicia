// SERVER-ONLY. Case 006 — "First Snow" / "İlk Kar": meta, briefing, truth, people.
// All people, places and companies are fictional. The body is never shown.
//
// The killer's plan, in his own head (VOICE_GUIDE §4.4): in December 2009 a fifteen-year-old, Elias Sørli, drowned off
// the Nordbad ladder during the club's night swim. Viggo Strand, twenty-seven, was on ladder duty and had been drinking
// in the sauna; the chairman, Tor Brenna, told the inquest he had been on the ladder himself and had stepped away. Viggo
// stopped drinking, became the sauna master, started a children's water-safety course in the boy's name. On Thursday
// 10 December Tor told him that at Sunday's memorial he would tell Elias's mother the truth, and that Viggo would stand
// next to him. At 23:09 Tor went down the ladder for his last swim; when he came back up to the gate, Viggo struck him
// with the boat hook and he fell back into the sea. Viggo wiped the hook, hung it back and took Tor's letter from the
// office. At 23:20 the first snow of the winter began. Any print on the pier would be the only one leaving a dead man's
// door, so he stayed: he fed the stove all night and in the morning said he had just come to light it. He never thought
// that nobody had come along the pier to light anything.
import type { CaseDefinition } from '../../engine/types.ts';
import { L } from '../text.ts';

export const NORDBAD_ID = 'nordbad-pier';

export const meta: CaseDefinition['meta'] = {
  title: L('First Snow', 'İlk Kar'),
  caseNumber: 'HCID 52-1211',
  category: L('Homicide', 'Cinayet'),
  difficulty: 'intermediate',
  durationMinutes: [30, 50],
  tagline: L(
    'For forty years he swam off the end of the pier every night. On the night of the first snow he drowned at the foot of his own ladder.',
    'Kırk yıl boyunca her gece iskelenin ucundan denize girdi. İlk karın yağdığı gece kendi merdiveninin dibinde boğuldu.',
  ),
  synopsis: L(
    'At twenty to seven on Friday a morning swimmer found Tor Brenna, founder of Hallstedt’s winter bathing club, in the sea at the foot of the bathhouse ladder. ' +
      'He was sixty-eight, there was aquavit on the rail and ice on the rungs. ' +
      'It snowed in the night for the first time this winter, and the snow remembers who walked where.',
    'Cuma sabahı yediye yirmi kala, erken yüzmeye gelen bir kadın Hallstedt’in kış yüzme kulübünün kurucusu Tor Brenna’yı sauna evinin merdiveninin dibinde, denizde buldu. ' +
      'Altmış sekiz yaşındaydı; korkulukta akvavit, basamaklarda buz vardı. ' +
      'Gece bu kışın ilk karı yağdı. Kar, kimin nereye yürüdüğünü unutmaz.',
  ),
  // the second free case (wave 20): after Kessler, before anything behind the paywall
  tier: 'free',
  contentStatus: 'final',
  crime: 'murder',
  setting: L(
    'Nordbad, the winter bathing club at the end of Hallstedt’s north pier: a wooden bathhouse on stilts with a sauna, a deck and a ladder into the sea; the pier gate and the harbour car park; the harbourmaster’s office.',
    'Nordbad, Hallstedt’in kuzey iskelesinin ucundaki kış yüzme kulübü: kazıklar üstünde ahşap bir sauna evi, güverte ve denize inen bir merdiven; iskele kapısı ve liman otoparkı; liman başkanlığının ofisi.',
  ),
};

export const briefing: CaseDefinition['briefing'] = {
  issuedBy: L('Hallstedt Criminal Investigation Department — Serious Crime Desk', 'Hallstedt Emniyet Müdürlüğü — Ağır Suçlar Büro Amirliği'),
  date: L('Friday 11 December', '11 Aralık Cuma'),
  location: L('Nordbad bathhouse, north pier, Hallstedt harbour', 'Nordbad sauna evi, kuzey iskelesi, Hallstedt limanı'),
  victim: {
    personId: 'p-tor',
    summary: L(
      'Tor Brenna, 68. Retired harbour pilot, founder and chairman of the Nordbad winter bathing club for thirty-one years. Found in the sea at the foot of the bathhouse ladder.',
      'Tor Brenna, 68 yaşında. Emekli liman kılavuz kaptanı; Nordbad kış yüzme kulübünün kurucusu ve otuz bir yıldır başkanı. Sauna evinin merdiveninin dibinde, denizde bulundu.',
    ),
  },
  incidentReport: [
    L(
      'On Thursday night the club held its weekly late swim, 20:00 to 22:00. Tor Brenna stayed behind, as he always did, to lock up and take his own last swim.',
      'Perşembe gecesi kulübün haftalık gece yüzüşü vardı, 20:00 ile 22:00 arası. Tor Brenna her zamanki gibi kapıyı kilitlemek ve son yüzüşünü yapmak için geride kaldı.',
    ),
    L(
      'At 23:20 the first snow of the winter began to fall. By morning the pier lay under four centimetres of it.',
      'Saat 23:20’de bu kışın ilk karı yağmaya başladı. Sabaha iskele dört santim karın altındaydı.',
    ),
    L(
      'At 06:40 on Friday a member, Ilse Varga, found him in the water. The sauna master, Viggo Strand, helped her pull him onto the deck; he says he had come at a quarter past six to light the morning sauna.',
      'Cuma sabahı 06:40’ta kulüp üyesi Ilse Varga onu suda buldu. Sauna sorumlusu Viggo Strand onu güverteye çekmesine yardım etti; sabah saunasını yakmak için altıyı çeyrek geçe geldiğini söylüyor.',
    ),
  ],
  preliminaryFindings: [
    L(
      'The duty doctor sees an old man, a cold sea, an iced ladder and aquavit. The coroner’s officer will sign it as an accident on Saturday evening unless you give him a reason not to.',
      'Nöbetçi hekim yaşlı bir adam, soğuk bir deniz, buz tutmuş bir merdiven ve akvavit görüyor. Aksini düşündürecek bir sebep göstermezsen adli tıp memuru cumartesi akşamı bunu kaza diye imzalayacak.',
    ),
    L(
      'On Sunday at eleven the club holds a memorial swim at the same ladder. It was planned long before Thursday.',
      'Pazar günü saat on birde kulüp aynı merdivende bir anma yüzüşü yapıyor. Perşembeden çok önce planlanmıştı.',
    ),
  ],
  knownWitnesses: ['p-varga'],
  objectives: [
    L('Find out how Tor Brenna went into the sea.', 'Tor Brenna’nın denize nasıl düştüğünü bul.'),
    L('Find out who was on the pier after the late swim.', 'Gece yüzüşünden sonra iskelede kimin olduğunu bul.'),
    L('If somebody killed him: who, how and why. Prove it before the coroner signs.', 'Biri öldürdüyse: kim, nasıl ve neden? Adli tıp imzalamadan önce kanıtla.'),
  ],
  startingEvidence: ['ev-nb-incident', 'ev-nb-ilse', 'ev-nb-doctor', 'ev-nb-weather'],
  startingStatements: ['s-nb-ilse'],
  startingFacts: ['f-nb-found-0640', 'f-nb-viggo-said-0615'],
};

export const truth: CaseDefinition['truth'] = {
  killerId: 'viggo',
  motiveId: 'm-nb-2009',
  methodId: 'x-nb-hook',
  weaponEvidenceId: 'ev-nb-hook',
  timeOfDeath: { from: '23:09', to: '23:20', actual: '23:14' },
  events: [
    { time: '14 Dec 2009', description: 'Elias Sørli, 15, drowns off the Nordbad ladder during the club’s night swim. Viggo Strand (27) is on ladder duty and has been drinking in the sauna. At the inquest Tor Brenna says he was on the ladder himself and stepped away for ten minutes.', actors: ['viggo', 'henny'] },
    { time: '2010', description: 'A coded gate is fitted at the top of the ladder. Viggo stops drinking; later he becomes the sauna master and starts a children’s water-safety course named after Elias.', actors: ['viggo'] },
    { time: 'Nov 2026', description: 'Tor bans Marit Ek from night swimming after she swims alone. He writes a letter to Henny Sørli: he will tell her the truth at the memorial on Sunday 13 December.', actors: ['marit'] },
    { time: 'Thu 19:44', description: 'Viggo keys in at the pier gate (sauna duty) and parks his van in the staff space behind the bathhouse. 19:52 Henny keys in; 20:06 Marit.', actors: ['viggo', 'henny', 'marit'] },
    { time: 'Thu 21:30', description: 'Henny and Tor in the office: “Seventeen years, Tor.” “Sunday, Henny. All of it on Sunday.” Marit hears it from the changing room.', actors: ['henny', 'marit'] },
    { time: 'Thu 21:50', description: 'Henny signs out and sits in her car in the harbour car park. 21:58 Marit signs out and cycles home (22:09).', actors: ['henny', 'marit'] },
    { time: 'Thu 22:05', description: 'Viggo signs out, “stove banked”, but stays: Tor asks him onto the deck and tells him about Sunday and the letter.', actors: ['viggo'] },
    { time: 'Thu 23:00', description: 'Viggo takes the letter from the envelope on Tor’s desk (office light on). 23:05 Tor on the deck in his towel; Henny sees him from the car park. 23:08 Henny drives away.', actors: ['viggo', 'henny'] },
    { time: 'Thu 23:09', description: 'Tor opens the ladder gate with his code and goes down for his last swim. About 23:14, as he comes back up to the gate, Viggo strikes him behind the ear with the boat hook from the deck. He falls back and drowns.', actors: ['viggo'] },
    { time: 'Thu 23:15', description: 'Viggo wipes the hook’s head with a towel and hangs it back, on the lifebuoy’s peg.', actors: ['viggo'] },
    { time: 'Thu 23:20', description: 'Snow. Viggo sees the pier going white and stays: any print would be the only one leaving.', actors: ['viggo'] },
    { time: 'Thu 23:38', description: 'Marit swims alone at the slipway until 00:06 (her selection test); at 23:45 she sees sparks from the bathhouse chimney.', actors: ['marit'] },
    { time: '23:40 / 01:50 / 04:20', description: 'Viggo feeds the stove. 00:50 the snow stops: 4 cm.', actors: ['viggo'] },
    { time: 'Fri 06:38', description: 'Ilse Varga keys in at the pier gate; the pier snow is unbroken. 06:40 she finds Tor at the ladder. Viggo comes out of the sauna: he says he arrived at 06:15.', actors: ['p-varga', 'viggo'] },
    { time: 'Fri 06:58', description: 'PC Haug photographs the pier (one line of prints) and the staff space (the van under 4 cm of snow). 07:05 the ambulance crew tramples the pier.', actors: [] },
  ],
  // W31-D: the debrief reconstruction, beat by beat; the clues tick when the player holds any of their ids
  beats: [
    {
      time: L('14 December 2009', '14 Aralık 2009'), place: 'loc-nb-deck', who: ['viggo', 'p-tor'],
      text: L(
        'On the club’s night swim Elias Sørli, fifteen, drowns off the Nordbad ladder. Viggo, twenty-seven, is on ladder duty, four beers into the evening. At the inquest Tor says it was him.',
        'Kulübün gece yüzüşünde on beş yaşındaki Elias Sørli, Nordbad’ın merdiveninde boğuluyor. Merdiven nöbetinde yirmi yedi yaşındaki Viggo var; dördüncü birasında. Soruşturmada Tor, nöbette kendisinin olduğunu söylüyor.',
      ),
      clues: [
        { label: L('Tor told the inquest it was him', 'Tor soruşturmada nöbette kendisi olduğunu söyledi'), ids: ['f-nb-elias-2009'] },
        { label: L('The 2009 ladder rota: V. Strand', '2009 merdiven çizelgesi: V. Strand'), ids: ['f-nb-rota-2009'] },
      ],
    },
    {
      time: L('Thursday 22:05', 'Perşembe 22:05'), place: 'loc-nb-deck', who: ['viggo', 'p-tor'],
      text: L(
        'Viggo signs out, “stove banked”, but stays. On the deck Tor tells him: on Sunday, at the memorial, he will tell Henny all of it, and Viggo will stand beside him.',
        'Viggo deftere “soba küllendi” yazıp çıkıyor ama gitmiyor. Güvertede Tor ona söylüyor: pazar günü anmada Henny’ye her şeyi anlatacak; Viggo da yanında duracak.',
      ),
      clues: [
        { label: L('Signed out at 22:05: “stove banked”', '22:05’te çıkış: “soba küllendi”'), ids: ['f-nb-viggo-signout', 'ev-nb-book'] },
        { label: L('“Tell H. all of it. Speak to him first.”', '“H.’ye her şeyi anlat. Önce onunla konuş.”'), ids: ['f-nb-tell-h'] },
        { label: L('Viggo admits he stayed and talked', 'Viggo kalıp konuştuğunu kabul ediyor'), ids: ['f-nb-viggo-talked'] },
      ],
    },
    {
      time: L('Thursday 23:00', 'Perşembe 23:00'), place: 'loc-nb-club', who: ['viggo'],
      text: L(
        'While Tor stands on the deck in his towel, Viggo takes the letter out of the envelope marked “Henny” on Tor’s desk. From the car park Henny sees the office light on.',
        'Tor havlusuyla güvertede dururken Viggo, Tor’un masasındaki “Henny” yazılı zarftan mektubu çıkarıyor. Henny otoparktan ofisin ışığının yandığını görüyor.',
      ),
      clues: [
        { label: L('The office light on at 23:00', '23:00’te yanan ofis ışığı'), ids: ['f-nb-office-2300'] },
        { label: L('An envelope for Henny, empty', 'Henny’ye yazılmış boş bir zarf'), ids: ['f-nb-envelope-empty'] },
        { label: L('The letter in Viggo’s glovebox', 'Mektup, Viggo’nun torpidosunda'), ids: ['f-nb-letter-found'] },
      ],
    },
    {
      time: L('Thursday 23:09', 'Perşembe 23:09'), place: 'loc-nb-deck', who: ['p-tor', 'viggo'],
      text: L(
        'Tor opens the ladder gate with his own code and goes down for his last swim. As he climbs back up to the gate, Viggo strikes him behind the ear with the boat hook from the deck. Tor falls back into the sea.',
        'Tor merdiven kapısını kendi şifresiyle açıp son yüzüşü için aşağı iniyor. Kapıya geri tırmanırken Viggo güverteden kancayı kulağının arkasına indiriyor. Tor geriye, denize düşüyor.',
      ),
      clues: [
        { label: L('The gate opened at 23:09, then never again', 'Kapı 23:09’da açıldı, sonra bir daha hiç'), ids: ['f-nb-gate-2309', 'f-nb-gate-never', 'ev-nb-gatelog'] },
        { label: L('A curved bruise, rust in the wound', 'Kavisli bir morluk, yarada pas'), ids: ['f-nb-rust', 'f-nb-bruise', 'ev-nb-autopsy'] },
        { label: L('Alive when he went under', 'Suya battığında yaşıyordu'), ids: ['f-nb-drowned-alive'] },
      ],
    },
    {
      time: L('Thursday 23:15', 'Perşembe 23:15'), place: 'loc-nb-deck', who: ['viggo'],
      text: L(
        'Viggo wipes the hook’s iron head with a towel and hangs it back, on the lifebuoy’s peg. A short grey hair stays caught in the hinge.',
        'Viggo kancanın demir başını bir havluyla silip geri asıyor, ama can simidinin çivisine. Menteşede kısa, kır bir saç kalıyor.',
      ),
      clues: [
        { label: L('The head wiped, the shaft crusted with salt', 'Baş silinmiş, sap tuzdan kabuk bağlamış'), ids: ['f-nb-hook-wiped'] },
        { label: L('On the lifebuoy’s peg', 'Can simidinin çivisinde'), ids: ['f-nb-hook-peg'] },
        { label: L('A grey hair in the hinge', 'Menteşede kır bir saç'), ids: ['f-nb-hook-hair', 'ev-nb-hook'] },
      ],
    },
    {
      time: L('Thursday 23:20', 'Perşembe 23:20'), place: 'loc-nb-deck', who: ['viggo'],
      text: L(
        'The first snow of the winter begins. Any print on the pier would be the only one leaving a dead man’s door. Viggo stays. At 23:40 he feeds the stove; again at 01:50 and 04:20.',
        'Kışın ilk karı başlıyor. İskeledeki her iz, ölü bir adamın kapısından ayrılan tek iz olurdu. Viggo kalıyor. 23:40’ta sobayı besliyor; 01:50’de ve 04:20’de yine.',
      ),
      clues: [
        { label: L('Snow from 23:20 to 00:50', '23:20’den 00:50’ye kar'), ids: ['f-nb-snow-start', 'f-nb-snow-stop', 'ev-nb-weather'] },
        { label: L('The stove fed at 23:40, 01:50, 04:20', 'Soba 23:40’ta, 01:50’de, 04:20’de beslendi'), ids: ['f-nb-stove-fed', 'f-nb-fed-again', 'ev-nb-saunalog'] },
        { label: L('Sparks from the chimney at 23:45', '23:45’te bacadan kıvılcım'), ids: ['f-nb-sparks-2345'] },
      ],
    },
    {
      time: L('Friday 06:38', 'Cuma 06:38'), place: 'loc-nb-shore', who: ['p-varga', 'viggo'],
      text: L(
        'Ilse Varga keys in at the pier gate. The snow on the pier is unbroken. At 06:40 she finds Tor at the ladder, and Viggo comes out of the sauna: he came at a quarter past six, he says.',
        'Ilse Varga iskele kapısına şifresini giriyor. İskeledeki kar bozulmamış. 06:40’ta Tor’u merdivenin dibinde buluyor; Viggo saunadan çıkıyor: altıyı çeyrek geçe geldiğini söylüyor.',
      ),
      clues: [
        { label: L('No code at the gate from 20:15 to 06:38', 'Kapıya 20:15’ten 06:38’e kadar şifre girilmedi'), ids: ['f-nb-pier-none', 'ev-nb-pierlog'] },
        { label: L('One line of prints, the witness’s', 'Tek sıra iz, tanığınki'), ids: ['f-nb-one-line', 'ev-nb-photos', 'f-nb-clean-pier', 'ev-nb-ilse2'] },
        { label: L('His van under four centimetres of snow', 'Minibüsü dört santim karın altında'), ids: ['f-nb-van-snow'] },
      ],
    },
    {
      time: L('Thursday night', 'Perşembe gecesi'), place: 'loc-nb-shore', who: ['henny', 'marit'],
      text: L(
        'Henny sits in the car park until 23:08, watching the bathhouse, and cannot say so. Marit, banned from night swimming, swims alone off the slipway from 23:38 to 00:06.',
        'Henny saat 23:08’e kadar otoparkta oturup sauna evini izliyor ve bunu kimseye söyleyemiyor. Gece yüzüşü yasaklanan Marit, 23:38’den 00:06’ya kadar kızakta tek başına yüzüyor.',
      ),
      clues: [
        { label: L('Henny’s car out at 23:08', 'Henny’nin arabası 23:08’de çıktı'), ids: ['f-nb-car-2308', 'ev-nb-barrier', 'f-nb-henny-car'] },
        { label: L('A red head torch at the slipway', 'Kızakta kırmızı bir kafa lambası'), ids: ['f-nb-slipway-swimmer', 'ev-nb-camera', 'f-nb-marit-swim', 'f-nb-red-strap'] },
        { label: L('Marit’s watch: home from 22:09', 'Marit’in saati: 22:09’dan beri evde'), ids: ['f-nb-watch-home', 'ev-nb-watch'] },
      ],
    },
    {
      time: L('Since 2009', '2009’dan beri'), place: 'loc-nb-deck', who: ['viggo'], motive: true,
      text: L(
        'Why: for seventeen years Tor carried Viggo’s night on the ladder, and Viggo built a life on it: sober, the sauna, a course in the boy’s name. On Sunday Tor would give the truth to Henny.',
        'Neden: On yedi yıl boyunca Tor, Viggo’nun merdivendeki o gecesini üstüne aldı; Viggo da hayatını bunun üstüne kurdu: içkisiz, saunada, çocuğun adını taşıyan bir kursla. Pazar günü Tor gerçeği Henny’ye anlatacaktı.',
      ),
      clues: [
        { label: L('Tor’s letter: Viggo was on the ladder', 'Tor’un mektubu: merdivende Viggo vardı'), ids: ['f-nb-letter-truth', 'ev-nb-letter'] },
        { label: L('A sobriety coin: seventeen years', 'Bir ayıklık jetonu: on yedi yıl'), ids: ['f-nb-sober'] },
        { label: L('The course named after Elias', 'Adını Elias’tan alan kurs'), ids: ['f-nb-viggo-school'] },
      ],
    },
  ],
  narrative: [
    L(
      'In December 2009 a boy of fifteen, Elias Sørli, drowned off the Nordbad ladder. The man on the ladder that night was Viggo Strand, twenty-seven, four beers into the evening. Tor Brenna told the inquest it had been him.',
      'Aralık 2009’da on beş yaşında bir çocuk, Elias Sørli, Nordbad’ın merdiveninde boğuldu. O gece merdiven nöbetinde olan Viggo Strand’dı; yirmi yedi yaşında ve dördüncü birasındaydı. Tor Brenna soruşturmada nöbette kendisinin olduğunu söyledi.',
    ),
    L(
      'Viggo stopped drinking, became the sauna master and taught children to be safe in the water, in the boy’s name. Seventeen years later Tor, sixty-eight and unwell, wrote to the boy’s mother: on Sunday, at the memorial, he would tell her everything, and Viggo would stand beside him.',
      'Viggo içkiyi bıraktı, sauna sorumlusu oldu ve çocuğun adıyla çocuklara suda güvende kalmayı öğretti. On yedi yıl sonra, altmış sekiz yaşında ve hasta olan Tor, çocuğun annesine bir mektup yazdı: pazar günü, anma töreninde ona her şeyi anlatacaktı; Viggo da yanında duracaktı.',
    ),
    L(
      'On Thursday night Tor told him so on the deck. At 23:09 he went down the ladder for his last swim. When he came back up to the gate, Viggo hit him behind the ear with the boat hook, and he fell back into the sea.',
      'Perşembe gecesi Tor bunu ona güvertede söyledi. 23:09’da son yüzüşü için merdivenden indi. Kapıya geri tırmandığında Viggo kancayla kulağının arkasına vurdu; Tor geriye, denize düştü.',
    ),
    L(
      'Viggo wiped the hook, hung it on the wrong peg and took the letter from the office. Then it began to snow. A line of prints leaving a dead man’s door would hang him, so he stayed, fed the stove until morning and told Ilse Varga he had just come to light it.',
      'Viggo kancayı sildi, yanlış çiviye astı ve mektubu ofisten aldı. Sonra kar yağmaya başladı. Ölü bir adamın kapısından ayrılan bir sıra iz onu ele verirdi; kaldı, sabaha kadar sobayı besledi ve Ilse Varga’ya sobayı yakmaya yeni geldiğini söyledi.',
    ),
    L(
      'He thought of the prints he would leave. He never thought of the prints he had not left: nobody had come along the pier that morning, through the gate that remembers every code, to light anything.',
      'Bırakacağı izleri düşündü. Bırakmadığı izleri hiç düşünmedi: o sabah, her şifreyi hatırlayan kapıdan geçip iskele boyunca bir şey yakmaya gelen olmamıştı.',
    ),
    L(
      'The others lied for smaller reasons: Henny Sørli sat in the car park for an hour and could not say so, and Marit Ek broke the club’s ban to swim alone in the snow. Neither lie was the murder.',
      'Ötekiler daha küçük sebeplerle yalan söyledi: Henny Sørli bir saat otoparkta oturdu ve bunu söyleyemedi; Marit Ek kulübün yasağını çiğneyip karda tek başına yüzdü. Bu yalanların hiçbiri cinayet değildi.',
    ),
  ],
};

export const people: CaseDefinition['people'] = [
  {
    id: 'p-tor', name: 'Tor Brenna', role: L('Victim', 'Maktul'),
    description: L(
      '68. Harbour pilot for thirty-eight years, then the man who kept Nordbad open. Gruff, punctual, swam every night of the year. Had been unwell since the autumn.',
      '68 yaşında. Otuz sekiz yıl liman kılavuz kaptanı, sonra Nordbad’ı ayakta tutan adam. Sert, dakik; yılın her gecesi denize girerdi. Sonbahardan beri hastaydı.',
    ),
  },
  {
    id: 'p-varga', name: 'Ilse Varga', role: L('Club member (found him)', 'Kulüp üyesi (onu buldu)'),
    description: L(
      'A retired bookkeeper from the old town. Swims at twenty to seven every morning on her doctor’s orders. Writes down the times of things.',
      'Eski şehirden emekli bir muhasebeci. Doktoru söylediği için her sabah yediye yirmi kala denize giriyor. Olayların saatini not eder.',
    ),
  },
];
