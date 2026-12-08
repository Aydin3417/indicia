// SERVER-ONLY. Case 008 — "Return to Sender" / "Göndericiye İade" / "Zurück an den Absender": meta, briefing, truth, people.
// All people, places and companies are fictional. The body is never shown.
// DE terms (W34): Fernschach, Zug, Partie, Partiebuch, Notizblock, Bedenkzeit, Brieföffner, Postmeister, Postamt,
// Schalter, Tagesstempel (counter stamp), Maschinenstempel, Briefzentrum, Eckbriefkasten / Kasten R-14, Leerung,
// Zustellrunde, Handscanner, Postfahrrad, Konzernsicherheit, Pflegedienst, Pflegerin, Teedose, Messingstange am Ofen,
// Kohlepapier / Durchschlag, Pfandhaus, Blitzabend. German notation (K D T L S): 30…Sf4, 31. Te1, Dd6, Sxe2+;
// card dates „erh. 12.11 · abg. 12.11“ (erhalten / abgesandt).
//
// The killer's plan, in his own head (VOICE_GUIDE §4.4): for six years Gunnar Fjell, postmaster of the little office at
// the bottom of Reperbanen, has steamed open the birthday cards that felt like they had a banknote in them, to pay for
// his wife's room at Solbakken. Halvor Tangen, his old schoolmaster, noticed: three cards with money arrived empty. On
// Thursday morning Halvor gave his home help a typed letter to Posten's security department in Oslo, and when the post
// bike stopped at his gate at 11:14 he opened the door with the paper knife for Jerzy's letter already in his hand: "It
// went to Oslo this morning, Gunnar. In your box." In the study Gunnar took him by both arms and Halvor went over
// backwards onto the brass rail of the stove. Gunnar was the man who brings the post at a quarter past eleven; a death
// at a quarter past eleven was his. So he gave Halvor a Thursday night: he sat at the desk, took the top card from the
// box of cards already addressed to Gdańsk, and with Halvor's green pen wrote "rec'd 12.11 · sent 12.11 · 31. Re1",
// the first line of the notepad by the board. On the step he pushed the day's post through the flap, as he has ten
// thousand times. At 11:41 he opened the corner box and took back the letter to Oslo. On Friday at 07:52, alone in the
// office, he stamped the card at his own counter out of thirty years' habit, and when the news came up the lane he
// "held it back for the police". He has never once looked at the game. Jerzy's letter, still sealed on the mat, says
// 30…Nf4; Halvor's notepad says that against Nf4, Re1 loses a rook.
import type { CaseDefinition } from '../../engine/types.ts';
import { L } from '../text.ts';

export const REPERBANEN_ID = 'reperbanen-post';

