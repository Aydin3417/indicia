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
import type { SuspectDef } from '../../engine/types.ts';
import { L } from '../text.ts';

export const torbjorn: SuspectDef = {
  id: 'torbjorn',
  name: 'Torbjørn Aamodt',
  age: 54,
  occupation: L('Marine electrician, Hallstedt boatyard', 'Gemi elektrikçisi, Hallstedt tersanesi'),
  relationship: L('Lise Aamodt’s husband; came to collect her at 22:45', 'Lise Aamodt’un kocası; 22:45’te onu almaya geldi'),
  initials: 'TA',
  portraitTone: '#3c4044',
  background: 'Married to Lise twenty-two years; lives in her parents’ house on Bakkevei. Wires fishing boats at the boatyard. His mother Gerd lived with them for three years and died in August; her blue digoxin was never returned. In September Lise asked for a divorce. On 16 September he rang the station’s personnel office to ask what a spouse is paid if an employee dies in service. Never eats honey.',
  personality: 'Steady, patient, unshowy. Thinks in circuits: a fault is found by elimination. Has decided that what he did was a repair.',
  speakingStyle: 'Few words, workshop words, long pauses. Winds a strip of electrical tape round one finger, unwinds it, winds it again.',
  vulnerabilities: 'The jar; the moment at the studio door; that he listened to the whole show and did nothing.',
  publicProfile: L('Lise Aamodt’s husband, an electrician at the boatyard. Signed in at the lodge at 22:45 to take her home.', 'Lise Aamodt’un kocası, tersanede elektrikçi. 22:45’te onu eve götürmek için kulübede imza attı.'),
  claimedAlibi: L('Waited at the lodge and drove his wife home; was in his kitchen by 23:25.', 'Kulübede bekledi ve karısını eve götürdü; 23:25’te mutfağındaydı.'),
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
  ),
  deflections: [
    L('Slower. One wire at a time.', 'Daha yavaş. Her seferinde tek kablo.'),
    L('Ask me something with an answer to it.', 'Bana cevabı olan bir şey sorun.'),
  ],
  dismissals: [
    L('That’s not connected to anything, Detective.', 'Bunun hiçbir yere bağlantısı yok, Komiser.'),
    L('(He winds the tape once round his finger.) Dead wire.', '(Bandı parmağına bir kez sarar.) Ölü kablo.'),
    L('You’re testing the wrong circuit.', 'Yanlış devreyi ölçüyorsunuz.'),
    L('No current in that.', 'Onda akım yok.'),
    L('I fix boats. I don’t know about that.', 'Ben tekne tamir ederim. Bundan anlamam.'),
    L('That one’s earthed. It goes nowhere.', 'O topraklanmış. Hiçbir yere gitmiyor.'),
  ],
  resists: [
    L('(The tape stops halfway round.) One reading isn’t a fault, Detective. You check it twice.', '(Bant yarı yolda durur.) Tek ölçüm arıza demek değildir, Komiser. İki kez kontrol edersiniz.'),
    L('Show me the whole board before you pull a fuse.', 'Sigorta çekmeden önce bana bütün panoyu gösterin.'),
  ],
  pushback: [L('Shout at a live wire and see what it does. Nothing. Same with me.', 'Faza bağırın bakalım ne yapacak. Hiçbir şey. Bende de öyle.')],
  shutdownLines: [L('I need to ring Lise. She’s on her own up there.', 'Lise’yi aramam lazım. Orada yapayalnız.')],
  guarded: [],
  topics: [
    {
      id: 't-evening', label: L('Tuesday evening', 'Salı akşamı'),
      keywords: [['evening', 'tuesday', 'lodge', 'collect', 'upstairs', 'studio', 'door', 'stairs', 'akşam', 'salı', 'kulübe', 'almaya', 'yukarı', 'stüdyo', 'kapı', 'merdiven']],
      description: 'Where Torbjørn says he was when he came to collect Lise.',
      tiers: [
        {
          stance: 'lie', emotion: 'calm', statements: ['s-lr-tor-lodge'],
          line: L(
            'She rang at ten past ten: come and get me. I was there at quarter to eleven. Ivar said she was in his back room, so I sat on the bench by the hatch till she came out. Thirteen minutes. I never went up those stairs.',
            'Saat onu on geçe aradı: gel, al beni. On bire çeyrek kala oradaydım. Ivar arka odasında olduğunu söyledi; ben de o çıkana kadar gişenin yanındaki banka oturdum. On üç dakika. O merdivenlerden hiç çıkmadım.',
          ),
          facts: ['Says he waited at the lodge for thirteen minutes and never went upstairs'],
          claims: [
            {
              id: 'c-lr-tor-lodge', text: L('I waited at the lodge and never went upstairs.', 'Kulübede bekledim, yukarı hiç çıkmadım.'),
              anchor: L('I never went up those stairs.', 'O merdivenlerden hiç çıkmadım.'),
              press: { line: L('(He winds the tape round his finger.) A bench, a hatch, a radio turned low. Ivar talks about the weather. That’s thirteen minutes.', '(Bandı parmağına sarar.) Bir bank, bir gişe, sesi kısık bir radyo. Ivar havadan sudan konuşur. On üç dakika budur.') },
              breaks: [{ by: ['f-lr-tape-torbjorn', 'ev-lr-tapelog', 'f-lr-kris-saw-tor', 'ev-lr-pad', 'd-lr-door'] }],
            },
            {
              id: 'c-lr-tor-rang', text: L('Lise rang me at ten past ten to come and get her.', 'Lise onu on geçe arayıp gelip kendisini almamı istedi.'),
              anchor: L('She rang at ten past ten: come and get me.', 'Saat onu on geçe aradı: gel, al beni.'),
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
          ),
          facts: ['Now says he went up because Lise sent him for her flask; Peder laughed and kept it'],
          claims: [{
            id: 'c-lr-tor-asked', text: L('Lise sent me upstairs to fetch her flask.', 'Lise beni termosunu almaya yukarı gönderdi.'),
            anchor: L('She’d sent me for her flask', 'Beni termosunu almaya göndermişti'),
            refutedBy: ['f-lr-pad-note', 'ev-lr-pad', 'd-lr-door'],
            caught: L(
              '(He winds the tape the other way.) Coat, bag, flask. She’d have meant it. You don’t write everything down for a man you’ve been married to for twenty-two years.',
              '(Bandı ters yöne sarar.) Palto, çanta, termos. Onu da demek istemiştir. Yirmi iki yıllık kocanıza her şeyi tek tek yazmazsınız.',
            ),
          }],
        },
      ],
    },
    {
      id: 't-honey', label: L('The honey', 'Bal'),
      keywords: [['honey', 'jar', 'label', 'torget', 'shop', 'receipt', 'bal', 'kavanoz', 'etiket', 'dükkân', 'fiş']],
      description: 'Torbjørn on the honey in his kitchen.',
      v2: { chips: ['f-lr-jar-new', 'f-lr-tag', 'f-lr-new-jar', 'f-lr-receipt', 'ev-lr-jar', 'f-lr-made-1730'] },
      tiers: [
        {
          stance: 'lie', emotion: 'irritated', statements: ['s-lr-tor-never-bought'],
          line: L(
            'Honey? I can’t stand the stuff. The smell turns me over. Lise buys her own on Torget; they know her in that shop. I’ve never bought a jar of honey in my life.',
            'Bal mı? O şeye katlanamam. Kokusu midemi bulandırır. Lise kendi balını Torget’ten alır; o dükkânda onu tanırlar. Ömrümde bir kavanoz bal almadım.',
          ),
          facts: ['Says he hates honey and has never bought any; Lise buys her own'],
          claims: [
            {
              id: 'c-lr-tor-hates', text: L('I can’t stand honey and never eat it.', 'Bala katlanamam, hiç yemem.'),
              anchor: L('I can’t stand the stuff.', 'O şeye katlanamam.'),
              facts: ['f-lr-hates-honey'],
            },
            {
              id: 'c-lr-tor-never', text: L('I have never bought a jar of honey.', 'Hiç bal kavanozu almadım.'),
              anchor: L('I’ve never bought a jar of honey in my life.', 'Ömrümde bir kavanoz bal almadım.'),
              press: { line: L('(He unwinds the tape.) Ask at Torget. The woman there calls her “the voice”. She’s been selling Lise honey since before I knew her.', '(Bandı çözer.) Torget’e sorun. Oradaki kadın ona “ses” der. Ben onu tanımadan önce de Lise’ye bal satıyordu.') },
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
          ),
          facts: ['Now says he bought the jar as a kindness; anyone at the station could have got at the flask'],
          claims: [{
            id: 'c-lr-tor-anyone', text: L('The jar was a kindness; anyone at the station could have got at the flask.', 'Kavanoz bir incelikti; istasyonda termosa herkes ulaşabilirdi.'),
            anchor: L('Anyone could have got at it.', 'Ona herkes ulaşabilirdi.'),
            refutedBy: ['f-lr-jar-dosed', 'f-lr-sediment', 'd-lr-honey', 'd-lr-target'],
            caught: L(
              '(He picks the tape up again.) Then someone got into my kitchen. Lise leaves the back door on the latch for the cat.',
              '(Bandı yeniden eline alır.) O zaman biri mutfağıma girmiş. Lise arka kapıyı kedi için mandalda bırakır.',
            ),
          }],
        },
      ],
    },
    {
      id: 't-mother', label: L('His mother', 'Annesi'),
      keywords: [['mother', 'mor', 'gerd', 'tablets', 'pills', 'chemist', 'august', 'anne', 'hap', 'ilaç', 'eczane', 'ağustos']],
      description: 'Torbjørn on his mother and her medicine.',
      v2: { chips: ['f-lr-blue-dye', 'f-lr-gerd-rx', 'f-lr-gerd-bottle', 'f-lr-yellow-tabs', 'p-gerd'] },
      tiers: [{
        stance: 'lie', emotion: 'grieving', statements: ['s-lr-tor-returned'],
        line: L(
          'Mor lived with us her last three years, in the room off the kitchen. She went in August, in her sleep. Her tablets I took back to the chemist the week after. You don’t leave that sort of thing about.',
          'Annem son üç yılını bizimle, mutfağın yanındaki odada geçirdi. Ağustosta, uykusunda gitti. Haplarını bir hafta sonra eczaneye geri götürdüm. Öyle şeyleri ortada bırakmazsınız.',
        ),
        facts: ['His mother Gerd lived at Bakkevei 7 until she died in August; says he took her tablets back to the chemist'],
        claims: [
          {
            id: 'c-lr-tor-mother', text: L('My mother lived with us until she died in August.', 'Annem ağustosta ölene kadar bizimle yaşadı.'),
            anchor: L('Mor lived with us her last three years', 'Annem son üç yılını bizimle'),
            facts: ['f-lr-gerd-lived'],
          },
          {
            id: 'c-lr-tor-returned', text: L('I took her tablets back to the chemist after she died.', 'Öldükten sonra haplarını eczaneye geri götürdüm.'),
            anchor: L('Her tablets I took back to the chemist the week after.', 'Haplarını bir hafta sonra eczaneye geri götürdüm.'),
            refutedBy: ['f-lr-gerd-rx', 'ev-lr-pharmacy', 'f-lr-gerd-bottle', 'ev-lr-bottle', 'd-lr-blue'],
            caught: L(
              '(The tape goes tight round his knuckle.) Then I meant to. There’s a box in the garage. You try clearing out your mother’s bathroom.',
              '(Bant boğumunun etrafında gerilir.) O zaman götürecektim. Garajda bir kutu var. Siz de annenizin banyosunu toplamayı bir deneyin.',
            ),
          },
        ],
      }],
    },
    {
      id: 't-lise', label: L('His wife', 'Karısı'),
      keywords: [['lise', 'wife', 'marriage', 'divorce', 'house', 'karı', 'eşi', 'evlilik', 'boşanma', 'ev']],
      description: 'Torbjørn on his marriage.',
      tiers: [{
        stance: 'lie', emotion: 'calm', statements: ['s-lr-tor-happy'],
        line: L(
          'Twenty-two years. I drive her to that door every night and fetch her home. You don’t do that for a woman you don’t love, Detective.',
          'Yirmi iki yıl. Her gece onu o kapıya bırakır, eve geri getiririm. Sevmediğiniz bir kadın için bunu yapmazsınız, Komiser.',
        ),
        facts: ['Says his marriage is a good one: twenty-two years'],
        claims: [{
          id: 'c-lr-tor-happy', text: L('Our marriage is a good one.', 'Evliliğimiz iyi.'),
          anchor: L('Twenty-two years.', 'Yirmi iki yıl.'),
          refutedBy: ['f-lr-divorce', 'f-lr-house-hers', 'd-lr-why'],
          caught: L(
            '(He looks at the tape on his finger for a long time.) People say things in September. By Christmas they’ve forgotten them.',
            '(Parmağındaki banda uzun uzun bakar.) İnsanlar eylülde bir şeyler söyler. Noel’e kadar unutup giderler.',
          ),
        }],
      }],
    },
    {
      id: 't-silence', label: L('The silence', 'Sessizlik'),
      keywords: [['silence', 'radio', 'kitchen', 'listen', 'home', 'midnight', 'sessizlik', 'radyo', 'mutfak', 'dinle', 'ev', 'gece yarısı']],
      description: 'Torbjørn on listening to the show at home.',
      tiers: [{
        stance: 'truth', emotion: 'calm',
        line: L(
          'We sat at the kitchen table with the radio. When it went quiet Lise turned it right up, as if that would help. Then she rang the station. I said he’ll have gone to the toilet.',
          'Radyoyla birlikte mutfak masasına oturduk. Ses kesilince Lise radyoyu sonuna kadar açtı, sanki işe yarayacakmış gibi. Sonra istasyonu aradı. Tuvalete gitmiştir, dedim.',
        ),
        facts: ['They listened at the kitchen table; Lise turned the radio up in the silence and rang the station'],
        claims: [{
          id: 'c-lr-tor-radio', text: L('We listened to the show at home, and Lise turned it up in the silence.', 'Programı evde dinledik; sessizlikte Lise sesi açtı.'),
          anchor: L('When it went quiet Lise turned it right up', 'Ses kesilince Lise radyoyu sonuna kadar açtı'),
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
  occupation: L('Presenter, Night Requests, Radio Hallstedt', 'Gece İstekleri’nin sunucusu, Radio Hallstedt'),
  relationship: L('Host of the show Peder took over; her flask stood by his microphone', 'Peder’in devraldığı programın sunucusu; termosu mikrofonun yanındaydı'),
  initials: 'LA',
  portraitTone: '#48403c',
  background: 'The voice of Night Requests for nineteen years; started at the station the same week as Peder in 2001. Lives in her late parents’ house on Bakkevei. Asked Torbjørn for a divorce in September. Saw the memo moving her to weekend mornings on 14 October. On Tuesday a throat doctor found laryngitis; she went in anyway and lost her voice at 22:05.',
  personality: 'Warm on air, sharp off it, proud of a voice she has just lost. Ashamed of what she said in the canteen.',
  speakingStyle: 'Whispers, or writes on a pad and turns it round. Short, theatrical sentences in the words of a studio. Touches her throat.',
  vulnerabilities: 'The flask; “over my dead body”; that the last request was for her.',
  publicProfile: L('The voice of Night Requests for nineteen years. Lost her voice on Tuesday and gave Peder her chair.', 'On dokuz yıldır Gece İstekleri’nin sesi. Salı günü sesini kaybetti ve koltuğunu Peder’e bıraktı.'),
  claimedAlibi: L('At home on Bakkevei from 23:25, listening with her husband.', '23:25’ten itibaren Bakkevei’deki evinde, kocasıyla birlikte dinliyordu.'),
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
  ),
  deflections: [
    L('(She taps the pad.) Shorter. My hand is tired.', '(Bloknota vurur.) Daha kısa. Elim yoruldu.'),
    L('Ask me about the show. That I can do in my sleep.', 'Bana programı sorun. Onu uykumda yaparım.'),
  ],
  dismissals: [
    L('That’s not my cue, Detective.', 'Bu benim işaretim değil, Komiser.'),
    L('(She touches her throat and shakes her head.) Not that.', '(Boğazına dokunup başını sallar.) O değil.'),
    L('Off air. Next.', 'Yayın dışı. Sıradaki.'),
    L('Nineteen years and nobody ever asked me that on air.', 'On dokuz yıldır yayında kimse bana bunu sormadı.'),
    L('Dead air, that question.', 'O soru ölü yayın.'),
    L('I’d have faded you out by now.', 'Ben olsam sizi çoktan kısardım.'),
  ],
  resists: [
    L('(Her hand stays at her throat.) That’s one line of a script, Detective. Read me the page.', '(Eli boğazında kalır.) Bu metnin tek satırı, Komiser. Bana sayfayı okuyun.'),
    L('You’re early on your cue. Wait for it.', 'İşaretinizden önce girdiniz. Bekleyin.'),
  ],
  pushback: [L('I’ve been shouted at by the whole town on the phone at one in the morning. You’ll have to do better.', 'Gecenin birinde telefonda bütün şehirden azar yedim. Daha iyisini yapmanız lazım.')],
  shutdownLines: [L('(She writes: “Water. Two minutes.”)', '(Yazar: “Su. İki dakika.”)')],
  guarded: [],
  topics: [
    {
      id: 't-flask', label: L('Her flask', 'Termosu'),
      keywords: [['flask', 'tea', 'honey', 'tartan', 'thermos', 'termos', 'çay', 'bal', 'ekose']],
      description: 'How Lise’s flask came to be by Peder’s microphone.',
      tiers: [
        {
          stance: 'lie', emotion: 'anxious', statements: ['s-lr-lise-left'],
          line: L(
            '(She whispers, a hand at her throat.) I left it. I came off that microphone in such a state I left my scarf, my bag, my flask. I wasn’t thinking about tea.',
            '(Fısıldar, eli boğazında.) Unuttum. O mikrofondan öyle bir hâlde kalktım ki atkımı, çantamı, termosumu unuttum. Aklımda çay yoktu.',
          ),
          facts: ['Says she left her flask in Studio 2 by mistake'],
          claims: [{
            id: 'c-lr-lise-left', text: L('I left my flask in the studio by mistake.', 'Termosumu stüdyoda yanlışlıkla unuttum.'),
            anchor: L('I left it.', 'Unuttum.'),
            press: { line: L('Nineteen years on air and I couldn’t get one word out. You don’t think about tea when that happens.', 'On dokuz yıl yayında ve tek kelime çıkaramadım. Öyle bir şey olunca insanın aklına çay gelmez.') },
            breaks: [{ by: ['f-lr-tape-lent', 'ev-lr-tapelog', 'f-lr-oda-flask', 'd-lr-flask'] }],
          }],
        },
        {
          stance: 'truth', emotion: 'distressed', statements: ['s-lr-lise-gave'], stress: 15,
          line: L(
            '(She writes, then whispers.) I gave it him. He was saving my show and I’d been foul to him. “Have my tea.” I made it at half past five at my own table. Two spoons of honey, lemon, then the kettle. Same as every night.',
            '(Yazar, sonra fısıldar.) Ona verdim. Programımı kurtarıyordu, ben de bütün akşam ona berbat davranmıştım. “Çayımı sen iç.” Beş buçukta kendi masamda hazırladım. İki kaşık bal, limon, sonra çaydanlık. Her gece olduğu gibi.',
          ),
          facts: ['Gave Peder her flask; made it at home at 17:30 with two spoons of honey'],
          claims: [
            {
              id: 'c-lr-lise-gave', text: L('I gave Peder my flask because he was saving my show.', 'Programımı kurtardığı için termosumu Peder’e verdim.'),
              anchor: L('I gave it him.', 'Ona verdim.'),
              facts: ['f-lr-gave-flask'],
            },
            {
              id: 'c-lr-lise-made', text: L('I made the flask at home at half past five.', 'Termosu evde beş buçukta hazırladım.'),
              anchor: L('I made it at half past five at my own table.', 'Beş buçukta kendi masamda hazırladım.'),
              facts: ['f-lr-made-1730'],
              press: {
                line: L('(She writes.) The honey was new. Torbjørn brought a jar home on Tuesday with a label on it for my throat. He said the old one was finished.', '(Yazar.) Bal yeniydi. Torbjørn salı günü boğazım için üstüne etiket bağlanmış bir kavanoz getirdi. Eskisinin bittiğini söyledi.'),
                facts: ['f-lr-new-jar'],
              },
            },
            {
              id: 'c-lr-lise-same', text: L('I make it the same way every night.', 'Her gece aynı şekilde hazırlarım.'),
              anchor: L('Same as every night.', 'Her gece olduğu gibi.'),
              press: {
                line: L('Nobody else in that house touches the honey. Torbjørn can’t bear the smell. It’s mine, like the red light.', 'O evde baldan başka kimse yemez. Torbjørn kokusuna dayanamaz. O benim, kırmızı ışık gibi.'),
                facts: ['f-lr-lise-honey'],
              },
            },
          ],
        },
      ],
    },
    {
      id: 't-voice', label: L('Her voice', 'Sesi'),
      keywords: [['voice', 'throat', 'doctor', 'laryngitis', 'whisper', 'ses', 'boğaz', 'hekim', 'doktor', 'larenjit', 'fısılda']],
      description: 'Lise on losing her voice.',
      tiers: [{
        stance: 'truth', emotion: 'grieving', revealsEvidence: ['ev-lr-ent'],
        line: L(
          '(She touches her throat.) Laryngitis. The doctor said three days, not a word. I said I’d go on air if I had to whisper; the microphone does the rest. At five past ten it wouldn’t even do that. Here. The note.',
          '(Boğazına dokunur.) Larenjit. Hekim üç gün tek kelime yok dedi. Fısıldayarak da olsa yayına çıkarım dedim; gerisini mikrofon halleder. Onu beş geçe o bile olmadı. Buyurun. Not.',
        ),
        facts: ['Had laryngitis; meant to go on air anyway; her voice went at 22:05; hands over the doctor’s note'],
        claims: [{
          id: 'c-lr-lise-voice', text: L('My voice went completely at five past ten.', 'Sesim onu beş geçe tamamen gitti.'),
          anchor: L('At five past ten it wouldn’t even do that.', 'Onu beş geçe o bile olmadı.'),
          facts: ['f-lr-voice-2205'],
        }],
      }],
    },
    {
      id: 't-memo', label: L('November', 'Kasım'),
      keywords: [['november', 'schedule', 'memo', 'weekend', 'canteen', 'show', 'kasım', 'yayın akışı', 'not', 'hafta sonu', 'kantin', 'program']],
      description: 'Lise on losing Night Requests to Peder.',
      v2: { chips: ['f-lr-memo', 'ev-lr-memo', 'f-lr-diary', 'f-lr-row'] },
      tiers: [
        {
          stance: 'lie', emotion: 'irritated', statements: ['s-lr-lise-memo'],
          line: L(
            'November? I heard tonight, in the canteen, like a fool. Nobody tells the presenters anything in this building.',
            'Kasım mı? Bu akşam kantinde, aptal gibi, öğrendim. Bu binada sunuculara kimse bir şey söylemez.',
          ),
          facts: ['Says she only heard about the November schedule on Tuesday night'],
          claims: [{
            id: 'c-lr-lise-memo', text: L('I didn’t know about November until Tuesday night.', 'Kasımdan salı gecesine kadar haberim yoktu.'),
            anchor: L('I heard tonight, in the canteen, like a fool.', 'Bu akşam kantinde, aptal gibi, öğrendim.'),
            press: { line: L('(She writes and underlines it.) Nineteen years. You’d think someone would knock.', '(Yazar ve altını çizer.) On dokuz yıl. Biri kapıyı çalar sanırsınız.') },
            breaks: [{ by: ['f-lr-memo-seen', 'ev-lr-memo', 'f-lr-diary'] }],
          }],
        },
        {
          stance: 'truth', emotion: 'resigned', statements: ['s-lr-lise-knew'], stress: 10,
          line: L(
            '(She whispers fast.) I saw it on the fourteenth and initialled it like a good girl. Tonight in the canteen I told him he’d have my show over my dead body. Half the newsroom heard. Write it down.',
            '(Hızlı hızlı fısıldar.) On dördünde gördüm, uslu bir kız gibi de paraf attım. Bu akşam kantinde ona, programımı ancak cesedimi çiğneyerek alırsın, dedim. Haber odasının yarısı duydu. Yazın.',
          ),
          facts: ['Saw the memo on 14 October; at 21:30 told Peder “over my dead body”'],
          claims: [{
            id: 'c-lr-lise-row', text: L('In the canteen I told Peder he’d have my show over my dead body.', 'Kantinde Peder’e programımı ancak cesedimi çiğneyerek alacağını söyledim.'),
            anchor: L('I told him he’d have my show over my dead body.', 'programımı ancak cesedimi çiğneyerek alırsın'),
            facts: ['f-lr-row'],
          }],
        },
      ],
    },
    {
      id: 't-husband', label: L('Torbjørn', 'Torbjørn'),
      keywords: [['torbjørn', 'torbjorn', 'husband', 'home', 'kitchen', 'marriage', 'koca', 'ev', 'mutfak', 'evlilik']],
      description: 'Lise on her husband and the drive home.',
      tiers: [{
        stance: 'truth', emotion: 'calm',
        line: L(
          '(She writes.) He fetched me at quarter to eleven and drove me home. We sat in the kitchen and listened to Peder do my show. When it went quiet I turned it up. Then I rang Ivar.',
          '(Yazar.) On bire çeyrek kala gelip beni aldı, eve götürdü. Mutfakta oturup Peder’in benim programımı yapmasını dinledik. Ses kesilince radyoyu açtım. Sonra Ivar’ı aradım.',
        ),
        facts: ['Torbjørn drove her home; they listened in the kitchen; she rang the station in the silence'],
        claims: [
          {
            id: 'c-lr-lise-rang', text: L('When the show went quiet I rang the station.', 'Program sessizleşince istasyonu aradım.'),
            anchor: L('Then I rang Ivar.', 'Sonra Ivar’ı aradım.'),
            facts: ['f-lr-call-0031'],
          },
          {
            id: 'c-lr-lise-fetched', text: L('Torbjørn fetched me and drove me home.', 'Torbjørn gelip beni aldı ve eve götürdü.'),
            anchor: L('He fetched me at quarter to eleven and drove me home.', 'On bire çeyrek kala gelip beni aldı, eve götürdü.'),
            press: {
              line: L('(For a while she doesn’t write.) I asked him for a divorce in September. He said nothing at all. The next day he mended the gutter. He’s been very kind since.', '(Bir süre hiçbir şey yazmaz.) Eylülde ondan boşanmak istedim. Hiçbir şey demedi. Ertesi gün oluğu tamir etti. O günden beri çok nazik.'),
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
  occupation: L('Night technician, Radio Hallstedt', 'Gece teknisyeni, Radio Hallstedt'),
  relationship: L('Drove the desk behind the glass; found Peder at 00:25', 'Camın ardında masayı sürüyordu; Peder’i 00:25’te buldu'),
  initials: 'OL',
  portraitTone: '#3e4246',
  background: 'Six years on the night desk. On 12 October she got a final warning after Peder reported her for leaving the desk during the news. On Tuesday she taped the talkback key down at 00:09 and went to the fire stairs for a cigarette; Kristoffer joined her; she came back at 00:24 to a dead studio.',
  personality: 'Dry, tired, good at her job and knows it; frightened of being the reason a man died alone.',
  speakingStyle: 'Clipped, technical, in the words of the desk. Rolls an unlit roll-up along her knuckles.',
  vulnerabilities: 'The warning; the four minutes; that she pushed his level up instead of going in.',
  publicProfile: L('The night technician on Tuesday. Found Peder on the studio floor at 00:25.', 'Salı gecesinin gece teknisyeni. Peder’i 00:25’te stüdyonun zemininde buldu.'),
  claimedAlibi: L('At the desk the whole show, watching him through the glass.', 'Bütün yayın boyunca masadaydı, onu camın ardından izliyordu.'),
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
  ),
  deflections: [
    L('Say again? You’re breaking up.', 'Bir daha? Sesiniz kesik kesik geliyor.'),
    L('Ask me about the desk. I know every fader on it.', 'Bana masayı sorun. Üstündeki her sürgüyü bilirim.'),
  ],
  dismissals: [
    L('That’s off my desk, Detective.', 'O benim masamın dışında, Komiser.'),
    L('(She rolls the cigarette along her knuckles.) No signal.', '(Sigarayı boğumlarında yuvarlar.) Sinyal yok.'),
    L('Nothing on the meters.', 'Göstergelerde bir şey yok.'),
    L('Wrong channel.', 'Yanlış kanal.'),
    L('That wouldn’t even move the needle.', 'O iğneyi kıpırdatmaz bile.'),
    L('I’d mute that.', 'Ben olsam onu kısardım.'),
  ],
  resists: [
    L('(The cigarette stops between two fingers.) One peak isn’t a programme, Detective. Show me the whole hour.', '(Sigara iki parmağı arasında durur.) Tek bir tavan bir program değildir, Komiser. Bana bütün saati gösterin.'),
    L('That’s noise. Find me the signal.', 'Bu parazit. Bana sinyali bulun.'),
  ],
  pushback: [L('I’ve had a whole studio shouting in my headphones. You’re not loud enough.', 'Kulaklığımda bütün bir stüdyonun bağırdığı oldu. Sizin sesiniz yetmez.')],
  shutdownLines: [L('I need air. Five minutes. Not the stairs.', 'Biraz hava lazım. Beş dakika. Merdiven değil.')],
  guarded: [],
  topics: [
    {
      id: 't-desk', label: L('Her desk', 'Masası'),
      keywords: [['desk', 'glass', 'silence', 'dead air', 'left', 'masa', 'cam', 'sessizlik', 'ayrıldı', 'kalktı']],
      description: 'Where Oda says she was during the show.',
      tiers: [
        {
          stance: 'lie', emotion: 'guarded', statements: ['s-lr-oda-desk'],
          line: L(
            'I never left the desk. You don’t, on a live show; if the levels drop you’re the one who hears it first. I had my eyes on him through the glass all night.',
            'Masadan hiç kalkmadım. Canlı yayında kalkılmaz; seviye düşerse ilk duyan sizsinizdir. Bütün gece camın ardından gözüm onun üstündeydi.',
          ),
          facts: ['Says she never left the desk during the show'],
          claims: [{
            id: 'c-lr-oda-desk', text: L('I never left the desk during the show.', 'Yayın boyunca masadan hiç kalkmadım.'),
            anchor: L('I never left the desk.', 'Masadan hiç kalkmadım.'),
            press: { line: L('(She rolls the cigarette along her knuckles.) Two hours at the desk. Read the log; every line in it is mine.', '(Sigarayı boğumlarında yuvarlar.) İki saat masada. Akışı okuyun; içindeki her satır benim.') },
            breaks: [{ by: ['f-lr-talkback', 'f-lr-stairs-butts', 'f-lr-kris-stairs', 'd-lr-deadair'] }],
            caught: L(
              '(She tucks the cigarette behind her ear.) Four minutes of dead air, yes. A needle sticks in the run-out groove and nobody hears it start. That is a fault in the chain, not a woman missing from her chair.',
              '(Sigarayı kulağının arkasına sıkıştırır.) Dört dakika ölü yayın, evet. İğne plağın son oluğunda takılır, başladığını kimse duymaz. Bu yayın zincirinde bir arıza; koltuğunu boş bırakmış bir kadın değil.',
            ),
          }],
        },
        {
          stance: 'truth', emotion: 'distressed', statements: ['s-lr-oda-stairs'], stress: 20,
          line: L(
            '(The cigarette stops.) Nine minutes past twelve. I taped the talkback down and went out to the fire stairs for one cigarette. Kristoffer came out after the news. I came back at twenty-four past and the needle was ticking.',
            '(Sigara durur.) Gece yarısını dokuz geçe. Konuşma düğmesini bantladım ve bir sigara için yangın merdivenine çıktım. Kristoffer haberlerden sonra geldi. Yirmi dört geçe döndüğümde iğne tıkırdıyordu.',
          ),
          facts: ['Left the desk at 00:09 for the fire stairs; Kristoffer joined her; back at 00:24'],
          claims: [{
            id: 'c-lr-oda-stairs', text: L('I went to the fire stairs at nine minutes past twelve and came back at twenty-four past.', 'Gece yarısını dokuz geçe yangın merdivenine çıktım, yirmi dört geçe döndüm.'),
            anchor: L('I taped the talkback down and went out to the fire stairs for one cigarette.', 'Konuşma düğmesini bantladım ve bir sigara için yangın merdivenine çıktım.'),
            facts: ['f-lr-oda-stairs'],
          }],
        },
      ],
    },
    {
      id: 't-peder', label: L('Peder', 'Peder'),
      keywords: [['peder', 'warning', 'complaint', 'canteen', 'row', 'uyarı', 'şikâyet', 'kantin', 'kavga']],
      description: 'Oda on Peder, and on the canteen.',
      tiers: [{
        stance: 'truth', emotion: 'grieving',
        line: L(
          'He got me a final warning in October. I’d left the desk during the news, and he was right. He was a stickler. He was also the only one who said good night to the porter.',
          'Ekimde bana son uyarı aldırdı. Haberler sırasında masayı bırakmıştım; haklıydı. Kılı kırk yaran biriydi. Kapıcıya iyi geceler diyen tek kişi de oydu.',
        ),
        facts: ['Peder’s complaint got her a final warning in October'],
        claims: [
          {
            id: 'c-lr-oda-warning', text: L('Peder’s complaint got me a final warning in October.', 'Peder’in şikâyeti yüzünden ekimde son uyarı aldım.'),
            anchor: L('He got me a final warning in October.', 'Ekimde bana son uyarı aldırdı.'),
            facts: ['f-lr-warning'],
          },
          {
            id: 'c-lr-oda-stickler', text: L('Peder was a stickler.', 'Peder kılı kırk yaran biriydi.'),
            anchor: L('He was a stickler.', 'Kılı kırk yaran biriydi.'),
            press: {
              line: L('At half past nine in the canteen Lise told him he’d have her show over her dead body. Everyone heard. He just said, “Lise, it wasn’t my idea.”', 'Dokuz buçukta kantinde Lise ona, programını ancak cesedini çiğneyerek alabileceğini söyledi. Herkes duydu. O yalnızca, “Lise, benim fikrim değildi,” dedi.'),
              facts: ['f-lr-row'],
            },
          },
        ],
      }],
    },
    {
      id: 't-show', label: L('The show', 'Program'),
      keywords: [['show', 'yellow', 'lights', 'slow', 'midnight', 'program', 'sarı', 'ışık', 'yavaş', 'gece yarısı']],
      description: 'Oda on how Peder sounded through the show.',
      tiers: [{
        stance: 'truth', emotion: 'anxious',
        line: L(
          'He was slow after midnight. At six minutes past he said on air the lights had all gone yellow. I thought it was a bit for the listeners, the storm. I pushed his level up.',
          'Gece yarısından sonra yavaşladı. Altı geçe yayında bütün ışıkların sarardığını söyledi. Dinleyiciler için bir şaka sandım, fırtınayla ilgili. Seviyesini yükselttim.',
        ),
        facts: ['At 00:06 Peder said on air the lights had all gone yellow'],
        claims: [{
          id: 'c-lr-oda-yellow', text: L('At six minutes past twelve he said on air the lights had all gone yellow.', 'Gece yarısını altı geçe yayında bütün ışıkların sarardığını söyledi.'),
          anchor: L('At six minutes past he said on air the lights had all gone yellow.', 'Altı geçe yayında bütün ışıkların sarardığını söyledi.'),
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
  occupation: L('Newsreader, Radio Hallstedt', 'Haber spikeri, Radio Hallstedt'),
  relationship: L('Peder’s junior on the news desk; owed him money', 'Haber masasında Peder’in genç meslektaşı; ona borçluydu'),
  initials: 'KB',
  portraitTone: '#424046',
  background: 'Three years on the news desk; Peder trained him. Bets on the trotting track at Øvre; in August Peder lent him 30 000 kroner, due 1 November. On Tuesday he read the weather at 23:31 and the news at midnight; at 23:48 he went into Studio 2 about the money, found Peder sick and left. After the news he joined Oda on the fire stairs.',
  personality: 'Quick, likeable, a little vain, frightened of being the man who walked out on a dying friend.',
  speakingStyle: 'Fast, newsroom words, a joke too many. Clicks a ballpoint.',
  vulnerabilities: 'The debt; that he saw Peder grey and sick and read the news anyway.',
  publicProfile: L('The young newsreader who read the midnight news while Peder was on air next door.', 'Peder yan stüdyoda yayındayken gece yarısı haberlerini okuyan genç spiker.'),
  claimedAlibi: L('In Studio 1 and at his desk all night; never went into Studio 2.', 'Bütün gece 1 numaralı stüdyoda ve masasındaydı; 2 numaralı stüdyoya hiç girmedi.'),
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
  ),
  deflections: [
    L('Can you give me that again? Shorter, like copy.', 'Bir daha söyler misiniz? Daha kısa, metin gibi.'),
    L('Ask me about the news. That I can read you cold.', 'Bana haberleri sorun. Onu hazırlıksız okurum.'),
  ],
  dismissals: [
    L('That won’t make the bulletin, Detective.', 'Bu bültene girmez, Komiser.'),
    L('(Click.) Spiked.', '(Tık.) Çöpe.'),
    L('No story there.', 'Orada haber yok.'),
    L('That’s a filler, not a lead.', 'Bu dolgu, manşet değil.'),
    L('I wouldn’t give that ten seconds on air.', 'Buna yayında on saniye vermem.'),
    L('Old news.', 'Bayat haber.'),
  ],
  resists: [
    L('(The pen stops mid-click.) That’s one source, Detective. You need two before it runs.', '(Kalem tıklamanın ortasında durur.) Bu tek kaynak, Komiser. Yayına girmesi için iki kaynak lazım.'),
    L('Stand it up first. Then I’ll talk.', 'Önce doğrulayın. Sonra konuşurum.'),
  ],
  pushback: [L('Peder used to say: shout and they stop listening. He read the news for thirty years at the same volume.', 'Peder derdi ki: bağırırsan dinlemeyi bırakırlar. Otuz yıl haberleri aynı sesle okudu.')],
  shutdownLines: [L('I need a coffee. Two minutes. I’m not going anywhere.', 'Bir kahve lazım. İki dakika. Hiçbir yere gitmiyorum.')],
  guarded: [],
  topics: [
    {
      id: 't-studio', label: L('Studio 2', '2 numaralı stüdyo'),
      keywords: [['studio', 'studio 2', 'went in', 'visit', 'long record', 'stüdyo', 'girdi', 'ziyaret', 'uzun plak']],
      description: 'Whether Kristoffer went into Studio 2 during the show.',
      tiers: [
        {
          stance: 'lie', emotion: 'guarded', statements: ['s-lr-kris-never'],
          line: L(
            'I never set foot in Studio 2 last night. Weather at half eleven, news at midnight, copy in between. I lived in Studio 1.',
            'Dün gece 2 numaralı stüdyoya adımımı atmadım. On bir buçukta hava durumu, gece yarısı haberler, arada metin. 1 numaralı stüdyoda yaşadım.',
          ),
          facts: ['Says he never went into Studio 2 during the show'],
          claims: [{
            id: 'c-lr-kris-never', text: L('I never went into Studio 2 last night.', 'Dün gece 2 numaralı stüdyoya hiç girmedim.'),
            anchor: L('I never set foot in Studio 2 last night.', 'Dün gece 2 numaralı stüdyoya adımımı atmadım.'),
            press: { line: L('(Click.) Six stories, two hundred words each, and the weather. No time for visiting.', '(Tık.) Altı haber, her biri iki yüz kelime, bir de hava durumu. Ziyarete vakit yok.') },
            breaks: [{ by: ['f-lr-oda-saw-kris', 'ev-lr-oda1'] }],
          }],
        },
        {
          stance: 'truth', emotion: 'distressed', statements: ['s-lr-kris-went'], stress: 20,
          line: L(
            '(Click. Click.) Ten to twelve, in the long record. I went in about the money; I wanted another month. He was grey, sweating, sick in the basket. “Not now, Kristoffer. Out.” So I went. I never told anyone.',
            '(Tık. Tık.) On ikiye on kala, uzun plak çalarken. Para için girdim; bir ay daha istiyordum. Kül gibiydi, ter içindeydi, sepete kusmuştu. “Şimdi olmaz, Kristoffer. Dışarı.” Ben de çıktım. Kimseye söylemedim.',
          ),
          facts: ['Went in at 23:48 about money; Peder was already grey and sick and sent him away'],
          claims: [{
            id: 'c-lr-kris-went', text: L('I went in at ten to twelve and found him already sick.', 'On ikiye on kala içeri girdim ve onu çoktan hasta buldum.'),
            anchor: L('He was grey, sweating, sick in the basket.', 'Kül gibiydi, ter içindeydi, sepete kusmuştu.'),
            facts: ['f-lr-kris-saw'],
          }],
        },
      ],
    },
    {
      id: 't-midnight', label: L('After the news', 'Haberlerden sonra'),
      keywords: [['after', 'news', 'midnight', 'desk', 'bulletin', 'stairs', 'sonra', 'haber', 'gece yarısı', 'masa', 'bülten', 'merdiven']],
      description: 'Where Kristoffer says he was after the midnight news.',
      tiers: [
        {
          stance: 'lie', emotion: 'calm', statements: ['s-lr-kris-newsroom'],
          line: L(
            'After the news I went back to my desk and wrote the morning bulletin. Headlines for six o’clock. I didn’t look up till the phones started.',
            'Haberlerden sonra masama dönüp sabah bültenini yazdım. Saat altının manşetleri. Telefonlar çalmaya başlayana kadar başımı kaldırmadım.',
          ),
          facts: ['Says he was at his desk writing the morning bulletin after the midnight news'],
          claims: [{
            id: 'c-lr-kris-newsroom', text: L('After the news I was at my desk writing the morning bulletin.', 'Haberlerden sonra masamda sabah bültenini yazıyordum.'),
            anchor: L('After the news I went back to my desk and wrote the morning bulletin.', 'Haberlerden sonra masama dönüp sabah bültenini yazdım.'),
            press: { line: L('(Click.) Six headlines, a lead and the shipping. That’s an hour of copy.', '(Tık.) Altı manşet, bir ana haber ve deniz durumu. Bir saatlik metin.') },
            breaks: [{ by: ['f-lr-oda-stairs', 'f-lr-stairs-butts', 'd-lr-deadair'] }],
          }],
        },
        {
          stance: 'truth', emotion: 'resigned', statements: ['s-lr-kris-stairs'], stress: 10,
          line: L(
            '(He puts the pen down.) I went out to the fire stairs after Oda. She had her roll-up, I had one of mine. We were out there till twenty-four past. Nobody was at the desk. Nobody was with him.',
            '(Kalemi bırakır.) Oda’nın peşinden yangın merdivenine çıktım. O sarma sigarasını içti, ben de kendiminkini. Yirmi dört geçeye kadar oradaydık. Masada kimse yoktu. Yanında kimse yoktu.',
          ),
          facts: ['Joined Oda on the fire stairs after the news, until 00:24'],
          claims: [{
            id: 'c-lr-kris-stairs', text: L('After the news I was on the fire stairs with Oda.', 'Haberlerden sonra Oda’yla yangın merdivenindeydim.'),
            anchor: L('I went out to the fire stairs after Oda.', 'Oda’nın peşinden yangın merdivenine çıktım.'),
            facts: ['f-lr-kris-stairs'],
          }],
        },
      ],
    },
    {
      id: 't-debt', label: L('Money', 'Para'),
      keywords: [['money', 'debt', 'owe', 'loan', 'betting', 'trotting', 'para', 'borç', 'bahis', 'koşu']],
      description: 'Kristoffer on money and Peder.',
      v2: { chips: ['f-lr-iou', 'f-lr-betting', 'p-peder'] },
      tiers: [
        {
          stance: 'lie', emotion: 'irritated', statements: ['s-lr-kris-nodebt'],
          line: L(
            'Peder taught me to read the news. We got on. I don’t owe anybody anything, Detective.',
            'Haber okumayı bana Peder öğretti. Aramız iyiydi. Kimseye bir şey borçlu değilim, Komiser.',
          ),
          facts: ['Says he got on with Peder and owes nobody'],
          claims: [{
            id: 'c-lr-kris-nodebt', text: L('I don’t owe anybody anything.', 'Kimseye borcum yok.'),
            anchor: L('I don’t owe anybody anything', 'Kimseye bir şey borçlu değilim'),
            press: { line: L('(Click.) He was kind to me. Kind people don’t keep lists.', '(Tık.) Bana iyi davranırdı. İyi insanlar liste tutmaz.') },
            breaks: [{ by: ['f-lr-iou'] }],
          }],
        },
        {
          stance: 'truth', emotion: 'anxious', statements: ['s-lr-kris-debt'], stress: 15,
          line: L(
            '(He clicks the pen until it jams.) Thirty thousand. The trotting track at Øvre. He lent it me in August and wrote it on a slip: first of November. I hadn’t got it.',
            '(Kalemi takılana kadar tıklar.) Otuz bin. Øvre’deki koşu pisti. Ağustosta verdi, bir kâğıda yazdı: bir kasım. Bende yoktu.',
          ),
          facts: ['Owes Peder 30 000 kroner from the trotting track, due 1 November'],
          claims: [{
            id: 'c-lr-kris-debt', text: L('I owe Peder thirty thousand kroner.', 'Peder’e otuz bin kron borçluyum.'),
            anchor: L('Thirty thousand.', 'Otuz bin.'),
            facts: ['f-lr-debt'],
          }],
        },
      ],
    },
    {
      id: 't-evening', label: L('Before the show', 'Programdan önce'),
      keywords: [['before', 'evening', 'weather', 'torbjørn', 'torbjorn', 'door', 'önce', 'akşam', 'hava durumu', 'kapı']],
      description: 'What Kristoffer saw before Night Requests went on air.',
      tiers: [{
        stance: 'truth', emotion: 'calm',
        line: L(
          'Ten to eleven I took the weather copy up past Studio 2. Torbjørn Aamodt was in the doorway, asking Peder for Lise’s flask. Peder laughed at him and said not tonight. Then Peder turned to his microphone and I went.',
          'On bire on kala hava durumu metnini 2 numaralı stüdyonun önünden götürdüm. Torbjørn Aamodt kapının ağzındaydı, Peder’den Lise’nin termosunu istiyordu. Peder ona güldü, bu gece olmaz dedi. Sonra mikrofonuna döndü, ben de gittim.',
        ),
        facts: ['At 22:52 saw Torbjørn at the door of Studio 2 asking Peder for the flask'],
        claims: [{
          id: 'c-lr-kris-tor', text: L('At ten to eleven Torbjørn Aamodt was at the studio door asking Peder for the flask.', 'On bire on kala Torbjørn Aamodt stüdyonun kapısında Peder’den termosu istiyordu.'),
          anchor: L('Torbjørn Aamodt was in the doorway, asking Peder for Lise’s flask.', 'Torbjørn Aamodt kapının ağzındaydı, Peder’den Lise’nin termosunu istiyordu.'),
          facts: ['f-lr-kris-saw-tor'],
        }],
      }],
    },
  ],
  v2: { patience: 4 },
};

// the cast reads as the station sees it: the presenter, the technician, the newsreader, then the husband who came to fetch her
export const suspects: SuspectDef[] = [lise, oda, kristoffer, torbjorn];
