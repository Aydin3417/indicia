// SERVER-ONLY. Return to Sender — the deduction notebook (13 questions) and what each confirmation opens.
// Core chain: not a fall (murder) → the reply to nothing (the card is not his) → before the post (he died on Thursday
// morning) → over the counter (the card started at the post office, before it opened) → twenty minutes at number 14
// (who was there) → return to sender (why). Each innocent has a question that clears them; the grandson's night visit
// is the day-1 red herring; one side question (the figure at the board) is optional.
// Prompts are open sentences (VOICE_GUIDE §4.7): they never print the conclusion, never name the culprit and put no
// gendered pronoun next to a person blank. Turkish prompts never attach a case suffix to a blank. `conclusion` is the
// short chip label (CONTRACT_V2 §18); `confirmText` is the stamp's narration.
import type { DeductionDef } from '../../engine/types.ts';
import { L } from '../text.ts';

export const deductions: DeductionDef[] = [
  {
    id: 'd-rp-pushed', kind: 'fill',
    title: L('Not a fall', 'Düşme değil', 'Kein Sturz'),
    prompt: L(
      'The wound: {wound} His arms: {arms} So he went down {how}.',
      'Yara: {wound} Kolları: {arms} Yani yere düşüşü: {how}.',
      'Die Wunde: {wound} Seine Arme: {arms} Zu Boden ging er also {how}.',
    ),
    blanks: [
      { id: 'wound', type: 'fact', label: L('the wound', 'yara', 'die Wunde'), accept: ['f-rp-back-wound', 'f-rp-backwards'] },
      { id: 'arms', type: 'fact', label: L('the arms', 'kollar', 'die Arme'), accept: ['f-rp-grip', 'f-rp-grip-hands'] },
      {
        id: 'how', type: 'choice', label: L('how', 'nasıl', 'wie'),
        options: [
          { id: 'o-shoved', text: L('backwards, held by someone facing him', 'sırtüstü, karşısındaki biri onu tutarken', 'rückwärts, festgehalten von jemandem vor ihm') },
          { id: 'o-tripped', text: L('tripping on the rug', 'halıya takılarak', 'über den Teppich stolpernd') },
          { id: 'o-dizzy', text: L('dizzy, reaching for the stove', 'başı dönüp sobaya uzanırken', 'schwindlig, die Hand nach dem Ofen ausgestreckt') },
          { id: 'o-chair', text: L('sliding out of his armchair', 'koltuğundan kayarak', 'aus seinem Sessel rutschend') },
        ],
        accept: ['o-shoved'],
      },
    ],
    requires: { facts: ['f-rp-back-wound'] },
    notYet: L(
      'Not yet. A stove can make a wound on its own; you need what the doctor noticed somewhere else on him.',
      'Henüz değil. Bir soba tek başına da yara açabilir; hekimin onda başka bir yerde fark ettiği şey hâlâ eksik.',
      'Noch nicht. Ein Ofen kann auch allein eine Wunde schlagen; es fehlt, was dem Arzt anderswo an ihm aufgefallen ist.',
    ),
    effects: [{ type: 'unlock', target: 'analysis:a-rp-autopsy' }],
    conclusion: L('Halvor was held by the arms and went over backwards.', 'Halvor kollarından tutuldu ve sırtüstü devrildi.', 'Halvor wurde an den Armen gehalten und stürzte rückwärts.'),
    confirmText: L(
      'A man who trips goes forwards. This one went over backwards onto the rail, with a grip on both arms, four fingers outside and a thumb in. The coroner orders a full post-mortem.',
      'Ayağı takılan adam öne düşer. Bu adam sırtüstü korkuluğa devrilmiş; iki kolunda da bir kavrama izi var, dışta dört parmak, içte bir başparmak. Adli tıp tam otopsi istiyor.',
      'Wer stolpert, fällt nach vorn. Dieser Mann stürzte rückwärts auf die Stange, mit Griffspuren an beiden Armen, außen vier Finger, innen ein Daumen. Die Staatsanwaltschaft ordnet eine vollständige Obduktion an.',
    ),
  },
  {
    id: 'd-rp-reply', kind: 'fill',
    title: L('A reply to nothing', 'Okunmamış mektuba cevap', 'Eine Antwort ins Leere'),
    prompt: L(
      'Jerzy’s move, in Thursday’s letter: {move} The card answers: {card} Halvor’s own note on that answer: {note} So the card was written {who}.',
      'Perşembe mektubundaki hamle: {move} Kartın cevabı: {card} Halvor’un o cevap için kendi notu: {note} Yani kartı yazan: {who}.',
      'Jerzys Zug im Brief vom Donnerstag: {move} Die Karte antwortet: {card} Halvors eigene Notiz zu dieser Antwort: {note} Geschrieben hat die Karte also {who}.',
    ),
    blanks: [
      { id: 'move', type: 'fact', label: L('Jerzy’s move', 'Jerzy’nin hamlesi', 'Jerzys Zug'), accept: ['f-rp-nf4'] },
      { id: 'card', type: 'fact', label: L('the card', 'kart', 'die Karte'), accept: ['f-rp-card-re1'] },
      { id: 'note', type: 'fact', label: L('the note', 'not', 'die Notiz'), accept: ['f-rp-pad-plan', 'f-rp-sindre-blunder'] },
      {
        id: 'who', type: 'choice', label: L('by whom', 'kim', 'von wem'),
        options: [
          { id: 'o-unread', text: L('by someone who never opened Jerzy’s letter', 'Jerzy’nin mektubunu hiç açmamış biri', 'jemand, der Jerzys Brief nie geöffnet hat') },
          { id: 'o-tired', text: L('by Halvor, tired, in a hurry', 'yorgun ve aceleci Halvor', 'Halvor, müde und in Eile') },
          { id: 'o-early', text: L('by Halvor, a week early, guessing', 'bir hafta önceden tahmin yürüten Halvor', 'Halvor, eine Woche zu früh, auf Verdacht') },
          { id: 'o-trap', text: L('by Halvor, setting Jerzy a trap', 'Jerzy’ye tuzak kuran Halvor', 'Halvor, um Jerzy eine Falle zu stellen') },
        ],
        accept: ['o-unread'],
      },
    ],
    requires: { facts: ['f-rp-card-re1'] },
    notYet: L(
      'Not yet. You have an answer; you still need the move it answers, and what Halvor thought of that answer.',
      'Henüz değil. Elinde bir cevap var; cevap verdiği hamle ve Halvor’un o cevap hakkında ne düşündüğü hâlâ eksik.',
      'Noch nicht. Sie haben eine Antwort; es fehlen der Zug, auf den sie antwortet, und was Halvor von dieser Antwort hielt.',
    ),
    effects: [{ type: 'unlock', target: 'analysis:a-rp-jerzy' }],
    conclusion: L('The card is not Halvor’s: it answers a move he never read.', 'Kart Halvor’un değil: hiç okumadığı bir hamleye cevap veriyor.', 'Die Karte ist nicht von Halvor: Sie antwortet auf einen Zug, den er nie gelesen hat.'),
    confirmText: L(
      'Jerzy played the knight. The card plays the rook move Halvor had saved for the queen, the one his own note says loses the rook against the knight. Whoever wrote it copied the top line of the notepad and never opened the envelope. Gdańsk is asked what Halvor’s cards usually look like.',
      'Jerzy atı oynadı. Kart, Halvor’un vezir için ayırdığı kale hamlesini oynuyor; kendi notuna göre ata karşı kaleyi kaybettiren hamleyi. Kartı yazan, not defterinin en üst satırını kopyalamış ve zarfı hiç açmamış. Gdańsk’a Halvor’un kartlarının genelde neye benzediği soruluyor.',
      'Jerzy zog den Springer. Die Karte spielt den Turmzug, den Halvor sich für die Dame aufgehoben hatte – den, der laut seiner eigenen Notiz gegen den Springer den Turm verliert. Wer sie schrieb, hat die oberste Zeile vom Notizblock abgeschrieben und den Umschlag nie geöffnet. Gdańsk wird gefragt, wie Halvors Karten sonst aussehen.',
    ),
  },
  {
    id: 'd-rp-morning', kind: 'fill',
    title: L('Before the post', 'Postadan önce', 'Vor der Post'),
    prompt: L(
      'Jerzy’s letters came with the round at about {post}: {habit} Thursday’s got no further than this: {mat} So Halvor died {when}.',
      'Jerzy’nin mektupları dağıtımla birlikte gelirdi; saat: {post}. Alışkanlığı: {habit} Perşembe günkü mektubun gelebildiği son yer: {mat} Yani Halvor’un ölümü: {when}.',
      'Jerzys Briefe kamen mit der Runde gegen {post}: {habit} Weiter als bis hierher kam der vom Donnerstag nicht: {mat} Halvor starb also {when}.',
    ),
    blanks: [
      { id: 'post', type: 'time', label: L('the post', 'posta', 'die Post'), accept: ['11:15'] },
      { id: 'habit', type: 'fact', label: L('his habit', 'alışkanlığı', 'seine Gewohnheit'), accept: ['f-rp-thursdays', 'f-rp-paperknife', 'f-rp-never-late'] },
      { id: 'mat', type: 'fact', label: L('the letter', 'mektup', 'der Brief'), accept: ['f-rp-unopened', 'f-rp-book-empty'] },
      {
        id: 'when', type: 'choice', label: L('when', 'ne zaman', 'wann'),
        options: [
          { id: 'o-before', text: L('on Thursday morning, before he could read that post', 'perşembe sabahı, o postayı okuyamadan', 'am Donnerstagvormittag, bevor er diese Post lesen konnte') },
          { id: 'o-evening', text: L('on Thursday evening, after his walk to the box', 'perşembe akşamı, kutuya yürüyüşünden sonra', 'am Donnerstagabend, nach seinem Gang zum Kasten') },
          { id: 'o-night', text: L('after midnight', 'gece yarısından sonra', 'nach Mitternacht') },
          { id: 'o-friday', text: L('on Friday, just before he was found', 'cuma, bulunmadan hemen önce', 'am Freitag, kurz bevor er gefunden wurde') },
        ],
        accept: ['o-before'],
      },
    ],
    requires: { deductions: ['d-rp-reply'] },
    notYet: L(
      'Not yet. You know the card is not his; you need when Thursday’s letter came and how he always met it.',
      'Henüz değil. Kartın onun olmadığını biliyorsun; perşembe mektubunun ne zaman geldiği ve onu hep nasıl karşıladığı hâlâ eksik.',
      'Noch nicht. Sie wissen, dass die Karte nicht von ihm ist; es fehlt, wann der Brief vom Donnerstag kam und wie er ihn immer empfing.',
    ),
    effects: [{ type: 'unlock', target: 'analysis:a-rp-phone' }],
    conclusion: L('Halvor died on Thursday morning, before he read the 11:15 post.', 'Halvor perşembe sabahı, 11:15 postasını okuyamadan öldü.', 'Halvor starb am Donnerstagvormittag, bevor er die Post von 11:15 lesen konnte.'),
    confirmText: L(
      'For forty-one years he met Jerzy at the flap with a paper knife. Thursday’s letter lay sealed on the mat all day and all night. Whatever the card, the neighbour and the telephone say about the evening, he was dead by the time the post came through the flap. The prosecutor asks the phone company for Thursday’s calls.',
      'Kırk bir yıl boyunca Jerzy’yi mektup aralığında, elinde kâğıt bıçağıyla karşıladı. Perşembe mektubu bütün gün ve bütün gece paspasta kapalı yattı. Kart, komşu ve telefon akşam hakkında ne derse desin, posta aralıktan düştüğünde ölmüştü. Savcı telefon şirketinden perşembe aramalarını istiyor.',
      'Einundvierzig Jahre lang empfing er Jerzy am Briefschlitz, mit dem Brieföffner. Der Brief vom Donnerstag lag den ganzen Tag und die ganze Nacht verschlossen auf der Matte. Was Karte, Nachbarin und Telefon auch über den Abend sagen: Als die Post durch den Schlitz fiel, war er tot. Die Staatsanwaltschaft fordert bei der Telefongesellschaft die Anrufe vom Donnerstag an.',
    ),
  },
  {
    id: 'd-rp-call', kind: 'fill',
    title: L('Eight o’clock', 'Saat sekiz', 'Acht Uhr'),
    prompt: L(
      'The call came at {time}. What the telephone kept of it: {proof} The caller: {who}.',
      'Aramanın geldiği saat: {time}. Telefonun ondan sakladığı: {proof} Arayan: {who}.',
      'Der Anruf kam um {time}. Was das Telefon davon behalten hat: {proof} Angerufen hat: {who}.',
    ),
    blanks: [
      { id: 'time', type: 'time', label: L('the call', 'arama', 'der Anruf'), accept: ['20:02'] },
      { id: 'proof', type: 'fact', label: L('the phone', 'telefon', 'das Telefon'), accept: ['f-rp-missed-2002', 'f-rp-call-0sec'] },
      { id: 'who', type: 'person', label: L('caller', 'arayan', 'Anrufer'), accept: ['ingrid'] },
    ],
    requires: { facts: ['f-rp-missed-2002'] },
    conclusion: L('Ingrid’s call at 20:02 rang out; nobody answered.', 'Ingrid’in 20:02’deki araması açılmadı; kimse cevap vermedi.', 'Ingrids Anruf um 20:02 lief ins Leere; niemand nahm ab.'),
    confirmText: L(
      'The call she says she had with him at eight is on his phone as a missed call at two minutes past. Nobody spoke to Halvor on Thursday evening.',
      'Saat sekizde babasıyla yaptığını söylediği konuşma, telefonda sekizi iki geçe cevapsız arama olarak duruyor. Perşembe akşamı Halvor’la kimse konuşmadı.',
      'Das Gespräch, das sie um acht mit ihm geführt haben will, steht auf seinem Telefon als verpasster Anruf um zwei nach acht. Am Donnerstagabend hat niemand mit Halvor gesprochen.',
    ),
  },
  {
    id: 'd-rp-visitor', kind: 'fill',
    title: L('The back door at twenty to ten', 'Ona yirmi kala arka kapı', 'Die Hintertür um zwanzig vor zehn'),
    prompt: L(
      'Seen from across the lane at {time}: {seen} What was gone from the kitchen: {took} The one with the key: {who}.',
      'Sokağın karşısından görülen, saat {time}: {seen} Mutfaktan eksilen: {took} Anahtarı olan: {who}.',
      'Von gegenüber gesehen um {time}: {seen} Was in der Küche fehlte: {took} Wer den Schlüssel hat: {who}.',
    ),
    blanks: [
      { id: 'time', type: 'time', label: L('the time', 'saat', 'die Uhrzeit'), accept: ['21:40'] },
      { id: 'seen', type: 'fact', label: L('the neighbour', 'komşu', 'die Nachbarin'), accept: ['f-rp-bodil-2140'] },
      { id: 'took', type: 'fact', label: L('the caddy', 'çay kutusu', 'die Teedose'), accept: ['f-rp-caddy-short', 'f-rp-caddy-prints', 'f-rp-sindre-in'] },
      { id: 'who', type: 'person', label: L('who', 'kim', 'wer'), accept: ['sindre'] },
    ],
    requires: { facts: ['f-rp-bodil-2140', 'f-rp-caddy-short'] },
    notYet: L(
      'Not yet. Someone was seen at the back door; you need what that visit left behind in the kitchen.',
      'Henüz değil. Arka kapıda biri görüldü; o ziyaretin mutfakta bıraktığı iz hâlâ eksik.',
      'Noch nicht. An der Hintertür wurde jemand gesehen; es fehlt, was dieser Besuch in der Küche hinterlassen hat.',
    ),
    conclusion: L('Sindre let himself in at 21:40 and took money from the caddy.', 'Sindre 21:40’ta arka kapıdan girdi ve çay kutusundan para aldı.', 'Sindre schloss um 21:40 auf und nahm Geld aus der Teedose.'),
    confirmText: L(
      'The grandson came in at the back with his own key while the lamp burned in the study, and two thousand kroner left the caddy with him. He walked down past the post box ten minutes later.',
      'Torun, çalışma odasında lamba yanarken kendi anahtarıyla arka kapıdan girdi; çay kutusundan iki bin kron onunla birlikte çıktı. On dakika sonra posta kutusunun önünden aşağı yürüdü.',
      'Der Enkel kam mit seinem eigenen Schlüssel hinten herein, während im Arbeitszimmer die Lampe brannte, und zweitausend Kronen verließen mit ihm die Teedose. Zehn Minuten später ging er am Briefkasten vorbei die Gasse hinunter.',
    ),
  },
  {
    id: 'd-rp-ingrid', kind: 'fill',
    title: L('The train from Kristiansand', 'Kristiansand treni', 'Der Zug aus Kristiansand'),
    prompt: L(
      'Where the daughter spent Thursday: {where} Her call from the train at {time} went unanswered. The daughter: {who}.',
      'Kızın perşembeyi geçirdiği yer: {where} Trenden aradığı saat {time}; cevap gelmedi. Kızı: {who}.',
      'Wo die Tochter den Donnerstag verbrachte: {where} Ihr Anruf aus dem Zug um {time} blieb unbeantwortet. Die Tochter: {who}.',
    ),
    blanks: [
      { id: 'where', type: 'fact', label: L('the hospital', 'hastane', 'das Krankenhaus'), accept: ['f-rp-ingrid-krs'] },
      { id: 'time', type: 'time', label: L('the call', 'arama', 'der Anruf'), accept: ['20:02'] },
      { id: 'who', type: 'person', label: L('who', 'kim', 'wer'), accept: ['ingrid'] },
    ],
    requires: { facts: ['f-rp-ingrid-krs'] },
    conclusion: L('Ingrid was in Kristiansand all Thursday and never reached her father.', 'Ingrid bütün perşembe Kristiansand’daydı ve babasına hiç ulaşamadı.', 'Ingrid war den ganzen Donnerstag in Kristiansand und hat ihren Vater nie erreicht.'),
    confirmText: L(
      'She was two hundred kilometres away from half past nine until the train, and her only call rang out. She lied because she had not gone round, not because she had.',
      'Dokuz buçuktan trene kadar iki yüz kilometre uzaktaydı ve tek araması açılmadı. Uğradığı için değil, uğramadığı için yalan söyledi.',
      'Sie war von halb zehn bis zum Zug zweihundert Kilometer entfernt, und ihr einziger Anruf lief ins Leere. Sie log, weil sie nicht vorbeigegangen war – nicht, weil sie es war.',
    ),
  },
  {
    id: 'd-rp-stamp', kind: 'fill',
    title: L('Over the counter', 'Gişeden', 'Über den Schalter'),
    prompt: L(
      'The card’s postmark: {stamp} Every other card in Jerzy’s shoebox: {cards} When the counter opens: {hours} So the card was stamped {how}.',
      'Kartın damgası: {stamp} Jerzy’nin kutusundaki öbür bütün kartlar: {cards} Gişenin açılış saati: {hours} Yani kartın damgalandığı yer: {how}.',
      'Der Poststempel der Karte: {stamp} Alle anderen Karten in Jerzys Schuhkarton: {cards} Wann der Schalter öffnet: {hours} Gestempelt wurde die Karte also {how}.',
    ),
    blanks: [
      { id: 'stamp', type: 'fact', label: L('the postmark', 'damga', 'der Poststempel'), accept: ['f-rp-counter-stamp'] },
      { id: 'cards', type: 'fact', label: L('Gdańsk', 'Gdańsk', 'Gdańsk'), accept: ['f-rp-jerzy-machine'] },
      { id: 'hours', type: 'fact', label: L('the counter', 'gişe', 'der Schalter'), accept: ['f-rp-hours', 'f-rp-rota'] },
      {
        id: 'how', type: 'choice', label: L('how', 'nasıl', 'wie'),
        options: [
          { id: 'o-inside', text: L('inside the post office, by someone at work before it opened', 'postanenin içinde, açılmadan önce işbaşında olan birinin elinde', 'im Postamt, von jemandem, der vor der Öffnung schon arbeitete') },
          { id: 'o-centre', text: L('at the mail centre, like the rest of the box', 'kutudaki öbür postalar gibi posta merkezinde', 'im Briefzentrum, wie der Rest aus dem Kasten') },
          { id: 'o-halvor', text: L('over the counter, handed in by Halvor', 'gişede, Halvor’un elinden', 'am Schalter, von Halvor selbst abgegeben') },
          { id: 'o-gdansk', text: L('on arrival in Gdańsk', 'Gdańsk’a varınca', 'bei der Ankunft in Gdańsk') },
        ],
        accept: ['o-inside'],
      },
    ],
    requires: { deductions: ['d-rp-reply'], facts: ['f-rp-jerzy-machine'] },
    notYet: L(
      'Not yet. You have the postmark; you need what his cards look like when they go through the box, and when the counter is open.',
      'Henüz değil. Damga elinde; kartlarının kutudan geçince neye benzediği ve gişenin ne zaman açık olduğu hâlâ eksik.',
      'Noch nicht. Sie haben den Poststempel; es fehlt, wie seine Karten aussehen, wenn sie durch den Kasten gehen, und wann der Schalter geöffnet ist.',
    ),
    effects: [{ type: 'unlock', target: 'analysis:a-rp-scanner' }],
    conclusion: L('The card was stamped at the post office counter at 07:52, before it opened.', 'Kart postanenin gişesinde, açılmadan önce, 07:52’de damgalandı.', 'Die Karte wurde um 07:52 am Schalter des Postamts gestempelt, vor der Öffnung.'),
    confirmText: L(
      'Box mail goes to the mail centre and is cancelled there with wavy lines; sixty cards in Gdańsk say so. This one has the round counter stamp, set to 07:52, nearly an hour before the clerk comes in. It never went through the box. The prosecutor asks Posten for Thursday’s round.',
      'Kutuya atılan posta merkeze gider ve dalgalı çizgilerle damgalanır; Gdańsk’taki altmış kart bunu söylüyor. Bu kartta yuvarlak gişe damgası var, 07:52’ye ayarlı; memur gelmeden neredeyse bir saat önce. Kutudan hiç geçmemiş. Savcı Posten’den perşembe dağıtımını istiyor.',
      'Post aus dem Kasten geht ins Briefzentrum und wird dort mit Wellenlinien entwertet; sechzig Karten in Gdańsk belegen es. Diese hier trägt den runden Tagesstempel vom Schalter, auf 07:52 gestellt, fast eine Stunde bevor die Schalterkraft kommt. Sie war nie im Kasten. Die Staatsanwaltschaft fordert bei Posten die Runde vom Donnerstag an.',
    ),
  },
  {
    id: 'd-rp-derya', kind: 'fill',
    title: L('Eighteen minutes past eleven', 'On biri on sekiz geçe', 'Achtzehn nach elf'),
    prompt: L(
      'Halvor handed over a letter at {alive}: {letter} The carer’s bus left the corner: {bus} The carer: {who}.',
      'Halvor’un bir mektubu elden verdiği saat: {alive}. Kanıtı: {letter} Bakıcının otobüsünün köşeden kalkışı: {bus} Bakıcı: {who}.',
      'Halvor übergab um {alive} einen Brief: {letter} Der Bus der Pflegerin fuhr an der Ecke ab: {bus} Die Pflegerin: {who}.',
    ),
    blanks: [
      { id: 'alive', type: 'time', label: L('the letter', 'mektup', 'der Brief'), accept: ['11:10'] },
      { id: 'letter', type: 'fact', label: L('the letter', 'mektup', 'der Brief'), accept: ['f-rp-derya-letter'] },
      { id: 'bus', type: 'fact', label: L('the bus', 'otobüs', 'der Bus'), accept: ['f-rp-bus-1118'] },
      { id: 'who', type: 'person', label: L('who', 'kim', 'wer'), accept: ['derya'] },
    ],
    requires: { facts: ['f-rp-bus-1118'] },
    notYet: L(
      'Not yet. You have a bus; you need the last thing Halvor did while she was there.',
      'Henüz değil. Elinde bir otobüs var; o oradayken Halvor’un yaptığı son şey hâlâ eksik.',
      'Noch nicht. Sie haben einen Bus; es fehlt das Letzte, was Halvor tat, solange sie da war.',
    ),
    conclusion: L('Halvor was alive at 11:10, and Derya was on the 11:18 bus.', 'Halvor 11:10’da yaşıyordu; Derya 11:18 otobüsündeydi.', 'Halvor lebte um 11:10, und Derya saß im Bus um 11:18.'),
    confirmText: L(
      'Her log was a lie about the hour, not about him. He was on his feet at ten past eleven, giving orders about a letter, and eight minutes later she was on a bus down the hill.',
      'Kaydındaki yalan saatle ilgiliydi, Halvor’la değil. On biri on geçe ayaktaydı, bir mektup için talimat veriyordu; sekiz dakika sonra Derya yokuştan aşağı inen bir otobüsteydi.',
      'Ihr Protokoll log über die Uhrzeit, nicht über ihn. Um zehn nach elf stand er auf den Beinen und gab Anweisungen zu einem Brief, und acht Minuten später saß sie im Bus den Hang hinunter.',
    ),
  },
  {
    id: 'd-rp-sindre', kind: 'fill',
    title: L('Across town', 'Şehrin öbür ucunda', 'Am anderen Ende der Stadt'),
    prompt: L(
      'Halvor was still alive at {alive}. At that hour the grandson was here: {pawn} The grandson: {who}.',
      'Halvor’un hâlâ yaşadığı saat: {alive}. O saatte torunun bulunduğu yer: {pawn} Torun: {who}.',
      'Halvor lebte noch um {alive}. Zu dieser Zeit war der Enkel hier: {pawn} Der Enkel: {who}.',
    ),
    blanks: [
      { id: 'alive', type: 'time', label: L('alive', 'hayatta', 'am Leben'), accept: ['11:10'] },
      { id: 'pawn', type: 'fact', label: L('the pawnshop', 'rehinci', 'das Pfandhaus'), accept: ['f-rp-pawn'] },
      { id: 'who', type: 'person', label: L('who', 'kim', 'wer'), accept: ['sindre'] },
    ],
    requires: { facts: ['f-rp-pawn', 'f-rp-derya-letter'] },
    conclusion: L('Sindre was at a pawnshop across town while his grandfather died.', 'Dedesi ölürken Sindre şehrin öbür ucunda bir rehincideydi.', 'Sindre war in einem Pfandhaus am anderen Ende der Stadt, während sein Großvater starb.'),
    confirmText: L(
      'He was at a counter on Storgata with his laptop from ten to eleven until half past, on camera, twenty minutes from Reperbanen. That night he took money and called through a door. He never opened it.',
      'On bire on kala ile on bir buçuk arası, kameranın önünde, Reperbanen’e yirmi dakika uzaklıktaki Storgata’da, dizüstüyle bir tezgâhın önündeydi. O gece para aldı ve bir kapının ardından seslendi. Kapıyı hiç açmadı.',
      'Er stand von zehn vor elf bis halb zwölf mit seinem Laptop an einem Tresen in der Storgata, vor der Kamera, zwanzig Minuten vom Reperbanen entfernt. In der Nacht nahm er Geld und rief durch eine Tür. Geöffnet hat er sie nie.',
    ),
  },
  {
    id: 'd-rp-sender', kind: 'fill',
    title: L('Twenty minutes at number 14', '14 numarada yirmi dakika', 'Zwanzig Minuten bei Nummer 14'),
    prompt: L(
      'Halvor alive at {alive}. The round after number 10: {gap} Out of hours, the corner box: {box} The one on the round that day: {who}.',
      'Halvor’un hayatta görüldüğü son saat: {alive}. Dağıtımın 10 numaradan sonrası: {gap} Toplama saati dışında, köşedeki kutu: {box} O gün dağıtımda olan: {who}.',
      'Halvor lebte um {alive}. Die Runde nach Nummer 10: {gap} Außerhalb der Leerungszeiten, der Eckbriefkasten: {box} Wer an dem Tag die Runde fuhr: {who}.',
    ),
    blanks: [
      { id: 'alive', type: 'time', label: L('alive', 'hayatta', 'am Leben'), accept: ['11:10'] },
      { id: 'gap', type: 'fact', label: L('the round', 'dağıtım', 'die Runde'), accept: ['f-rp-gap'] },
      { id: 'box', type: 'fact', label: L('the box', 'kutu', 'der Kasten'), accept: ['f-rp-box-1141', 'f-rp-bike-gate'] },
      { id: 'who', type: 'person', label: L('who', 'kim', 'wer'), accept: ['gunnar'] },
    ],
    requires: { deductions: ['d-rp-stamp', 'd-rp-derya'], facts: ['f-rp-gap'] },
    notYet: L(
      'Not yet. You know when he was last alive; you need the round minute by minute, and what happened to the box.',
      'Henüz değil. En son ne zaman hayatta olduğunu biliyorsun; dakika dakika dağıtım ve kutuya ne olduğu hâlâ eksik.',
      'Noch nicht. Sie wissen, wann er zuletzt lebte; es fehlen die Runde Minute für Minute und was mit dem Kasten geschah.',
    ),
    effects: [{ type: 'grant', evidence: ['ev-rp-warrant'] }, { type: 'unlock', target: 'location:loc-rp-back' }],
    conclusion: L('Gunnar spent twenty minutes at number 14, then opened the box.', 'Gunnar 14 numarada yirmi dakika geçirdi, sonra kutuyu açtı.', 'Gunnar verbrachte zwanzig Minuten bei Nummer 14 und öffnete dann den Kasten.'),
    confirmText: L(
      'At ten past eleven Halvor was giving a letter to his carer. At nine minutes past, the round was two doors down; it scanned nothing more until eleven thirty-four, and at eleven forty-one it opened the corner box where the letter had gone. The duty judge signs a warrant for the postmaster’s back room.',
      'On biri on geçe Halvor bakıcısına bir mektup veriyordu. Dokuz geçe dağıtım iki kapı aşağıdaydı; on biri otuz dört geçeye kadar başka hiçbir şey okutmadı ve on biri kırk bir geçe mektubun atıldığı köşedeki kutuyu açtı. Nöbetçi hâkim, müdürün arka odası için arama kararını imzalıyor.',
      'Um zehn nach elf gab Halvor seiner Pflegerin einen Brief. Um neun nach elf war die Runde zwei Häuser weiter unten; danach scannte sie nichts bis 11:34, und um 11:41 öffnete sie den Eckbriefkasten, in dem der Brief lag. Der Bereitschaftsrichter unterschreibt einen Durchsuchungsbeschluss für das Hinterzimmer des Postmeisters.',
    ),
  },
  {
    id: 'd-rp-why', kind: 'fill',
    title: L('Return to sender', 'Göndericiye iade', 'Zurück an den Absender'),
    prompt: L(
      'Halvor’s letter to Oslo, found here: {letter} What it was about: {found} What the money paid for: {paid} The one who kept it from Oslo: {who}.',
      'Halvor’un Oslo’ya mektubu, bulunduğu yer: {letter} Konusu: {found} Paranın neye gittiği: {paid} Mektubu Oslo’dan saklayan: {who}.',
      'Halvors Brief nach Oslo, hier gefunden: {letter} Worum es darin ging: {found} Wofür das Geld bezahlte: {paid} Wer ihn von Oslo fernhielt: {who}.',
    ),
    blanks: [
      { id: 'letter', type: 'fact', label: L('the letter', 'mektup', 'der Brief'), accept: ['f-rp-letter-tray'] },
      { id: 'found', type: 'fact', label: L('the cards', 'kartlar', 'die Karten'), accept: ['f-rp-carbon', 'f-rp-envelopes', 'f-rp-mia-card'] },
      { id: 'paid', type: 'fact', label: L('the money', 'para', 'das Geld'), accept: ['f-rp-solveig', 'f-rp-gunnar-took'] },
      { id: 'who', type: 'person', label: L('who', 'kim', 'wer'), accept: ['gunnar'] },
    ],
    requires: { facts: ['f-rp-letter-tray'] },
    notYet: L(
      'Not yet. A letter that never left; you need what it would have told Oslo, and what that would have cost.',
      'Henüz değil. Hiç gitmemiş bir mektup; Oslo’ya ne anlatacağı ve bunun neye mal olacağı hâlâ eksik.',
      'Noch nicht. Ein Brief, der nie abging; es fehlt, was er Oslo erzählt hätte und was das gekostet hätte.',
    ),
    conclusion: L('Halvor’s letter would have ended six years of stolen card money.', 'Halvor’un mektubu altı yıllık kart parası hırsızlığını bitirecekti.', 'Halvors Brief hätte sechs Jahre Diebstahl aus Kartengeld beendet.'),
    confirmText: L(
      'Not a debt and not a carer’s hours: a room at Solbakken with a window on the fjord, paid for out of children’s birthday cards, and a schoolmaster who wrote to Oslo and named no one.',
      'Ne bir borç ne bir bakıcının saatleri: fiyorda bakan pencereli bir Solbakken odası; parası çocukların doğum günü kartlarından çıkmış. Bir de Oslo’ya yazan ve kimsenin adını vermeyen bir öğretmen.',
      'Keine Schulden und keine Pflegezeiten: ein Zimmer in Solbakken mit Fenster zum Fjord, bezahlt aus Kindergeburtstagskarten, und ein Lehrer, der nach Oslo schrieb und keinen Namen nannte.',
    ),
  },
  {
    id: 'd-rp-thursday', kind: 'timeline',
    title: L('Thursday on Reperbanen', 'Reperbanen’de perşembe', 'Donnerstag am Reperbanen'),
    prompt: L('Put Thursday in order, and the morning after. One card never happened: set it aside.', 'Perşembeyi ve ertesi sabahı sıraya koy. Kartlardan biri hiç yaşanmadı: onu kenara ayır.', 'Bringen Sie den Donnerstag in die richtige Reihenfolge, dazu den Morgen danach. Eine Karte ist nie geschehen: Legen Sie sie beiseite.'),
    cards: [
      { id: 'k1', text: L('Halvor rings the home-care office: nobody has come', 'Halvor evde bakım bürosunu arıyor: kimse gelmemiş', 'Halvor ruft beim Pflegedienst an: Niemand ist gekommen') },
      { id: 'k2', text: L('The carer arrives at number 14', 'Bakıcı 14 numaraya geliyor', 'Die Pflegerin kommt bei Nummer 14 an') },
      { id: 'k3', text: L('A letter for Oslo goes into the corner box', 'Oslo’ya giden bir mektup köşedeki kutuya atılıyor', 'Ein Brief nach Oslo landet im Eckbriefkasten') },
      { id: 'k4', text: L('The post bike leans on number 14’s gate as the bus pulls out', 'Otobüs kalkarken posta bisikleti 14 numaranın kapısına yaslanmış', 'Das Postfahrrad lehnt am Tor von Nummer 14, als der Bus abfährt') },
      { id: 'k5', text: L('The corner box is opened out of hours', 'Köşedeki kutu saati dışında açılıyor', 'Der Eckbriefkasten wird außerhalb der Leerungszeit geöffnet') },
      { id: 'k6', text: L('A call to number 14 rings out', '14 numaraya gelen bir arama açılmıyor', 'Ein Anruf bei Nummer 14 läuft ins Leere') },
      { id: 'k7', text: L('A key opens the back door', 'Bir anahtar arka kapıyı açıyor', 'Ein Schlüssel öffnet die Hintertür') },
      { id: 'k8', text: L('The card to Gdańsk is stamped at the counter', 'Gdańsk kartı gişede damgalanıyor', 'Die Karte nach Gdańsk wird am Schalter gestempelt') },
      { id: 'k9', text: L('Halvor walks down to the corner box with his card', 'Halvor kartıyla köşedeki kutuya yürüyor', 'Halvor geht mit seiner Karte hinunter zum Eckbriefkasten') },
    ],
    order: ['k1', 'k2', 'k3', 'k4', 'k5', 'k6', 'k7', 'k8'],
    outlier: 'k9',
    requires: {
      facts: ['f-rp-call-1031', 'f-rp-derya-1045', 'f-rp-derya-letter', 'f-rp-bike-gate', 'f-rp-box-1141', 'f-rp-missed-2002', 'f-rp-bodil-2140', 'f-rp-counter-stamp'],
    },
    conclusion: L('Halvor’s Thursday ended at the post bike; nobody took a card down that night.', 'Halvor’un perşembesi posta bisikletiyle bitti; o gece kimse kutuya kart götürmedi.', 'Halvors Donnerstag endete mit dem Postfahrrad; in jener Nacht brachte niemand eine Karte zum Kasten.'),
    confirmText: L(
      'He was alive and impatient at half past ten, alive and giving orders at ten past eleven. Then the post bike, then the box opened out of hours. Everything after that happened to an empty house: a call, a key, a stamp. Halvor never walked down to the box.',
      'On buçukta hayattaydı ve sabırsızdı, on biri on geçe hayattaydı ve talimat veriyordu. Sonra posta bisikleti, sonra saati dışında açılan kutu. Bundan sonra olan her şey boş bir evde oldu: bir arama, bir anahtar, bir damga. Halvor kutuya hiç yürümedi.',
      'Um halb elf lebte er und war ungeduldig, um zehn nach elf lebte er und gab Anweisungen. Dann das Postfahrrad, dann der Kasten, außerhalb der Zeit geöffnet. Alles danach geschah in einem leeren Haus: ein Anruf, ein Schlüssel, ein Stempel. Halvor ist nie zum Kasten gegangen.',
    ),
  },

  // ── side question: optional, what the neighbour really saw
  {
    id: 'd-rp-figure', kind: 'fill',
    title: L('The figure at the board', 'Tahtanın başındaki', 'Die Gestalt am Brett'),
    prompt: L(
      'What the neighbour saw at {time}: {seen} What her chair can see of that room: {view} What hangs on the armchair: {what} So what she saw was {so}.',
      'Komşunun {time} sularında gördüğü: {seen} Koltuğundan o odanın görünen kısmı: {view} Koltukta asılı duran: {what} Yani gördüğü: {so}.',
      'Was die Nachbarin um {time} sah: {seen} Was man von ihrem Stuhl aus von diesem Zimmer sieht: {view} Was über dem Sessel hängt: {what} Gesehen hat sie also {so}.',
    ),
    blanks: [
      { id: 'time', type: 'time', label: L('the time', 'saat', 'die Uhrzeit'), accept: ['22:00'] },
      { id: 'seen', type: 'fact', label: L('the neighbour', 'komşu', 'die Nachbarin'), accept: ['f-rp-bodil-2200'] },
      { id: 'view', type: 'fact', label: L('the view', 'manzara', 'der Blick'), accept: ['f-rp-view'] },
      { id: 'what', type: 'fact', label: L('the chair', 'koltuk', 'der Sessel'), accept: ['f-rp-cardigan'] },
      {
        id: 'so', type: 'choice', label: L('what', 'ne', 'was'),
        options: [
          { id: 'o-cardigan', text: L('a cardigan on a chair under a lamp', 'lambanın altında bir koltuğa asılı hırka', 'eine Strickjacke auf einem Sessel unter einer Lampe') },
          { id: 'o-halvor', text: L('Halvor, alive, at his game', 'oyununun başında, hayatta olan Halvor', 'Halvor, lebend, bei seiner Partie') },
          { id: 'o-grandson', text: L('the grandson, sitting in his chair', 'onun koltuğunda oturan torun', 'den Enkel in seinem Sessel') },
          { id: 'o-nothing', text: L('nothing; she made it up', 'hiçbir şey; uydurdu', 'nichts; sie hat es erfunden') },
        ],
        accept: ['o-cardigan'],
      },
    ],
    requires: { facts: ['f-rp-cardigan'] },
    conclusion: L('At 22:00 Bodil saw a cardigan on a chair, not Halvor.', 'Bodil 22:00’de Halvor’u değil, koltuktaki hırkayı gördü.', 'Um 22:00 sah Bodil eine Strickjacke auf einem Sessel, nicht Halvor.'),
    confirmText: L(
      'From number 9 you see a lamp and the high back of a chair with something brown over its shoulders. She has seen him there every night for thirty years; on Thursday she saw the habit.',
      '9 numaradan bir lamba ve omuzlarına kahverengi bir şey asılmış yüksek bir koltuk arkalığı görünüyor. Otuz yıldır her gece onu orada görüyordu; perşembe gecesi gördüğü, alışkanlığıydı.',
      'Von Nummer 9 aus sieht man eine Lampe und die hohe Lehne eines Sessels mit etwas Braunem über den Schultern. Dreißig Jahre lang hat sie ihn dort jeden Abend gesehen; am Donnerstag sah sie die Gewohnheit.',
    ),
  },
];
