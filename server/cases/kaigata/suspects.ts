// SERVER-ONLY. The Last Request — the four people in the interview room (v1 tiers + v2 claim cards).
//   Torbjørn:   Lise's husband, a marine electrician at the boatyard. Calm, practical, says little. Lies for a structural
//               reason (he went up to the studio to get the flask back, and he bought the honey). Tic: winds a strip of
//               electrical tape round one finger, unwinds it, winds it again.
//   Lise:       the voice of Night Requests for nineteen years, with laryngitis: she whispers or writes on a pad. Lies
//               that she left her flask by mistake (because it was her flask and she knows how it looks) and that she
//               didn't know about November (because she did, and told Peder so in the canteen). Tic: touches her throat.
//   Oda:        the night technician. Lies that she never left the desk, because leaving it again is the end of her job.
//               Tic: rolls an unlit roll-up along her knuckles.
//   Kristoffer: the young newsreader, in debt to Peder. Lies that he never went into Studio 2 (he went in about money,
//               found Peder sick and left him) and that he was at his desk after the news. Tic: clicks a ballpoint.
// Private words (VOICE_GUIDE §6), unique across the game:
//   Torbjørn    earth, live wire, short / toprak, faz, kısa devre
//   Lise        on air, cue, red light / yayında, işaret, kırmızı ışık
//   Oda         levels, the desk, peak / seviye, masa, tavan
//   Kristoffer  headline, bulletin, copy / manşet, bülten, metin
// German (W34): Torbjørn Leitung, Phase, geerdet, Strom(kreis) · Lise Einsatz, auf Sendung, Rotlicht, Sendeloch ·
//   Oda Pegel, Pult, Spitze, Signal · Kristoffer Schlagzeile, Meldung, Text, Aufmacher. Tics: wickelt das Isolierband
//   um den Finger / berührt ihren Hals / rollt die Zigarette über die Knöchel / klickt mit dem Kuli.
import type { SuspectDef } from '../../engine/types.ts';
import { L } from '../text.ts';