export const meta: CaseDefinition['meta'] = {
  title: L('Return to Sender', 'Göndericiye İade', 'Zurück an den Absender'),
  caseNumber: 'HCID 52-1113',
  category: L('Homicide', 'Cinayet', 'Tötungsdelikt'),
  difficulty: 'advanced',
  durationMinutes: [45, 70],
  tagline: L(
    'For forty-one years he answered every move the day it came. His last card answers a move he never read.',
    'Kırk bir yıl boyunca her hamleye geldiği gün cevap verdi. Son kartı, hiç okumadığı bir hamleye cevap veriyor.',
    'Einundvierzig Jahre lang beantwortete er jeden Zug am Tag, an dem er kam. Seine letzte Karte antwortet auf einen Zug, den er nie gelesen hat.',
  ),
  synopsis: L(
    'On Friday morning Ingrid Tangen let herself into her father’s house on Reperbanen and found him on the study floor by the stove. ' +
      'Halvor Tangen was eighty-one, a retired schoolmaster who had played chess by post with the same man in Gdańsk since 1985. ' +
      'Uniform called it a fall. At the post office, his reply to Gdańsk is waiting for you, dated Thursday: by that card he was alive on Thursday night.',
    'Cuma sabahı Ingrid Tangen, Reperbanen’deki baba evinin kapısını kendi anahtarıyla açtı ve babasını çalışma odasında, sobanın dibinde yerde buldu. ' +
      'Halvor Tangen seksen bir yaşındaydı; emekli bir öğretmendi ve 1985’ten beri Gdańsk’taki aynı adamla mektupla satranç oynuyordu. ' +
      'Devriye bunu düşme diye kaydetti. Postanede, Gdańsk’a yazdığı cevap seni bekliyor; tarihi perşembe. O karta bakılırsa perşembe gecesi hâlâ yaşıyordu.',
    'Am Freitagmorgen schloss Ingrid Tangen das Haus ihres Vaters am Reperbanen auf und fand ihn im Arbeitszimmer am Boden, neben dem Ofen. ' +
      'Halvor Tangen war einundachtzig, ein pensionierter Lehrer, der seit 1985 mit demselben Mann in Gdańsk Fernschach spielte. ' +
      'Die Streife nannte es einen Sturz. Im Postamt wartet seine Antwort nach Gdańsk auf Sie, datiert auf Donnerstag: Nach dieser Karte lebte er am Donnerstagabend noch.',
  ),
  // the eighth case (wave 24): a two-day Detective Plus case
  tier: 'plus',
  contentStatus: 'final',
  crime: 'murder',
  setting: L(
    'Reperbanen, a steep lane of wooden houses above Hallstedt harbour: number 14 with its study window on the lane, a red post box on the corner, a bus stop, and at the bottom of the hill the little post office. Across town, the chess club.',
    'Reperbanen, Hallstedt limanının üstünde ahşap evlerin dizildiği dik bir sokak: çalışma odasının penceresi sokağa bakan 14 numara, köşede kırmızı bir posta kutusu, bir otobüs durağı ve yokuşun dibinde küçük postane. Şehrin öbür ucunda satranç kulübü.',
    'Reperbanen, eine steile Gasse mit Holzhäusern über dem Hafen von Hallstedt: Nummer 14 mit dem Fenster des Arbeitszimmers zur Gasse, ein roter Briefkasten an der Ecke, eine Bushaltestelle und unten am Hang das kleine Postamt. Am anderen Ende der Stadt der Schachklub.',
  ),
};

