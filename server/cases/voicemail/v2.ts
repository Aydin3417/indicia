// SERVER-ONLY. The Voicemail — v2 game layer: clock, availability, finale (pair rounds, decoys, the accused's
// counter-move), the night after day 1, the newcomer's first day and the scripted ideal run.
// Two days. Day 1 makes it a murder and the message a fake, and narrows the car on the point to Sundby Line's two
// estates; at the end of it Maren, Henrik and (through the extraction) Ida are all still open. Day 2 sorts them.
import type { CaseV2 } from '../../engine/types.ts';
import { L } from '../text.ts';
import { facts } from './facts.ts';
import { scenes } from './scenes.ts';
import { deductions } from './deductions.ts';

export const voicemailV2Layer: CaseV2 = {
  clock: {
    // Saturday and Sunday: the coroner signs on Monday morning
    days: 2,
    minutesPerDay: 480,
    dayStart: '09:00',
    labSlots: 2,
    // raising a topic is a question too (as in the other full cases)
    costs: { openTopic: 5 },
    startLocationId: null,
    availability: {
      maren: [
        { day: 1, from: 240, note: L('With her mother at the undertaker’s until 13:00', '13:00’e kadar annesiyle cenaze işlerinde', 'Bis 13:00 mit ihrer Mutter beim Bestatter') },
        { day: 2 },
      ],
      henrik: [
        { day: 1, to: 330, note: L('On the quay until 14:30, then asleep after the night', '14:30’a kadar rıhtımda, sonra geceden yorgun, uyuyor', 'Bis 14:30 auf dem Kai, danach schläft er die Nacht aus') },
        { day: 2 },
      ],
      ida: [
        { day: 2, from: 30, note: L('On Ølund with her parents; back on Sunday’s 09:30 ferry', 'Ølund’da, annesiyle babasının yanında; pazar 09:30 feribotuyla dönüyor', 'Auf Ølund bei ihren Eltern; zurück mit der Fähre am Sonntag um 09:30') },
      ],
    },
  },

  facts,
  scenes,
  deductions,

  finale: {
    intro: L(
      'The prosecutor gives you one hour with the accused and a lawyer. Five defences, two tries each. A confirmed deduction speaks louder than a single fact.',
      'Savcı sana sanık ve avukatıyla bir saat veriyor. Beş savunma, her birine iki hak. Doğrulanmış bir çıkarım tek bir bulgudan daha gür konuşur.',
      'Die Staatsanwaltschaft gibt Ihnen eine Stunde mit der angeklagten Person und ihrem Anwalt. Fünf Verteidigungen, je zwei Versuche. Eine bestätigte Schlussfolgerung wiegt schwerer als ein einzelner Befund.',
    ),
    rounds: [
      {
        id: 'r-vm-opportunity', kind: 'opportunity',
        defence: L('I was at the office from ten past ten until two. Ask anyone at the harbour.', 'Onu on geçeden ikiye kadar ofisteydim. Limanda kime sorsanız söyler.', 'Ich war von zehn nach zehn bis zwei im Büro. Fragen Sie im Hafen, wen Sie wollen.'),
        prompt: L('Show that she was on the point, not at the harbour.', 'Limanda değil, burunda olduğunu göster.', 'Zeigen Sie, dass sie auf der Landzunge war, nicht am Hafen.'),
        accept: ['d-vm-car', 'd-vm-night', 'f-vm-sl1-2352', 'f-vm-wet-2355', 'f-vm-office-dark'],
        assist: ['d-vm-car', 'd-vm-night'], refutes: ['s-vm-maren-office'],
        decoys: ['d-vm-henrik', 'f-vm-sl2-1748', 'f-vm-pickup-2331'],
        win: L('(She checks her watch against the clock on the wall. They agree.) … I drove out to see her. Yes.', '(Kol saatini duvardaki saatle karşılaştırır. Aynı.) … Onu görmeye gittim. Evet.', '(Sie gleicht ihre Armbanduhr mit der Wanduhr ab. Beide gehen gleich.) … Ich bin zu ihr rausgefahren. Ja.'),
        lose: L('A grey car on a wet night. The company has two, Detective, and half the coast drives one like it.', 'Yağmurlu bir gecede gri bir araba. Şirketin iki tane var, Komiser; kıyının yarısı da öyle bir araba kullanıyor.', 'Ein grauer Wagen in einer Regennacht. Die Firma hat zwei davon, und die halbe Küste fährt so einen.'),
      },
      {
        id: 'r-vm-means', kind: 'means',
        defence: L('She fell. Those stairs have been a ladder since our grandfather’s time. Everyone said so.', 'Düştü. O merdiven dedemizin zamanından beri el merdiveni gibidir. Herkes söylerdi.', 'Sie ist gestürzt. Diese Treppe ist seit Großvaters Zeiten eine Leiter. Das hat jeder gesagt.'),
        prompt: L('Show that she did not fall on her own.', 'Kendi kendine düşmediğini göster.', 'Zeigen Sie, dass sie nicht von selbst gestürzt ist.'),
        // wave 10: two pieces — the conclusion and a fact from her body or the landing that bears it out
        accept: ['d-vm-fall'],
        pair: {
          accept: ['f-vm-grip', 'f-vm-balusters', 'f-vm-rug', 'f-vm-palm'],
          half: L('(The lawyer leans in.) A theory, Detective. Show my client one thing on that landing, or on her, that bears it out.', '(Avukat öne eğilir.) Bir teori, Komiser. Müvekkilime o sahanlıkta ya da onun üstünde bunu doğrulayan tek bir şey gösterin.', '(Der Anwalt beugt sich vor.) Eine Theorie. Zeigen Sie meiner Mandantin eine einzige Sache auf diesem Treppenabsatz oder an der Toten, die sie stützt.'),
        },
        assist: ['d-vm-fall'], refutes: ['s-vm-maren-found'],
        decoys: ['d-vm-time', 'f-vm-fall-look', 'f-vm-slipper'],
        win: L('(Her hand goes to her own upper arm.) I only took her arm. I wanted her to look at me.', '(Eli kendi üst koluna gider.) Sadece kolunu tuttum. Yüzüme baksın istedim.', '(Ihre Hand geht an ihren eigenen Oberarm.) Ich hab sie nur am Arm genommen. Sie sollte mich ansehen.'),
        lose: L('A folded rug. My sister never put a thing straight in her life.', 'Katlanmış bir yolluk. Kardeşim hayatında hiçbir şeyi derleyip toplamadı ki.', 'Ein umgeschlagener Läufer. Meine Schwester hat in ihrem ganzen Leben nichts geradegerückt.'),
      },
      {
        id: 'r-vm-lie', kind: 'lie',
        defence: L('I have not touched Elin’s phone in years. I don’t even know her code.', 'Yıllardır Elin’in telefonuna dokunmadım. Şifresini bile bilmem.', 'Ich habe Elins Handy seit Jahren nicht angefasst. Ich kenne nicht einmal ihren Code.'),
        prompt: L('Show that she could open her sister’s phone, and did.', 'Kardeşinin telefonunu açabildiğini ve açtığını göster.', 'Zeigen Sie, dass sie das Handy ihrer Schwester öffnen konnte – und es geöffnet hat.'),
        accept: ['f-vm-maren-pin', 'f-vm-print-maren', 'd-vm-print'],
        assist: ['d-vm-print'], refutes: ['s-vm-maren-nophone'],
        decoys: ['f-vm-unlock-2313', 'f-vm-phone-step', 'f-vm-still'],
        win: L('Father’s birthday. I chose it so she’d never forget it. (A breath.) She never did.', 'Babamın doğum günü. Hiç unutmasın diye ben seçtim. (Bir nefes.) Hiç unutmadı da.', 'Vaters Geburtstag. Ich habe ihn ausgesucht, damit sie ihn nie vergisst. (Ein Atemzug.) Sie hat ihn nie vergessen.'),
        lose: L('Anyone who has met our family could guess that code, Detective.', 'Ailemizi tanıyan herkes o şifreyi tahmin edebilir, Komiser.', 'Jeder, der unsere Familie kennt, könnte diesen Code erraten.'),
      },
      {
        id: 'r-vm-staging', kind: 'staging',
        defence: L('Anyone could have sent that message. Ida had it. Ida cuts voices together for a living.', 'O mesajı herkes gönderebilirdi. Mesaj Ida’daydı. Sesleri kesip biçmek de Ida’nın işi.', 'Diese Nachricht hätte jeder schicken können. Ida hatte sie. Ida schneidet beruflich Stimmen zusammen.'),
        prompt: L('Show who knew that message existed, and why.', 'O mesajın var olduğunu kimin bildiğini ve neden bildiğini göster.', 'Zeigen Sie, wer wusste, dass es diese Nachricht gab, und warum.'),
        accept: ['d-vm-recorded'],
        pair: {
          accept: ['f-vm-maren-recorded', 'f-vm-board-drove'],
          half: L('(The lawyer, smoothly.) My client was at a board meeting on the sixteenth with three other people. Attendance is not evidence.', '(Avukat, pürüzsüz bir sesle.) Müvekkilim on altısında üç kişiyle birlikte bir yönetim kurulu toplantısındaydı. Orada bulunmak kanıt değildir.', '(Der Anwalt, glatt.) Meine Mandantin saß am Sechzehnten mit drei anderen Menschen in einer Vorstandssitzung. Anwesenheit ist kein Beweis.'),
        },
        assist: ['d-vm-recorded'], refutes: ['s-vm-maren-lastword'],
        decoys: ['d-vm-ida', 'f-vm-loan', 'f-vm-ida-file'],
        win: L('I held the phone. “Say something happy, so Ida stops fretting.” She made me laugh on the first take.', 'Telefonu ben tuttum. “Mutlu bir şey söyle, Ida meraklanmasın.” İlk kayıtta beni güldürdü.', 'Ich habe das Handy gehalten. „Sag was Fröhliches, damit Ida sich keine Sorgen macht.“ Beim ersten Versuch hat sie mich zum Lachen gebracht.'),
        lose: L('Ida had it on her phone for three weeks. Ask her how often she played it.', 'Üç haftadır Ida’nın telefonunda duruyordu. Kaç kez dinlediğini ona sorun.', 'Ida hatte sie drei Wochen auf ihrem Handy. Fragen Sie sie, wie oft sie sie abgespielt hat.'),
      },
      {
        id: 'r-vm-motive', kind: 'motive',
        defence: L('Why would I hurt my sister? I raised her.', 'Kardeşime neden zarar vereyim? Onu ben büyüttüm.', 'Warum sollte ich meiner Schwester etwas tun? Ich habe sie großgezogen.'),
        prompt: L('Show what Elin’s Monday would have cost her.', 'Elin’in pazartesisinin ona neye mal olacağını göster.', 'Zeigen Sie, was Elins Montag sie gekostet hätte.'),
        accept: ['d-vm-motive', 'f-vm-md-out'],
        assist: ['d-vm-motive'], refutes: ['s-vm-maren-agreed'],
        decoys: ['f-vm-route-closes', 'f-vm-loan', 'd-vm-henrik'],
        win: L('(She takes her watch off and puts it on the table, face down.) Fifteen years. She gave them away in a paragraph.', '(Kol saatini çıkarıp masaya, yüzü aşağı bırakır.) On beş yıl. Bir paragrafla verip gitti.', '(Sie nimmt die Uhr ab und legt sie mit dem Zifferblatt nach unten auf den Tisch.) Fünfzehn Jahre. Sie hat sie mit einem Absatz weggegeben.'),
        lose: L('Sisters argue about money. Ours argued about boats. That is not murder.', 'Kardeşler para yüzünden tartışır. Bizimkiler gemi yüzünden tartıştı. Bu cinayet değil.', 'Schwestern streiten über Geld. Unsere stritten über Schiffe. Das ist kein Mord.'),
      },
    ],
    // wave 10: the accused's counter-move — the message itself, after the night on the point is proven
    counter: {
      afterRound: 'r-vm-opportunity',
      defence: L(
        '(She lays her phone on the table and presses play.) Then hear her. Twenty-four minutes after you say she died, my sister told our mother she was home.',
        '(Telefonunu masaya koyup oynata basar.) O zaman onu dinleyin. Sizin öldü dediğiniz saatten yirmi dört dakika sonra kardeşim anneme eve vardığını söyledi.',
        '(Sie legt ihr Handy auf den Tisch und drückt auf Wiedergabe.) Dann hören Sie sie. Vierundzwanzig Minuten nachdem sie laut Ihnen tot war, sagte meine Schwester unserer Mutter, sie sei zu Hause.',
      ),
      exhibit: L('The voice message, 23:14: “It’s me. I’m safe, I’m home. Don’t wait up. Love you.”', 'Sesli mesaj, 23:14: “Benim. Eve vardım, iyiyim. Beni bekleme. Öptüm.”', 'Die Sprachnachricht, 23:14: „Ich bin’s. Alles gut, ich bin zu Hause. Bleib nicht wach. Hab dich lieb.“'),
      accept: ['d-vm-voice', 'd-vm-time', 'f-vm-forwarded', 'f-vm-watch-2250', 'f-vm-ferry-cancelled', 'f-vm-original-ida', 'f-vm-horn-olund'],
      win: L('(The horn sounds again from her phone. She stops it, and does not look at it.)', '(Telefonundan düdük bir kez daha duyulur. Durdurur; bir daha bakmaz.)', '(Aus ihrem Handy ertönt noch einmal das Horn. Sie hält es an und sieht nicht hin.)'),
      lose: L('(The lawyer nods.) Then we agree my client’s sister was alive at fourteen minutes past eleven.', '(Avukat başını sallar.) O hâlde müvekkilimin kardeşinin on biri on dört geçe sağ olduğunda anlaştık.', '(Der Anwalt nickt.) Dann sind wir uns einig, dass die Schwester meiner Mandantin um vierzehn nach elf noch lebte.'),
    },
    confession: {
      line: L(
        'At the top of the stairs she said, “You never had a life, Maren. That isn’t my fault.” I took her arm to make her look at me. Then she wasn’t on the stairs any more. … Three weeks ago I held that phone at her door and told her to sound happy. She laughed, and the ferry hooted. The last time she was happy, and I spent it on an alibi.',
        'Merdivenin başında, “Senin hiç hayatın olmadı, Maren. Bu benim suçum değil,” dedi. Yüzüme baksın diye kolunu tuttum. Sonra merdivende değildi artık. … Üç hafta önce o telefonu kapısının önünde ben tuttum; “Mutlu gibi konuş,” dedim. Güldü, feribot düdük çaldı. Mutlu olduğu son andı o. Ben de onu bir mazerete harcadım.',
        'Oben an der Treppe sagte sie: „Du hattest nie ein Leben, Maren. Dafür kann ich nichts.“ Ich packte sie am Arm, damit sie mich ansieht. Dann war sie nicht mehr auf der Treppe. … Drei Wochen vorher habe ich an ihrer Tür dieses Handy gehalten und gesagt, sie soll fröhlich klingen. Sie lachte, und die Fähre tutete. Das letzte Mal, dass sie glücklich war, und ich habe es für ein Alibi verbraucht.',
      ),
      statementId: 's-vm-maren-confession',
    },
    innocents: {
      aksel: {
        defence: L('I was at the Skipper till ten to eleven and stuck at a lowered barrier at half past. Ask the camera.', 'On bire on kalaya kadar Skipper’daydım, on bir buçukta da inik bir bariyerin önünde kaldım. Kameraya sorun.', 'Ich war bis zehn vor elf im Skipper und stand um halb zwölf vor einer geschlossenen Schranke. Fragen Sie die Kamera.'),
        collapse: L(
          'The Skipper’s till has Aksel paying at 22:48, the port officer saw him drive off at 22:50, and the barrier camera has his pickup stuck outside the closed barrier from 23:31. The charge falls apart; whoever drove the grey estate is still out there.',
          'Skipper’ın kasası Aksel’in 22:48’de ödeme yaptığını, liman memuru 22:50’de arabayla gittiğini, bariyer kamerası da kamyonetinin 23:31’den itibaren kapalı bariyerin dışında kaldığını gösteriyor. Suçlama dağılıyor; o gri steyşını kullanan hâlâ dışarıda.',
          'Die Kasse im Skipper zeigt Aksels Zahlung um 22:48, der Hafenaufseher sah ihn um 22:50 wegfahren, und die Schrankenkamera hat seinen Pick-up ab 23:31 vor der geschlossenen Schranke. Die Anklage zerfällt; wer den grauen Kombi fuhr, ist noch auf freiem Fuß.',
        ),
      },
      ida: {
        defence: L('I was on air, live, every half hour. Half of Hallstedt heard me.', 'Yarım saatte bir canlı yayındaydım. Hallstedt’in yarısı beni dinledi.', 'Ich war jede halbe Stunde live auf Sendung. Halb Hallstedt hat mich gehört.'),
        collapse: L(
          'The station log and its recordings put Ida in studio 2 at 22:30, 23:00 and 23:30, nineteen kilometres from the point. The prosecutor withdraws the charge before the first bulletin has finished playing.',
          'Radyonun kaydı ve yayın kayıtları Ida’yı 22:30, 23:00 ve 23:30’da, burundan on dokuz kilometre uzakta, 2 numaralı stüdyoda gösteriyor. Savcı daha ilk bülten bitmeden suçlamayı geri çekiyor.',
          'Das Sendeprotokoll und die Mitschnitte zeigen Ida um 22:30, 23:00 und 23:30 in Studio 2, neunzehn Kilometer von der Landzunge entfernt. Die Staatsanwaltschaft zieht die Anklage zurück, bevor die erste Meldung zu Ende gelaufen ist.',
        ),
      },
      henrik: {
        defence: L('My car never left the quay. Ask the gate.', 'Arabam rıhtımdan hiç ayrılmadı. Kapıya sorun.', 'Mein Wagen hat den Kai nie verlassen. Fragen Sie am Tor.'),
        collapse: L(
          'The port officer’s book has Henrik’s estate inside the harbour gate from 17:48 until morning, and Henrik asleep in the Ølund’s mess. The charge sinks; the other grey estate is still unaccounted for.',
          'Liman memurunun defteri Henrik’in arabasını 17:48’den sabaha kadar liman kapısının içinde, Henrik’i de Ølund’un mürettebat salonunda uyurken gösteriyor. Suçlama batıyor; öbür gri steyşının hesabı hâlâ verilmedi.',
          'Das Wachbuch des Hafenaufsehers führt Henriks Kombi von 17:48 bis zum Morgen hinter dem Hafentor und Henrik schlafend in der Messe der Ølund. Die Anklage geht unter; der andere graue Kombi ist noch nicht geklärt.',
        ),
      },
    },
    // 9 of the 12 questions: the airtight case may skip the side question and two others
    stars: { proofDeductions: 0.75 },
  },

  // The first story event whose requirement is met fires; the fork is a separate channel.
  nightEvents: [
    {
      // the fork: the message goes to the lab overnight, or you sit with the mother who has played it forty times
      id: 'n1-vm-sigrid', afterDay: 1, requires: { deductions: ['d-vm-voice'] },
      title: L('Sigrid’s phone', 'Sigrid Hanım’ın telefonu', 'Sigrids Handy'),
      text: L(
        'At 21:30 Sigrid Sundby rings the desk. She has played the message forty times. Tomorrow Maren is taking her to see the undertaker again, and Maren wants the phone “put away, for Mother’s sake”.',
        'Saat 21:30’da Sigrid Sundby emniyeti arıyor. Mesajı kırk kez dinlemiş. Yarın Maren onu yine cenaze işleri için götürecek; Maren telefonun “annemin iyiliği için bir kenara kaldırılmasını” istiyor.',
        'Um 21:30 Uhr ruft Sigrid Sundby auf der Wache an. Sie hat die Nachricht vierzigmal abgespielt. Morgen fährt Maren sie wieder zum Bestatter, und Maren will, dass das Handy „weggelegt wird, Mutter zuliebe“.',
      ),
      choice: {
        prompt: L('What happens to the message tonight?', 'Mesaja bu gece ne olsun?', 'Was geschieht heute Nacht mit der Nachricht?'),
        options: [
          {
            id: 'fk-vm-lab', label: L('Copy it for the sound lab', 'Ses laboratuvarı için kopyala', 'Fürs Tonlabor kopieren'),
            text: L(
              'A constable copies the file at her door. The sound lab has it in the morning; one of your lab lines is busy until about noon.',
              'Bir polis memuru dosyayı kapıda kopyalıyor. Dosya sabah ses laboratuvarında olacak; laboratuvar hatlarından biri öğlene kadar meşgul.',
              'Ein Streifenbeamter kopiert die Datei an ihrer Tür. Das Tonlabor hat sie morgen früh; einer Ihrer Laborplätze ist bis etwa Mittag belegt.',
            ),
            lab: 'a-vm-audio',
          },
          {
            id: 'fk-vm-sit', label: L('Sit with her and listen', 'Yanına git, birlikte dinle', 'Bei ihr sitzen und zuhören'), minutes: 60,
            text: L(
              'You sit in Sigrid’s kitchen past midnight while she plays it again and again. You start tomorrow an hour late.',
              'Gece yarısını geçene kadar Sigrid Hanım’ın mutfağında oturursun; o da mesajı tekrar tekrar çalar. Yarına bir saat geç başlarsın.',
              'Sie sitzen bis nach Mitternacht in Sigrids Küche, während sie die Nachricht wieder und wieder abspielt. Morgen fangen Sie eine Stunde zu spät an.',
            ),
            grants: { evidence: ['ev-vm-sigrid2'] },
          },
        ],
      },
    },
    {
      id: 'n1-vm-maren', afterDay: 1, requires: { deductions: ['d-vm-time'] },
      title: L('The sister rings', 'Abla arıyor', 'Die Schwester ruft an'),
      text: L(
        'At 20:40 Maren Sundby rings the desk to ask when the body will be released. Before she rings off she says, unasked: “She was home safe at a quarter past eleven, Detective. Hold on to that.”',
        'Saat 20:40’ta Maren Sundby emniyeti arayıp cesedin ne zaman teslim edileceğini soruyor. Kapatmadan önce, kimse sormadan ekliyor: “On biri çeyrek geçe evdeydi, sağ salimdi, Komiser. Buna tutunun.”',
        'Um 20:40 Uhr ruft Maren Sundby auf der Wache an und fragt, wann die Leiche freigegeben wird. Bevor sie auflegt, sagt sie ungefragt: „Um Viertel nach elf war sie sicher zu Hause. Halten Sie sich daran.“',
      ),
    },
    {
      id: 'n-vm-day1', afterDay: 1,
      title: L('Night desk', 'Gece nöbeti', 'Nachtdienst'),
      text: L(
        'The night desk leaves a note: the storm took a quay lamp and two moorings; nobody was hurt at sea. Underneath, in another hand: “Coroner wants a decision by Monday.”',
        'Nöbetçi amir bir not bırakmış: fırtına rıhtımdaki bir lambayı ve iki palamarı götürmüş; denizde yaralanan yok. Altında başka bir el yazısıyla: “Adli tıp pazartesiye kadar karar istiyor.”',
        'Der Nachtdienst hinterlässt eine Notiz: Der Sturm hat eine Kailaterne und zwei Festmacher geholt; auf See wurde niemand verletzt. Darunter, in anderer Schrift: „Leichenschau will bis Montag eine Entscheidung.“',
      ),
    },
  ],

  // A sensible first-timer's day 1: reads the stairs, guesses "a trip" once, looks again, then follows the message to
  // the harbour. Early win: "A fall?" at about 10:35 (~5 real minutes).
  newcomerPath: {
    firstWinBy: 150,
    firstWinRealMinutes: 10,
    minConfirmedDay1: 2,
    steps: [
      { do: 'lab', analysis: 'a-vm-watch' },
      { do: 'travel', to: 'loc-vm-cottage' },
      { do: 'inspect', zone: 'z-vm-stairfoot' },
      { do: 'detail', zone: 'z-vm-stairfoot', detail: 'd-vm-ring' },
      { do: 'inspect', zone: 'z-vm-stairtop' },
      { do: 'detail', zone: 'z-vm-stairtop', detail: 'd-vm-rug' },
      { do: 'wrongDeduce', deduction: 'd-vm-fall', fills: { how: 'o-tripped', force: 'f-vm-rug', staged: 'f-vm-rug' } },
      { do: 'detail', zone: 'z-vm-stairtop', detail: 'd-vm-balusters' },
      { do: 'deduce', deduction: 'd-vm-fall', fills: { how: 'o-pushed', force: 'f-vm-balusters', staged: 'f-vm-rug' } },
      { do: 'lab', analysis: 'a-vm-phone' },
      { do: 'inspect', zone: 'z-vm-kitchen' },
      { do: 'detail', zone: 'z-vm-kitchen', detail: 'd-vm-rings' },
      { do: 'inspect', zone: 'z-vm-window' },
      { do: 'detail', zone: 'z-vm-window', detail: 'd-vm-timetable' },
      { do: 'collect', evidence: 'ev-vm-voicemail', fact: 'f-vm-horn' },
      { do: 'travel', to: 'loc-vm-harbour' },
      { do: 'inspect', zone: 'z-vm-board' },
      { do: 'collect', evidence: 'ev-vm-harbourlog', fact: 'f-vm-ferry-cancelled' },
      { do: 'deduce', deduction: 'd-vm-voice', fills: { when: 'o-other', heard: 'f-vm-horn', hoot: 'f-vm-timetable', night: 'f-vm-ferry-cancelled' } },
      { do: 'interview', suspect: 'henrik' },
      { do: 'topic', suspect: 'henrik', topic: 't-night' },
      { do: 'wrongPresent', suspect: 'henrik', claim: 'c-vm-henrik-quay', item: 'f-vm-ferry-cancelled' },
      { do: 'leave', suspect: 'henrik' },
      { do: 'endDay' },
    ],
  },

  // A scripted perfect run (all three stars). The validator replays it under the real rules.
  idealPath: [
    // ── day 1 (Saturday): the stairs, the message, the harbour, the causeway, the dinner
    { do: 'lab', analysis: 'a-vm-watch' },
    { do: 'collect', evidence: 'ev-vm-voicemail', fact: 'f-vm-horn' },
    { do: 'collect', evidence: 'ev-vm-sigrid', fact: 'f-vm-left-2145' },
    { do: 'travel', to: 'loc-vm-cottage' },
    { do: 'inspect', zone: 'z-vm-stairtop' },
    { do: 'detail', zone: 'z-vm-stairtop', detail: 'd-vm-rug' },
    { do: 'detail', zone: 'z-vm-stairtop', detail: 'd-vm-balusters' },
    { do: 'deduce', deduction: 'd-vm-fall', fills: { how: 'o-pushed', force: 'f-vm-balusters', staged: 'f-vm-rug' } },
    { do: 'lab', analysis: 'a-vm-phone' },
    { do: 'inspect', zone: 'z-vm-window' },
    { do: 'detail', zone: 'z-vm-window', detail: 'd-vm-timetable' },
    { do: 'inspect', zone: 'z-vm-desk' },
    { do: 'detail', zone: 'z-vm-desk', detail: 'd-vm-letter' },
    { do: 'detail', zone: 'z-vm-desk', detail: 'd-vm-ticket' },
    { do: 'collect', evidence: 'ev-vm-letter', fact: 'f-vm-md-out' },
    { do: 'travel', to: 'loc-vm-harbour' },
    { do: 'inspect', zone: 'z-vm-board' },
    { do: 'collect', evidence: 'ev-vm-harbourlog', fact: 'f-vm-ferry-cancelled' },
    { do: 'deduce', deduction: 'd-vm-voice', fills: { when: 'o-other', heard: 'f-vm-horn', hoot: 'f-vm-timetable', night: 'f-vm-ferry-cancelled' } },
    { do: 'interview', suspect: 'henrik' },
    { do: 'topic', suspect: 'henrik', topic: 't-night' },
    { do: 'leave', suspect: 'henrik' },
    { do: 'labCollect' },
    { do: 'collect', evidence: 'ev-vm-watchlog', fact: 'f-vm-watch-2250' },
    { do: 'deduce', deduction: 'd-vm-time', fills: { time: '22:50', proof: 'f-vm-watch-2250', msg: '23:14' } },
    { do: 'travel', to: 'loc-vm-causeway' },
    { do: 'inspect', zone: 'z-vm-hut' },
    { do: 'collect', evidence: 'ev-vm-barrierlog', fact: 'f-vm-in-2229' },
    { do: 'collect', evidence: 'ev-vm-barrierlog', fact: 'f-vm-out-2318' },
    { do: 'collect', evidence: 'ev-vm-stills', fact: 'f-vm-emblem' },
    { do: 'collect', evidence: 'ev-vm-stills', fact: 'f-vm-pickup-2331' },
    { do: 'deduce', deduction: 'd-vm-estate', fills: { in: '22:29', out: '23:18', car: 'f-vm-emblem', owner: 'o-sundby' } },
    { do: 'lab', analysis: 'a-vm-nightbook' },
    { do: 'inspect', zone: 'z-vm-layby' },
    { do: 'detail', zone: 'z-vm-layby', detail: 'd-vm-cans' },
    { do: 'interview', suspect: 'aksel' },
    { do: 'topic', suspect: 'aksel', topic: 't-night' },
    { do: 'present', suspect: 'aksel', claim: 'c-vm-aksel-home', item: 'f-vm-pickup-2331' },
    { do: 'present', suspect: 'aksel', claim: 'c-vm-aksel-sober', item: 'f-vm-cans' },
    { do: 'topic', suspect: 'aksel', topic: 't-phone' },
    { do: 'leave', suspect: 'aksel' },
    { do: 'deduce', deduction: 'd-vm-aksel', fills: { time: '23:31', who: 'aksel', where: 'f-vm-bar-2248', barrier: 'f-vm-closed-2320' } },
    { do: 'travel', to: 'loc-vm-house' },
    { do: 'inspect', zone: 'z-vm-photos' },
    { do: 'detail', zone: 'z-vm-photos', detail: 'd-vm-piano' },
    { do: 'labCollect' },
    { do: 'collect', evidence: 'ev-vm-extract', fact: 'f-vm-forwarded' },
    { do: 'collect', evidence: 'ev-vm-extract', fact: 'f-vm-original-ida' },
    { do: 'collect', evidence: 'ev-vm-extract', fact: 'f-vm-unlock-2313' },
    { do: 'interview', suspect: 'maren' },
    { do: 'topic', suspect: 'maren', topic: 't-message' },
    { do: 'present', suspect: 'maren', claim: 'c-vm-maren-last', item: 'd-vm-voice' },
    { do: 'leave', suspect: 'maren' },
    { do: 'endDay' },

    // ── day 2 (Sunday): the harbour gate sorts the two grey cars; the friend who had the message; the sister
    // (the fork: the sound lab takes the file — free; the night book came in overnight)
    { do: 'nightChoice', option: 'fk-vm-lab' },
    { do: 'labCollect' },
    { do: 'collect', evidence: 'ev-vm-nightbook', fact: 'f-vm-sl2-1748' },
    { do: 'collect', evidence: 'ev-vm-nightbook', fact: 'f-vm-noanswer' },
    { do: 'collect', evidence: 'ev-vm-nightbook', fact: 'f-vm-sl1-2352' },
    { do: 'deduce', deduction: 'd-vm-henrik', fills: { proof: 'f-vm-sl2-1748', who: 'henrik', asleep: 'f-vm-noanswer' } },
    { do: 'deduce', deduction: 'd-vm-car', fills: { out: '23:18', arrived: '23:52', proof: 'f-vm-sl1-2352', who: 'maren' } },
    { do: 'interview', suspect: 'maren' },
    { do: 'topic', suspect: 'maren', topic: 't-night' },
    { do: 'present', suspect: 'maren', claim: 'c-vm-maren-office', item: 'd-vm-car' },
    { do: 'present', suspect: 'maren', claim: 'c-vm-maren-alive', item: 'd-vm-time' },
    { do: 'leave', suspect: 'maren' },
    { do: 'interview', suspect: 'henrik' },
    { do: 'topic', suspect: 'henrik', topic: 't-october' },
    { do: 'leave', suspect: 'henrik' },
    { do: 'interview', suspect: 'ida' },
    { do: 'topic', suspect: 'ida', topic: 't-night' },
    { do: 'press', suspect: 'ida', claim: 'c-vm-ida-onair' },
    { do: 'leave', suspect: 'ida' },
    { do: 'deduce', deduction: 'd-vm-ida', fills: { first: '23:02', who: 'ida', where: 'f-vm-onair' } },
    { do: 'deduce', deduction: 'd-vm-recorded', fills: { time: '23:02', who: 'maren', proof: 'f-vm-board-drove' } },
    { do: 'deduce', deduction: 'd-vm-motive', fills: { sale: 'f-vm-nordvik', away: 'f-vm-lisbon', cost: 'f-vm-conservatory', who: 'maren' } },
    { do: 'deduce', deduction: 'd-vm-night', order: ['k1', 'k2', 'k3', 'k4', 'k5', 'k6', 'k7'], outlier: 'k8' },
    {
      do: 'finale', accused: 'maren',
      answers: ['d-vm-car', 'd-vm-voice', 'd-vm-fall', 'f-vm-balusters', 'f-vm-maren-pin', 'd-vm-recorded', 'f-vm-board-drove', 'd-vm-motive'],
    },
  ],
};