export const torbjorn: SuspectDef = {
  id: 'torbjorn',
  name: 'Torbjørn Aamodt',
  age: 54,
  occupation: L('Marine electrician, Hallstedt boatyard', 'Gemi elektrikçisi, Hallstedt tersanesi', 'Schiffselektriker, Bootswerft Hallstedt'),
  relationship: L('Lise Aamodt’s husband; came to collect her at 22:45', 'Lise Aamodt’un kocası; 22:45’te onu almaya geldi', 'Lise Aamodts Ehemann; kam um 22:45, um sie abzuholen'),
  initials: 'TA',
  portraitTone: '#3c4044',
  background: 'Married to Lise twenty-two years; lives in her parents’ house on Bakkevei. Wires fishing boats at the boatyard. His mother Gerd lived with them for three years and died in August; her blue digoxin was never returned. In September Lise asked for a divorce. On 16 September he rang the station’s personnel office to ask what a spouse is paid if an employee dies in service. Never eats honey.',
  personality: 'Steady, patient, unshowy. Thinks in circuits: a fault is found by elimination. Has decided that what he did was a repair.',
  speakingStyle: 'Few words, workshop words, long pauses. Winds a strip of electrical tape round one finger, unwinds it, winds it again.',
  vulnerabilities: 'The jar; the moment at the studio door; that he listened to the whole show and did nothing.',
  publicProfile: L('Lise Aamodt’s husband, an electrician at the boatyard. Signed in at the lodge at 22:45 to take her home.', 'Lise Aamodt’un kocası, tersanede elektrikçi. 22:45’te onu eve götürmek için kulübede imza attı.', 'Lise Aamodts Ehemann, Elektriker auf der Bootswerft. Trug sich um 22:45 in der Loge ein, um sie nach Hause zu bringen.'),
  claimedAlibi: L('Waited at the lodge and drove his wife home; was in his kitchen by 23:25.', 'Kulübede bekledi ve karısını eve götürdü; 23:25’te mutfağındaydı.', 'Wartete in der Loge und fuhr seine Frau nach Hause; saß um 23:25 in seiner Küche.'),
  actualWhereabouts: 'Tuesday 13:40 bought the honey on Torget; ground sixty of Gerd’s tablets into it at home; binned the old jar. 17:30 watched Lise fill her flask. 22:10 Lise rang: come and get me. 22:45 signed in; 22:46 went up for her coat; 22:52 at the door of Studio 2 asked Peder for the flask and was laughed off. 22:58 out with Lise. From 23:25 at the kitchen table listening to the show with her. Thursday 06:50 put the mortar and gloves on the bin lorry.',
  motive: 'Lise wanted a divorce; the house is hers; her death in service would pay him three years of her salary.',
  secrets: ['Bought the honey and dosed it with his mother’s tablets', 'Went up to get the flask back', 'Listened to Peder drink it and did nothing'],
  knows: ['Everything'],
  doesNotKnow: ['That the lab can tell where in the flask the poison sat', 'That the old jar was still in the bin', 'That the porter wrote down when he went up'],
  baseline: { trust: 55, stress: 30 },
  shutdownStress: 85,
  opening: L(
    'Detective. Lise is at home with the curtains shut. She can’t speak and she won’t eat. Whatever you need, ask me, and leave her be.',
    'Komiser. Lise evde, perdeler kapalı. Konuşamıyor, bir şey de yemiyor. Ne lazımsa bana sorun, onu rahat bırakın.',
    'Lise ist zu Hause, die Vorhänge zu. Sie kann nicht sprechen und isst nichts. Was Sie brauchen, fragen Sie mich, und lassen Sie sie in Ruhe.',
  ),
  deflections: [
    L('Slower. One wire at a time.', 'Daha yavaş. Her seferinde tek kablo.', 'Langsamer. Eine Leitung nach der anderen.'),
    L('Ask me something with an answer to it.', 'Bana cevabı olan bir şey sorun.', 'Fragen Sie mich etwas, worauf es eine Antwort gibt.'),
  ],
  dismissals: [
    L('That’s not connected to anything, Detective.', 'Bunun hiçbir yere bağlantısı yok, Komiser.', 'Das hängt an nichts dran.'),
    L('(He winds the tape once round his finger.) Dead wire.', '(Bandı parmağına bir kez sarar.) Ölü kablo.', '(Er wickelt das Band einmal um den Finger.) Tote Leitung.'),
    L('You’re testing the wrong circuit.', 'Yanlış devreyi ölçüyorsunuz.', 'Sie messen den falschen Stromkreis.'),
    L('No current in that.', 'Onda akım yok.', 'Da ist kein Strom drauf.'),
    L('I fix boats. I don’t know about that.', 'Ben tekne tamir ederim. Bundan anlamam.', 'Ich repariere Boote. Davon verstehe ich nichts.'),
    L('That one’s earthed. It goes nowhere.', 'O topraklanmış. Hiçbir yere gitmiyor.', 'Das ist geerdet. Das führt nirgendwohin.'),
  ],
  resists: [
    L('(The tape stops halfway round.) One reading isn’t a fault, Detective. You check it twice.', '(Bant yarı yolda durur.) Tek ölçüm arıza demek değildir, Komiser. İki kez kontrol edersiniz.', '(Das Band bleibt auf halbem Weg stehen.) Eine Messung ist noch kein Fehler. Man prüft zweimal.'),
    L('Show me the whole board before you pull a fuse.', 'Sigorta çekmeden önce bana bütün panoyu gösterin.', 'Zeigen Sie mir den ganzen Schaltkasten, bevor Sie eine Sicherung ziehen.'),
  ],
  pushback: [L('Shout at a live wire and see what it does. Nothing. Same with me.', 'Faza bağırın bakalım ne yapacak. Hiçbir şey. Bende de öyle.', 'Schreien Sie eine Phase an und sehen Sie, was sie macht. Nichts. Bei mir genauso.')],
  shutdownLines: [L('I need to ring Lise. She’s on her own up there.', 'Lise’yi aramam lazım. Orada yapayalnız.', 'Ich muss Lise anrufen. Sie ist allein da oben.')],
  guarded: [],
  topics: [
    {
      id: 't-evening', label: L('Tuesday evening', 'Salı akşamı', 'Dienstagabend'),
      keywords: [['evening', 'tuesday', 'lodge', 'collect', 'upstairs', 'studio', 'door', 'stairs', 'akşam', 'salı', 'kulübe', 'almaya', 'yukarı', 'stüdyo', 'kapı', 'merdiven', 'abend', 'dienstag', 'pförtner', 'pforte', 'abholen', 'abgeholt', 'oben', 'die tür', 'der tür', 'zur tür', 'haustür', 'studiotür', 'treppe']],
      description: 'Where Torbjørn says he was when he came to collect Lise.',
      tiers: [
        {
          stance: 'lie', emotion: 'calm', statements: ['s-lr-tor-lodge'],
          line: L(
            'She rang at ten past ten: come and get me. I was there at quarter to eleven. Ivar said she was in his back room, so I sat on the bench by the hatch till she came out. Thirteen minutes. I never went up those stairs.',
            'Saat onu on geçe aradı: gel, al beni. On bire çeyrek kala oradaydım. Ivar arka odasında olduğunu söyledi; ben de o çıkana kadar gişenin yanındaki banka oturdum. On üç dakika. O merdivenlerden hiç çıkmadım.',
            'Sie rief um zehn nach zehn an: Hol mich ab. Um Viertel vor elf war ich da. Ivar sagte, sie sitzt in seinem Hinterzimmer, also hab ich mich auf die Bank am Schalter gesetzt, bis sie rauskam. Dreizehn Minuten. Ich bin diese Treppe nie hochgegangen.',
          ),
          facts: ['Says he waited at the lodge for thirteen minutes and never went upstairs'],
          claims: [
            {
              id: 'c-lr-tor-lodge', text: L('I waited at the lodge and never went upstairs.', 'Kulübede bekledim, yukarı hiç çıkmadım.', 'Ich habe in der Loge gewartet und bin nie nach oben gegangen.'),
              anchor: L('I never went up those stairs.', 'O merdivenlerden hiç çıkmadım.', 'Ich bin diese Treppe nie hochgegangen.'),
              press: { line: L('(He winds the tape round his finger.) A bench, a hatch, a radio turned low. Ivar talks about the weather. That’s thirteen minutes.', '(Bandı parmağına sarar.) Bir bank, bir gişe, sesi kısık bir radyo. Ivar havadan sudan konuşur. On üç dakika budur.', '(Er wickelt das Band um den Finger.) Eine Bank, ein Schalter, ein leises Radio. Ivar redet übers Wetter. Das sind dreizehn Minuten.') },
              breaks: [{ by: ['f-lr-tape-torbjorn', 'ev-lr-tapelog', 'f-lr-kris-saw-tor', 'ev-lr-pad', 'd-lr-door'] }],
            },
            {
              id: 'c-lr-tor-rang', text: L('Lise rang me at ten past ten to come and get her.', 'Lise onu on geçe arayıp gelip kendisini almamı istedi.', 'Lise rief mich um zehn nach zehn an, ich sollte sie abholen.'),
              anchor: L('She rang at ten past ten: come and get me.', 'Saat onu on geçe aradı: gel, al beni.', 'Sie rief um zehn nach zehn an: Hol mich ab.'),
              facts: ['f-lr-call-2210'],
            },
          ],
        },
        {
          // his last story, kept for the confrontation: her own note answers it there
          stance: 'lie', emotion: 'guarded', statements: ['s-lr-tor-asked'], stress: 15,
          line: L(
            '(The tape stops on his finger.) All right. I went up. She’d sent me for her flask; nineteen years she’s never come home without it. Peder laughed at me, so I came down. That’s all that door was.',
            '(Bant parmağında durur.) Peki. Yukarı çıktım. Beni termosunu almaya göndermişti; on dokuz yıldır eve onsuz dönmedi. Peder bana güldü, ben de indim. O kapıda olan bundan ibaret.',
            '(Das Band bleibt am Finger stehen.) Gut. Ich war oben. Sie hatte mich nach ihrer Thermoskanne geschickt; in neunzehn Jahren ist sie nie ohne die nach Hause gekommen. Peder hat mich ausgelacht, also bin ich wieder runter. Mehr war an der Tür nicht.',
          ),
          facts: ['Now says he went up because Lise sent him for her flask; Peder laughed and kept it'],
          claims: [{
            id: 'c-lr-tor-asked', text: L('Lise sent me upstairs to fetch her flask.', 'Lise beni termosunu almaya yukarı gönderdi.', 'Lise hat mich nach oben geschickt, um ihre Thermoskanne zu holen.'),
            anchor: L('She’d sent me for her flask', 'Beni termosunu almaya göndermişti', 'Sie hatte mich nach ihrer Thermoskanne geschickt'),
            refutedBy: ['f-lr-pad-note', 'ev-lr-pad', 'd-lr-door'],
            caught: L(
              '(He winds the tape the other way.) Coat, bag, flask. She’d have meant it. You don’t write everything down for a man you’ve been married to for twenty-two years.',
              '(Bandı ters yöne sarar.) Palto, çanta, termos. Onu da demek istemiştir. Yirmi iki yıllık kocanıza her şeyi tek tek yazmazsınız.',
              '(Er wickelt das Band andersherum.) Mantel, Tasche, Thermoskanne. Gemeint hat sie das. Einem Mann, mit dem man zweiundzwanzig Jahre verheiratet ist, schreibt man nicht alles auf.',
            ),
          }],
        },
      ],
    },
    {
      id: 't-honey', label: L('The honey', 'Bal', 'Der Honig'),
      keywords: [['honey', 'jar', 'label', 'torget', 'shop', 'receipt', 'bal', 'kavanoz', 'etiket', 'dükkân', 'fiş', 'honig', 'honigglas', 'das glas', 'das etikett', 'dem etikett', 'etiketts', 'im laden', 'dem laden', 'geschäft', 'kassenbon', 'quittung']],
      description: 'Torbjørn on the honey in his kitchen.',
      v2: { chips: ['f-lr-jar-new', 'f-lr-tag', 'f-lr-new-jar', 'f-lr-receipt', 'ev-lr-jar', 'f-lr-made-1730'] },
      tiers: [
        {
          stance: 'lie', emotion: 'irritated', statements: ['s-lr-tor-never-bought'],
          line: L(
            'Honey? I can’t stand the stuff. The smell turns me over. Lise buys her own on Torget; they know her in that shop. I’ve never bought a jar of honey in my life.',
            'Bal mı? O şeye katlanamam. Kokusu midemi bulandırır. Lise kendi balını Torget’ten alır; o dükkânda onu tanırlar. Ömrümde bir kavanoz bal almadım.',
            'Honig? Ich kann das Zeug nicht ausstehen. Bei dem Geruch dreht sich mir der Magen um. Lise kauft ihren selbst am Torget; in dem Laden kennen sie sie. Ich habe in meinem Leben noch nie ein Glas Honig gekauft.',
          ),
          facts: ['Says he hates honey and has never bought any; Lise buys her own'],
          claims: [
            {
              id: 'c-lr-tor-hates', text: L('I can’t stand honey and never eat it.', 'Bala katlanamam, hiç yemem.', 'Ich kann Honig nicht ausstehen und esse ihn nie.'),
              anchor: L('I can’t stand the stuff.', 'O şeye katlanamam.', 'Ich kann das Zeug nicht ausstehen.'),
              facts: ['f-lr-hates-honey'],
            },
            {
              id: 'c-lr-tor-never', text: L('I have never bought a jar of honey.', 'Hiç bal kavanozu almadım.', 'Ich habe noch nie ein Glas Honig gekauft.'),
              anchor: L('I’ve never bought a jar of honey in my life.', 'Ömrümde bir kavanoz bal almadım.', 'Ich habe in meinem Leben noch nie ein Glas Honig gekauft.'),
              press: { line: L('(He unwinds the tape.) Ask at Torget. The woman there calls her “the voice”. She’s been selling Lise honey since before I knew her.', '(Bandı çözer.) Torget’e sorun. Oradaki kadın ona “ses” der. Ben onu tanımadan önce de Lise’ye bal satıyordu.', '(Er wickelt das Band ab.) Fragen Sie am Torget. Die Frau da nennt sie „die Stimme“. Sie verkauft Lise schon Honig, seit bevor ich sie kannte.') },
              breaks: [{ by: ['f-lr-receipt', 'ev-lr-receipt', 'f-lr-tag', 'd-lr-jar'] }],
            },
          ],
        },
        {
          // kept for the confrontation: the lab's jar answers it there
          stance: 'lie', emotion: 'guarded', statements: ['s-lr-tor-anyone'], stress: 15,
          line: L(
            '(He sets the tape down on the table.) Fine. I bought her a jar. Her throat was raw; I wrote her a label. A kindness. That flask stood in a building full of people for an hour. Anyone could have got at it.',
            '(Bandı masaya bırakır.) Peki. Ona bir kavanoz aldım. Boğazı yara gibiydi; bir etiket yazdım. Bir incelik. O termos bir saat boyunca insan dolu bir binada durdu. Ona herkes ulaşabilirdi.',
            '(Er legt das Band auf den Tisch.) Gut. Ich habe ihr ein Glas gekauft. Ihr Hals war wund; ich hab ihr einen Anhänger geschrieben. Eine Gefälligkeit. Die Thermoskanne stand eine Stunde lang in einem Haus voller Leute. Da kam jeder ran.',
          ),
          facts: ['Now says he bought the jar as a kindness; anyone at the station could have got at the flask'],
          claims: [{
            id: 'c-lr-tor-anyone', text: L('The jar was a kindness; anyone at the station could have got at the flask.', 'Kavanoz bir incelikti; istasyonda termosa herkes ulaşabilirdi.', 'Das Glas war eine Gefälligkeit; an die Thermoskanne kam im Sender jeder heran.'),
            anchor: L('Anyone could have got at it.', 'Ona herkes ulaşabilirdi.', 'Da kam jeder ran.'),
            refutedBy: ['f-lr-jar-dosed', 'f-lr-sediment', 'd-lr-honey', 'd-lr-target'],
            caught: L(
              '(He picks the tape up again.) Then someone got into my kitchen. Lise leaves the back door on the latch for the cat.',
              '(Bandı yeniden eline alır.) O zaman biri mutfağıma girmiş. Lise arka kapıyı kedi için mandalda bırakır.',
              '(Er nimmt das Band wieder auf.) Dann war jemand in meiner Küche. Lise lässt die Hintertür für die Katze offen.',
            ),
          }],
        },
      ],
    },
    {
      id: 't-mother', label: L('His mother', 'Annesi', 'Seine Mutter'),
      keywords: [['mother', 'mor', 'gerd', 'tablets', 'pills', 'chemist', 'august', 'anne', 'hap', 'ilaç', 'eczane', 'ağustos', 'ihre mutter', 'seine mutter', 'meine mutter', 'der mutter', 'die mutter', 'tabletten', 'pillen', 'apotheke', 'medikament']],
      description: 'Torbjørn on his mother and her medicine.',
      v2: { chips: ['f-lr-blue-dye', 'f-lr-gerd-rx', 'f-lr-gerd-bottle', 'f-lr-yellow-tabs', 'p-gerd'] },
      tiers: [{
        stance: 'lie', emotion: 'grieving', statements: ['s-lr-tor-returned'],
        line: L(
          'Mor lived with us her last three years, in the room off the kitchen. She went in August, in her sleep. Her tablets I took back to the chemist the week after. You don’t leave that sort of thing about.',
          'Annem son üç yılını bizimle, mutfağın yanındaki odada geçirdi. Ağustosta, uykusunda gitti. Haplarını bir hafta sonra eczaneye geri götürdüm. Öyle şeyleri ortada bırakmazsınız.',
          'Mutter hat ihre letzten drei Jahre bei uns gewohnt, im Zimmer neben der Küche. Im August ist sie gegangen, im Schlaf. Ihre Tabletten hab ich die Woche drauf in die Apotheke zurückgebracht. So was lässt man nicht rumliegen.',
        ),
        facts: ['His mother Gerd lived at Bakkevei 7 until she died in August; says he took her tablets back to the chemist'],
        claims: [
          {
            id: 'c-lr-tor-mother', text: L('My mother lived with us until she died in August.', 'Annem ağustosta ölene kadar bizimle yaşadı.', 'Meine Mutter hat bei uns gewohnt, bis sie im August starb.'),
            anchor: L('Mor lived with us her last three years', 'Annem son üç yılını bizimle', 'Mutter hat ihre letzten drei Jahre bei uns gewohnt'),
            facts: ['f-lr-gerd-lived'],
          },
          {
            id: 'c-lr-tor-returned', text: L('I took her tablets back to the chemist after she died.', 'Öldükten sonra haplarını eczaneye geri götürdüm.', 'Ich habe ihre Tabletten nach ihrem Tod in die Apotheke zurückgebracht.'),
            anchor: L('Her tablets I took back to the chemist the week after.', 'Haplarını bir hafta sonra eczaneye geri götürdüm.', 'Ihre Tabletten hab ich die Woche drauf in die Apotheke zurückgebracht.'),
            refutedBy: ['f-lr-gerd-rx', 'ev-lr-pharmacy', 'f-lr-gerd-bottle', 'ev-lr-bottle', 'd-lr-blue'],
            caught: L(
              '(The tape goes tight round his knuckle.) Then I meant to. There’s a box in the garage. You try clearing out your mother’s bathroom.',
              '(Bant boğumunun etrafında gerilir.) O zaman götürecektim. Garajda bir kutu var. Siz de annenizin banyosunu toplamayı bir deneyin.',
              '(Das Band spannt sich um seinen Knöchel.) Dann wollte ich es. Da steht ein Karton in der Garage. Räumen Sie mal das Bad Ihrer Mutter aus.',
            ),
          },
        ],
      }],
    },
    {
      id: 't-lise', label: L('His wife', 'Karısı', 'Seine Frau'),
      keywords: [['lise', 'wife', 'marriage', 'divorce', 'house', 'karı', 'eşi', 'evlilik', 'boşanma', 'ev', 'ehefrau', 'seine frau', 'ihre frau', 'ehe', 'scheidung', 'haus']],
      description: 'Torbjørn on his marriage.',
      tiers: [{
        stance: 'lie', emotion: 'calm', statements: ['s-lr-tor-happy'],
        line: L(
          'Twenty-two years. I drive her to that door every night and fetch her home. You don’t do that for a woman you don’t love, Detective.',
          'Yirmi iki yıl. Her gece onu o kapıya bırakır, eve geri getiririm. Sevmediğiniz bir kadın için bunu yapmazsınız, Komiser.',
          'Zweiundzwanzig Jahre. Ich fahre sie jeden Abend an diese Tür und hole sie wieder ab. Das tut man nicht für eine Frau, die man nicht liebt.',
        ),
        facts: ['Says his marriage is a good one: twenty-two years'],
        claims: [{
          id: 'c-lr-tor-happy', text: L('Our marriage is a good one.', 'Evliliğimiz iyi.', 'Unsere Ehe ist gut.'),
          anchor: L('Twenty-two years.', 'Yirmi iki yıl.', 'Zweiundzwanzig Jahre.'),
          refutedBy: ['f-lr-divorce', 'f-lr-house-hers', 'd-lr-why'],
          caught: L(
            '(He looks at the tape on his finger for a long time.) People say things in September. By Christmas they’ve forgotten them.',
            '(Parmağındaki banda uzun uzun bakar.) İnsanlar eylülde bir şeyler söyler. Noel’e kadar unutup giderler.',
            '(Er sieht lange auf das Band an seinem Finger.) Im September sagen Leute so was. Bis Weihnachten haben sie’s vergessen.',
          ),
        }],
      }],
    },
    {
      id: 't-silence', label: L('The silence', 'Sessizlik', 'Die Stille'),
      keywords: [['silence', 'radio', 'kitchen', 'listen', 'home', 'midnight', 'sessizlik', 'radyo', 'mutfak', 'dinle', 'ev', 'gece yarısı', 'stille', 'küche', 'zugehört', 'hören', 'zuhause', 'zu hause', 'mitternacht']],
      description: 'Torbjørn on listening to the show at home.',
      tiers: [{
        stance: 'truth', emotion: 'calm',
        line: L(
          'We sat at the kitchen table with the radio. When it went quiet Lise turned it right up, as if that would help. Then she rang the station. I said he’ll have gone to the toilet.',
          'Radyoyla birlikte mutfak masasına oturduk. Ses kesilince Lise radyoyu sonuna kadar açtı, sanki işe yarayacakmış gibi. Sonra istasyonu aradı. Tuvalete gitmiştir, dedim.',
          'Wir saßen mit dem Radio am Küchentisch. Als es still wurde, hat Lise es ganz aufgedreht, als ob das hilft. Dann hat sie beim Sender angerufen. Ich hab gesagt, er wird auf der Toilette sein.',
        ),
        facts: ['They listened at the kitchen table; Lise turned the radio up in the silence and rang the station'],
        claims: [{
          id: 'c-lr-tor-radio', text: L('We listened to the show at home, and Lise turned it up in the silence.', 'Programı evde dinledik; sessizlikte Lise sesi açtı.', 'Wir haben die Sendung zu Hause gehört, und Lise hat in der Stille lauter gedreht.'),
          anchor: L('When it went quiet Lise turned it right up', 'Ses kesilince Lise radyoyu sonuna kadar açtı', 'Als es still wurde, hat Lise es ganz aufgedreht'),
          facts: ['f-lr-radio-tuned'],
        }],
      }],
    },
  ],
  v2: { patience: 3 },
};