export const briefing: CaseDefinition['briefing'] = {
  issuedBy: L('Hallstedt Criminal Investigation Department — Serious Crime Desk', 'Hallstedt Emniyet Müdürlüğü — Ağır Suçlar Büro Amirliği', 'Kriminalpolizei Hallstedt — Dezernat für schwere Kriminalität'),
  date: L('Friday 13 November', '13 Kasım Cuma', 'Freitag, 13. November'),
  location: L('Reperbanen 14, Hallstedt', 'Reperbanen 14, Hallstedt', 'Reperbanen 14, Hallstedt'),
  victim: {
    personId: 'p-halvor',
    summary: L(
      'Halvor Tangen, 81. Retired schoolmaster; a correspondence chess player. Found on the floor of his study, his head against the brass rail of the stove.',
      'Halvor Tangen, 81 yaşında. Emekli öğretmen; mektupla satranç oynuyordu. Çalışma odasının zemininde, başı sobanın pirinç korkuluğuna dayalı bulundu.',
      'Halvor Tangen, 81. Lehrer im Ruhestand, Fernschachspieler. Auf dem Boden seines Arbeitszimmers gefunden, den Kopf an der Messingstange des Ofens.',
    ),
  },
  incidentReport: [
    L(
      'Halvor Tangen lived alone at Reperbanen 14. For forty-one years he played chess by post with Jerzy Wolski in Gdańsk: one move a week each way, a game every few years.',
      'Halvor Tangen, Reperbanen 14’te yalnız yaşıyordu. Kırk bir yıldır Gdańsk’taki Jerzy Wolski’yle mektupla satranç oynuyordu: iki yönde de haftada bir hamle, birkaç yılda bir oyun.',
      'Halvor Tangen wohnte allein am Reperbanen 14. Einundvierzig Jahre lang spielte er Fernschach mit Jerzy Wolski in Gdańsk: ein Zug pro Woche in jede Richtung, alle paar Jahre eine Partie.',
    ),
    L(
      'At 08:10 on Friday his daughter Ingrid let herself in and found him in the study. The stove was cold; the lamp by the chessboard was on.',
      'Cuma sabahı 08:10’da kızı Ingrid kendi anahtarıyla içeri girdi ve onu çalışma odasında buldu. Soba soğuktu; satranç tahtasının yanındaki lamba yanıyordu.',
      'Am Freitag um 08:10 Uhr schloss seine Tochter Ingrid auf und fand ihn im Arbeitszimmer. Der Ofen war kalt, die Lampe am Schachbrett brannte.',
    ),
    L(
      'The postmaster at the bottom of the lane has left Halvor’s card to Gdańsk at his counter for the police. He says it came out of the corner box on Friday morning.',
      'Sokağın dibindeki postanenin müdürü, Halvor’un Gdańsk’a yazdığı kartı polis için gişede bırakmış. Kartın cuma sabahı köşedeki kutudan çıktığını söylüyor.',
      'Der Postmeister unten an der Gasse hat Halvors Karte nach Gdańsk für die Polizei am Schalter zurückgelegt. Er sagt, sie lag am Freitagmorgen im Eckbriefkasten.',
    ),
  ],
  preliminaryFindings: [
    L(
      'The duty doctor sees a man of eighty-one who fell against his own stove. Cold room, stove out: he died some time on Thursday, and the doctor will not say closer.',
      'Nöbetçi hekim, seksen bir yaşında, kendi sobasının üstüne düşmüş bir adam görüyor. Oda soğuk, soba sönmüş: perşembe günü bir ara ölmüş; hekim daha yakın bir saat vermiyor.',
      'Der Bereitschaftsarzt sieht einen Einundachtzigjährigen, der gegen seinen eigenen Ofen gefallen ist. Kaltes Zimmer, Ofen aus: gestorben irgendwann am Donnerstag, genauer will sich der Arzt nicht festlegen.',
    ),
    L(
      'The coroner’s officer will sign it as an accident on Saturday at half past four unless you give him a reason not to.',
      'Aksini gösterecek bir sebep bulamazsan adli tıp memuru cumartesi saat dört buçukta dosyayı kaza diye imzalayacak.',
      'Die Leichenschau zeichnet es am Samstag um halb fünf als Unfall ab, wenn Sie keinen Grund dagegen liefern.',
    ),
  ],
  knownWitnesses: ['ingrid', 'p-bodil'],
  objectives: [
    L('Find out how Halvor Tangen came to be on the floor of his study.', 'Halvor Tangen’in çalışma odasında neden yerde yattığını bul.', 'Klären Sie, wie Halvor Tangen auf den Boden seines Arbeitszimmers kam.'),
    L('Find out when he died: Thursday morning, or Thursday night.', 'Ne zaman öldüğünü bul: perşembe sabahı mı, perşembe gecesi mi?', 'Klären Sie, wann er starb: am Donnerstagmorgen oder am Donnerstagabend.'),
    L('If somebody killed him: who, how and why. Prove it before the coroner signs on Saturday.', 'Biri öldürdüyse: kim, nasıl ve neden? Adli tıp cumartesi imzalamadan kanıtla.', 'Falls ihn jemand getötet hat: wer, wie und warum. Beweisen Sie es, bevor die Rechtsmedizin am Samstag den Totenschein unterschreibt.'),
  ],
  startingEvidence: ['ev-rp-incident', 'ev-rp-doctor', 'ev-rp-bodil', 'ev-rp-ingrid1'],
  startingStatements: ['s-rp-ingrid-found'],
  startingFacts: ['f-rp-found-0810', 'f-rp-ingrid-said'],
};

