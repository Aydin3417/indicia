// SERVER-ONLY. First Snow — v2 game layer: clock, availability, finale (pair rounds, decoys, the accused's
// counter-move), the night after day 1 (a fork), the newcomer's first day and the scripted ideal run.
// Two days. Day 1 makes it a murder before the snow, finds the boy at the ladder, and catches the boy's mother in a
// lie: she sat in the car park until 23:08. At the end of it two theories are alive (the mother, with seventeen years
// of grief and an hour in the dark; the sauna master, whose name is on the 2009 rota but who signed out at 22:05 and
// "came back at 06:15"). Day 2 splits them: the pier gate's codes, the sauna's thermometer, the first officer's photos.
import type { CaseV2 } from '../../engine/types.ts';
import { L } from '../text.ts';
import { facts } from './facts.ts';
import { scenes } from './scenes.ts';
import { deductions } from './deductions.ts';

export const nordbadV2Layer: CaseV2 = {
  clock: {
    // Friday and Saturday: the coroner's officer signs on Saturday evening; the memorial swim is on Sunday
    days: 2,
    minutesPerDay: 450,
    dayStart: '09:00',
    labSlots: 2,
    // raising a topic is a question too (as in the other full cases)
    costs: { openTopic: 5, closeUp: 25 },
    startLocationId: null,
    availability: {
      henny: [
        { day: 1, from: 90, note: L('Asleep after a night shift until 10:30', 'Gece nöbetinden sonra 10:30’a kadar uyuyor', 'Schläft nach einer Nachtschicht bis 10:30') },
        { day: 2 },
      ],
      marit: [
        { day: 1, from: 270, note: L('On the fish auction floor until 13:30', '13:30’a kadar balık mezadında', 'Bis 13:30 in der Fischauktionshalle') },
        { day: 2 },
      ],
    },
  },

  facts,
  scenes,
  deductions,

  finale: {
    intro: L(
      'The prosecutor gives you one hour with the accused and a lawyer. Five defences, two tries each. A confirmed deduction speaks louder than a single fact.',
      'Savcı sana sanık ve avukatıyla bir saat veriyor. Beş savunma, her birine iki hak. Doğrulanmış bir çıkarım tek bir bulgudan daha ağır basar.',
      'Die Staatsanwaltschaft gibt Ihnen eine Stunde mit der angeklagten Person und ihrem Anwalt. Fünf Verteidigungen, je zwei Versuche. Eine bestätigte Schlussfolgerung wiegt schwerer als ein einzelner Befund.',
    ),
    rounds: [
      {
        id: 'r-nb-opportunity', kind: 'opportunity',
        defence: L('I signed out at five past ten. Ilse found me lighting the stove at a quarter past six. I wasn’t there when he went in.', 'Onu beş geçe çıkışımı yazdım. Ilse beni altıyı çeyrek geçe sobayı yakarken buldu. Denize girdiğinde orada değildim.', 'Ich habe mich um fünf nach zehn ausgetragen. Um Viertel nach sechs hat Ilse mich beim Anheizen gefunden. Als er ins Wasser ging, war ich nicht da.'),
        prompt: L('Show that he never left the bathhouse that night.', 'O gece sauna evinden hiç çıkmadığını göster.', 'Zeigen Sie, dass er das Badehaus in jener Nacht nie verlassen hat.'),
        accept: ['d-nb-morning', 'd-nb-nobody', 'f-nb-pier-none', 'ev-nb-pierlog'],
        assist: ['d-nb-morning'], refutes: ['s-nb-viggo-0615'],
        decoys: ['d-nb-car', 'f-nb-marit-swim', 'f-nb-ilse-0638'],
        win: L('(He rubs at the soot in his fingers, harder.) A keypad. Tor had it fitted for Elias. It was meant to keep count of the swimmers.', '(Parmaklarındaki isi daha sert ovar.) Bir tuş takımı. Tor onu Elias için taktırmıştı. Yüzücüleri saysın diye.', '(Er reibt fester an dem Ruß in seinen Fingern.) Ein Tastenfeld. Tor hat es wegen Elias einbauen lassen. Es sollte die Schwimmer zählen.'),
        lose: L('Members come and go by that gate all night in summer. Nobody minds a number on a list.', 'Yazın üyeler bütün gece o kapıdan girip çıkar. Listedeki bir numarayı kimse umursamaz.', 'Im Sommer gehen die Mitglieder die ganze Nacht durch dieses Tor ein und aus. Eine Nummer auf einer Liste stört niemanden.'),
      },
      {
        id: 'r-nb-means', kind: 'means',
        defence: L('He was sixty-eight, the rungs were iced and there was aquavit on the rail. He slipped. The sea did the rest.', 'Altmış sekiz yaşındaydı, basamaklar buz tutmuştu, korkulukta akvavit vardı. Kaydı. Gerisini deniz yaptı.', 'Er war achtundsechzig, die Sprossen waren vereist, auf dem Geländer stand Aquavit. Er ist ausgerutscht. Den Rest hat das Meer besorgt.'),
        prompt: L('Show that he was struck before he went under.', 'Suya batmadan önce vurulduğunu göster.', 'Zeigen Sie, dass er geschlagen wurde, bevor er unterging.'),
        // two pieces: the conclusion, and a thing from the wound or the hook that bears it out
        accept: ['d-nb-blow'],
        pair: {
          accept: ['f-nb-rust', 'f-nb-drowned-alive', 'f-nb-hook-hair', 'f-nb-hook-wiped', 'f-nb-hook-peg'],
          half: L('(The lawyer turns a page.) That is your reading, Detective. Show the court the thing you read it from.', '(Avukat bir sayfa çevirir.) Bu sizin yorumunuz, Komiser. Mahkemeye neyi okuyarak bu sonuca vardığınızı gösterin.', '(Der Anwalt blättert um.) Das ist Ihre Deutung. Zeigen Sie dem Gericht, woraus Sie sie ableiten.'),
        },
        assist: ['d-nb-blow'],
        decoys: ['d-nb-time', 'f-nb-iced', 'f-nb-aquavit'],
        win: L('(His hand closes on nothing, around a shaft that isn’t there.) He came up the ladder with the sea running off him. I had it in my hand already.', '(Eli, orada olmayan bir sapın çevresinde boşluğu kavrar.) Üstünden sular süzülerek merdivenden çıktı. Kanca zaten elimdeydi.', '(Seine Hand schließt sich um nichts, um einen Schaft, der nicht da ist.) Er kam die Leiter herauf, das Meerwasser lief an ihm herunter. Den Haken hatte ich schon in der Hand.'),
        lose: L('A bruise on an old man on an iced ladder. Every winter, Detective. Ask the harbourmaster.', 'Buzlu bir merdivende yaşlı bir adamda bir morluk. Her kış olur, Komiser. Liman başkanına sorun.', 'Ein Bluterguss bei einem alten Mann auf einer vereisten Leiter. Jeden Winter. Fragen Sie den Hafenmeister.'),
      },
      {
        id: 'r-nb-lie', kind: 'lie',
        defence: L('I stayed to talk, and I fell asleep on the top bench. I never saw him go in. That isn’t a crime.', 'Konuşmak için kaldım, üst bankta uyuyakaldım. Denize girdiğini hiç görmedim. Bu suç değil.', 'Ich bin zum Reden geblieben und auf der oberen Bank eingeschlafen. Ich habe nicht gesehen, wie er ins Wasser ging. Das ist kein Verbrechen.'),
        prompt: L('Show that someone was awake in that sauna all night.', 'O saunada bütün gece birinin uyanık olduğunu göster.', 'Zeigen Sie, dass in dieser Sauna die ganze Nacht jemand wach war.'),
        accept: ['d-nb-fire', 'd-nb-night', 'f-nb-stove-fed', 'f-nb-fed-again', 'ev-nb-saunalog', 'f-nb-sparks-2345'],
        assist: ['d-nb-fire'], refutes: ['s-nb-viggo-slept'],
        decoys: ['d-nb-time', 'f-nb-ash-full', 'f-nb-office-2300'],
        // W41-D (P1 #7): the answer may be the sparks, the readings or a conclusion: the reply names none of them
        win: L('(He looks at his hands, black in every crease.) A stove goes out if you sleep. I fed it. All night, I fed it.', '(Her kırışığı kapkara ellerine bakar.) Uyursan soba söner. Ben besledim. Bütün gece besledim.', '(Er sieht auf seine Hände, schwarz in jeder Falte.) Wer schläft, dem geht der Ofen aus. Ich habe nachgelegt. Die ganze Nacht.'),
        lose: L('A stove holds its heat for hours, Detective. A warm sauna doesn’t mean anyone was awake in it.', 'Bir soba sıcaklığını saatlerce tutar, Komiser. Sauna sıcak diye içinde birinin uyanık olduğu anlaşılmaz.', 'Ein Ofen hält seine Wärme stundenlang. Eine warme Sauna heißt nicht, dass darin jemand wach war.'),
      },
      {
        id: 'r-nb-staging', kind: 'staging',
        defence: L('Henny Sørli sat out there in the dark for an hour with seventeen years of hate. Ask her what she did with it.', 'Henny Sørli on yedi yıllık nefretiyle bir saat orada karanlıkta oturdu. Ona sorun, onunla ne yaptı.', 'Henny Sørli saß eine Stunde da draußen im Dunkeln, mit siebzehn Jahren Hass. Fragen Sie sie, was sie damit gemacht hat.'),
        prompt: L('Show that she never came back, and who went through Tor’s office instead.', 'Henny’nin hiç geri dönmediğini ve Tor’un ofisine onun yerine kimin girdiğini göster.', 'Zeigen Sie, dass sie nie zurückkam, und wer stattdessen in Tors Büro war.'),
        accept: ['d-nb-henny'],
        pair: {
          accept: ['f-nb-letter-found', 'ev-nb-letter', 'f-nb-envelope-empty', 'f-nb-office-2300'],
          half: L('(The lawyer, smoothly.) So the lady drove home. Then somebody else was in that office. Show the court who.', '(Avukat, pürüzsüz bir sesle.) Demek hanımefendi eve gitti. O hâlde o ofise başka biri girdi. Mahkemeye kim olduğunu gösterin.', '(Der Anwalt, glatt.) Die Dame ist also nach Hause gefahren. Dann war jemand anderes in dem Büro. Zeigen Sie dem Gericht, wer.'),
        },
        assist: ['d-nb-henny'],
        decoys: ['d-nb-car', 'f-nb-tor-2305', 'd-nb-marit'],
        win: L('He’d left it on his desk in an envelope with her name on it, like a bill. I read it under his lamp while he stood on the deck.', 'Masasında, üstünde onun adı olan bir zarfın içinde, fatura gibi bırakmıştı. O güvertede dururken lambasının altında okudum.', 'Er hatte den Brief auf dem Schreibtisch liegen lassen, in einem Umschlag mit ihrem Namen, wie eine Rechnung. Ich habe ihn unter seiner Lampe gelesen, während er draußen auf dem Deck stand.'),
        lose: L('Anyone with a member’s key could walk into that office. Half the club did, that night.', 'Üye anahtarı olan herkes o ofise girebilirdi. O gece kulübün yarısı girdi.', 'Jeder mit einem Mitgliedsschlüssel kam in dieses Büro. In jener Nacht war der halbe Club drin.'),
      },
      {
        id: 'r-nb-motive', kind: 'motive',
        defence: L('Why would I hurt Tor? He saved my life once. Everybody at Nordbad knows that.', 'Tor’a neden zarar vereyim? Bir zamanlar hayatımı kurtardı. Nordbad’da bunu herkes bilir.', 'Warum sollte ich Tor etwas antun? Er hat mir einmal das Leben gerettet. Das weiß im Nordbad jeder.'),
        prompt: L('Show what Sunday would have cost him.', 'Pazarın ona neye mal olacağını göster.', 'Zeigen Sie, was ihn der Sonntag gekostet hätte.'),
        accept: ['d-nb-why', 'f-nb-letter-truth', 'f-nb-rota-2009', 'f-nb-viggo-duty'],
        assist: ['d-nb-why'], refutes: ['s-nb-viggo-2009'],
        decoys: ['d-nb-elias', 'f-nb-marit-banned', 'f-nb-henny-blame'],
        win: L('(He takes the bronze coin out of his pocket and puts it on the table.) Twelve children on Saturdays. They call it Elias’s course. They’d have learned whose ladder it was.', '(Cebinden bronz jetonu çıkarıp masaya koyar.) Cumartesileri on iki çocuk. Ona Elias’ın kursu diyorlar. O gece merdivende kimin olduğunu öğreneceklerdi.', '(Er nimmt die Bronzemünze aus der Tasche und legt sie auf den Tisch.) Zwölf Kinder, jeden Samstag. Sie nennen ihn den Elias-Kurs. Sie hätten erfahren, wer an jener Leiter stand.'),
        lose: L('That was seventeen years ago, Detective. Everyone at Nordbad has a story about that winter.', 'Üstünden on yedi yıl geçti, Komiser. Nordbad’da herkesin o kışa dair anlatacak bir hikâyesi var.', 'Das ist siebzehn Jahre her. Im Nordbad hat jeder eine Geschichte über diesen Winter.'),
      },
    ],
    // the accused's counter-move: the pier was trampled before anyone looked, so the snow "proves nothing"
    counter: {
      afterRound: 'r-nb-opportunity',
      defence: L(
        '(He slides a paper across the table.) Your own officer’s note, Detective. “07:05, ambulance crew on the pier: prints not preserved.” Nobody can say what that snow looked like.',
        '(Masanın üstünden bir kâğıt iter.) Kendi polisinizin notu, Komiser. “07:05, ambulans ekibi iskelede: izler korunamadı.” O karın neye benzediğini kimse söyleyemez.',
        '(Er schiebt ein Blatt über den Tisch.) Die Notiz Ihres eigenen Beamten. „07:05, Rettungsdienst auf dem Steg: Spuren nicht gesichert.“ Niemand kann sagen, wie dieser Schnee aussah.',
      ),
      exhibit: L('First officer’s note, Friday: “07:05 ambulance crew on the pier: prints not preserved. — PC T. Haug”', 'İlk gelen polisin notu, cuma: “07:05 ambulans ekibi iskelede: izler korunamadı. — Polis Memuru T. Haug”', 'Notiz des ersten Beamten am Ort, Freitag: „07:05 Rettungsdienst auf dem Steg: Spuren nicht gesichert. – Polizeimeister T. Haug“'),
      accept: ['f-nb-one-line', 'f-nb-clean-pier', 'f-nb-van-snow', 'f-nb-sauna-80', 'f-nb-hour-to-heat', 'f-nb-fed-again', 'd-nb-night', 'd-nb-van'],
      win: L('(He looks at the paper for a long time, then turns it face down.)', '(Kâğıda uzun uzun bakar, sonra yüzüstü çevirir.)', '(Er sieht lange auf das Blatt, dann dreht er es um.)'),
      lose: L('(The lawyer nods.) Then all you have is a keypad, and an old woman’s list.', '(Avukat başını sallar.) O hâlde elinizde bir tuş takımıyla yaşlı bir kadının listesinden başka bir şey yok.', '(Der Anwalt nickt.) Dann haben Sie nur ein Tastenfeld und die Liste einer alten Frau.'),
    },
    confession: {
      line: L(
        'He came up the ladder with the sea running off him and said, “Sunday, Viggo. You’ll stand next to me.” The hook was in my hand. Then it snowed, and I sat by his stove all night because I couldn’t walk past him. … Seventeen years sober, a course with the boy’s name on it. I paid for all of it with the one man who covered for me.',
        'Üstünden sular süzülerek merdivenden çıktı ve “Pazar, Viggo. Yanımda duracaksın,” dedi. Kanca elimdeydi. Sonra kar yağdı; onu orada bırakıp yürüyüp gidemedim, bütün gece sobasının başında oturdum. … On yedi yıl ayıklık, çocuğun adını taşıyan bir kurs. Hepsinin bedelini, beni koruyan tek adama ödettim.',
        'Er kam die Leiter herauf, das Meerwasser lief an ihm herunter, und sagte: „Sonntag, Viggo. Du stehst neben mir.“ Der Haken war in meiner Hand. Dann fing es an zu schneien, und ich saß die ganze Nacht an seinem Ofen, weil ich nicht an ihm vorbeigehen konnte. … Siebzehn Jahre trocken, ein Kurs mit dem Namen des Jungen. Bezahlt habe ich das alles mit dem einen Mann, der mich gedeckt hat.',
      ),
      statementId: 's-nb-viggo-confession',
    },
    innocents: {
      henny: {
        defence: L('I drove home at eight minutes past eleven. Your own barrier says so.', 'On biri sekiz geçe eve gittim. Sizin bariyeriniz de öyle söylüyor.', 'Ich bin um acht nach elf nach Hause gefahren. Das sagt Ihre eigene Schranke.'),
        collapse: L(
          'Henny Sørli’s car was through the barrier a minute before Tor keyed open the ladder gate, and no code opened the pier gate again until morning. The charge falls apart, and the one who kept the stove warm all night is still out there.',
          'Henny Sørli’nin arabası, Tor merdiven kapısını açmadan bir dakika önce bariyerden çıkmıştı; sabaha kadar da iskele kapısını hiçbir şifre açmadı. Suçlama dağılıyor; bütün gece sobayı sıcak tutan kişi hâlâ dışarıda.',
          'Henny Sørlis Wagen war eine Minute durch die Schranke, bevor Tor das Leitertor per Code öffnete, und bis zum Morgen öffnete kein Code mehr das Stegtor. Die Anklage bricht zusammen, und wer die ganze Nacht den Ofen heiß hielt, ist noch auf freiem Fuß.',
        ),
      },
      marit: {
        defence: L('I was at home on Strandvei when he went in. My watch was on my wrist the whole time.', 'Denize girdiğinde Strandvei’de evdeydim. Saatim hep bileğimdeydi.', 'Als er ins Wasser ging, war ich zu Hause in der Strandvei. Meine Uhr war die ganze Zeit an meinem Handgelenk.'),
        collapse: L(
          'Marit Ek’s watch was at rest on Strandvei from 22:09 to 23:31, and the harbour camera put her in the sea at the slipway after that, three hundred metres from the pier. She broke the club’s ban; she broke nothing else. The prosecutor withdraws the charge.',
          'Marit Ek’in saati 22:09’dan 23:31’e kadar Strandvei’de hareketsizdi; liman kamerası da onu daha sonra, iskeleden üç yüz metre ötede kızakta denizde gösteriyor. Kulübün yasağını çiğnedi; başka hiçbir şeyi değil. Savcı suçlamayı geri çekiyor.',
          'Marit Eks Uhr rührte sich von 22:09 bis 23:31 nicht aus der Strandvei, danach zeigt die Hafenkamera sie an der Slipanlage im Meer, dreihundert Meter vom Steg. Sie hat das Verbot des Clubs gebrochen, sonst nichts. Die Staatsanwaltschaft zieht die Anklage zurück.',
        ),
      },
    },
    // 9 of the 12 questions: the airtight case may skip the side question and two others
    // two days: the Clock star asks for a fifth of the budget left (a quarter would leave day 2 no room for its labs)
    stars: { proofDeductions: 0.75, clockRemaining: 0.2 },
  },

  // The first story event whose requirement is met fires; the fork is a separate channel.
  nightEvents: [
    {
      // the fork: the sauna's readings overnight, or the pier at dawn with the woman who found him
      id: 'n1-nb-fork', afterDay: 1, requires: { deductions: ['d-nb-blow'] },
      title: L('Two calls after nine', 'Dokuzdan sonra iki telefon', 'Zwei Anrufe nach neun'),
      text: L(
        'At 21:15 the club’s treasurer rings: she can export the sauna thermometer’s readings overnight if someone signs the request. At 21:40 Ilse Varga rings. “I come along that pier at twenty to seven every morning. Come with me tomorrow, Detective. I want to see it again with you.”',
        'Saat 21:15’te kulübün saymanı arıyor: biri talebi imzalarsa sauna termometresinin ölçümlerini gece çıkarabilirmiş. 21:40’ta Ilse Varga arıyor. “Her sabah yediye yirmi kala o iskeleden yürürüm. Yarın benimle gelin, Komiser. Bir kez de sizinle görmek istiyorum.”',
        'Um 21:15 ruft die Kassenwartin des Clubs an. Wenn jemand den Antrag unterschreibt, exportiert sie die Messwerte des Saunathermometers über Nacht. Um 21:40 ruft Ilse Varga an. „Ich gehe jeden Morgen um zwanzig vor sieben über diesen Steg. Kommen Sie morgen mit. Ich will es noch einmal sehen, mit Ihnen.“',
      ),
      choice: {
        prompt: L('What do you do with tonight?', 'Bu geceyi neye ayırıyorsun?', 'Wofür nutzen Sie den Abend?'),
        options: [
          {
            id: 'fk-nb-data', label: L('Sign for the sauna’s readings', 'Saunanın ölçümleri için imza at', 'Saunamesswerte beantragen'),
            text: L(
              'You sign at the desk and go home to bed. The sauna’s night readings are exported overnight and reach you by about 11:00; until then one of your lab lines is busy. Ilse walks the pier without you.',
              'Karakolda imzayı atıp eve, yatağına gidersin. Saunanın gece ölçümleri sabaha çıkarılır, saat 11:00 gibi elinde olur; o saate kadar laboratuvar hatlarından biri meşgul. Ilse iskelede sensiz yürür.',
              'Sie unterschreiben auf der Wache und gehen nach Hause ins Bett. Die Nachtwerte der Sauna werden exportiert und liegen gegen 11:00 bei Ihnen; bis dahin ist einer Ihrer Laborplätze belegt. Ilse geht ohne Sie über den Steg.',
            ),
            lab: 'a-nb-sauna',
          },
          {
            id: 'fk-nb-walk', label: L('Walk the pier with Ilse at dawn', 'Şafakta Ilse’yle iskelede yürü', 'Bei Tagesanbruch mit Ilse auf den Steg'), minutes: 120,
            text: L(
              'At twenty to seven you key in at the gate behind Ilse Varga and walk the pier at her pace, counting; then she wants it typed and signed at the station, every word. You get what she saw that morning, and you start the day two hours late, with less room for the Clock star. Nobody signs for the sauna’s readings: the treasurer will want a reason first.',
              'Yediye yirmi kala Ilse Varga’nın arkasından kapıya şifreyi girer, iskelede onun adımlarıyla, sayarak yürürsün; sonra o, söylediklerinin karakolda kelimesi kelimesine yazılıp imzalanmasını ister. O sabah gördüklerini alırsın, ama güne iki saat geç başlarsın, ★ için vaktin daralır. Saunanın ölçümleri için kimse imza atmaz: sayman önce bir sebep isteyecek.',
              'Um zwanzig vor sieben tippen Sie hinter Ilse Varga den Code ins Tor und gehen in ihrem Tempo den Steg entlang, zählend. Danach will sie alles auf der Wache zu Protokoll geben und unterschreiben, jedes Wort. Sie bekommen, was sie an jenem Morgen gesehen hat, aber Ihr Tag beginnt zwei Stunden später, und die Zeit für den ★ wird knapp. Die Saunamesswerte beantragt niemand: Die Kassenwartin will erst einen Grund.',
            ),
            grants: { evidence: ['ev-nb-ilse2'] },
          },
        ],
      },
    },
    {
      id: 'n1-nb-viggo', afterDay: 1, requires: { deductions: ['d-nb-elias'] },
      title: L('The sauna master rings', 'Sauna sorumlusu arıyor', 'Der Saunameister ruft an'),
      text: L(
        'At 20:40 Viggo Strand rings the desk to ask whether the club may still hold Sunday’s memorial swim. He would like to light the sauna for it, “the way Tor would have wanted, Detective.”',
        'Saat 20:40’ta Viggo Strand emniyeti arayıp kulübün pazar günkü anma yüzüşünü yine de yapıp yapamayacağını soruyor. Onun için saunayı yakmak istiyormuş; “Tor da öyle isterdi, Komiser.”',
        'Um 20:40 ruft Viggo Strand auf der Wache an und fragt, ob der Club das Gedenkschwimmen am Sonntag noch abhalten darf. Er würde dafür gern die Sauna anheizen, „so, wie Tor es gewollt hätte“.',
      ),
    },
    {
      id: 'n-nb-day1', afterDay: 1,
      title: L('Night desk', 'Gece nöbeti', 'Nachtdienst'),
      text: L(
        'The night desk leaves a note: the coroner’s officer wants a decision by Saturday evening. Underneath, in another hand: “Harbourmaster rang. More snow from noon.”',
        'Nöbetçi amir bir not bırakmış: adli tıp memuru cumartesi akşamına kadar karar istiyor. Altında başka bir el yazısıyla: “Liman başkanı aradı. Öğleden sonra yine kar var.”',
        'Der Wachhabende hat eine Notiz hinterlassen: Die Rechtsmedizin will bis Samstagabend eine Entscheidung. Darunter, in anderer Handschrift: „Hafenmeister hat angerufen. Ab Mittag wieder Schnee.“',
      ),
    },
  ],

  // A sensible first-timer's day 1: goes out on the deck, guesses "slipped" once, looks again, then reads the gate and
  // the bench. Early win: "How he went into the sea" at about 10:00 (~5 real minutes).
  newcomerPath: {
    firstWinBy: 150,
    firstWinRealMinutes: 10,
    minConfirmedDay1: 2,
    steps: [
      { do: 'collect', evidence: 'ev-nb-doctor', fact: 'f-nb-bruise' },
      { do: 'travel', to: 'loc-nb-deck' },
      { do: 'inspect', zone: 'z-nb-ladder' },
      { do: 'detail', zone: 'z-nb-ladder', detail: 'dt-nb-rungs' },
      { do: 'inspect', zone: 'z-nb-hooks' },
      { do: 'detail', zone: 'z-nb-hooks', detail: 'dt-nb-hookhead' },
      { do: 'wrongDeduce', deduction: 'd-nb-blow', fills: { head: 'f-nb-bruise', hook: 'f-nb-hook-wiped', how: 'o-slip' } },
      { do: 'deduce', deduction: 'd-nb-blow', fills: { head: 'f-nb-bruise', hook: 'f-nb-hook-wiped', how: 'o-struck' } },
      { do: 'lab', analysis: 'a-nb-autopsy' },
      { do: 'inspect', zone: 'z-nb-bench' },
      { do: 'detail', zone: 'z-nb-bench', detail: 'dt-nb-towel' },
      { do: 'collect', evidence: 'ev-nb-weather', fact: 'f-nb-snow-start' },
      { do: 'collect', evidence: 'ev-nb-gatelog', fact: 'f-nb-gate-2309' },
      { do: 'deduce', deduction: 'd-nb-time', fills: { gate: '23:09', snow: '23:20', towel: 'f-nb-towel-under' } },
      { do: 'inspect', zone: 'z-nb-stove' },
      { do: 'detail', zone: 'z-nb-stove', detail: 'dt-nb-plate' },
      { do: 'travel', to: 'loc-nb-club' },
      { do: 'inspect', zone: 'z-nb-notice' },
      { do: 'detail', zone: 'z-nb-notice', detail: 'dt-nb-memorial' },
      { do: 'detail', zone: 'z-nb-notice', detail: 'dt-nb-cutting' },
      { do: 'interview', suspect: 'viggo' },
      { do: 'topic', suspect: 'viggo', topic: 't-morning' },
      { do: 'topic', suspect: 'viggo', topic: 't-night' },
      { do: 'wrongPresent', suspect: 'viggo', claim: 'c-nb-viggo-home', item: 'f-nb-towel-under' },
      { do: 'leave', suspect: 'viggo' },
      { do: 'endDay' },
    ],
  },

  // A scripted perfect run (all three stars). The validator replays it under the real rules.
  idealPath: [
    // ── day 1 (Friday): the deck, the snow, the club rooms, the car park, the mother
    { do: 'collect', evidence: 'ev-nb-weather', fact: 'f-nb-snow-start' },
    { do: 'collect', evidence: 'ev-nb-weather', fact: 'f-nb-snow-stop' },
    { do: 'collect', evidence: 'ev-nb-ilse', fact: 'f-nb-sauna-80' },
    { do: 'collect', evidence: 'ev-nb-ilse', fact: 'f-nb-ilse-0638' },
    { do: 'collect', evidence: 'ev-nb-doctor', fact: 'f-nb-bruise' },
    { do: 'travel', to: 'loc-nb-deck' },
    { do: 'inspect', zone: 'z-nb-ladder' },
    { do: 'collect', evidence: 'ev-nb-gatelog', fact: 'f-nb-gate-2309' },
    { do: 'collect', evidence: 'ev-nb-gatelog', fact: 'f-nb-gate-never' },
    { do: 'inspect', zone: 'z-nb-hooks' },
    { do: 'detail', zone: 'z-nb-hooks', detail: 'dt-nb-hookhead' },
    { do: 'deduce', deduction: 'd-nb-blow', fills: { head: 'f-nb-bruise', hook: 'f-nb-hook-wiped', how: 'o-struck' } },
    { do: 'lab', analysis: 'a-nb-autopsy' },
    { do: 'inspect', zone: 'z-nb-bench' },
    { do: 'detail', zone: 'z-nb-bench', detail: 'dt-nb-towel' },
    { do: 'deduce', deduction: 'd-nb-time', fills: { gate: '23:09', snow: '23:20', towel: 'f-nb-towel-under' } },
    { do: 'travel', to: 'loc-nb-club' },
    { do: 'inspect', zone: 'z-nb-book' },
    { do: 'collect', evidence: 'ev-nb-book', fact: 'f-nb-henny-signout' },
    { do: 'collect', evidence: 'ev-nb-book', fact: 'f-nb-viggo-signout' },
    { do: 'inspect', zone: 'z-nb-notice' },
    { do: 'detail', zone: 'z-nb-notice', detail: 'dt-nb-memorial' },
    { do: 'detail', zone: 'z-nb-notice', detail: 'dt-nb-cutting' },
    { do: 'deduce', deduction: 'd-nb-elias', fills: { boy: 'f-nb-memorial', said: 'f-nb-elias-2009', who: 'henny' } },
    { do: 'inspect', zone: 'z-nb-archive' },
    { do: 'detail', zone: 'z-nb-archive', detail: 'dt-nb-rota2009' },
    { do: 'travel', to: 'loc-nb-shore' },
    { do: 'inspect', zone: 'z-nb-barrier' },
    { do: 'collect', evidence: 'ev-nb-barrier', fact: 'f-nb-car-in' },
    { do: 'collect', evidence: 'ev-nb-barrier', fact: 'f-nb-car-2308' },
    { do: 'deduce', deduction: 'd-nb-car', fills: { in: '19:51', out: '23:08', proof: 'f-nb-car-2308', who: 'henny' } },
    { do: 'inspect', zone: 'z-nb-keypad' },
    { do: 'lab', analysis: 'a-nb-pier' },
    { do: 'interview', suspect: 'henny' },
    { do: 'topic', suspect: 'henny', topic: 't-night' },
    { do: 'present', suspect: 'henny', claim: 'c-nb-henny-home', item: 'f-nb-car-2308' },
    { do: 'leave', suspect: 'henny' },
    { do: 'endDay' },

    // ── day 2 (Saturday): the readings overnight, the lock company's log, the swimmer; then the sauna master
    { do: 'nightChoice', option: 'fk-nb-data' },
    { do: 'labCollect' },
    { do: 'collect', evidence: 'ev-nb-pierlog', fact: 'f-nb-pier-none' },
    { do: 'deduce', deduction: 'd-nb-henny', fills: { out: '23:08', gate: '23:09', pier: 'f-nb-pier-none', who: 'henny' } },
    { do: 'lab', analysis: 'a-nb-photos' },
    { do: 'interview', suspect: 'viggo' },
    { do: 'topic', suspect: 'viggo', topic: 't-2009' },
    { do: 'present', suspect: 'viggo', claim: 'c-nb-viggo-2009', item: 'f-nb-rota-2009' },
    { do: 'topic', suspect: 'viggo', topic: 't-tor' },
    { do: 'topic', suspect: 'viggo', topic: 't-night' },
    { do: 'topic', suspect: 'viggo', topic: 't-morning' },
    { do: 'leave', suspect: 'viggo' },
        { do: 'wait', minutes: 55 },
    { do: 'labCollect' },
    { do: 'collect', evidence: 'ev-nb-saunalog', fact: 'f-nb-stove-fed' },
    { do: 'collect', evidence: 'ev-nb-saunalog', fact: 'f-nb-fed-again' },
    { do: 'collect', evidence: 'ev-nb-photos', fact: 'f-nb-one-line' },
    { do: 'deduce', deduction: 'd-nb-fire', fills: { gate: 'f-nb-gate-never', fed: '23:40', proof: 'f-nb-stove-fed', who: 'o-other' } },
    { do: 'deduce', deduction: 'd-nb-nobody', fills: { late: '01:50', fed: 'f-nb-fed-again', stop: '00:50', pier: 'f-nb-one-line', so: 'o-inside' } },
    { do: 'deduce', deduction: 'd-nb-morning', fills: { who: 'viggo', pier: 'f-nb-pier-none', hot: 'f-nb-sauna-80', where: 'o-night' } },
    { do: 'travel', to: 'loc-nb-van' },
    { do: 'inspect', zone: 'z-nb-glove' },
    { do: 'detail', zone: 'z-nb-glove', detail: 'dt-nb-sheet' },
    { do: 'collect', evidence: 'ev-nb-letter', fact: 'f-nb-letter-truth' },
    { do: 'deduce', deduction: 'd-nb-why', fills: { duty: 'f-nb-rota-2009', sunday: 'f-nb-letter-truth', since: 'f-nb-viggo-school', who: 'viggo' } },
    { do: 'interview', suspect: 'viggo' },
    { do: 'present', suspect: 'viggo', claim: 'c-nb-viggo-home', item: 'd-nb-morning' },
    { do: 'leave', suspect: 'viggo' },
    { do: 'deduce', deduction: 'd-nb-night', order: ['k1', 'k2', 'k3', 'k4', 'k5', 'k6', 'k7', 'k8'], outlier: 'k9' },
    {
      do: 'finale', accused: 'viggo',
      answers: ['d-nb-morning', 'f-nb-sauna-80', 'd-nb-blow', 'f-nb-hook-wiped', 'd-nb-fire', 'd-nb-henny', 'f-nb-letter-found', 'd-nb-why'],
    },
  ],
};