export const lise: SuspectDef = {
  id: 'lise',
  name: 'Lise Aamodt',
  age: 48,
  occupation: L('Presenter, Night Requests, Radio Hallstedt', 'Gece İstekleri’nin sunucusu, Radio Hallstedt', 'Moderatorin, Nachtwünsche, Radio Hallstedt'),
  relationship: L('Host of the show Peder took over; her flask stood by his microphone', 'Peder’in devraldığı programın sunucusu; termosu mikrofonun yanındaydı', 'Moderatorin der Sendung, die Peder übernahm; ihre Thermoskanne stand neben seinem Mikrofon'),
  initials: 'LA',
  portraitTone: '#48403c',
  background: 'The voice of Night Requests for nineteen years; started at the station the same week as Peder in 2001. Lives in her late parents’ house on Bakkevei. Asked Torbjørn for a divorce in September. Saw the memo moving her to weekend mornings on 14 October. On Tuesday a throat doctor found laryngitis; she went in anyway and lost her voice at 22:05.',
  personality: 'Warm on air, sharp off it, proud of a voice she has just lost. Ashamed of what she said in the canteen.',
  speakingStyle: 'Whispers, or writes on a pad and turns it round. Short, theatrical sentences in the words of a studio. Touches her throat.',
  vulnerabilities: 'The flask; “over my dead body”; that the last request was for her.',
  publicProfile: L('The voice of Night Requests for nineteen years. Lost her voice on Tuesday and gave Peder her chair.', 'On dokuz yıldır Gece İstekleri’nin sesi. Salı günü sesini kaybetti ve koltuğunu Peder’e bıraktı.', 'Seit neunzehn Jahren die Stimme der Nachtwünsche. Verlor am Dienstag ihre Stimme und überließ Peder ihren Platz.'),
  claimedAlibi: L('At home on Bakkevei from 23:25, listening with her husband.', '23:25’ten itibaren Bakkevei’deki evinde, kocasıyla birlikte dinliyordu.', 'Ab 23:25 zu Hause in der Bakkevei, am Radio mit ihrem Mann.'),
  actualWhereabouts: 'Tuesday 15:40 throat doctor; 17:30 filled her flask at home; 18:50 in. 21:30 canteen row with Peder. 22:05 voice gone; 22:10 rang home; 22:15 gave Peder her flask; 22:20 in the lodge back room; 22:58 out with Torbjørn; from 23:25 at home listening; 00:31 rang the station.',
  motive: 'Her show, taken from her from 1 November; the row in the canteen. Not one she acted on.',
  secrets: ['Gave Peder the flask (not left it)', 'Knew about November for a week', 'Told Peder “over my dead body”', 'Asked for a divorce in September'],
  knows: ['She made the flask at 17:30 with the new jar', 'Torbjørn brought the jar home on Tuesday', 'Nobody else at home eats that honey'],
  doesNotKnow: ['That the honey was poisoned', 'Why Torbjørn went up to the studio'],
  baseline: { trust: 45, stress: 55 },
  shutdownStress: 80,
  opening: L(
    '(She writes on a pad and turns it round.) Detective. No voice. I can whisper, or I can write. Peder was doing my show. Ask.',
    '(Bir bloknota yazar ve sana çevirir.) Komiser. Sesim yok. Fısıldayabilirim ya da yazabilirim. Peder benim programımı yapıyordu. Sorun.',
    '(Sie schreibt auf einen Block und dreht ihn um.) Keine Stimme. Ich kann flüstern oder schreiben. Peder hat meine Sendung gemacht. Fragen Sie.',
  ),
  deflections: [
    L('(She taps the pad.) Shorter. My hand is tired.', '(Bloknota vurur.) Daha kısa. Elim yoruldu.', '(Sie tippt auf den Block.) Kürzer. Meine Hand ist müde.'),
    L('Ask me about the show. That I can do in my sleep.', 'Bana programı sorun. Onu uykumda yaparım.', 'Fragen Sie mich nach der Sendung. Die mache ich im Schlaf.'),
  ],
  dismissals: [
    L('That’s not my cue, Detective.', 'Bu benim işaretim değil, Komiser.', 'Das ist nicht mein Einsatz.'),
    L('(She touches her throat and shakes her head.) Not that.', '(Boğazına dokunup başını sallar.) O değil.', '(Sie berührt ihren Hals und schüttelt den Kopf.) Das nicht.'),
    L('Off air. Next.', 'Yayın dışı. Sıradaki.', 'Nicht auf Sendung. Weiter.'),
    L('Nineteen years and nobody ever asked me that on air.', 'On dokuz yıldır yayında kimse bana bunu sormadı.', 'Neunzehn Jahre, und das hat mich nie jemand auf Sendung gefragt.'),
    L('Dead air, that question.', 'O soru ölü yayın.', 'Sendeloch, diese Frage.'),
    L('I’d have faded you out by now.', 'Ben olsam sizi çoktan kısardım.', 'Ich hätte Sie längst ausgeblendet.'),
  ],
  resists: [
    L('(Her hand stays at her throat.) That’s one line of a script, Detective. Read me the page.', '(Eli boğazında kalır.) Bu metnin tek satırı, Komiser. Bana sayfayı okuyun.', '(Ihre Hand bleibt am Hals.) Das ist eine Zeile aus dem Manuskript. Lesen Sie mir die Seite vor.'),
    L('You’re early on your cue. Wait for it.', 'İşaretinizden önce girdiniz. Bekleyin.', 'Sie sind zu früh für Ihren Einsatz. Warten Sie ab.'),
  ],
  pushback: [L('I’ve been shouted at by the whole town on the phone at one in the morning. You’ll have to do better.', 'Gecenin birinde telefonda bütün şehirden azar yedim. Daha iyisini yapmanız lazım.', 'Mich hat um ein Uhr nachts schon die ganze Stadt am Telefon angeschrien. Da müssen Sie sich mehr Mühe geben.')],
  shutdownLines: [L('(She writes: “Water. Two minutes.”)', '(Yazar: “Su. İki dakika.”)', '(Sie schreibt: „Wasser. Zwei Minuten.“)')],
  guarded: [],
  topics: [
    {
      id: 't-flask', label: L('Her flask', 'Termosu', 'Ihre Thermoskanne'),
      keywords: [['flask', 'tea', 'honey', 'tartan', 'thermos', 'termos', 'çay', 'bal', 'ekose', 'thermoskanne', 'kanne', 'honig', 'schottenmuster', 'karo']],
      description: 'How Lise’s flask came to be by Peder’s microphone.',
      tiers: [
        {
          stance: 'lie', emotion: 'anxious', statements: ['s-lr-lise-left'],
          line: L(
            '(She whispers, a hand at her throat.) I left it. I came off that microphone in such a state I left my scarf, my bag, my flask. I wasn’t thinking about tea.',
            '(Fısıldar, eli boğazında.) Unuttum. O mikrofondan öyle bir hâlde kalktım ki atkımı, çantamı, termosumu unuttum. Aklımda çay yoktu.',
            '(Sie flüstert, eine Hand am Hals.) Ich habe sie vergessen. Ich kam in so einem Zustand von diesem Mikrofon weg, dass ich meinen Schal vergessen habe, meine Tasche, meine Thermoskanne. An Tee hab ich nicht gedacht.',
          ),
          facts: ['Says she left her flask in Studio 2 by mistake'],
          claims: [{
            id: 'c-lr-lise-left', text: L('I left my flask in the studio by mistake.', 'Termosumu stüdyoda yanlışlıkla unuttum.', 'Ich habe meine Thermoskanne aus Versehen im Studio stehen lassen.'),
            anchor: L('I left it.', 'Unuttum.', 'Ich habe sie vergessen.'),
            press: { line: L('Nineteen years on air and I couldn’t get one word out. You don’t think about tea when that happens.', 'On dokuz yıl yayında ve tek kelime çıkaramadım. Öyle bir şey olunca insanın aklına çay gelmez.', 'Neunzehn Jahre auf Sendung, und ich bekam kein einziges Wort heraus. Da denkt man nicht an Tee.') },
            breaks: [{ by: ['f-lr-tape-lent', 'ev-lr-tapelog', 'f-lr-oda-flask', 'd-lr-flask'] }],
          }],
        },
        {
          stance: 'truth', emotion: 'distressed', statements: ['s-lr-lise-gave'], stress: 15,
          line: L(
            '(She writes, then whispers.) I gave it him. He was saving my show and I’d been foul to him. “Have my tea.” I made it at half past five at my own table. Two spoons of honey, lemon, then the kettle. Same as every night.',
            '(Yazar, sonra fısıldar.) Ona verdim. Programımı kurtarıyordu, ben de bütün akşam ona berbat davranmıştım. “Çayımı sen iç.” Beş buçukta kendi masamda hazırladım. İki kaşık bal, limon, sonra çaydanlık. Her gece olduğu gibi.',
            '(Sie schreibt, dann flüstert sie.) Ich habe sie ihm gegeben. Er hat meine Sendung gerettet, und ich war gemein zu ihm gewesen. „Trink meinen Tee.“ Ich habe ihn um halb sechs an meinem eigenen Tisch gemacht. Zwei Löffel Honig, Zitrone, dann der Wasserkocher. Wie jeden Abend.',
          ),
          facts: ['Gave Peder her flask; made it at home at 17:30 with two spoons of honey'],
          claims: [
            {
              id: 'c-lr-lise-gave', text: L('I gave Peder my flask because he was saving my show.', 'Programımı kurtardığı için termosumu Peder’e verdim.', 'Ich habe Peder meine Thermoskanne gegeben, weil er meine Sendung gerettet hat.'),
              anchor: L('I gave it him.', 'Ona verdim.', 'Ich habe sie ihm gegeben.'),
              facts: ['f-lr-gave-flask'],
            },
            {
              id: 'c-lr-lise-made', text: L('I made the flask at home at half past five.', 'Termosu evde beş buçukta hazırladım.', 'Ich habe die Thermoskanne um halb sechs zu Hause gemacht.'),
              anchor: L('I made it at half past five at my own table.', 'Beş buçukta kendi masamda hazırladım.', 'Ich habe ihn um halb sechs an meinem eigenen Tisch gemacht.'),
              facts: ['f-lr-made-1730'],
              press: {
                line: L('(She writes.) The honey was new. Torbjørn brought a jar home on Tuesday with a label on it for my throat. He said the old one was finished.', '(Yazar.) Bal yeniydi. Torbjørn salı günü boğazım için üstüne etiket bağlanmış bir kavanoz getirdi. Eskisinin bittiğini söyledi.', '(Sie schreibt.) Der Honig war neu. Torbjørn hat am Dienstag ein Glas mitgebracht, mit einem Anhänger dran, für meinen Hals. Er sagte, das alte sei leer.'),
                facts: ['f-lr-new-jar'],
              },
            },
            {
              id: 'c-lr-lise-same', text: L('I make it the same way every night.', 'Her gece aynı şekilde hazırlarım.', 'Ich mache ihn jeden Abend gleich.'),
              anchor: L('Same as every night.', 'Her gece olduğu gibi.', 'Wie jeden Abend.'),
              press: {
                line: L('Nobody else in that house touches the honey. Torbjørn can’t bear the smell. It’s mine, like the red light.', 'O evde baldan başka kimse yemez. Torbjørn kokusuna dayanamaz. O benim, kırmızı ışık gibi.', 'In diesem Haus rührt sonst niemand den Honig an. Torbjørn erträgt den Geruch nicht. Der gehört mir, wie das Rotlicht.'),
                facts: ['f-lr-lise-honey'],
              },
            },
          ],
        },
      ],
    },
    {
      id: 't-voice', label: L('Her voice', 'Sesi', 'Ihre Stimme'),
      keywords: [['voice', 'throat', 'doctor', 'laryngitis', 'whisper', 'ses', 'boğaz', 'hekim', 'doktor', 'larenjit', 'fısılda', 'stimme', 'halsweh', 'halsschmerz', 'im hals', 'der hals', 'kehlkopf', 'arzt', 'ärztin', 'heiser', 'geflüstert', 'flüster']],
      description: 'Lise on losing her voice.',
      tiers: [{
        stance: 'truth', emotion: 'grieving', revealsEvidence: ['ev-lr-ent'],
        line: L(
          '(She touches her throat.) Laryngitis. The doctor said three days, not a word. I said I’d go on air if I had to whisper; the microphone does the rest. At five past ten it wouldn’t even do that. Here. The note.',
          '(Boğazına dokunur.) Larenjit. Hekim üç gün tek kelime yok dedi. Fısıldayarak da olsa yayına çıkarım dedim; gerisini mikrofon halleder. Onu beş geçe o bile olmadı. Buyurun. Not.',
          '(Sie berührt ihren Hals.) Kehlkopfentzündung. Die Ärztin sagte drei Tage, kein Wort. Ich sagte, ich gehe auf Sendung, und wenn ich flüstern muss; den Rest macht das Mikrofon. Um fünf nach zehn ging nicht mal mehr das. Hier. Das Attest.',
        ),
        facts: ['Had laryngitis; meant to go on air anyway; her voice went at 22:05; hands over the doctor’s note'],
        claims: [{
          id: 'c-lr-lise-voice', text: L('My voice went completely at five past ten.', 'Sesim onu beş geçe tamamen gitti.', 'Um fünf nach zehn war meine Stimme ganz weg.'),
          anchor: L('At five past ten it wouldn’t even do that.', 'Onu beş geçe o bile olmadı.', 'Um fünf nach zehn ging nicht mal mehr das.'),
          facts: ['f-lr-voice-2205'],
        }],
      }],
    },
    {
      id: 't-memo', label: L('November', 'Kasım', 'November'),
      keywords: [['november', 'schedule', 'memo', 'weekend', 'canteen', 'show', 'kasım', 'yayın akışı', 'not', 'hafta sonu', 'kantin', 'program', 'sendeplan', 'notiz', 'wochenende', 'kantine', 'sendung']],
      description: 'Lise on losing Night Requests to Peder.',
      v2: { chips: ['f-lr-memo', 'ev-lr-memo', 'f-lr-diary', 'f-lr-row'] },
      tiers: [
        {
          stance: 'lie', emotion: 'irritated', statements: ['s-lr-lise-memo'],
          line: L(
            'November? I heard tonight, in the canteen, like a fool. Nobody tells the presenters anything in this building.',
            'Kasım mı? Bu akşam kantinde, aptal gibi, öğrendim. Bu binada sunuculara kimse bir şey söylemez.',
            'November? Das hab ich heute Abend in der Kantine erfahren, wie eine Idiotin. In diesem Haus sagt den Moderatoren keiner was.',
          ),
          facts: ['Says she only heard about the November schedule on Tuesday night'],
          claims: [{
            id: 'c-lr-lise-memo', text: L('I didn’t know about November until Tuesday night.', 'Kasımdan salı gecesine kadar haberim yoktu.', 'Ich wusste bis Dienstagnacht nichts vom November.'),
            anchor: L('I heard tonight, in the canteen, like a fool.', 'Bu akşam kantinde, aptal gibi, öğrendim.', 'Das hab ich heute Abend in der Kantine erfahren, wie eine Idiotin.'),
            press: { line: L('(She writes and underlines it.) Nineteen years. You’d think someone would knock.', '(Yazar ve altını çizer.) On dokuz yıl. Biri kapıyı çalar sanırsınız.', '(Sie schreibt und unterstreicht es.) Neunzehn Jahre. Man sollte meinen, da klopft jemand an.') },
            breaks: [{ by: ['f-lr-memo-seen', 'ev-lr-memo', 'f-lr-diary'] }],
          }],
        },
        {
          stance: 'truth', emotion: 'resigned', statements: ['s-lr-lise-knew'], stress: 10,
          line: L(
            '(She whispers fast.) I saw it on the fourteenth and initialled it like a good girl. Tonight in the canteen I told him he’d have my show over my dead body. Half the newsroom heard. Write it down.',
            '(Hızlı hızlı fısıldar.) On dördünde gördüm, uslu bir kız gibi de paraf attım. Bu akşam kantinde ona, programımı ancak cesedimi çiğneyerek alırsın, dedim. Haber odasının yarısı duydu. Yazın.',
            '(Sie flüstert schnell.) Ich hab es am Vierzehnten gesehen und brav abgezeichnet. Heute Abend in der Kantine hab ich ihm gesagt, meine Sendung kriegt er nur über meine Leiche. Die halbe Redaktion hat’s gehört. Schreiben Sie’s auf.',
          ),
          facts: ['Saw the memo on 14 October; at 21:30 told Peder “over my dead body”'],
          claims: [{
            id: 'c-lr-lise-row', text: L('In the canteen I told Peder he’d have my show over my dead body.', 'Kantinde Peder’e programımı ancak cesedimi çiğneyerek alacağını söyledim.', 'In der Kantine habe ich Peder gesagt, meine Sendung kriegt er nur über meine Leiche.'),
            anchor: L('I told him he’d have my show over my dead body.', 'programımı ancak cesedimi çiğneyerek alırsın', 'Heute Abend in der Kantine hab ich ihm gesagt, meine Sendung kriegt er nur über meine Leiche.'),
            facts: ['f-lr-row'],
          }],
        },
      ],
    },
    {
      id: 't-husband', label: L('Torbjørn', 'Torbjørn', 'Torbjørn'),
      keywords: [['torbjørn', 'torbjorn', 'husband', 'home', 'kitchen', 'marriage', 'koca', 'ev', 'mutfak', 'evlilik', 'ehemann', 'mein mann', 'ihr mann', 'zuhause', 'zu hause', 'küche', 'ehe']],
      description: 'Lise on her husband and the drive home.',
      tiers: [{
        stance: 'truth', emotion: 'calm',
        line: L(
          '(She writes.) He fetched me at quarter to eleven and drove me home. We sat in the kitchen and listened to Peder do my show. When it went quiet I turned it up. Then I rang Ivar.',
          '(Yazar.) On bire çeyrek kala gelip beni aldı, eve götürdü. Mutfakta oturup Peder’in benim programımı yapmasını dinledik. Ses kesilince radyoyu açtım. Sonra Ivar’ı aradım.',
          '(Sie schreibt.) Er hat mich um Viertel vor elf abgeholt und nach Hause gefahren. Wir saßen in der Küche und hörten Peder meine Sendung machen. Als es still wurde, hab ich lauter gedreht. Dann hab ich Ivar angerufen.',
        ),
        facts: ['Torbjørn drove her home; they listened in the kitchen; she rang the station in the silence'],
        claims: [
          {
            id: 'c-lr-lise-rang', text: L('When the show went quiet I rang the station.', 'Program sessizleşince istasyonu aradım.', 'Als die Sendung still wurde, habe ich beim Sender angerufen.'),
            anchor: L('Then I rang Ivar.', 'Sonra Ivar’ı aradım.', 'Dann hab ich Ivar angerufen.'),
            facts: ['f-lr-call-0031'],
          },
          {
            id: 'c-lr-lise-fetched', text: L('Torbjørn fetched me and drove me home.', 'Torbjørn gelip beni aldı ve eve götürdü.', 'Torbjørn hat mich abgeholt und nach Hause gefahren.'),
            anchor: L('He fetched me at quarter to eleven and drove me home.', 'On bire çeyrek kala gelip beni aldı, eve götürdü.', 'Er hat mich um Viertel vor elf abgeholt und nach Hause gefahren.'),
            press: {
              line: L('(For a while she doesn’t write.) I asked him for a divorce in September. He said nothing at all. The next day he mended the gutter. He’s been very kind since.', '(Bir süre hiçbir şey yazmaz.) Eylülde ondan boşanmak istedim. Hiçbir şey demedi. Ertesi gün oluğu tamir etti. O günden beri çok nazik.', '(Eine Weile schreibt sie nichts.) Im September habe ich ihn um die Scheidung gebeten. Er hat gar nichts gesagt. Am nächsten Tag hat er die Dachrinne repariert. Seitdem ist er sehr freundlich.'),
              facts: ['f-lr-divorce'],
            },
          },
        ],
      }],
    },
  ],
  v2: { patience: 4 },
};