export const truth: CaseDefinition['truth'] = {
  killerId: 'gunnar',
  motiveId: 'm-rp-theft',
  methodId: 'x-rp-shoved',
  weaponEvidenceId: 'ev-rp-fender',
  timeOfDeath: { from: '11:10', to: '11:34', actual: '11:20' },
  events: [
    { time: '1977', description: 'Gunnar Fjell, twelve, learns chess (badly) in Halvor Tangen’s class at Bakke school. In 1995 he becomes postmaster at Reperbanen.', actors: ['gunnar'] },
    { time: '2020', description: 'Solveig Fjell goes into Solbakken care home; her room costs 22 000 kroner a month. Gunnar begins steaming open birthday cards that feel like they hold a note.', actors: ['gunnar'] },
    { time: 'Mar 2026', description: 'Halvor’s card with 500 kroner to his god-daughter Mia Sand arrives empty; so do two more. On Wednesday 11 November he types a complaint to Posten’s Group Security in Oslo, with a carbon.', actors: [] },
    { time: '10:31', day: 'Thu 12 Nov', description: 'Halvor rings the home-care office: his helper has not come. Derya Kaya works an undeclared breakfast shift at the Strand Hotel until 10:30; her log says 09:00–09:45.', actors: ['derya'] },
    { time: '10:45', day: 'Thu 12 Nov', description: 'Derya arrives. At 11:10 Halvor gives her the letter to Oslo: “Today, Derya.” She posts it in box R-14 at 11:12 and catches the 11:18 bus. Sindre is at the pawnshop on Storgata 10:50–11:31; Ingrid at the hospital in Kristiansand.', actors: ['derya', 'sindre', 'ingrid'] },
    { time: '11:14', day: 'Thu 12 Nov', description: 'The post bike at number 14 (last scan 11:09 at number 10). Halvor opens the door with his paper knife: the letter is gone to Oslo, in Gunnar’s box. In the study Gunnar grips him by both arms; Halvor falls backwards onto the stove rail. Dead about 11:20.', actors: ['gunnar'] },
    { time: '11:25', day: 'Thu 12 Nov', description: 'Gunnar writes the move from the top of the notepad (31. Re1) on a ready-addressed card, with Halvor’s green pen, dated rec’d/sent 12.11; pushes Jerzy’s letter through the flap; scans number 18 at 11:34; opens box R-14 at 11:41 (off schedule) and takes the letter to Oslo.', actors: ['gunnar'] },
    { time: '20:02', day: 'Thu 12 Nov', description: 'Ingrid rings from the train; it rings out. 21:40 Sindre lets himself in at the back, takes 2 000 kroner from the tea caddy, calls through the shut study door, leaves at 21:50 past the post box to the bus. 22:00 Bodil Sand sees the lamp and the cardigan on the chair, and thinks it is Halvor.', actors: ['ingrid', 'sindre'] },
    { time: '07:52', day: 'Fri 13 Nov', description: 'Alone in the office, Gunnar stamps the card with the counter date-stamp. 08:10 Ingrid finds her father. 09:05 Gunnar rings the police: he has “held back” the card.', actors: ['gunnar', 'ingrid'] },
  ],
  // W31-D: the debrief's reconstruction, beat by beat (the same story as `narrative`; motive last). Clues are the
  // facts / evidence that proved each beat; nothing here changes the solution or the clue logic.
  beats: [
    {
      time: L('Thursday 10:45', 'Perşembe 10:45', 'Donnerstag, 10:45'), place: 'loc-rp-street', who: ['derya', 'p-halvor'],
      text: L(
        'Derya comes late, off a hotel shift she keeps off the books. At 11:10 Halvor hands her a typed letter: “Today, Derya.” She posts it in the corner box at 11:12.',
        'Derya, kimseye söylemediği otel vardiyasından geç geliyor. 11:10’da Halvor ona daktiloyla yazılmış bir mektup uzatıyor: “Bugün, Derya.” Derya mektubu 11:12’de köşedeki kutuya atıyor.',
        'Derya kommt spät, von einer Hotelschicht, die sie schwarz arbeitet. Um 11:10 Uhr reicht Halvor ihr einen getippten Brief: „Heute noch, Derya.“ Um 11:12 Uhr wirft sie ihn in den Eckbriefkasten.',
      ),
      clues: [
        { label: L('Derya came at 10:45, not at nine', 'Derya dokuzda değil, 10:45’te geldi', 'Derya kam um 10:45, nicht um neun'), ids: ['f-rp-derya-1045'] },
        { label: L('A letter to Oslo, typed with a carbon', 'Oslo’ya karbonlu yazılmış bir mektup', 'Ein Brief nach Oslo, mit Durchschlag getippt'), ids: ['f-rp-derya-letter', 'f-rp-letter-oslo', 'f-rp-carbon', 'ev-rp-carbon'] },
      ],
    },
    {
      time: L('Thursday 11:14', 'Perşembe 11:14', 'Donnerstag, 11:14'), place: 'loc-rp-street', who: ['gunnar'],
      text: L(
        'The round signs for a parcel at number 10 at 11:09. Then the handheld goes quiet, and the post bike leans on number 14’s gate.',
        'Dağıtım 11:09’da 10 numarada bir paket teslim ediyor. Sonra el terminali susuyor; posta bisikleti 14 numaranın bahçe kapısına yaslanıyor.',
        'Um 11:09 Uhr quittiert die Runde ein Paket bei Nummer 10. Dann schweigt der Handscanner, und das Postfahrrad lehnt am Tor von Nummer 14.',
      ),
      clues: [
        { label: L('Nothing scanned from 11:09 to 11:34', '11:09’dan 11:34’e hiçbir okuma yok', 'Kein Scan von 11:09 bis 11:34'), ids: ['f-rp-gap', 'ev-rp-scanner'] },
        { label: L('The bike at the gate as the bus left', 'Otobüs kalkarken kapıdaki bisiklet', 'Das Fahrrad am Tor, als der Bus abfuhr'), ids: ['f-rp-bike-gate'] },
      ],
    },
    {
      time: L('Thursday 11:20', 'Perşembe 11:20', 'Donnerstag, 11:20'), place: 'loc-rp-study', who: ['gunnar', 'p-halvor'],
      text: L(
        'Halvor meets him with the paper knife still in his hand: the letter is gone to Oslo, in Gunnar’s own box. Gunnar grips him by both arms. Halvor goes over backwards onto the stove rail.',
        'Halvor onu elinde kâğıt bıçağıyla karşılıyor: mektup Oslo’ya gitti, hem de Gunnar’ın kendi kutusundan. Gunnar onu iki kolundan kavrıyor. Halvor sırtüstü sobanın korkuluğuna düşüyor.',
        'Halvor empfängt ihn, den Brieföffner noch in der Hand: Der Brief ist unterwegs nach Oslo, in Gunnars eigenem Kasten. Gunnar packt ihn an beiden Armen. Halvor stürzt rückwärts auf die Ofenstange.',
      ),
      clues: [
        { label: L('A grip: two hands, from in front', 'Bir kavrama: iki el, karşıdan', 'Ein Griff: zwei Hände, von vorn'), ids: ['f-rp-grip-hands', 'f-rp-grip'] },
        { label: L('One mark on the rail, no slide', 'Korkulukta tek iz, kayma yok', 'Eine Spur an der Stange, kein Rutschen'), ids: ['f-rp-fender-trace', 'f-rp-backwards', 'ev-rp-fender'] },
      ],
    },
    {
      time: L('Thursday 11:25', 'Perşembe 11:25', 'Donnerstag, 11:25'), place: 'loc-rp-study', who: ['gunnar'],
      text: L(
        'Then he gives Halvor a Thursday evening. On one of the ready-addressed cards, in Halvor’s green pen, he copies the move from the top of the notepad.',
        'Sonra Halvor’a bir perşembe akşamı kuruyor. Adresi önceden yazılmış kartlardan birine, Halvor’un yeşil kalemiyle, not defterinin en üstündeki hamleyi yazıyor.',
        'Dann schenkt er Halvor einen Donnerstagabend. Auf eine der fertig adressierten Karten schreibt er mit Halvors grünem Füller den obersten Zug vom Notizblock ab.',
      ),
      clues: [
        { label: L('The green pen and the top card, gone', 'Yeşil kalem ve en üstteki kart yok', 'Grüner Füller und oberste Karte fehlen'), ids: ['f-rp-pen-missing', 'f-rp-cards-ready'] },
        { label: L('The card: rook to e1', 'Kart: kale e1', 'Die Karte: Turm e1'), ids: ['f-rp-card-re1', 'ev-rp-card'] },
      ],
    },
    {
      time: L('Thursday 11:41', 'Perşembe 11:41', 'Donnerstag, 11:41'), place: 'loc-rp-post', who: ['gunnar'],
      text: L(
        'He scans number 18 at 11:34 as if nothing had happened. At 11:41, outside its hours, he opens box R-14 with the office key and takes the letter to Oslo back.',
        '11:34’te hiçbir şey olmamış gibi 18 numarayı okutuyor. 11:41’de, toplama saati değilken, R-14 kutusunu postanenin anahtarıyla açıp Oslo’ya giden mektubu geri alıyor.',
        'Um 11:34 Uhr scannt er Nummer 18, als wäre nichts gewesen. Um 11:41 Uhr, außerhalb der Leerungszeiten, öffnet er Kasten R-14 mit dem Schlüssel des Postamts und holt den Brief nach Oslo zurück.',
      ),
      clues: [
        { label: L('Box R-14 opened at 11:41', 'R-14 kutusu 11:41’de açıldı', 'Kasten R-14 um 11:41 geöffnet'), ids: ['f-rp-box-1141'] },
        { label: L('Halvor’s letter, in the back room', 'Halvor’un mektubu, arka odada', 'Halvors Brief im Hinterzimmer'), ids: ['ev-rp-complaint'] },
      ],
    },
    {
      time: L('Thursday night', 'Perşembe gecesi', 'Donnerstagabend'), place: 'loc-rp-hall', who: ['sindre', 'p-bodil'],
      text: L(
        'The house fools everyone. Sindre takes two thousand kroner from the caddy and calls through the shut study door. At ten Bodil sees the lamp and the cardigan on the chair, and thinks it is Halvor.',
        'Ev herkesi kandırıyor. Sindre çay kutusundan iki bin kron alıp kapalı çalışma odası kapısının ardından sesleniyor. Saat onda Bodil yanan lambayı ve koltuktaki hırkayı görüp Halvor sanıyor.',
        'Das Haus täuscht alle. Sindre nimmt zweitausend Kronen aus der Teedose und ruft durch die geschlossene Tür des Arbeitszimmers. Um zehn sieht Bodil die Lampe und die Strickjacke auf dem Sessel und hält sie für Halvor.',
      ),
      clues: [
        { label: L('Sindre at the pawnshop at eleven', 'Sindre on birde rehincideydi', 'Sindre um elf im Pfandhaus'), ids: ['f-rp-pawn', 'ev-rp-pawn'] },
        { label: L('Ingrid’s 20:02 call rang out', 'Ingrid’in 20:02 araması cevapsız kaldı', 'Ingrids Anruf um 20:02 lief ins Leere'), ids: ['f-rp-call-0sec', 'ev-rp-phonelog'] },
        { label: L('The cardigan on the armchair', 'Koltuktaki hırka', 'Die Strickjacke auf dem Sessel'), ids: ['f-rp-cardigan'] },
      ],
    },
    {
      time: L('Friday 07:52', 'Cuma 07:52', 'Freitag, 07:52'), place: 'loc-rp-post', who: ['gunnar'],
      text: L(
        'Alone at the counter before opening, Gunnar stamps the card. At 09:05 he rings the police: he has “held back” a card. On Halvor’s mat Jerzy’s knight move still lies sealed.',
        'Postane açılmadan, gişede yalnızken Gunnar kartı damgalıyor. 09:05’te polisi arıyor: bir kartı “alıkoymuş”. Halvor’un paspasında Jerzy’nin at hamlesi hâlâ kapalı zarfında duruyor.',
        'Allein am Schalter, vor der Öffnung, stempelt Gunnar die Karte. Um 09:05 Uhr ruft er die Polizei an: Er habe eine Karte „zurückgehalten“. Auf Halvors Fußmatte liegt Jerzys Springerzug noch verschlossen.',
      ),
      clues: [
        { label: L('Every other card was machine-stamped', 'Öteki kartların hepsi makine damgalı', 'Alle anderen Karten: Maschinenstempel'), ids: ['f-rp-jerzy-machine', 'ev-rp-jerzy'] },
        { label: L('Against the knight, never rook to e1', 'Ata karşı asla kale e1', 'Gegen den Springer niemals Turm e1'), ids: ['f-rp-pad-plan', 'ev-rp-pad', 'f-rp-sindre-blunder'] },
        { label: L('Jerzy’s letter, unopened', 'Jerzy’nin açılmamış mektubu', 'Jerzys Brief, ungeöffnet'), ids: ['f-rp-unopened', 'ev-rp-jletter'] },
      ],
    },
    {
      time: L('Since 2020', '2020’den beri', 'Seit 2020'), place: 'loc-rp-back', who: ['gunnar'], motive: true,
      text: L(
        'Why: Solveig’s room at Solbakken costs twenty-two thousand kroner a month. Gunnar, Halvor’s old pupil, had been steaming open cards with money in them. Halvor’s letter would have ended it.',
        'Neden: Solveig’in Solbakken’deki odası ayda yirmi iki bin kron. Halvor’un eski öğrencisi Gunnar, içinde para olan kartları buharla açıyordu. Halvor’un mektubu bunu bitirecekti.',
        'Warum: Solveigs Zimmer in Solbakken kostet zweiundzwanzigtausend Kronen im Monat. Gunnar, Halvors alter Schüler, dampfte Karten mit Geld darin auf. Halvors Brief hätte dem ein Ende gemacht.',
      ),
      clues: [
        { label: L('Solveig at Solbakken since 2020', 'Solveig 2020’den beri Solbakken’de', 'Solveig seit 2020 in Solbakken'), ids: ['f-rp-solveig'] },
        { label: L('Mia’s card, empty again', 'Mia’nın kartı, yine boş', 'Mias Karte, wieder leer'), ids: ['f-rp-mia-card'] },
        { label: L('Gunnar admits the cards', 'Gunnar kartları kabul ediyor', 'Gunnar gibt die Karten zu'), ids: ['f-rp-gunnar-took'] },
      ],
    },
  ],
  narrative: [
    L(
      'Halvor Tangen answered every move from Gdańsk the day it came, standing in the hall with a paper knife. In forty-one years he never kept Jerzy waiting.',
      'Halvor Tangen, Gdańsk’tan gelen her hamleye geldiği gün, holde elinde kâğıt bıçağıyla ayakta cevap verirdi. Kırk bir yılda Jerzy’yi bir kez bile bekletmedi.',
      'Halvor Tangen beantwortete jeden Zug aus Gdańsk am Tag, an dem er kam, im Flur stehend, den Brieföffner in der Hand. In einundvierzig Jahren ließ er Jerzy nie warten.',
    ),
    L(
      'Since 2020 his old pupil Gunnar Fjell, the postmaster at the bottom of the lane, had been steaming open birthday cards with money in them to pay for his wife’s room at Solbakken. Three of Halvor’s arrived empty. On Thursday morning Halvor sent a letter to Posten’s security department in Oslo by his home help, and posted it in Gunnar’s box.',
      '2020’den beri eski öğrencisi, sokağın dibindeki postanenin müdürü Gunnar Fjell, karısının Solbakken’deki odasını ödemek için içinde para olan doğum günü kartlarını buharla açıyordu. Halvor’un gönderdiği üç kart boş gitti. Perşembe sabahı Halvor, Oslo’daki Posten güvenlik birimine yazdığı mektubu ev yardımcısıyla yolladı; mektup Gunnar’ın kutusuna atıldı.',
      'Seit 2020 dampfte sein alter Schüler Gunnar Fjell, der Postmeister unten an der Gasse, Geburtstagskarten mit Geld darin auf, um das Zimmer seiner Frau in Solbakken zu bezahlen. Drei von Halvors Karten kamen leer an. Am Donnerstagmorgen schickte Halvor über seine Pflegerin einen Brief an die Konzernsicherheit von Posten Norge in Oslo – eingeworfen in Gunnars Kasten.',
    ),
    L(
      'At a quarter past eleven the post bike stopped at his gate. In the study Gunnar took him by the arms and he went over backwards onto the stove. Then Gunnar gave him a Thursday night: he wrote a reply to Gdańsk on one of Halvor’s ready-addressed cards, copied the move from the top of the notepad, and stamped it at his own counter the next morning.',
      'On biri çeyrek geçe posta bisikleti kapısının önünde durdu. Çalışma odasında Gunnar onu kollarından tuttu; Halvor sırtüstü sobanın üstüne düştü. Sonra Gunnar ona bir perşembe gecesi verdi: Halvor’un önceden adres yazdığı kartlardan birine Gdańsk’a bir cevap yazdı, hamleyi not defterinin en üst satırından kopyaladı ve ertesi sabah kartı kendi gişesinde damgaladı.',
      'Um Viertel nach elf hielt das Postfahrrad an seinem Tor. Im Arbeitszimmer packte Gunnar ihn an den Armen, und er stürzte rückwärts auf den Ofen. Dann schenkte Gunnar ihm einen Donnerstagabend: Er schrieb auf eine von Halvors fertig adressierten Karten eine Antwort nach Gdańsk, schrieb den obersten Zug vom Notizblock ab und stempelte die Karte am nächsten Morgen an seinem eigenen Schalter.',
    ),
    L(
      'He had never looked at the game. Jerzy’s move, still sealed on the mat, was the knight; against the knight, Halvor’s own note said, that rook move loses the rook. The card answered a move Jerzy never made.',
      'Oyuna hiç bakmamıştı. Paspasta hâlâ açılmamış duran zarfta Jerzy atını oynamıştı. Halvor’un kendi notuna göre ata karşı o kale hamlesi kaleyi kaybettirir. Kart, Jerzy’nin hiç yapmadığı bir hamleye cevap veriyordu.',
      'Er hatte sich die Partie nie angesehen. Jerzys Zug, noch verschlossen auf der Fußmatte, war der Springer; gegen den Springer, so Halvors eigene Notiz, verliert dieser Turmzug den Turm. Die Karte antwortete auf einen Zug, den Jerzy nie gespielt hatte.',
    ),
    L(
      'The others lied for smaller reasons: Ingrid said she spoke to him at eight because she could not bear that she had not gone round; Sindre took money from the caddy that night and called through a shut door; Derya wrote nine o’clock in her log because her second job would cost her the first.',
      'Ötekiler daha küçük sebeplerle yalan söyledi: Ingrid, o akşam babasına uğramadığına dayanamadığı için saat sekizde onunla konuştuğunu söyledi; Sindre o gece çay kutusundan para aldı ve kapalı bir kapının ardından seslendi; Derya, ikinci işi yüzünden ilkini kaybetmemek için kayda saat dokuz yazdı.',
      'Die anderen logen aus kleineren Gründen: Ingrid sagte, sie habe um acht mit ihm gesprochen, weil sie nicht ertrug, dass sie nicht vorbeigegangen war; Sindre nahm in jener Nacht Geld aus der Teedose und rief durch eine geschlossene Tür; Derya schrieb neun Uhr in ihr Protokoll, weil ihr zweiter Job sie den ersten gekostet hätte.',
    ),
  ],
};

