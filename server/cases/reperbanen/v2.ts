// SERVER-ONLY. Return to Sender — v2 game layer: clock, availability, finale (pair rounds, decoys, the accused's
// counter-move), the night after day 1 (a fork), the newcomer's first day and the scripted ideal run.
// Two days. Day 1 makes it a murder, reads the game by post and finds that the card to Gdańsk answers a move Halvor
// never read: he died on Thursday morning, not at night. At the end of it two theories are alive: the carer, whose log
// puts her alone with him in the morning and who has lied about it (the last number he dialled was her office), and the
// grandson, who let himself in that night, took money, has no morning, and walked past the very box the postmaster says
// the card came out of. The postmaster is the helpful witness who held the card back. Day 2 turns the postmark over:
// the card was stamped at his own counter before the office opened; the carer saw Halvor alive at 11:10; the round's
// handheld went silent for twenty-five minutes at number 14 and then opened the box where Halvor's letter to Oslo lay.
import type { CaseV2 } from '../../engine/types.ts';
import { L } from '../text.ts';
import { facts } from './facts.ts';
import { scenes } from './scenes.ts';
import { deductions } from './deductions.ts';

export const reperbanenV2Layer: CaseV2 = {
  clock: {
    // Friday and Saturday: the coroner's officer signs on Saturday at half past four
    days: 2,
    minutesPerDay: 450,
    dayStart: '09:00',
    labSlots: 2,
    // raising a topic is a question too (as in the other full cases)
    costs: { openTopic: 5, closeUp: 25 },
    startLocationId: null,
    availability: {
      sindre: [
        { day: 1, from: 180, note: L('Not answering his door until noon', 'Öğlene kadar kapısını açmıyor', 'Öffnet bis Mittag nicht die Tür') },
        { day: 2 },
      ],
    },
  },

  facts,
  scenes,
  deductions,

  finale: {
    intro: L(
      'The prosecutor gives you one hour with the accused and a lawyer, in the back room of the police station. Five defences, two tries each. A confirmed deduction speaks louder than a single fact.',
      'Savcı emniyetin arka odasında sana sanık ve avukatıyla bir saat veriyor. Beş savunma, her birine iki hak. Doğrulanmış bir çıkarım tek bir bulgudan daha ağır basar.',
      'Die Staatsanwaltschaft gibt Ihnen eine Stunde mit der beschuldigten Person und ihrem Rechtsbeistand, im Hinterzimmer der Wache. Fünf Verteidigungen, je zwei Versuche. Eine bestätigte Schlussfolgerung wiegt schwerer als ein einzelner Befund.',
    ),
    rounds: [
      {
        id: 'r-rp-opportunity', kind: 'opportunity',
        defence: L('Quarter past eleven, one letter through the flap, and on to number eighteen. I never set foot in that house.', 'On biri çeyrek geçe, aralıktan tek bir mektup, sonra on sekiz numaraya. O eve adımımı bile atmadım.', 'Viertel nach elf, ein Brief durch den Schlitz, und weiter zur Achtzehn. Ich habe das Haus nie betreten.'),
        prompt: L('Show that the round stopped at number 14, and for how long.', 'Dağıtımın 14 numarada durduğunu ve ne kadar durduğunu göster.', 'Zeigen Sie, dass die Runde bei Nummer 14 hielt, und wie lange.'),
        accept: ['d-rp-sender', 'f-rp-gap', 'ev-rp-scanner', 'd-rp-thursday'],
        assist: ['d-rp-sender'], refutes: ['s-rp-gunnar-slot'],
        decoys: ['d-rp-visitor', 'f-rp-bus-1118', 'f-rp-scan-1109'],
        win: L('(He squares the scanner print-out against the table, slowly.) Twenty-five minutes. I didn’t know it counted the minutes I didn’t scan.', '(El terminali dökümünü masaya vurup yavaşça hizalar.) Yirmi beş dakika. Okutmadığım dakikaları da saydığını bilmiyordum.', '(Er stößt den Ausdruck des Scanners langsam auf dem Tisch gerade.) Fünfundzwanzig Minuten. Ich wusste nicht, dass er auch die Minuten zählt, in denen ich nichts scanne.'),
        lose: L('A handheld that goes quiet behind the church every week. That’s your case, Detective?', 'Her hafta kilisenin arkasında susan bir el terminali. Bütün davanız bu mu, Komiser?', 'Ein Handscanner, der jede Woche hinter der Kirche verstummt. Das ist Ihr ganzer Fall?'),
      },
      {
        id: 'r-rp-means', kind: 'means',
        defence: L('He was eighty-one and he’d had a fall in September. Ask Ingrid. He tripped on that rug and went into the stove.', 'Seksen bir yaşındaydı, eylülde de bir kez düşmüştü. Ingrid’e sorun. O halıya takılıp sobanın üstüne düştü.', 'Er war einundachtzig, und im September ist er schon einmal gestürzt. Fragen Sie Ingrid. Er ist über den Teppich gestolpert und in den Ofen gefallen.'),
        prompt: L('Show that he was held and pushed, not tripped.', 'Takılmadığını, tutulup itildiğini göster.', 'Zeigen Sie, dass er festgehalten und gestoßen wurde und nicht gestolpert ist.'),
        // two pieces: the conclusion, and a thing from the body or the room that bears it out
        accept: ['d-rp-pushed'],
        pair: {
          accept: ['f-rp-grip-hands', 'f-rp-backwards', 'f-rp-grip', 'f-rp-fender-trace', 'f-rp-rug-flat'],
          half: L('(The lawyer turns a page.) Half a case, Detective. The court wants the reading and what you read it from.', '(Avukat bir sayfa çevirir.) Bu davanın yarısı, Komiser. Mahkeme hem yorumunuzu hem de neyden yola çıktığınızı görmek ister.', '(Der Anwalt blättert um.) Ein halber Fall. Das Gericht will die Deutung sehen und das, woraus Sie sie ablesen.'),
        },
        assist: ['d-rp-pushed'],
        decoys: ['d-rp-morning', 'f-rp-knife-floor', 'f-rp-one-fire'],
        win: L('(His hands come up, open, and hold two arms that aren’t there.) I only wanted him to stop saying it. “In your box, Gunnar.”', '(Elleri açık hâlde kalkar ve orada olmayan iki kolu tutar.) Sadece onu söylemeyi bıraksın istedim. “Senin kutunda, Gunnar.”', '(Seine Hände heben sich, offen, und halten zwei Arme, die nicht da sind.) Ich wollte nur, dass er aufhört, es zu sagen. „In deinem Kasten, Gunnar.“'),
        lose: L('Old men bruise if you look at them. You’ve seen his arms, not my hands.', 'Yaşlı insan bakınca morarır. Siz onun kollarını gördünüz, benim ellerimi değil.', 'Alte Leute kriegen blaue Flecken, wenn man sie nur ansieht. Sie haben seine Arme gesehen, nicht meine Hände.'),
      },
      {
        id: 'r-rp-lie', kind: 'lie',
        defence: L('His card to Gdańsk was in my box on Friday morning, in his ink. He was alive on Thursday night, whatever you think of me.', 'Gdańsk kartı cuma sabahı kutumdaydı, kendi mürekkebiyle. Benim hakkımda ne düşünürseniz düşünün, perşembe gecesi yaşıyordu.', 'Seine Karte nach Gdańsk lag am Freitagmorgen in meinem Kasten, in seiner Tinte. Er lebte am Donnerstagabend noch, was immer Sie von mir halten.'),
        prompt: L('Show that Halvor never wrote that card.', 'O kartı Halvor’un hiç yazmadığını göster.', 'Zeigen Sie, dass Halvor diese Karte nie geschrieben hat.'),
        accept: ['d-rp-reply', 'f-rp-nf4', 'f-rp-sindre-blunder', 'f-rp-jerzy-always', 'f-rp-pad-plan'],
        assist: ['d-rp-reply'], refutes: ['s-rp-gunnar-box'],
        decoys: ['d-rp-call', 'f-rp-card-dated', 'f-rp-bodil-2200'],
        win: L('(He looks at the card for a long time.) I copied the line he’d underlined twice. I thought that meant it was the good one.', '(Karta uzun uzun bakar.) Altını iki kez çizdiği satırı kopyaladım. İyi hamle o demek sandım.', '(Er sieht lange auf die Karte.) Ich habe die Zeile abgeschrieben, die er doppelt unterstrichen hatte. Ich dachte, das heißt, sie ist die gute.'),
        lose: L('One rook. I can’t read chess, Detective, and neither can the jury.', 'Bir kale. Ben satranç okuyamam, Komiser; jüri de okuyamaz.', 'Ein Turm. Ich kann kein Schach lesen, und die Geschworenen auch nicht.'),
      },
      {
        id: 'r-rp-staging', kind: 'staging',
        defence: L('So somebody else wrote it. The grandson walked past my box at ten to ten. I only stamped what I found, the way I stamp all of Halvor’s Gdańsk cards.', 'Demek ki başkası yazmış. Torun ona on kala kutumun önünden geçti. Ben yalnızca bulduğumu damgaladım, Halvor’un bütün Gdańsk kartlarını damgaladığım gibi.', 'Dann hat sie eben jemand anders geschrieben. Der Enkel ist um zehn vor zehn an meinem Kasten vorbeigegangen. Ich habe nur gestempelt, was ich gefunden habe, so wie ich alle Karten von Halvor nach Gdańsk stemple.'),
        prompt: L('Show where the card really started its journey, and who stamped it.', 'Kartın yolculuğuna gerçekte nerede başladığını ve kimin damgaladığını göster.', 'Zeigen Sie, wo die Karte ihren Weg wirklich begann und wer sie gestempelt hat.'),
        accept: ['d-rp-stamp'],
        pair: {
          accept: ['f-rp-jerzy-machine', 'ev-rp-jerzy', 'f-rp-green-pen', 'f-rp-rota', 'f-rp-hours', 'f-rp-stamp-own'],
          half: L('(The lawyer, smoothly.) A stamp is a stamp, Detective. Put the whole of it before the court: where this one was struck, and how you know.', '(Avukat, pürüzsüz bir sesle.) Damga damgadır, Komiser. Mahkemeye tamamını gösterin: bu damga nerede vuruldu, siz bunu nereden biliyorsunuz?', '(Der Anwalt, glatt.) Stempel ist Stempel. Legen Sie dem Gericht alles vor: wo dieser hier aufgedrückt wurde und woher Sie das wissen.'),
        },
        assist: ['d-rp-stamp'], refutes: ['s-rp-gunnar-always'],
        decoys: ['d-rp-visitor', 'f-rp-bodil-2155', 'f-rp-box-times'],
        win: L('Seven fifty-two. Thirty years I’ve put the stamp on what goes out of my office. My hand did it before I thought.', 'Yediyi elli iki geçe. Otuz yıldır postanemden çıkan her şeye damgayı ben vururum. Elim ben düşünmeden yaptı.', 'Sieben Uhr zweiundfünfzig. Dreißig Jahre lang habe ich den Stempel auf alles gesetzt, was mein Amt verlässt. Meine Hand hat es getan, bevor ich gedacht habe.'),
        lose: L('The mail centre misses cards every week. I catch them. That’s my job.', 'Posta merkezi her hafta kart kaçırır. Ben yakalarım. Benim işim bu.', 'Das Briefzentrum übersieht jede Woche Karten. Ich fange sie ab. Das ist mein Beruf.'),
      },
      {
        id: 'r-rp-motive', kind: 'motive',
        defence: L('Why would I hurt Halvor? He taught me my sums. I carried his chess across this town for forty years.', 'Halvor’a neden zarar vereyim? Bana hesabı o öğretti. Kırk yıl satrancını bu şehrin bir ucundan öbürüne taşıdım.', 'Warum sollte ich Halvor etwas tun? Er hat mir das Rechnen beigebracht. Vierzig Jahre habe ich sein Schach durch diese Stadt getragen.'),
        prompt: L('Show what Halvor’s letter to Oslo would have cost him.', 'Halvor’un Oslo’ya mektubunun ona neye mal olacağını göster.', 'Zeigen Sie, was Halvors Brief nach Oslo ihn gekostet hätte.'),
        accept: ['d-rp-why', 'f-rp-letter-tray', 'f-rp-envelopes', 'f-rp-carbon', 'ev-rp-complaint', 'f-rp-gunnar-took'],
        assist: ['d-rp-why'], refutes: ['s-rp-gunnar-money'],
        decoys: ['d-rp-visitor', 'f-rp-caddy-short', 'f-rp-sindre-row'],
        win: L('(He takes a photograph out of his wallet and lays it square on the table: a woman at a window over a fjord.) She still knows the fjord.', '(Cüzdanından bir fotoğraf çıkarıp masaya düzgünce koyar: fiyorda bakan bir pencerenin önünde bir kadın.) Fiyordu hâlâ tanıyor.', '(Er nimmt ein Foto aus der Brieftasche und legt es gerade auf den Tisch: eine Frau an einem Fenster über einem Fjord.) Den Fjord erkennt sie noch.'),
        lose: L('Oslo? People write to Oslo about the post every week, Detective. Nobody ever wrote to them about me.', 'Oslo mu? İnsanlar postayı her hafta Oslo’ya şikâyet eder, Komiser. Benden şikâyet eden olmadı.', 'Oslo? Die Leute schreiben jede Woche wegen der Post nach Oslo. Über mich hat nie jemand geschrieben.'),
      },
    ],
    // the accused's counter-move: the twenty-five minutes were Bodil Sand at her gate, "every Thursday"
    counter: {
      afterRound: 'r-rp-opportunity',
      defence: L(
        '(He slides a sheet across the table.) Mrs Sand at number 9, your own statement, Detective. “Gunnar always stops at my gate for a word on Thursdays.” Twenty minutes with Bodil goes by like five.',
        '(Masanın üstünden bir kâğıt iter.) 9 numaradan Sand Hanım, sizin kendi ifade tutanağınız, Komiser. “Gunnar perşembeleri hep kapımda durup iki laf eder.” Bodil’le yirmi dakika beş dakika gibi geçer.',
        '(Er schiebt ein Blatt über den Tisch.) Frau Sands eigene Aussage, Nummer 9: „Gunnar von der Post hält donnerstags immer an meinem Tor für ein paar Worte.“ Zwanzig Minuten mit Bodil vergehen wie fünf.',
      ),
      exhibit: L('Statement, Bodil Sand: “Gunnar from the post always stops at my gate for a word on Thursdays.”', 'İfade, Bodil Sand: “Postaneden Gunnar perşembeleri hep kapımda durup iki laf eder.”', 'Aussage Bodil Sand: „Gunnar von der Post hält donnerstags immer an meinem Tor für ein paar Worte.“'),
      // PLAYTEST_V13: the confirmed "Twenty minutes at number 14" answers it too: its title says where the bike stood
      accept: ['f-rp-bike-gate', 'f-rp-bodil-nowave', 'd-rp-thursday', 'f-rp-box-1141', 'd-rp-sender'],
      win: L('(He folds the statement in half and squares the fold with his thumbnail.)', '(İfadeyi ikiye katlar ve kıvrımı başparmağının tırnağıyla düzeltir.)', '(Er faltet die Aussage in der Mitte und streicht den Falz mit dem Daumennagel gerade.)'),
      lose: L('(The lawyer nods.) Then the round stopped for a neighbour, as it does every week.', '(Avukat başını sallar.) O hâlde dağıtım her hafta olduğu gibi bir komşu için durmuş.', '(Der Anwalt nickt.) Dann hat die Runde eben für eine Nachbarin gehalten, wie jede Woche.'),
    },
    confession: {
      line: L(
        'He opened the door with the paper knife already in his hand, for Jerzy. “It went to Oslo this morning, Gunnar. In your box.” I only took hold of his arms. … Then I sat at his desk and wrote his move. Forty years I carried his cards, and I never once looked at the game. I paid for Solveig’s window with children’s birthday money, and with the one man who still called me by my first name.',
        'Kapıyı, Jerzy için elinde hazır tuttuğu kâğıt bıçağıyla açtı. “Mektup bu sabah Oslo’ya yola çıktı, Gunnar. Şu an senin kutunda.” Ben yalnızca kollarından tuttum. … Sonra masasına oturup hamlesini yazdım. Kırk yıl kartlarını taşıdım, oyuna bir kez bile bakmadım. Solveig’in penceresinin bedelini çocukların doğum günü harçlığıyla ödedim; sonunda da bana hâlâ adımla seslenen tek adamla.',
        'Er machte die Tür auf, den Brieföffner schon in der Hand, für Jerzy. „Der ist heute Morgen nach Oslo gegangen, Gunnar. In deinem Kasten.“ Ich habe ihn nur an den Armen gefasst. … Dann habe ich mich an seinen Schreibtisch gesetzt und seinen Zug geschrieben. Vierzig Jahre habe ich seine Karten getragen und nie ein einziges Mal auf die Partie geschaut. Ich habe Solveigs Fenster mit dem Geburtstagsgeld von Kindern bezahlt, und mit dem einzigen Mann, der mich noch beim Vornamen nannte.',
      ),
      statementId: 's-rp-gunnar-confession',
    },
    innocents: {
      sindre: {
        defence: L('I was on Storgata pawning my laptop when he died. The pawnshop’s camera has me.', 'O öldüğünde Storgata’da dizüstümü rehin bırakıyordum. Rehincinin kamerası beni gösteriyor.', 'Ich war in der Storgata und habe meinen Laptop versetzt, als er starb. Die Kamera im Pfandhaus hat mich drauf.'),
        collapse: L(
          'Sindre Tangen was at a pawnshop counter across town from ten to eleven until half past, on camera, while his grandfather was alive at ten past and dead by half past. He took money and called through a door that night; he did not kill anyone. The charge falls apart, and whoever wrote that card is still out there.',
          'Sindre Tangen, dedesi on biri on geçe hayattayken ve on bir buçukta ölmüşken, on bire on kala ile on bir buçuk arası kameranın önünde şehrin öbür ucundaki bir rehincideydi. O gece para aldı ve bir kapının ardından seslendi; kimseyi öldürmedi. Suçlama dağılıyor; o kartı yazan kişi hâlâ dışarıda.',
          'Sindre Tangen stand von zehn vor elf bis halb zwölf vor der Kamera am Tresen eines Pfandhauses am anderen Ende der Stadt, während sein Großvater um zehn nach elf noch lebte und um halb zwölf tot war. In jener Nacht nahm er Geld und rief durch eine Tür; getötet hat er niemanden. Die Anklage fällt in sich zusammen, und wer diese Karte geschrieben hat, ist noch da draußen.',
        ),
      },
      ingrid: {
        defence: L('I was in Kristiansand all day. I wish to God I hadn’t been.', 'Bütün gün Kristiansand’daydım. Keşke olmasaydım.', 'Ich war den ganzen Tag in Kristiansand. Ich wünschte bei Gott, ich wäre es nicht gewesen.'),
        collapse: L(
          'Ingrid Tangen was at Sørlandet hospital two hundred kilometres away from half past nine, and her only call to her father rang out from the train. She lied about a phone call she never had. The prosecutor withdraws the charge.',
          'Ingrid Tangen dokuz buçuktan itibaren iki yüz kilometre ötede, Sørlandet hastanesindeydi; babasına tek araması trenden yapıldı ve açılmadı. Hiç yapmadığı bir telefon konuşması hakkında yalan söyledi. Savcı suçlamayı geri çekiyor.',
          'Ingrid Tangen war ab halb zehn im Sørlandet-Krankenhaus, zweihundert Kilometer entfernt, und ihr einziger Anruf beim Vater lief aus dem Zug ins Leere. Sie log über ein Telefonat, das es nie gab. Die Staatsanwaltschaft zieht die Anklage zurück.',
        ),
      },
      derya: {
        defence: L('He gave me a letter at ten past eleven and I was on the bus at eighteen past. He was alive when I left him.', 'On biri on geçe bana bir mektup verdi, on sekiz geçe otobüsteydim. Yanından ayrıldığımda yaşıyordu.', 'Er hat mir um zehn nach elf einen Brief gegeben, und um achtzehn nach saß ich im Bus. Als ich ging, lebte er.'),
        collapse: L(
          'Derya Kaya posted Halvor’s letter at 11:12 and her ticket was scanned on the 11:18 bus; at that minute the post bike was at his gate. She lied in her log to keep a job. The charge falls apart, and the one who came after her is still out there.',
          'Derya Kaya, Halvor’un mektubunu 11:12’de postaladı; bileti 11:18 otobüsünde okutuldu. O dakikada posta bisikleti onun kapısındaydı. İşini kaybetmemek için kayda yalan yazdı. Suçlama dağılıyor; ondan sonra gelen kişi hâlâ dışarıda.',
          'Derya Kaya warf Halvors Brief um 11:12 ein, und ihr Fahrschein wurde im Bus um 11:18 gescannt; in derselben Minute stand das Postfahrrad an seinem Tor. Sie fälschte ihr Protokoll, um eine Stelle zu behalten. Die Anklage fällt in sich zusammen, und wer nach ihr kam, ist noch da draußen.',
        ),
      },
    },
    // 10 of the 13 questions: the airtight case may skip the side question and two of the clearings
    // two days: the Clock star asks for a fifth of the budget left (day 2 waits on Posten's data)
    stars: { proofDeductions: 0.75, clockRemaining: 0.2 },
  },

  // The first story event whose requirement is met fires; the fork is a separate channel.
  nightEvents: [
    {
      // the fork: the stove rail at the lab overnight, or the morning round beside the postmaster's bike
      id: 'n1-rp-fork', afterDay: 1, requires: { deductions: ['d-rp-reply'] },
      title: L('Two offers after dark', 'Akşam gelen iki teklif', 'Zwei Angebote nach Einbruch der Dunkelheit'),
      text: L(
        'At 20:30 the trace lab rings: they can work on the stove rail through the night if you sign for it now. At 21:10 the postmaster rings the desk himself. “I empty the box at half past seven, Detective. Walk the round with me in the morning, if it helps. Halvor would have liked it done properly.”',
        'Saat 20:30’da iz laboratuvarı arıyor: şimdi imzalarsan soba korkuluğu üzerinde gece boyunca çalışabilirlermiş. 21:10’da postane müdürü nöbet masasını bizzat arıyor. “Kutuyu yedi buçukta boşaltırım, Komiser. İşinize yarayacaksa sabah dağıtıma benimle çıkın. Halvor her şeyin usulüyle yapılmasını isterdi.”',
        'Um 20:30 Uhr ruft das Spurenlabor an: Sie können die Nacht über an der Ofenstange arbeiten, wenn Sie jetzt unterschreiben. Um 21:10 Uhr ruft der Postmeister selbst auf der Wache an. „Ich leere den Kasten um halb acht. Gehen Sie morgen früh die Runde mit mir, wenn es hilft. Halvor hätte gewollt, dass es ordentlich gemacht wird.“',
      ),
      choice: {
        prompt: L('What do you do with tonight?', 'Bu geceyi neye ayırıyorsun?', 'Was machen Sie mit dieser Nacht?'),
        options: [
          {
            id: 'fk-rp-lab', label: L('Sign for the stove rail', 'Soba korkuluğu için imza at', 'Für die Ofenstange unterschreiben'),
            text: L(
              'You sign at the desk and go home to bed. The rail goes to the trace lab overnight; one of your lab lines is busy until about noon.',
              'Masada imzayı atıp eve, yatağına gidersin. Korkuluk gece iz laboratuvarına gidiyor; laboratuvar hatlarından biri öğlene kadar meşgul.',
              'Sie unterschreiben auf der Wache und gehen nach Hause ins Bett. Die Stange geht über Nacht ins Spurenlabor; einer Ihrer Laborplätze ist bis etwa Mittag belegt.',
            ),
            lab: 'a-rp-fender',
          },
          {
            id: 'fk-rp-round', label: L('Walk the round with the postmaster', 'Müdürle dağıtıma çık', 'Die Runde mit dem Postmeister gehen'), minutes: 120,
            text: L(
              'At half past seven you meet him at the red box and walk up Reperbanen beside his bike, door by door, while the lane comes out to talk to him. You start the day two hours late.',
              'Yedi buçukta onu kırmızı kutunun başında bulur, Reperbanen’i kapı kapı onun bisikletinin yanında yürürsün; sokak onunla konuşmak için kapılara çıkar. Güne iki saat geç başlarsın.',
              'Um halb acht treffen Sie ihn am roten Kasten und gehen neben seinem Fahrrad den Reperbanen hinauf, Tür für Tür, während die Gasse herauskommt, um mit ihm zu reden. Sie beginnen den Tag zwei Stunden später.',
            ),
            grants: { evidence: ['ev-rp-ride'] },
          },
        ],
      },
    },
    {
      id: 'n1-rp-jerzy', afterDay: 1, requires: { deductions: ['d-rp-reply'] },
      title: L('A call from Gdańsk', 'Gdańsk’tan bir telefon', 'Ein Anruf aus Gdańsk'),
      text: L(
        'At 23:15 the night desk puts through a call from Gdańsk: Jerzy Wolski, eighty-four, in slow careful English. “Halvor has not answered my knight. In forty-one years he has never once kept me waiting, Detective. Something is wrong, yes? Tell me it is the post.”',
        'Saat 23:15’te gece nöbeti Gdańsk’tan gelen bir telefonu bağlıyor: Jerzy Wolski, seksen dört yaşında, yavaş ve özenli bir İngilizceyle. “Halvor atıma cevap vermedi. Kırk bir yılda beni bir kez bile bekletmedi, Komiser. Bir terslik var, değil mi? Bana postanın geciktiğini söyleyin.”',
        'Um 23:15 Uhr stellt der Nachtdienst einen Anruf aus Gdańsk durch: Jerzy Wolski, vierundachtzig, in langsamem, sorgfältigem Englisch. „Halvor hat meinen Springer nicht beantwortet. In einundvierzig Jahren hat er mich nie warten lassen. Etwas stimmt nicht, ja? Sagen Sie mir, es ist die Post.“',
      ),
    },
    {
      id: 'n-rp-day1', afterDay: 1,
      title: L('Night desk', 'Gece nöbeti', 'Nachtdienst'),
      text: L(
        'The night desk leaves a note: the coroner’s officer wants a decision by half past four on Saturday. Underneath, in another hand: “The undertaker rang. The daughter wants him buried with his pen.”',
        'Nöbetçi amir bir not bırakmış: adli tıp memuru cumartesi dört buçuğa kadar karar istiyor. Altında başka bir el yazısıyla: “Cenaze firması aradı. Kızı onu kalemiyle birlikte gömmek istiyor.”',
        'Der Wachhabende hat eine Notiz hinterlassen: Die Leichenschau will bis Samstag halb fünf eine Entscheidung. Darunter, in anderer Handschrift: „Der Bestatter hat angerufen. Die Tochter will ihn mit seinem Füller begraben.“',
      ),
    },
  ],

  // A sensible first-timer's day 1: reads the doctor, goes to the stove, guesses "tripped" once, files it right, then
  // reads the game and the card. Early win: "Not a fall" in the first hour.
  newcomerPath: {
    firstWinBy: 150,
    firstWinRealMinutes: 10,
    minConfirmedDay1: 2,
    steps: [
      { do: 'collect', evidence: 'ev-rp-doctor', fact: 'f-rp-back-wound' },
      { do: 'travel', to: 'loc-rp-study' },
      { do: 'inspect', zone: 'z-rp-stove' },
      { do: 'detail', zone: 'z-rp-stove', detail: 'dt-rp-rug' },
      { do: 'collect', evidence: 'ev-rp-doctor', fact: 'f-rp-grip' },
      { do: 'wrongDeduce', deduction: 'd-rp-pushed', fills: { wound: 'f-rp-back-wound', arms: 'f-rp-grip', how: 'o-tripped' } },
      { do: 'deduce', deduction: 'd-rp-pushed', fills: { wound: 'f-rp-back-wound', arms: 'f-rp-grip', how: 'o-shoved' } },
      { do: 'lab', analysis: 'a-rp-autopsy' },
      { do: 'inspect', zone: 'z-rp-board' },
      { do: 'detail', zone: 'z-rp-board', detail: 'dt-rp-pad' },
      { do: 'travel', to: 'loc-rp-hall' },
      { do: 'inspect', zone: 'z-rp-mat' },
      { do: 'detail', zone: 'z-rp-mat', detail: 'dt-rp-envelope' },
      { do: 'detail', zone: 'z-rp-mat', detail: 'dt-rp-slit' },
      { do: 'collect', evidence: 'ev-rp-jletter', fact: 'f-rp-nf4' },
      { do: 'travel', to: 'loc-rp-post' },
      { do: 'inspect', zone: 'z-rp-counter' },
      { do: 'collect', evidence: 'ev-rp-card', fact: 'f-rp-card-re1' },
      { do: 'interview', suspect: 'gunnar' },
      { do: 'topic', suspect: 'gunnar', topic: 't-card' },
      { do: 'wrongPresent', suspect: 'gunnar', claim: 'c-rp-gunnar-box', item: 'f-rp-back-wound' },
      { do: 'leave', suspect: 'gunnar' },
      { do: 'deduce', deduction: 'd-rp-reply', fills: { move: 'f-rp-nf4', card: 'f-rp-card-re1', note: 'f-rp-pad-plan', who: 'o-unread' } },
      { do: 'endDay' },
    ],
  },

  // A scripted perfect run (all three stars). The validator replays it under the real rules.
  idealPath: [
    // ── day 1 (Friday): the doctor's note, the study, the hall, the card at the counter; the grandson and the carer
    { do: 'collect', evidence: 'ev-rp-doctor', fact: 'f-rp-back-wound' },
    { do: 'collect', evidence: 'ev-rp-doctor', fact: 'f-rp-grip' },
    { do: 'deduce', deduction: 'd-rp-pushed', fills: { wound: 'f-rp-back-wound', arms: 'f-rp-grip', how: 'o-shoved' } },
    { do: 'lab', analysis: 'a-rp-autopsy' },
    { do: 'collect', evidence: 'ev-rp-bodil', fact: 'f-rp-bodil-2140' },
    { do: 'travel', to: 'loc-rp-study' },
    { do: 'inspect', zone: 'z-rp-board' },
    { do: 'detail', zone: 'z-rp-board', detail: 'dt-rp-pad' },
    { do: 'inspect', zone: 'z-rp-desk' },
    { do: 'collect', evidence: 'ev-rp-gamebook', fact: 'f-rp-thursdays' },
    { do: 'travel', to: 'loc-rp-hall' },
    { do: 'inspect', zone: 'z-rp-mat' },
    { do: 'detail', zone: 'z-rp-mat', detail: 'dt-rp-envelope' },
    { do: 'detail', zone: 'z-rp-mat', detail: 'dt-rp-slit' },
    { do: 'collect', evidence: 'ev-rp-jletter', fact: 'f-rp-nf4' },
    { do: 'inspect', zone: 'z-rp-phone' },
    { do: 'detail', zone: 'z-rp-phone', detail: 'dt-rp-screen' },
    { do: 'deduce', deduction: 'd-rp-call', fills: { time: '20:02', proof: 'f-rp-missed-2002', who: 'ingrid' } },
    { do: 'inspect', zone: 'z-rp-caddy' },
    { do: 'detail', zone: 'z-rp-caddy', detail: 'dt-rp-tin' },
    { do: 'deduce', deduction: 'd-rp-visitor', fills: { time: '21:40', seen: 'f-rp-bodil-2140', took: 'f-rp-caddy-short', who: 'sindre' } },
    { do: 'travel', to: 'loc-rp-post' },
    { do: 'inspect', zone: 'z-rp-counter' },
    { do: 'collect', evidence: 'ev-rp-card', fact: 'f-rp-card-re1' },
    { do: 'collect', evidence: 'ev-rp-card', fact: 'f-rp-counter-stamp' },
    { do: 'deduce', deduction: 'd-rp-reply', fills: { move: 'f-rp-nf4', card: 'f-rp-card-re1', note: 'f-rp-pad-plan', who: 'o-unread' } },
    { do: 'lab', analysis: 'a-rp-jerzy' },
    { do: 'inspect', zone: 'z-rp-staff' },
    { do: 'detail', zone: 'z-rp-staff', detail: 'dt-rp-rota' },
    { do: 'detail', zone: 'z-rp-staff', detail: 'dt-rp-roundsheet' },
    { do: 'deduce', deduction: 'd-rp-morning', fills: { post: '11:15', habit: 'f-rp-thursdays', mat: 'f-rp-unopened', when: 'o-before' } },
    { do: 'interview', suspect: 'gunnar' },
    { do: 'topic', suspect: 'gunnar', topic: 't-round' },
    { do: 'topic', suspect: 'gunnar', topic: 't-card' },
    { do: 'leave', suspect: 'gunnar' },
    { do: 'labCollect' },
    { do: 'collect', evidence: 'ev-rp-autopsy', fact: 'f-rp-grip-hands' },
    { do: 'lab', analysis: 'a-rp-phone' },
    { do: 'interview', suspect: 'sindre' },
    { do: 'topic', suspect: 'sindre', topic: 't-night' },
    { do: 'present', suspect: 'sindre', claim: 'c-rp-sindre-club', item: 'd-rp-visitor' },
    { do: 'topic', suspect: 'sindre', topic: 't-morning' },
    { do: 'leave', suspect: 'sindre' },
    { do: 'interview', suspect: 'derya' },
    { do: 'topic', suspect: 'derya', topic: 't-visit' },
    { do: 'leave', suspect: 'derya' },
    { do: 'endDay' },

    // ── day 2 (Saturday): Gdańsk's shoebox and the phone company overnight; the counter stamp; the carer's truth;
    // the round's handheld; the back room; then the postmaster
    { do: 'nightChoice', option: 'fk-rp-lab' },
    { do: 'labCollect' },
    { do: 'collect', evidence: 'ev-rp-jerzy', fact: 'f-rp-jerzy-machine' },
    { do: 'deduce', deduction: 'd-rp-stamp', fills: { stamp: 'f-rp-counter-stamp', cards: 'f-rp-jerzy-machine', hours: 'f-rp-rota', how: 'o-inside' } },
    { do: 'lab', analysis: 'a-rp-scanner' },
    { do: 'collect', evidence: 'ev-rp-phonelog', fact: 'f-rp-call-1031' },
    { do: 'interview', suspect: 'derya' },
    { do: 'present', suspect: 'derya', claim: 'c-rp-derya-log', item: 'f-rp-call-1031' },
    { do: 'press', suspect: 'derya', claim: 'c-rp-derya-bus' },
    { do: 'leave', suspect: 'derya' },
    { do: 'collect', evidence: 'ev-rp-ticket', fact: 'f-rp-bus-1118' },
    { do: 'deduce', deduction: 'd-rp-derya', fills: { alive: '11:10', letter: 'f-rp-derya-letter', bus: 'f-rp-bus-1118', who: 'derya' } },
    { do: 'interview', suspect: 'gunnar' },
    { do: 'topic', suspect: 'gunnar', topic: 't-halvor' },
    { do: 'press', suspect: 'gunnar', claim: 'c-rp-gunnar-wife' },
    { do: 'leave', suspect: 'gunnar' },
    { do: 'travel', to: 'loc-rp-street' },
    { do: 'inspect', zone: 'z-rp-box' },
    { do: 'detail', zone: 'z-rp-box', detail: 'dt-rp-lock' },
    { do: 'labCollect' },
    { do: 'collect', evidence: 'ev-rp-scanner', fact: 'f-rp-gap' },
    { do: 'collect', evidence: 'ev-rp-scanner', fact: 'f-rp-box-1141' },
    { do: 'deduce', deduction: 'd-rp-sender', fills: { alive: '11:10', gap: 'f-rp-gap', box: 'f-rp-box-1141', who: 'gunnar' } },
    { do: 'travel', to: 'loc-rp-back' },
    { do: 'inspect', zone: 'z-rp-tray' },
    { do: 'detail', zone: 'z-rp-tray', detail: 'dt-rp-longwhite' },
    { do: 'collect', evidence: 'ev-rp-complaint', fact: 'f-rp-carbon' },
    { do: 'deduce', deduction: 'd-rp-why', fills: { letter: 'f-rp-letter-tray', found: 'f-rp-carbon', paid: 'f-rp-solveig', who: 'gunnar' } },
    { do: 'deduce', deduction: 'd-rp-thursday', order: ['k1', 'k2', 'k3', 'k4', 'k5', 'k6', 'k7', 'k8'], outlier: 'k9' },
    {
      do: 'finale', accused: 'gunnar',
      answers: ['d-rp-sender', 'f-rp-bike-gate', 'd-rp-pushed', 'f-rp-grip-hands', 'd-rp-reply', 'd-rp-stamp', 'f-rp-jerzy-machine', 'd-rp-why'],
    },
  ],
};