export const oda: SuspectDef = {
  id: 'oda',
  name: 'Oda Lien',
  age: 34,
  occupation: L('Night technician, Radio Hallstedt', 'Gece teknisyeni, Radio Hallstedt', 'Nachttechnikerin, Radio Hallstedt'),
  relationship: L('Drove the desk behind the glass; found Peder at 00:25', 'Camın ardında masayı sürüyordu; Peder’i 00:25’te buldu', 'Fuhr das Pult hinter der Scheibe; fand Peder um 00:25'),
  initials: 'OL',
  portraitTone: '#3e4246',
  background: 'Six years on the night desk. On 12 October she got a final warning after Peder reported her for leaving the desk during the news. On Tuesday she taped the talkback key down at 00:09 and went to the fire stairs for a cigarette; Kristoffer joined her; she came back at 00:24 to a dead studio.',
  personality: 'Dry, tired, good at her job and knows it; frightened of being the reason a man died alone.',
  speakingStyle: 'Clipped, technical, in the words of the desk. Rolls an unlit roll-up along her knuckles.',
  vulnerabilities: 'The warning; the four minutes; that she pushed his level up instead of going in.',
  publicProfile: L('The night technician on Tuesday. Found Peder on the studio floor at 00:25.', 'Salı gecesinin gece teknisyeni. Peder’i 00:25’te stüdyonun zemininde buldu.', 'Die Nachttechnikerin am Dienstag. Fand Peder um 00:25 auf dem Studioboden.'),
  claimedAlibi: L('At the desk the whole show, watching him through the glass.', 'Bütün yayın boyunca masadaydı, onu camın ardından izliyordu.', 'Die ganze Sendung am Pult, hatte ihn durch die Scheibe im Blick.'),
  actualWhereabouts: 'At the desk 18:00–00:09; fire stairs 00:09–00:24 (Kristoffer with her from 00:10); found Peder 00:25; ambulance 00:27.',
  motive: 'A final warning on Peder’s complaint, if anyone looked for one. Not one she acted on.',
  secrets: ['Left the desk at 00:09', 'Kristoffer was with her on the stairs'],
  knows: ['Lise set the flask by the microphone at 22:15', 'Kristoffer went in at 23:48', 'Peder said the lights had gone yellow at 00:06'],
  doesNotKnow: ['Anything about the honey'],
  baseline: { trust: 45, stress: 55 },
  shutdownStress: 80,
  opening: L(
    'Detective. I’ve been up twenty hours and I found a man dead on my shift. Ask what you need. I’ll keep my levels down.',
    'Komiser. Yirmi saattir ayaktayım ve vardiyamda ölü bir adam buldum. Ne lazımsa sorun. Seviyemi düşük tutacağım.',
    'Ich bin seit zwanzig Stunden auf und habe in meiner Schicht einen Toten gefunden. Fragen Sie, was Sie brauchen. Ich halte meinen Pegel unten.',
  ),
  deflections: [
    L('Say again? You’re breaking up.', 'Bir daha? Sesiniz kesik kesik geliyor.', 'Noch mal? Sie brechen ab.'),
    L('Ask me about the desk. I know every fader on it.', 'Bana masayı sorun. Üstündeki her sürgüyü bilirim.', 'Fragen Sie mich nach dem Pult. Da kenne ich jeden Regler.'),
  ],
  dismissals: [
    L('That’s off my desk, Detective.', 'O benim masamın dışında, Komiser.', 'Das liegt nicht auf meinem Pult.'),
    L('(She rolls the cigarette along her knuckles.) No signal.', '(Sigarayı boğumlarında yuvarlar.) Sinyal yok.', '(Sie rollt die Zigarette über ihre Knöchel.) Kein Signal.'),
    L('Nothing on the meters.', 'Göstergelerde bir şey yok.', 'Nichts auf den Anzeigen.'),
    L('Wrong channel.', 'Yanlış kanal.', 'Falscher Kanal.'),
    L('That wouldn’t even move the needle.', 'O iğneyi kıpırdatmaz bile.', 'Davon zuckt nicht mal die Nadel.'),
    L('I’d mute that.', 'Ben olsam onu kısardım.', 'Das würde ich stummschalten.'),
  ],
  resists: [
    L('(The cigarette stops between two fingers.) One peak isn’t a programme, Detective. Show me the whole hour.', '(Sigara iki parmağı arasında durur.) Tek bir tavan bir program değildir, Komiser. Bana bütün saati gösterin.', '(Die Zigarette bleibt zwischen zwei Fingern stehen.) Eine Spitze ist noch keine Sendung. Zeigen Sie mir die ganze Stunde.'),
    L('That’s noise. Find me the signal.', 'Bu parazit. Bana sinyali bulun.', 'Das ist Rauschen. Bringen Sie mir das Signal.'),
  ],
  pushback: [L('I’ve had a whole studio shouting in my headphones. You’re not loud enough.', 'Kulaklığımda bütün bir stüdyonun bağırdığı oldu. Sizin sesiniz yetmez.', 'Mir hat schon ein ganzes Studio in die Kopfhörer gebrüllt. Sie sind nicht laut genug.')],
  shutdownLines: [L('I need air. Five minutes. Not the stairs.', 'Biraz hava lazım. Beş dakika. Merdiven değil.', 'Ich brauche Luft. Fünf Minuten. Nicht die Treppe.')],
  guarded: [],
  topics: [
    {
      id: 't-desk', label: L('Her desk', 'Masası', 'Ihr Pult'),
      keywords: [['desk', 'glass', 'silence', 'dead air', 'left', 'masa', 'cam', 'sessizlik', 'ayrıldı', 'kalktı', 'schreibtisch', 'scheibe', 'stille', 'sendeloch', 'gegangen', 'verlassen']],
      description: 'Where Oda says she was during the show.',
      tiers: [
        {
          stance: 'lie', emotion: 'guarded', statements: ['s-lr-oda-desk'],
          line: L(
            'I never left the desk. You don’t, on a live show; if the levels drop you’re the one who hears it first. I had my eyes on him through the glass all night.',
            'Masadan hiç kalkmadım. Canlı yayında kalkılmaz; seviye düşerse ilk duyan sizsinizdir. Bütün gece camın ardından gözüm onun üstündeydi.',
            'Ich war nie vom Pult weg. Das macht man nicht bei einer Livesendung; wenn der Pegel abfällt, hört man es als Erste. Ich hatte ihn die ganze Nacht durch die Scheibe im Blick.',
          ),
          facts: ['Says she never left the desk during the show'],
          claims: [{
            id: 'c-lr-oda-desk', text: L('I never left the desk during the show.', 'Yayın boyunca masadan hiç kalkmadım.', 'Ich war während der Sendung nie vom Pult weg.'),
            anchor: L('I never left the desk.', 'Masadan hiç kalkmadım.', 'Ich war nie vom Pult weg.'),
            press: { line: L('(She rolls the cigarette along her knuckles.) Two hours at the desk. Read the log; every line in it is mine.', '(Sigarayı boğumlarında yuvarlar.) İki saat masada. Akışı okuyun; içindeki her satır benim.', '(Sie rollt die Zigarette über ihre Knöchel.) Zwei Stunden am Pult. Lesen Sie das Protokoll; jede Zeile darin ist von mir.') },
            breaks: [{ by: ['f-lr-talkback', 'f-lr-stairs-butts', 'f-lr-kris-stairs', 'd-lr-deadair'] }],
            caught: L(
              '(She tucks the cigarette behind her ear.) Four minutes of dead air, yes. A needle sticks in the run-out groove and nobody hears it start. That is a fault in the chain, not a woman missing from her chair.',
              '(Sigarayı kulağının arkasına sıkıştırır.) Dört dakika ölü yayın, evet. İğne plağın son oluğunda takılır, başladığını kimse duymaz. Bu yayın zincirinde bir arıza; koltuğunu boş bırakmış bir kadın değil.',
              '(Sie steckt die Zigarette hinters Ohr.) Vier Minuten Sendeloch, ja. Eine Nadel hängt in der Auslaufrille, und niemand hört, wann es anfängt. Das ist ein Fehler in der Kette, keine Frau, die nicht auf ihrem Stuhl sitzt.',
            ),
          }],
        },
        {
          stance: 'truth', emotion: 'distressed', statements: ['s-lr-oda-stairs'], stress: 20,
          line: L(
            '(The cigarette stops.) Nine minutes past twelve. I taped the talkback down and went out to the fire stairs for one cigarette. Kristoffer came out after the news. I came back at twenty-four past and the needle was ticking.',
            '(Sigara durur.) Gece yarısını dokuz geçe. Konuşma düğmesini bantladım ve bir sigara için yangın merdivenine çıktım. Kristoffer haberlerden sonra geldi. Yirmi dört geçe döndüğümde iğne tıkırdıyordu.',
            '(Die Zigarette hält an.) Neun nach zwölf. Ich habe die Sprechtaste festgeklebt und bin für eine Zigarette auf die Feuertreppe raus. Kristoffer kam nach den Nachrichten nach. Um vierundzwanzig nach war ich zurück, und die Nadel tickte.',
          ),
          facts: ['Left the desk at 00:09 for the fire stairs; Kristoffer joined her; back at 00:24'],
          claims: [{
            id: 'c-lr-oda-stairs', text: L('I went to the fire stairs at nine minutes past twelve and came back at twenty-four past.', 'Gece yarısını dokuz geçe yangın merdivenine çıktım, yirmi dört geçe döndüm.', 'Ich bin um neun nach zwölf auf die Feuertreppe und um vierundzwanzig nach zurückgekommen.'),
            anchor: L('I taped the talkback down and went out to the fire stairs for one cigarette.', 'Konuşma düğmesini bantladım ve bir sigara için yangın merdivenine çıktım.', 'Ich habe die Sprechtaste festgeklebt und bin für eine Zigarette auf die Feuertreppe raus.'),
            facts: ['f-lr-oda-stairs'],
          }],
        },
      ],
    },
    {
      id: 't-peder', label: L('Peder', 'Peder', 'Peder'),
      keywords: [['peder', 'warning', 'complaint', 'canteen', 'row', 'uyarı', 'şikâyet', 'kantin', 'kavga', 'abmahnung', 'verwarnung', 'beschwerde', 'kantine', 'streit']],
      description: 'Oda on Peder, and on the canteen.',
      tiers: [{
        stance: 'truth', emotion: 'grieving',
        line: L(
          'He got me a final warning in October. I’d left the desk during the news, and he was right. He was a stickler. He was also the only one who said good night to the porter.',
          'Ekimde bana son uyarı aldırdı. Haberler sırasında masayı bırakmıştım; haklıydı. Kılı kırk yaran biriydi. Kapıcıya iyi geceler diyen tek kişi de oydu.',
          'Er hat mir im Oktober eine letzte Abmahnung eingebrockt. Ich war während der Nachrichten vom Pult weg, und er hatte recht. Er war ein Pedant. Er war auch der Einzige, der dem Pförtner gute Nacht gesagt hat.',
        ),
        facts: ['Peder’s complaint got her a final warning in October'],
        claims: [
          {
            id: 'c-lr-oda-warning', text: L('Peder’s complaint got me a final warning in October.', 'Peder’in şikâyeti yüzünden ekimde son uyarı aldım.', 'Wegen Peders Beschwerde bekam ich im Oktober eine letzte Abmahnung.'),
            anchor: L('He got me a final warning in October.', 'Ekimde bana son uyarı aldırdı.', 'Er hat mir im Oktober eine letzte Abmahnung eingebrockt.'),
            facts: ['f-lr-warning'],
          },
          {
            id: 'c-lr-oda-stickler', text: L('Peder was a stickler.', 'Peder kılı kırk yaran biriydi.', 'Peder war ein Pedant.'),
            anchor: L('He was a stickler.', 'Kılı kırk yaran biriydi.', 'Er war ein Pedant.'),
            press: {
              line: L('At half past nine in the canteen Lise told him he’d have her show over her dead body. Everyone heard. He just said, “Lise, it wasn’t my idea.”', 'Dokuz buçukta kantinde Lise ona, programını ancak cesedini çiğneyerek alabileceğini söyledi. Herkes duydu. O yalnızca, “Lise, benim fikrim değildi,” dedi.', 'Um halb zehn in der Kantine hat Lise ihm gesagt, ihre Sendung kriegt er nur über ihre Leiche. Alle haben’s gehört. Er hat nur gesagt: „Lise, das war nicht meine Idee.“'),
              facts: ['f-lr-row'],
            },
          },
        ],
      }],
    },
    {
      id: 't-show', label: L('The show', 'Program', 'Die Sendung'),
      keywords: [['show', 'yellow', 'lights', 'slow', 'midnight', 'program', 'sarı', 'ışık', 'yavaş', 'gece yarısı', 'sendung', 'gelb', 'lampen', 'langsam', 'mitternacht']],
      description: 'Oda on how Peder sounded through the show.',
      tiers: [{
        stance: 'truth', emotion: 'anxious',
        line: L(
          'He was slow after midnight. At six minutes past he said on air the lights had all gone yellow. I thought it was a bit for the listeners, the storm. I pushed his level up.',
          'Gece yarısından sonra yavaşladı. Altı geçe yayında bütün ışıkların sarardığını söyledi. Dinleyiciler için bir şaka sandım, fırtınayla ilgili. Seviyesini yükselttim.',
          'Nach Mitternacht war er langsam. Um sechs nach hat er auf Sendung gesagt, die Lichter seien alle gelb geworden. Ich dachte, das ist eine Nummer für die Hörer, wegen des Sturms. Ich hab seinen Pegel hochgezogen.',
        ),
        facts: ['At 00:06 Peder said on air the lights had all gone yellow'],
        claims: [{
          id: 'c-lr-oda-yellow', text: L('At six minutes past twelve he said on air the lights had all gone yellow.', 'Gece yarısını altı geçe yayında bütün ışıkların sarardığını söyledi.', 'Um sechs nach zwölf sagte er auf Sendung, die Lichter seien alle gelb geworden.'),
          anchor: L('At six minutes past he said on air the lights had all gone yellow.', 'Altı geçe yayında bütün ışıkların sarardığını söyledi.', 'Um sechs nach hat er auf Sendung gesagt, die Lichter seien alle gelb geworden.'),
          facts: ['f-lr-tape-yellow'],
        }],
      }],
    },
  ],
  v2: { patience: 4 },
};