export const people: CaseDefinition['people'] = [
  {
    id: 'p-halvor', name: 'Halvor Tangen', role: L('Victim', 'Maktul', 'Opfer'),
    description: L(
      '81. Taught mathematics and chess at Bakke school for thirty-eight years. Played Jerzy Wolski of Gdańsk by post since 1985. Wrote everything in green ink.',
      '81 yaşında. Bakke okulunda otuz sekiz yıl matematik ve satranç öğretti. 1985’ten beri Gdańsk’tan Jerzy Wolski’yle mektupla oynuyordu. Her şeyi yeşil mürekkeple yazardı.',
      '81. Unterrichtete achtunddreißig Jahre lang Mathematik und Schach an der Bakke-Schule. Spielte seit 1985 Fernschach gegen Jerzy Wolski aus Gdańsk. Schrieb alles mit grüner Tinte.',
    ),
  },
  {
    id: 'p-bodil', name: 'Bodil Sand', role: L('Neighbour at number 9 (witness)', '9 numaradaki komşu (tanık)', 'Nachbarin in Nummer 9 (Zeugin)'),
    description: L(
      'Widow across the lane. Sits at her front window most evenings; Halvor was godfather to her granddaughter Mia.',
      'Sokağın karşısında oturan dul bir kadın. Çoğu akşam ön penceresinin önünde oturur; Halvor, kadının torunu Mia’nın vaftiz babasıydı.',
      'Witwe von gegenüber. Sitzt fast jeden Abend am Vorderfenster; Halvor war Pate ihrer Enkelin Mia.',
    ),
  },
  {
    id: 'p-jerzy', name: 'Jerzy Wolski', role: L('Halvor’s opponent, Gdańsk', 'Halvor’un rakibi, Gdańsk', 'Halvors Gegner, Gdańsk'),
    description: L(
      '84. Retired harbour engineer in Gdańsk; Halvor’s opponent and friend by post for forty-one years. They met twice.',
      '84 yaşında. Gdańsk’ta emekli liman mühendisi; kırk bir yıldır Halvor’un mektupla rakibi ve dostu. Yüz yüze yalnızca iki kez görüştüler.',
      '84. Hafeningenieur im Ruhestand in Gdańsk; seit einundvierzig Jahren Halvors Gegner und Freund per Post. Getroffen haben sie sich zweimal.',
    ),
  },
];
