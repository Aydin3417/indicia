// SERVER-ONLY. The Last Request — v2 game layer: clock, availability, finale (pair rounds, decoys, the accused's
// counter-move), the night after day 1 (a fork), the newcomer's first day and the scripted ideal run.
// Two days. Day 1 makes it a poisoning and finds that everything Peder drank came out of Lise's flask, which she set by
// his microphone after her voice went. At the end of it two stories are alive: Lise, who had sworn he would have her
// show "over my dead body" and whose flask it was, and someone in the building who got at the flask while it stood in
// Studio 2 for an hour (the technician who left her desk, the newsreader who owed him money and went in at ten to
// twelve). The husband is the man who came to take his wife home. Day 2 opens the flask: the tablets are ground into
// the honey under the tea; the jar at home is laced all through; the flask was filled at half past five, before anyone
// knew Peder would drink it; and nobody in that house eats honey but Lise.
import type { CaseV2 } from '../../engine/types.ts';
import { L } from '../text.ts';
import { facts } from './facts.ts';
import { scenes } from './scenes.ts';
import { deductions } from './deductions.ts';

export const kaigataV2Layer: CaseV2 = {
  clock: {
    // Wednesday and Thursday: the prosecutor signs it as a natural death on Thursday at half past four
    days: 2,
    minutesPerDay: 450,
    dayStart: '09:00',
    labSlots: 2,
    // raising a topic is a question too (as in the other full cases)
    // W38-F: close-ups at the common 20 (was 25): the ideal path 57 % of the budget, inside the advanced band (≤ 63 %);
    // the day still ends at half past four, when the prosecutor signs
    costs: { openTopic: 5 },
    startLocationId: null,
    availability: {
      oda: [
        { day: 1, from: 120, note: L('Asleep after the night shift until eleven', 'Gece vardiyasından sonra on bire kadar uyuyor', 'Schläft nach der Nachtschicht bis elf') },
        { day: 2 },
      ],
      torbjorn: [
        { day: 1, from: 240, note: L('At the boatyard until one', 'Saat bire kadar tersanede', 'Bis eins auf der Bootswerft') },
        { day: 2 },
      ],
    },
  },

  facts,
  scenes,
  deductions,

  finale: {
    intro: L(
      'The prosecutor gives you one hour with the accused and a lawyer, in the interview room at Kaigata police station. Five defences, two tries each. A confirmed deduction speaks louder than a single fact.',
      'Savcı sana Kaigata karakolunun sorgu odasında sanık ve avukatıyla bir saat veriyor. Beş savunma, her birine iki hak. Doğrulanmış bir çıkarım tek bir bulgudan daha ağır basar.',
      'Die Staatsanwältin gibt Ihnen eine Stunde mit der angeklagten Person und ihrem Rechtsbeistand, im Vernehmungsraum der Polizeiwache Kaigata. Fünf Einwände, je zwei Versuche. Eine bestätigte Schlussfolgerung wiegt schwerer als ein einzelner Befund.',
    ),
    rounds: [
      {
        id: 'r-lr-opportunity', kind: 'opportunity',
        defence: L('I was in that building thirteen minutes and I never laid a finger on the flask. Peder wouldn’t give it me. You heard him on your tape.', 'O binada on üç dakika kaldım ve termosa parmağımı bile sürmedim. Peder vermedi. Bandınızda duydunuz.', 'Ich war dreizehn Minuten in dem Gebäude und habe die Thermoskanne nicht angefasst. Peder wollte sie mir nicht geben. Sie haben ihn doch auf Ihrem Band gehört.'),
        prompt: L('Show that the poison never needed the building.', 'Zehrin binaya hiç ihtiyacı olmadığını göster.', 'Zeigen Sie, dass das Gift das Gebäude nie gebraucht hat.'),
        accept: ['d-lr-honey', 'f-lr-sediment'],
        assist: ['d-lr-honey'],
        decoys: ['d-lr-kris', 'f-lr-kris-saw', 'f-lr-oda-stairs'],
        win: L('(The tape comes off his finger in one long strip.) At the bottom. Under the tea. I didn’t know they could tell.', '(Bant parmağından tek, uzun bir şerit hâlinde çıkar.) Dipte. Çayın altında. Bunu anlayabildiklerini bilmiyordum.', '(Das Band löst sich in einem langen Streifen von seinem Finger.) Am Boden. Unter dem Tee. Ich wusste nicht, dass man das feststellen kann.'),
        lose: L('A flask in a building full of people, Detective. Any one of them. That’s your case?', 'İnsan dolu bir binada bir termos, Komiser. İçlerinden herhangi biri. Bütün davanız bu mu?', 'Eine Thermoskanne in einem Haus voller Leute. Jeder von denen. Das ist Ihr Fall?'),
      },
      {
        id: 'r-lr-means', kind: 'means',
        defence: L('Digoxin? Peder had a cupboard full of it. He took two by mistake, or ten. Men with bad hearts do.', 'Digoksin mi? Peder’in dolabı onunla doluydu. Yanlışlıkla iki tane aldı, belki on. Kalbi hasta adamlar yapar bunu.', 'Digoxin? Peder hatte einen ganzen Schrank voll. Er hat aus Versehen zwei genommen, oder zehn. Das passiert Männern mit kranken Herzen.'),
        prompt: L('Show where the tablets in the honey came from.', 'Baldaki hapların nereden geldiğini göster.', 'Zeigen Sie, woher die Tabletten im Honig stammen.'),
        // two pieces: the conclusion, and a thing from the lab, the chemist or the house that bears it out
        accept: ['d-lr-blue'],
        pair: {
          accept: ['f-lr-blue-dye', 'f-lr-gerd-rx', 'f-lr-gerd-bottle', 'f-lr-yellow-tabs', 'f-lr-mortar', 'ev-lr-pharmacy'],
          half: L('(The lawyer turns a page.) Half a case, Detective. The court wants the conclusion and what you drew it from.', '(Avukat bir sayfa çevirir.) Bu davanın yarısı, Komiser. Mahkeme hem sonucu hem de onu neden çıkardığınızı görmek ister.', '(Der Anwalt blättert um.) Ein halber Fall. Das Gericht will die Schlussfolgerung und das, worauf sie sich stützt.'),
        },
        assist: ['d-lr-blue'], refutes: ['s-lr-tor-returned'],
        decoys: ['d-lr-poisoned', 'f-lr-heart-meds', 'f-lr-pillbox'],
        win: L('(He looks at his hands.) Mor’s. In the bathroom box. I never took them back. I kept meaning to.', '(Ellerine bakar.) Annemin. Banyo kutusunda. Hiç geri götürmedim. Hep götürecektim.', '(Er sieht auf seine Hände.) Von Mutter. Aus dem Karton fürs Bad. Ich habe sie nie zurückgebracht. Ich wollte es immer.'),
        lose: L('Pills are pills. You’ve got a dead man with heart trouble and a cupboard of digoxin.', 'Hap haptır. Elinizde kalp hastası bir ölü ve bir dolap dolusu digoksin var.', 'Tabletten sind Tabletten. Sie haben einen Toten mit Herzproblemen und einen Schrank voll Digoxin.'),
      },
      {
        id: 'r-lr-lie', kind: 'lie',
        defence: L('Lise sent me up for her flask. Nineteen years she’s never come home without it. That’s all I was doing at that door.', 'Lise beni termosunu almaya gönderdi. On dokuz yıldır eve onsuz dönmedi. O kapıda yaptığım bundan ibaret.', 'Lise hat mich nach ihrer Thermoskanne geschickt. In neunzehn Jahren ist sie nie ohne die nach Hause gekommen. Mehr hab ich an der Tür nicht gemacht.'),
        prompt: L('Show what Lise really sent him upstairs for.', 'Lise’nin onu yukarı asıl ne için gönderdiğini göster.', 'Zeigen Sie, wofür Lise ihn wirklich nach oben geschickt hat.'),
        accept: ['d-lr-door', 'f-lr-pad-note', 'ev-lr-pad'],
        assist: ['d-lr-door'], refutes: ['s-lr-tor-asked'],
        decoys: ['d-lr-flask', 'f-lr-call-2210', 'f-lr-tissues'],
        win: L('(He winds the tape round once, very slowly.) Coat and bag. Office 3. I walked straight past it.', '(Bandı çok yavaş, bir kez sarar.) Palto ve çanta. 3 numaralı oda. Önünden geçip gittim.', '(Er wickelt das Band einmal herum, sehr langsam.) Mantel und Tasche. Büro 3. Ich bin direkt dran vorbeigegangen.'),
        lose: L('Coat, bag, flask. A man doesn’t need everything written down by his own wife.', 'Palto, çanta, termos. İnsanın karısının ona her şeyi yazması gerekmez.', 'Mantel, Tasche, Thermoskanne. Ein Mann braucht von seiner eigenen Frau nicht alles schriftlich.'),
      },
      {
        id: 'r-lr-staging', kind: 'staging',
        defence: L('So it was in the honey. Lise’s honey, Lise’s flask, Lise’s kitchen. She swore she’d see him dead before he got her show. Ask anyone in that canteen.', 'Demek baldaymış. Lise’nin balı, Lise’nin termosu, Lise’nin mutfağı. Programını almadan önce onu ölü göreceğine yemin etti. O kantinde kime sorsanız söyler.', 'Dann war es eben im Honig. Lises Honig, Lises Thermoskanne, Lises Küche. Sie hat geschworen, sie sieht ihn eher tot, als dass er ihre Sendung kriegt. Fragen Sie jeden in der Kantine.'),
        prompt: L('Show whom the honey was meant for.', 'Balın kimin için hazırlandığını göster.', 'Zeigen Sie, für wen der Honig bestimmt war.'),
        accept: ['d-lr-target'],
        pair: {
          accept: ['f-lr-jar-dosed', 'f-lr-lise-honey', 'f-lr-hates-honey', 'f-lr-whisper', 'f-lr-laryngitis', 'f-lr-called-back'],
          half: L('(The lawyer, smoothly.) A theory, Detective. Put the whole of it before the court: whom it was for, and how you know.', '(Avukat, pürüzsüz bir sesle.) Bu bir teori, Komiser. Mahkemeye tamamını gösterin: kimin içindi, siz bunu nereden biliyorsunuz?', '(Der Anwalt, glatt.) Eine Theorie. Legen Sie dem Gericht das Ganze vor: für wen er bestimmt war und woher Sie das wissen.'),
        },
        assist: ['d-lr-target'], refutes: ['s-lr-tor-anyone'],
        decoys: ['d-lr-flask', 'f-lr-row', 'f-lr-memo'],
        win: L('Two spoons a night. She’d have finished the flask by one and gone to sleep in the car on the way home. It was supposed to be quiet.', 'Gecede iki kaşık. Termosu birde bitirecek, eve dönerken arabada uyuyacaktı. Sessiz olması gerekiyordu.', 'Zwei Löffel jede Nacht. Bis eins hätte sie die Kanne leer gehabt und wäre auf der Heimfahrt im Auto eingeschlafen. Es sollte leise gehen.'),
        lose: L('Lise had every reason in that building. I had a wife with a sore throat and a jar of honey.', 'O binada bütün sebepler Lise’deydi. Bende boğazı ağrıyan bir karı ve bir kavanoz bal vardı.', 'Lise hatte in dem Gebäude jeden Grund. Ich hatte eine Frau mit Halsweh und ein Glas Honig.'),
      },
      {
        id: 'r-lr-motive', kind: 'motive',
        defence: L('Why would I hurt my own wife? Twenty-two years I’ve driven her to that door and fetched her home.', 'Kendi karıma neden zarar vereyim? Yirmi iki yıldır onu o kapıya bırakıp eve getiriyorum.', 'Warum sollte ich meiner eigenen Frau etwas tun? Zweiundzwanzig Jahre habe ich sie an diese Tür gefahren und wieder abgeholt.'),
        prompt: L('Show what Lise’s death would have given him.', 'Lise’nin ölümünün ona ne kazandıracağını göster.', 'Zeigen Sie, was Lises Tod ihm eingebracht hätte.'),
        accept: ['d-lr-why', 'f-lr-hr-enquiry', 'ev-lr-hrnote', 'f-lr-benefit'],
        assist: ['d-lr-why'], refutes: ['s-lr-tor-happy'],
        decoys: ['f-lr-iou', 'f-lr-warning', 'f-lr-memo'],
        win: L('(He puts the tape on the table and smooths it flat.) Her house. Her father’s workbench. I’d have left with a toolbox.', '(Bandı masaya koyup dümdüz eder.) Onun evi. Babasının tezgâhı. Bir alet çantasıyla çıkıp gidecektim.', '(Er legt das Band auf den Tisch und streicht es glatt.) Ihr Haus. Die Werkbank ihres Vaters. Ich wäre mit einem Werkzeugkasten gegangen.'),
        lose: L('Men ring personnel offices about pensions every day, Detective. It’s called being careful.', 'Erkekler her gün emeklilik için personel bürolarını arar, Komiser. Buna tedbir denir.', 'Männer rufen jeden Tag in Personalabteilungen an, wegen Renten. Das nennt man Vorsorge.'),
      },
    ],
    // the accused's counter-move: Lise made the flask herself, in her own words
    counter: {
      afterRound: 'r-lr-opportunity',
      defence: L(
        '(He slides a sheet across the table.) Your own statement, Detective. Lise: “I made it at half past five at my own table. Two spoons of honey.” Her kitchen, her spoon, her honey. Not mine.',
        '(Masanın üstünden bir kâğıt iter.) Sizin kendi ifade tutanağınız, Komiser. Lise: “Beş buçukta kendi masamda hazırladım. İki kaşık bal.” Onun mutfağı, onun kaşığı, onun balı. Benim değil.',
        '(Er schiebt ein Blatt über den Tisch.) Lises eigene Aussage: „Ich habe ihn um halb sechs an meinem eigenen Tisch gemacht. Zwei Löffel Honig.“ Ihr Tisch, ihr Löffel, ihr Honig. Nicht meiner.',
      ),
      exhibit: L('Statement, Lise Aamodt: “I made it at half past five at my own table. Two spoons of honey, lemon, then the kettle.”', 'İfade, Lise Aamodt: “Beş buçukta kendi masamda hazırladım. İki kaşık bal, limon, sonra çaydanlık.”', 'Aussage Lise Aamodt: „Ich habe ihn um halb sechs an meinem eigenen Tisch gemacht. Zwei Löffel Honig, Zitrone, dann der Wasserkocher.“'),
      accept: ['d-lr-jar', 'f-lr-receipt', 'f-lr-tag', 'f-lr-new-jar', 'f-lr-old-jar'],
      win: L('(He folds the statement in half and runs his thumbnail down the crease.)', '(İfadeyi ikiye katlar ve başparmağının tırnağını kıvrım boyunca gezdirir.)', '(Er faltet die Aussage in der Mitte und fährt mit dem Daumennagel den Knick entlang.)'),
      lose: L('(The lawyer nods.) Then it was the wife’s own honey, in the wife’s own kitchen.', '(Avukat başını sallar.) O hâlde karının kendi mutfağında, karının kendi balıydı.', '(Der Anwalt nickt.) Dann war es der eigene Honig der Ehefrau, in der eigenen Küche der Ehefrau.'),
    },
    confession: {
      line: L(
        'I stood at that door and said, give me the flask, Peder. He laughed, “Not tonight, Torbjørn,” and the red light came on. You don’t open a door under a red light. Lise taught me that. So I drove her home and we sat in the kitchen and listened to him drink it. I killed the wrong voice, and I listened to every word of it.',
        'O kapıda durdum ve termosu ver, Peder, dedim. Güldü: “Bu gece olmaz, Torbjørn.” Sonra kırmızı ışık yandı. Kırmızı ışık yanarken kapı açılmaz. Bunu bana Lise öğretti. Ben de Lise’yi eve götürdüm; mutfakta oturup Peder’in o çayı içişini radyodan dinledik. Yanlış sesi öldürdüm ve her kelimesini dinledim.',
        'Ich stand an der Tür und hab gesagt, gib mir die Thermoskanne, Peder. Er hat gelacht, „Heute nicht, Torbjørn“, und das Rotlicht ging an. Eine Tür unter Rotlicht macht man nicht auf. Das hat Lise mir beigebracht. Also hab ich sie nach Hause gefahren, und wir saßen in der Küche und hörten ihm zu, wie er es trank. Ich habe die falsche Stimme getötet, und ich habe jedes Wort davon gehört.',
      ),
      statementId: 's-lr-tor-confession',
    },
    innocents: {
      lise: {
        defence: L('(She writes on the pad and holds it up.) “It was my tea. I would have drunk it myself.”', '(Bloknota yazar ve kaldırır.) “O benim çayımdı. Ben kendim içecektim.”', '(Sie schreibt auf den Block und hält ihn hoch.) „Es war mein Tee. Ich hätte ihn selbst getrunken.“'),
        collapse: L(
          'Lise Aamodt filled her flask at half past five, hours before her voice went and Peder was called back at the door, from a jar that is poisoned all the way through and that nobody in her house eats but her. She lied about the flask because it was hers. The charge falls apart, and whoever ground those tablets into her honey is still out there.',
          'Lise Aamodt termosunu beş buçukta, sesi gitmeden ve Peder kapıdan geri çağrılmadan saatler önce, baştan aşağı zehirli olan ve evinde ondan başka kimsenin yemediği bir kavanozdan doldurdu. Termos onun olduğu için yalan söyledi. Suçlama dağılıyor; o hapları balına ezen kişi hâlâ dışarıda.',
          'Lise Aamodt füllte ihre Thermoskanne um halb sechs, Stunden bevor ihre Stimme versagte und Peder an der Tür zurückgerufen wurde, aus einem Glas, das durch und durch vergiftet ist und das in ihrem Haus niemand außer ihr isst. Über die Thermoskanne hat sie gelogen, weil es ihre war. Die Anklage bricht zusammen, und wer diese Tabletten in ihren Honig gerieben hat, ist noch auf freiem Fuß.',
        ),
      },
      oda: {
        defence: L('I left my desk for a cigarette. That’s the worst thing I did. Kristoffer was with me the whole time.', 'Bir sigara için masamı bıraktım. Yaptığım en kötü şey bu. Kristoffer bütün o süre yanımdaydı.', 'Ich bin für eine Zigarette vom Pult weg. Das ist das Schlimmste, was ich getan habe. Kristoffer war die ganze Zeit bei mir.'),
        collapse: L(
          'Oda Lien was on the fire stairs with Kristoffer Bye from nine minutes past twelve, and the poison she is accused of had been in Lise Aamodt’s honey since Tuesday afternoon. She left her desk; she did not poison anyone. The prosecutor withdraws the charge.',
          'Oda Lien gece yarısını dokuz geçeden itibaren Kristoffer Bye’la yangın merdivenindeydi; suçlandığı zehir ise salı öğleden sonradan beri Lise Aamodt’un balındaydı. Masasını bıraktı ama kimseyi zehirlemedi. Savcı suçlamayı geri çekiyor.',
          'Oda Lien stand ab neun nach zwölf mit Kristoffer Bye auf der Feuertreppe, und das Gift, das man ihr vorwirft, war seit Dienstagnachmittag in Lise Aamodts Honig. Sie hat ihr Pult verlassen; vergiftet hat sie niemanden. Die Staatsanwältin zieht die Anklage zurück.',
        ),
      },
      kristoffer: {
        defence: L('I went in about money and he was already sick. I left him. That’s on me. The rest isn’t.', 'Para için girdim ve o çoktan hastaydı. Onu bıraktım. Bu benim vicdanımda. Gerisi değil.', 'Ich bin wegen Geld rein, und ihm war schon schlecht. Ich hab ihn allein gelassen. Das geht auf mich. Der Rest nicht.'),
        collapse: L(
          'Kristoffer Bye found Peder already grey and sick at ten to twelve, and what made him sick had been ground into the honey at the bottom of the flask before it ever left Bakkevei. He owed money and walked out on a dying man; he did not kill him. The charge falls apart, and the one who filled that jar is still out there.',
          'Kristoffer Bye on ikiye on kala Peder’i çoktan kül gibi ve hasta buldu; onu hasta eden şey ise termos daha Bakkevei’den çıkmadan dibindeki balın içine ezilmişti. Borçluydu ve ölmekte olan bir adamı bırakıp gitti; onu öldürmedi. Suçlama dağılıyor; o kavanozu dolduran kişi hâlâ dışarıda.',
          'Kristoffer Bye fand Peder um zehn vor zwölf schon grau und elend, und was ihn krank machte, war in den Honig am Boden der Thermoskanne gerieben, bevor sie je die Bakkevei verließ. Er hatte Schulden und ließ einen Sterbenden allein; getötet hat er ihn nicht. Die Anklage bricht zusammen, und wer dieses Glas gefüllt hat, ist noch auf freiem Fuß.',
        ),
      },
    },
    // 10 of the 13 questions: the airtight case may skip the side question and two of the clearings
    // two days: the Clock star asks for a fifth of the budget left
    stars: { proofDeductions: 0.75, clockRemaining: 0.2 },
  },

  // The first story event whose requirement is met fires; the fork is a separate channel.
  nightEvents: [
    {
      // the fork: the flask's prints at the lab overnight, or dawn on Bakkevei (Thursday is bin day)
      id: 'n1-lr-fork', afterDay: 1, requires: { deductions: ['d-lr-flask'] },
      title: L('The prints or the bin lorry', 'Parmak izi mi, çöp kamyonu mu', 'Die Fingerabdrücke oder der Müllwagen'),
      text: L(
        'At 20:40 the fingerprint lab rings: they can dust the flask overnight if you sign for it now. At 21:15 a patrol officer who lives up the hill rings the desk. “Thursday is bin day on Bakkevei, Detective. The lorry comes at ten to seven. I could lend you my car at the bottom of the road.”',
        'Saat 20:40’ta parmak izi laboratuvarı arıyor: şimdi imzalarsan termosu gece boyunca tozlayabilirlermiş. 21:15’te yokuşun yukarısında oturan bir devriye polisi nöbet masasını arıyor. “Perşembe Bakkevei’de çöp günü, Komiser. Kamyon yediye on kala gelir. Sokağın dibinde arabamı size verebilirim.”',
        'Um 20:40 Uhr ruft das Fingerabdrucklabor an: Sie können die Thermoskanne über Nacht einstäuben, wenn Sie jetzt unterschreiben. Um 21:15 Uhr ruft ein Streifenbeamter an der Wache an, der oben am Hang wohnt. „Donnerstag ist Mülltag in der Bakkevei. Der Wagen kommt um zehn vor sieben. Ich könnte Ihnen meinen Wagen unten an der Straße leihen.“',
      ),
      choice: {
        prompt: L('Where does tonight go?', 'Geceyi hangisine vereceksin?', 'Wohin geht die Nacht?'),
        options: [
          {
            id: 'fk-lr-lab', label: L('Sign for the flask’s prints', 'Termosun parmak izi için imza at', 'Abdrücke beauftragen'),
            text: L(
              'You sign at the desk and go home to bed. The flask goes to the fingerprint lab overnight; one of your lab lines is busy until about noon.',
              'Masada imzayı atıp eve, yatağına gidersin. Termos gece parmak izi laboratuvarına gidiyor; laboratuvar hatlarından biri öğlene kadar meşgul.',
              'Sie unterschreiben an der Wache und gehen nach Hause ins Bett. Die Thermoskanne geht über Nacht ins Fingerabdrucklabor; einer Ihrer Laborplätze ist bis etwa Mittag belegt.',
            ),
            lab: 'a-lr-prints',
          },
          {
            id: 'fk-lr-dawn', label: L('Watch Bakkevei at dawn', 'Şafakta Bakkevei’yi gözle', 'Bakkevei im Morgengrauen'), minutes: 120,
            text: L(
              'At half past six you sit in a borrowed car at the bottom of Bakkevei with the wipers off and watch the houses wake up until the bin lorry has been. You start the day two hours late.',
              'Altı buçukta Bakkevei’nin dibinde ödünç bir arabada, silecekler kapalı oturur, çöp kamyonu gelip geçene kadar evlerin uyanışını izlersin. Güne iki saat geç başlarsın.',
              'Um halb sieben sitzen Sie in einem geliehenen Wagen unten an der Bakkevei, die Scheibenwischer aus, und sehen zu, wie die Häuser aufwachen, bis der Müllwagen durch ist. Sie beginnen den Tag zwei Stunden später.',
            ),
            grants: { evidence: ['ev-lr-bag'] },
          },
        ],
      },
    },
    {
      id: 'n1-lr-porter', afterDay: 1, requires: { deductions: ['d-lr-flask'] },
      title: L('A call from the lodge', 'Kulübeden bir telefon', 'Ein Anruf aus der Loge'),
      text: L(
        'At 23:05 Radio Hallstedt plays an old tape of Night Requests, Lise’s voice from another winter. At 23:30 the night desk puts through the porter, Ivar Sætre. “Twenty-two years I’ve locked that door, Detective. Nobody came in that night who isn’t in my book. Whatever it was, it came in with somebody I wrote down.”',
        'Saat 23:05’te Radio Hallstedt eski bir Gece İstekleri bandı çalıyor; başka bir kıştan Lise’nin sesi. 23:30’da gece nöbeti kapıcı Ivar Sætre’yi bağlıyor. “Yirmi iki yıldır o kapıyı ben kilitlerim, Komiser. O gece defterime yazmadığım kimse girmedi. Her ne idiyse, benim yazdığım biriyle birlikte içeri girdi.”',
        'Um 23:05 Uhr spielt Radio Hallstedt ein altes Band der Nachtwünsche, Lises Stimme aus einem anderen Winter. Um 23:30 Uhr stellt die Wache den Pförtner Ivar Sætre durch. „Zweiundzwanzig Jahre schließe ich diese Tür ab. In der Nacht kam niemand rein, der nicht in meinem Buch steht. Was es auch war, es kam mit jemandem rein, den ich aufgeschrieben habe.“',
      ),
    },
    {
      id: 'n-lr-day1', afterDay: 1,
      title: L('Night desk', 'Gece nöbeti', 'Nachtdienst'),
      text: L(
        'The night desk leaves a note: the prosecutor will sign it as a natural death at half past four on Thursday. Underneath, in another hand: “Hallstedt Tidende rang. They want a line about the silence.”',
        'Nöbetçi amir bir not bırakmış: savcı perşembe dört buçukta dosyayı doğal ölüm diye imzalayacak. Altında başka bir el yazısıyla: “Hallstedt Tidende aradı. Sessizlik hakkında bir cümle istiyorlar.”',
        'Der Nachtdienst hinterlässt einen Zettel: Die Staatsanwältin unterschreibt am Donnerstag um halb fünf einen natürlichen Tod. Darunter, in anderer Schrift: „Hallstedt Tidende hat angerufen. Die wollen einen Satz zur Stille.“',
      ),
    },
  ],

  // A sensible first-timer's day 1: reads the doctor, goes to the studio, guesses "his heart" once, files it right,
  // then finds whose flask it was. Early win: "Not his heart" in the first hour.
  newcomerPath: {
    firstWinBy: 150,
    firstWinRealMinutes: 10,
    minConfirmedDay1: 2,
    steps: [
      { do: 'collect', evidence: 'ev-lr-doctor', fact: 'f-lr-sick' },
      { do: 'travel', to: 'loc-lr-studio' },
      { do: 'inspect', zone: 'z-lr-chair' },
      { do: 'detail', zone: 'z-lr-chair', detail: 'dt-lr-pillbox' },
      { do: 'detail', zone: 'z-lr-chair', detail: 'dt-lr-leaflet' },
      { do: 'wrongDeduce', deduction: 'd-lr-poisoned', fills: { pills: 'f-lr-pillbox', signs: 'f-lr-leaflet', sick: 'f-lr-sick', how: 'o-heart' } },
      { do: 'deduce', deduction: 'd-lr-poisoned', fills: { pills: 'f-lr-pillbox', signs: 'f-lr-leaflet', sick: 'f-lr-sick', how: 'o-poison' } },
      { do: 'inspect', zone: 'z-lr-flask' },
      { do: 'detail', zone: 'z-lr-flask', detail: 'dt-lr-flask' },
      { do: 'lab', analysis: 'a-lr-flask' },
      { do: 'collect', evidence: 'ev-lr-oda1', fact: 'f-lr-oda-flask' },
      { do: 'interview', suspect: 'kristoffer' },
      { do: 'topic', suspect: 'kristoffer', topic: 't-studio' },
      { do: 'wrongPresent', suspect: 'kristoffer', claim: 'c-lr-kris-never', item: 'f-lr-sick' },
      { do: 'leave', suspect: 'kristoffer' },
      { do: 'deduce', deduction: 'd-lr-flask', fills: { flask: 'f-lr-flask-lise', given: 'f-lr-oda-flask', who: 'lise' } },
      { do: 'endDay' },
    ],
  },

  // A scripted perfect run (all three stars). The validator replays it under the real rules.
  idealPath: [
    // ── day 1 (Wednesday): the papers, the control room, the studio; the newsreader, the stairs, Lise; the lodge
    // and the honey jar
    { do: 'collect', evidence: 'ev-lr-doctor', fact: 'f-lr-sick' },
    { do: 'collect', evidence: 'ev-lr-oda1', fact: 'f-lr-voice-2205' },
    { do: 'collect', evidence: 'ev-lr-oda1', fact: 'f-lr-oda-flask' },
    { do: 'collect', evidence: 'ev-lr-oda1', fact: 'f-lr-oda-saw-kris' },
    { do: 'collect', evidence: 'ev-lr-porterbook', fact: 'f-lr-called-back' },
    { do: 'collect', evidence: 'ev-lr-incident', fact: 'f-lr-deadair' },
    { do: 'deduce', deduction: 'd-lr-swap', fills: { voice: '22:05', lost: 'f-lr-voice-2205', door: 'f-lr-called-back', when: 'o-late' } },
    { do: 'travel', to: 'loc-lr-control' },
    { do: 'inspect', zone: 'z-lr-tape' },
    { do: 'lab', analysis: 'a-lr-tape' },
    { do: 'inspect', zone: 'z-lr-console' },
    { do: 'detail', zone: 'z-lr-console', detail: 'dt-lr-talkback' },
    { do: 'travel', to: 'loc-lr-studio' },
    { do: 'inspect', zone: 'z-lr-chair' },
    { do: 'detail', zone: 'z-lr-chair', detail: 'dt-lr-pillbox' },
    { do: 'detail', zone: 'z-lr-chair', detail: 'dt-lr-leaflet' },
    { do: 'deduce', deduction: 'd-lr-poisoned', fills: { pills: 'f-lr-pillbox', signs: 'f-lr-leaflet', sick: 'f-lr-sick', how: 'o-poison' } },
    { do: 'inspect', zone: 'z-lr-flask' },
    { do: 'detail', zone: 'z-lr-flask', detail: 'dt-lr-flask' },
    { do: 'deduce', deduction: 'd-lr-flask', fills: { flask: 'f-lr-flask-lise', given: 'f-lr-oda-flask', who: 'lise' } },
    { do: 'inspect', zone: 'z-lr-desk' },
    { do: 'detail', zone: 'z-lr-desk', detail: 'dt-lr-sleeve' },
    { do: 'lab', analysis: 'a-lr-flask' },
    { do: 'interview', suspect: 'kristoffer' },
    { do: 'topic', suspect: 'kristoffer', topic: 't-studio' },
    { do: 'present', suspect: 'kristoffer', claim: 'c-lr-kris-never', item: 'f-lr-oda-saw-kris' },
    { do: 'topic', suspect: 'kristoffer', topic: 't-evening' },
    { do: 'leave', suspect: 'kristoffer' },
    { do: 'deduce', deduction: 'd-lr-kris', fills: { time: '23:44', record: 'f-lr-bolero', found: 'f-lr-kris-saw', who: 'kristoffer', state: 'o-sick' } },
    { do: 'travel', to: 'loc-lr-news' },
    { do: 'inspect', zone: 'z-lr-stairs' },
    { do: 'detail', zone: 'z-lr-stairs', detail: 'dt-lr-butts' },
    { do: 'inspect', zone: 'z-lr-pigeons' },
    { do: 'deduce', deduction: 'd-lr-deadair', fills: { time: '00:21', desk: 'f-lr-talkback', with: 'f-lr-stairs-butts', who: 'oda' } },
    { do: 'labCollect' },
    { do: 'collect', evidence: 'ev-lr-tapelog', fact: 'f-lr-tape-lent' },
    { do: 'collect', evidence: 'ev-lr-tapelog', fact: 'f-lr-tape-torbjorn' },
    { do: 'collect', evidence: 'ev-lr-tapelog', fact: 'f-lr-tape-yellow' },
    { do: 'interview', suspect: 'lise' },
    { do: 'topic', suspect: 'lise', topic: 't-flask' },
    { do: 'present', suspect: 'lise', claim: 'c-lr-lise-left', item: 'f-lr-tape-lent' },
    { do: 'press', suspect: 'lise', claim: 'c-lr-lise-same' },
    { do: 'topic', suspect: 'lise', topic: 't-voice' },
    { do: 'topic', suspect: 'lise', topic: 't-husband' },
    { do: 'press', suspect: 'lise', claim: 'c-lr-lise-fetched' },
    { do: 'leave', suspect: 'lise' },
    { do: 'collect', evidence: 'ev-lr-ent', fact: 'f-lr-laryngitis' },
    { do: 'travel', to: 'loc-lr-house' },
    { do: 'inspect', zone: 'z-lr-shelf' },
    { do: 'detail', zone: 'z-lr-shelf', detail: 'dt-lr-tag' },
    { do: 'lab', analysis: 'a-lr-jar' },
    { do: 'endDay' },

    // ── day 2 (Thursday): the flask and the jar back overnight; the honey, the target, the warrant; the garage, the
    // pegs and the bin; the husband; the personnel file
    { do: 'nightChoice', option: 'fk-lr-lab' },
    { do: 'labCollect' },
    { do: 'collect', evidence: 'ev-lr-flaskreport', fact: 'f-lr-sediment' },
    { do: 'collect', evidence: 'ev-lr-flaskreport', fact: 'f-lr-blue-dye' },
    { do: 'deduce', deduction: 'd-lr-honey', fills: { where: 'f-lr-sediment', made: 'f-lr-made-1730', when: 'o-home' } },
    { do: 'deduce', deduction: 'd-lr-target', fills: { jar: 'f-lr-jar-dosed', eats: 'f-lr-lise-honey', made: '17:30', who: 'lise' } },
    { do: 'lab', analysis: 'a-lr-hr' },
    { do: 'inspect', zone: 'z-lr-garage' },
    { do: 'detail', zone: 'z-lr-garage', detail: 'dt-lr-box' },
    { do: 'deduce', deduction: 'd-lr-blue', fills: { his: 'f-lr-pillbox', dye: 'f-lr-blue-dye', rx: 'f-lr-gerd-bottle', who: 'p-gerd' } },
    { do: 'inspect', zone: 'z-lr-pegs' },
    { do: 'detail', zone: 'z-lr-pegs', detail: 'dt-lr-pocket' },
    { do: 'inspect', zone: 'z-lr-bin' },
    { do: 'detail', zone: 'z-lr-bin', detail: 'dt-lr-oldjar' },
    { do: 'inspect', zone: 'z-lr-lbureau' },
    { do: 'detail', zone: 'z-lr-lbureau', detail: 'dt-lr-deeds' },
    { do: 'deduce', deduction: 'd-lr-jar', fills: { bought: 'f-lr-receipt', old: 'f-lr-old-jar', tag: 'f-lr-tag', who: 'torbjorn' } },
    { do: 'travel', to: 'loc-lr-lodge' },
    { do: 'inspect', zone: 'z-lr-lodgedesk' },
    { do: 'detail', zone: 'z-lr-lodgedesk', detail: 'dt-lr-pad' },
    { do: 'deduce', deduction: 'd-lr-door', fills: { time: '22:52', asked: 'f-lr-tape-torbjorn', note: 'f-lr-pad-note', who: 'torbjorn' } },
    { do: 'interview', suspect: 'torbjorn' },
    { do: 'topic', suspect: 'torbjorn', topic: 't-honey' },
    { do: 'present', suspect: 'torbjorn', claim: 'c-lr-tor-never', item: 'f-lr-receipt' },
    { do: 'leave', suspect: 'torbjorn' },
    { do: 'labCollect' },
    { do: 'collect', evidence: 'ev-lr-hrnote', fact: 'f-lr-hr-enquiry' },
    { do: 'deduce', deduction: 'd-lr-why', fills: { asked: 'f-lr-divorce', house: 'f-lr-house-hers', paid: 'f-lr-hr-enquiry', who: 'torbjorn' } },
    { do: 'deduce', deduction: 'd-lr-night', order: ['k1', 'k2', 'k3', 'k4', 'k5', 'k6', 'k7', 'k8'], outlier: 'k9' },
    {
      do: 'finale', accused: 'torbjorn',
      answers: ['d-lr-honey', 'd-lr-jar', 'd-lr-blue', 'f-lr-gerd-bottle', 'd-lr-door', 'd-lr-target', 'f-lr-jar-dosed', 'd-lr-why'],
    },
  ],
};