export const kristoffer: SuspectDef = {
  id: 'kristoffer',
  name: 'Kristoffer Bye',
  age: 29,
  occupation: L('Newsreader, Radio Hallstedt', 'Haber spikeri, Radio Hallstedt', 'Nachrichtensprecher, Radio Hallstedt'),
  relationship: L('Peder’s junior on the news desk; owed him money', 'Haber masasında Peder’in genç meslektaşı; ona borçluydu', 'Peders jüngerer Kollege am Nachrichtentisch; schuldete ihm Geld'),
  initials: 'KB',
  portraitTone: '#424046',
  background: 'Three years on the news desk; Peder trained him. Bets on the trotting track at Øvre; in August Peder lent him 30 000 kroner, due 1 November. On Tuesday he read the weather at 23:31 and the news at midnight; at 23:48 he went into Studio 2 about the money, found Peder sick and left. After the news he joined Oda on the fire stairs.',
  personality: 'Quick, likeable, a little vain, frightened of being the man who walked out on a dying friend.',
  speakingStyle: 'Fast, newsroom words, a joke too many. Clicks a ballpoint.',
  vulnerabilities: 'The debt; that he saw Peder grey and sick and read the news anyway.',
  publicProfile: L('The young newsreader who read the midnight news while Peder was on air next door.', 'Peder yan stüdyoda yayındayken gece yarısı haberlerini okuyan genç spiker.', 'Der junge Nachrichtensprecher, der um Mitternacht die Nachrichten las, während Peder nebenan auf Sendung war.'),
  claimedAlibi: L('In Studio 1 and at his desk all night; never went into Studio 2.', 'Bütün gece 1 numaralı stüdyoda ve masasındaydı; 2 numaralı stüdyoya hiç girmedi.', 'Die ganze Nacht in Studio 1 und an seinem Schreibtisch; nie in Studio 2.'),
  actualWhereabouts: '22:52 passed Studio 2 with the weather copy and saw Torbjørn at the door. 23:31 weather; 23:48 into Studio 2 about the debt, Peder sick, sent away; 00:00–00:05 news; 00:10–00:24 fire stairs with Oda.',
  motive: 'Thirty thousand kroner due on 1 November, if anyone looked for one. Not one he acted on.',
  secrets: ['Went into Studio 2 at 23:48', 'Owes Peder 30 000', 'Was on the stairs after the news'],
  knows: ['Torbjørn asked Peder for the flask at 22:52', 'Peder was already sick at 23:48'],
  doesNotKnow: ['Anything about the honey'],
  baseline: { trust: 50, stress: 50 },
  shutdownStress: 80,
  opening: L(
    'Detective. I read the midnight news with him dying next door and never knew. That’s a headline nobody wants. Go on.',
    'Komiser. Gece yarısı haberlerini o yan odada ölürken okudum ve hiç haberim olmadı. Kimsenin istemeyeceği bir manşet. Buyurun.',
    'Ich habe um Mitternacht die Nachrichten gelesen, während er nebenan starb, und nichts gemerkt. Das ist eine Schlagzeile, die keiner will. Bitte.',
  ),
  deflections: [
    L('Can you give me that again? Shorter, like copy.', 'Bir daha söyler misiniz? Daha kısa, metin gibi.', 'Können Sie das noch mal sagen? Kürzer, wie eine Meldung.'),
    L('Ask me about the news. That I can read you cold.', 'Bana haberleri sorun. Onu hazırlıksız okurum.', 'Fragen Sie mich nach den Nachrichten. Die lese ich Ihnen vom Blatt.'),
  ],
  dismissals: [
    L('That won’t make the bulletin, Detective.', 'Bu bültene girmez, Komiser.', 'Das kommt nicht in die Nachrichten.'),
    L('(Click.) Spiked.', '(Tık.) Çöpe.', '(Klick.) Gestrichen.'),
    L('No story there.', 'Orada haber yok.', 'Da ist keine Geschichte.'),
    L('That’s a filler, not a lead.', 'Bu dolgu, manşet değil.', 'Das ist Füllstoff, kein Aufmacher.'),
    L('I wouldn’t give that ten seconds on air.', 'Buna yayında on saniye vermem.', 'Dafür gäbe ich auf Sendung keine zehn Sekunden.'),
    L('Old news.', 'Bayat haber.', 'Alte Meldung.'),
  ],
  resists: [
    L('(The pen stops mid-click.) That’s one source, Detective. You need two before it runs.', '(Kalem tıklamanın ortasında durur.) Bu tek kaynak, Komiser. Yayına girmesi için iki kaynak lazım.', '(Der Kuli hält mitten im Klicken an.) Das ist eine Quelle. Bevor es rausgeht, brauchen Sie zwei.'),
    L('Stand it up first. Then I’ll talk.', 'Önce doğrulayın. Sonra konuşurum.', 'Belegen Sie es erst. Dann rede ich.'),
  ],
  pushback: [L('Peder used to say: shout and they stop listening. He read the news for thirty years at the same volume.', 'Peder derdi ki: bağırırsan dinlemeyi bırakırlar. Otuz yıl haberleri aynı sesle okudu.', 'Peder hat immer gesagt: Wer schreit, dem hört keiner mehr zu. Er hat dreißig Jahre lang die Nachrichten in derselben Lautstärke gelesen.')],
  shutdownLines: [L('I need a coffee. Two minutes. I’m not going anywhere.', 'Bir kahve lazım. İki dakika. Hiçbir yere gitmiyorum.', 'Ich brauche einen Kaffee. Zwei Minuten. Ich laufe nicht weg.')],
  guarded: [],
  topics: [
    {
      id: 't-studio', label: L('Studio 2', '2 numaralı stüdyo', 'Studio 2'),
      keywords: [['studio', 'studio 2', 'went in', 'visit', 'long record', 'stüdyo', 'girdi', 'ziyaret', 'uzun plak', 'hineingegangen', 'drinnen', 'besuch', 'lange platte', 'langes stück']],
      description: 'Whether Kristoffer went into Studio 2 during the show.',
      tiers: [
        {
          stance: 'lie', emotion: 'guarded', statements: ['s-lr-kris-never'],
          line: L(
            'I never set foot in Studio 2 last night. Weather at half eleven, news at midnight, copy in between. I lived in Studio 1.',
            'Dün gece 2 numaralı stüdyoya adımımı atmadım. On bir buçukta hava durumu, gece yarısı haberler, arada metin. 1 numaralı stüdyoda yaşadım.',
            'Ich habe gestern Nacht keinen Fuß in Studio 2 gesetzt. Wetter um halb zwölf, Nachrichten um Mitternacht, dazwischen Texte. Ich habe in Studio 1 gewohnt.',
          ),
          facts: ['Says he never went into Studio 2 during the show'],
          claims: [{
            id: 'c-lr-kris-never', text: L('I never went into Studio 2 last night.', 'Dün gece 2 numaralı stüdyoya hiç girmedim.', 'Ich war gestern Nacht nie in Studio 2.'),
            anchor: L('I never set foot in Studio 2 last night.', 'Dün gece 2 numaralı stüdyoya adımımı atmadım.', 'Ich habe gestern Nacht keinen Fuß in Studio 2 gesetzt.'),
            press: { line: L('(Click.) Six stories, two hundred words each, and the weather. No time for visiting.', '(Tık.) Altı haber, her biri iki yüz kelime, bir de hava durumu. Ziyarete vakit yok.', '(Klick.) Sechs Meldungen, je zweihundert Wörter, und das Wetter. Keine Zeit für Besuche.') },
            breaks: [{ by: ['f-lr-oda-saw-kris', 'ev-lr-oda1'] }],
          }],
        },
        {
          stance: 'truth', emotion: 'distressed', statements: ['s-lr-kris-went'], stress: 20,
          line: L(
            '(Click. Click.) Ten to twelve, in the long record. I went in about the money; I wanted another month. He was grey, sweating, sick in the basket. “Not now, Kristoffer. Out.” So I went. I never told anyone.',
            '(Tık. Tık.) On ikiye on kala, uzun plak çalarken. Para için girdim; bir ay daha istiyordum. Kül gibiydi, ter içindeydi, sepete kusmuştu. “Şimdi olmaz, Kristoffer. Dışarı.” Ben de çıktım. Kimseye söylemedim.',
            '(Klick. Klick.) Zehn vor zwölf, während der langen Platte. Ich bin wegen des Geldes rein; ich wollte noch einen Monat. Er war grau, verschwitzt, hatte in den Korb gebrochen. „Jetzt nicht, Kristoffer. Raus.“ Also bin ich gegangen. Ich hab’s niemandem erzählt.',
          ),
          facts: ['Went in at 23:48 about money; Peder was already grey and sick and sent him away'],
          claims: [{
            id: 'c-lr-kris-went', text: L('I went in at ten to twelve and found him already sick.', 'On ikiye on kala içeri girdim ve onu çoktan hasta buldum.', 'Ich bin um zehn vor zwölf rein und fand ihn schon krank.'),
            anchor: L('He was grey, sweating, sick in the basket.', 'Kül gibiydi, ter içindeydi, sepete kusmuştu.', 'Er war grau, verschwitzt, hatte in den Korb gebrochen.'),
            facts: ['f-lr-kris-saw'],
          }],
        },
      ],
    },
    {
      id: 't-midnight', label: L('After the news', 'Haberlerden sonra', 'Nach den Nachrichten'),
      keywords: [['after', 'news', 'midnight', 'desk', 'bulletin', 'stairs', 'sonra', 'haber', 'gece yarısı', 'masa', 'bülten', 'merdiven', 'danach', 'nachrichten', 'mitternacht', 'schreibtisch', 'treppe']],
      description: 'Where Kristoffer says he was after the midnight news.',
      tiers: [
        {
          stance: 'lie', emotion: 'calm', statements: ['s-lr-kris-newsroom'],
          line: L(
            'After the news I went back to my desk and wrote the morning bulletin. Headlines for six o’clock. I didn’t look up till the phones started.',
            'Haberlerden sonra masama dönüp sabah bültenini yazdım. Saat altının manşetleri. Telefonlar çalmaya başlayana kadar başımı kaldırmadım.',
            'Nach den Nachrichten bin ich an meinen Schreibtisch zurück und habe die Frühnachrichten geschrieben. Schlagzeilen für sechs Uhr. Ich hab erst aufgesehen, als die Telefone losgingen.',
          ),
          facts: ['Says he was at his desk writing the morning bulletin after the midnight news'],
          claims: [{
            id: 'c-lr-kris-newsroom', text: L('After the news I was at my desk writing the morning bulletin.', 'Haberlerden sonra masamda sabah bültenini yazıyordum.', 'Nach den Nachrichten saß ich am Schreibtisch und schrieb die Frühnachrichten.'),
            anchor: L('After the news I went back to my desk and wrote the morning bulletin.', 'Haberlerden sonra masama dönüp sabah bültenini yazdım.', 'Nach den Nachrichten bin ich an meinen Schreibtisch zurück und habe die Frühnachrichten geschrieben.'),
            press: { line: L('(Click.) Six headlines, a lead and the shipping. That’s an hour of copy.', '(Tık.) Altı manşet, bir ana haber ve deniz durumu. Bir saatlik metin.', '(Klick.) Sechs Schlagzeilen, ein Aufmacher und der Seewetterbericht. Das ist eine Stunde Text.') },
            breaks: [{ by: ['f-lr-oda-stairs', 'f-lr-stairs-butts', 'd-lr-deadair'] }],
          }],
        },
        {
          stance: 'truth', emotion: 'resigned', statements: ['s-lr-kris-stairs'], stress: 10,
          line: L(
            '(He puts the pen down.) I went out to the fire stairs after Oda. She had her roll-up, I had one of mine. We were out there till twenty-four past. Nobody was at the desk. Nobody was with him.',
            '(Kalemi bırakır.) Oda’nın peşinden yangın merdivenine çıktım. O sarma sigarasını içti, ben de kendiminkini. Yirmi dört geçeye kadar oradaydık. Masada kimse yoktu. Yanında kimse yoktu.',
            '(Er legt den Kuli hin.) Ich bin nach Oda auf die Feuertreppe raus. Sie hatte ihre Selbstgedrehte, ich eine von meinen. Wir waren bis vierundzwanzig nach draußen. Niemand war am Pult. Niemand war bei ihm.',
          ),
          facts: ['Joined Oda on the fire stairs after the news, until 00:24'],
          claims: [{
            id: 'c-lr-kris-stairs', text: L('After the news I was on the fire stairs with Oda.', 'Haberlerden sonra Oda’yla yangın merdivenindeydim.', 'Nach den Nachrichten war ich mit Oda auf der Feuertreppe.'),
            anchor: L('I went out to the fire stairs after Oda.', 'Oda’nın peşinden yangın merdivenine çıktım.', 'Ich bin nach Oda auf die Feuertreppe raus.'),
            facts: ['f-lr-kris-stairs'],
          }],
        },
      ],
    },
    {
      id: 't-debt', label: L('Money', 'Para', 'Geld'),
      keywords: [['money', 'debt', 'owe', 'loan', 'betting', 'trotting', 'para', 'borç', 'bahis', 'koşu', 'das geld', 'ihr geld', 'sein geld', 'kein geld', 'um geld', 'viel geld', 'geldes', 'geldsorgen', 'schulden', 'geliehen', 'darlehen', 'wetten', 'gewettet', 'trabrenn']],
      description: 'Kristoffer on money and Peder.',
      v2: { chips: ['f-lr-iou', 'f-lr-betting', 'p-peder'] },
      tiers: [
        {
          stance: 'lie', emotion: 'irritated', statements: ['s-lr-kris-nodebt'],
          line: L(
            'Peder taught me to read the news. We got on. I don’t owe anybody anything, Detective.',
            'Haber okumayı bana Peder öğretti. Aramız iyiydi. Kimseye bir şey borçlu değilim, Komiser.',
            'Peder hat mir beigebracht, Nachrichten zu lesen. Wir kamen gut miteinander aus. Ich schulde niemandem etwas.',
          ),
          facts: ['Says he got on with Peder and owes nobody'],
          claims: [{
            id: 'c-lr-kris-nodebt', text: L('I don’t owe anybody anything.', 'Kimseye borcum yok.', 'Ich schulde niemandem etwas.'),
            anchor: L('I don’t owe anybody anything', 'Kimseye bir şey borçlu değilim', 'Ich schulde niemandem etwas'),
            press: { line: L('(Click.) He was kind to me. Kind people don’t keep lists.', '(Tık.) Bana iyi davranırdı. İyi insanlar liste tutmaz.', '(Klick.) Er war gut zu mir. Gute Menschen führen keine Listen.') },
            breaks: [{ by: ['f-lr-iou'] }],
          }],
        },
        {
          stance: 'truth', emotion: 'anxious', statements: ['s-lr-kris-debt'], stress: 15,
          line: L(
            '(He clicks the pen until it jams.) Thirty thousand. The trotting track at Øvre. He lent it me in August and wrote it on a slip: first of November. I hadn’t got it.',
            '(Kalemi takılana kadar tıklar.) Otuz bin. Øvre’deki koşu pisti. Ağustosta verdi, bir kâğıda yazdı: bir kasım. Bende yoktu.',
            '(Er klickt den Kuli, bis er klemmt.) Dreißigtausend. Die Trabrennbahn in Øvre. Er hat sie mir im August geliehen und auf einen Zettel geschrieben: erster November. Ich hatte sie nicht.',
          ),
          facts: ['Owes Peder 30 000 kroner from the trotting track, due 1 November'],
          claims: [{
            id: 'c-lr-kris-debt', text: L('I owe Peder thirty thousand kroner.', 'Peder’e otuz bin kron borçluyum.', 'Ich schulde Peder dreißigtausend Kronen.'),
            anchor: L('Thirty thousand.', 'Otuz bin.', 'Dreißigtausend.'),
            facts: ['f-lr-debt'],
          }],
        },
      ],
    },
    {
      id: 't-evening', label: L('Before the show', 'Programdan önce', 'Vor der Sendung'),
      keywords: [['before', 'evening', 'weather', 'torbjørn', 'torbjorn', 'door', 'önce', 'akşam', 'hava durumu', 'kapı', 'vorher', 'abend', 'wetterbericht', 'wetter', 'die tür', 'der tür', 'zur tür', 'haustür', 'studiotür']],
      description: 'What Kristoffer saw before Night Requests went on air.',
      tiers: [{
        stance: 'truth', emotion: 'calm',
        line: L(
          'Ten to eleven I took the weather copy up past Studio 2. Torbjørn Aamodt was in the doorway, asking Peder for Lise’s flask. Peder laughed at him and said not tonight. Then Peder turned to his microphone and I went.',
          'On bire on kala hava durumu metnini 2 numaralı stüdyonun önünden götürdüm. Torbjørn Aamodt kapının ağzındaydı, Peder’den Lise’nin termosunu istiyordu. Peder ona güldü, bu gece olmaz dedi. Sonra mikrofonuna döndü, ben de gittim.',
          'Um zehn vor elf hab ich den Wettertext an Studio 2 vorbei nach oben gebracht. Torbjørn Aamodt stand in der Tür und wollte von Peder Lises Thermoskanne. Peder hat ihn ausgelacht und gesagt, heute nicht. Dann hat Peder sich zu seinem Mikrofon gedreht, und ich bin weiter.',
        ),
        facts: ['At 22:52 saw Torbjørn at the door of Studio 2 asking Peder for the flask'],
        claims: [{
          id: 'c-lr-kris-tor', text: L('At ten to eleven Torbjørn Aamodt was at the studio door asking Peder for the flask.', 'On bire on kala Torbjørn Aamodt stüdyonun kapısında Peder’den termosu istiyordu.', 'Um zehn vor elf stand Torbjørn Aamodt an der Studiotür und wollte von Peder die Thermoskanne.'),
          anchor: L('Torbjørn Aamodt was in the doorway, asking Peder for Lise’s flask.', 'Torbjørn Aamodt kapının ağzındaydı, Peder’den Lise’nin termosunu istiyordu.', 'Torbjørn Aamodt stand in der Tür und wollte von Peder Lises Thermoskanne.'),
          facts: ['f-lr-kris-saw-tor'],
        }],
      }],
    },
  ],
  v2: { patience: 4 },
};

// the cast reads as the station sees it: the presenter, the technician, the newsreader, then the husband who came to fetch her
export const suspects: SuspectDef[] = [lise, oda, kristoffer, torbjorn];
