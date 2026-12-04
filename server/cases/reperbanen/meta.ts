// SERVER-ONLY. Case 008 — "Return to Sender" / "Göndericiye İade": meta, briefing, truth, people.
// All people, places and companies are fictional. The body is never shown.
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
  title: L('Return to Sender', 'Göndericiye İade'),
  caseNumber: 'HCID 52-1113',
  category: L('Homicide', 'Cinayet'),
  difficulty: 'advanced',
  durationMinutes: [45, 70],
  tagline: L(
    'For forty-one years he answered every move the day it came. His last card answers a move he never read.',
    'Kırk bir yıl boyunca her hamleye geldiği gün cevap verdi. Son kartı, hiç okumadığı bir hamleye cevap veriyor.',
  ),
  synopsis: L(
    'On Friday morning Ingrid Tangen let herself into her father’s house on Reperbanen and found him on the study floor by the stove. ' +
      'Halvor Tangen was eighty-one, a retired schoolmaster who had played chess by post with the same man in Gdańsk since 1985. ' +
      'Uniform called it a fall. At the post office, his reply to Gdańsk is waiting for you, dated Thursday: by that card he was alive on Thursday night.',
    'Cuma sabahı Ingrid Tangen, Reperbanen’deki baba evinin kapısını kendi anahtarıyla açtı ve babasını çalışma odasında, sobanın dibinde yerde buldu. ' +
      'Halvor Tangen seksen bir yaşındaydı; emekli bir öğretmendi ve 1985’ten beri Gdańsk’taki aynı adamla mektupla satranç oynuyordu. ' +
      'Devriye bunu düşme diye kaydetti. Postanede, Gdańsk’a yazdığı cevap seni bekliyor; tarihi perşembe. O karta bakılırsa perşembe gecesi hâlâ yaşıyordu.',
  ),
  // the eighth case (wave 24): a two-day Detective Plus case
  tier: 'plus',
  contentStatus: 'final',
  crime: 'murder',
  setting: L(
    'Reperbanen, a steep lane of wooden houses above Hallstedt harbour: number 14 with its study window on the lane, a red post box on the corner, a bus stop, and at the bottom of the hill the little post office. Across town, the chess club.',
    'Reperbanen, Hallstedt limanının üstünde ahşap evlerin dizildiği dik bir sokak: çalışma odasının penceresi sokağa bakan 14 numara, köşede kırmızı bir posta kutusu, bir otobüs durağı ve yokuşun dibinde küçük postane. Şehrin öbür ucunda satranç kulübü.',
  ),
};

export const briefing: CaseDefinition['briefing'] = {
  issuedBy: L('Hallstedt Criminal Investigation Department — Serious Crime Desk', 'Hallstedt Emniyet Müdürlüğü — Ağır Suçlar Büro Amirliği'),
  date: L('Friday 13 November', '13 Kasım Cuma'),
  location: L('Reperbanen 14, Hallstedt', 'Reperbanen 14, Hallstedt'),
  victim: {
    personId: 'p-halvor',
    summary: L(
      'Halvor Tangen, 81. Retired schoolmaster; a correspondence chess player. Found on the floor of his study, his head against the brass rail of the stove.',
      'Halvor Tangen, 81 yaşında. Emekli öğretmen; mektupla satranç oynuyordu. Çalışma odasının zemininde, başı sobanın pirinç korkuluğuna dayalı bulundu.',
    ),
  },
  incidentReport: [
    L(
      'Halvor Tangen lived alone at Reperbanen 14. For forty-one years he played chess by post with Jerzy Wolski in Gdańsk: one move a week each way, a game every few years.',
      'Halvor Tangen, Reperbanen 14’te yalnız yaşıyordu. Kırk bir yıldır Gdańsk’taki Jerzy Wolski’yle mektupla satranç oynuyordu: iki yönde de haftada bir hamle, birkaç yılda bir oyun.',
    ),
    L(
      'At 08:10 on Friday his daughter Ingrid let herself in and found him in the study. The stove was cold; the lamp by the chessboard was on.',
      'Cuma sabahı 08:10’da kızı Ingrid kendi anahtarıyla içeri girdi ve onu çalışma odasında buldu. Soba soğuktu; satranç tahtasının yanındaki lamba yanıyordu.',
    ),
    L(
      'The postmaster at the bottom of the lane has left Halvor’s card to Gdańsk at his counter for the police. He says it came out of the corner box on Friday morning.',
      'Sokağın dibindeki postanenin müdürü, Halvor’un Gdańsk’a yazdığı kartı polis için gişede bırakmış. Kartın cuma sabahı köşedeki kutudan çıktığını söylüyor.',
    ),
  ],
  preliminaryFindings: [
    L(
      'The duty doctor sees a man of eighty-one who fell against his own stove. Cold room, stove out: he died some time on Thursday, and the doctor will not say closer.',
      'Nöbetçi hekim, seksen bir yaşında, kendi sobasının üstüne düşmüş bir adam görüyor. Oda soğuk, soba sönmüş: perşembe günü bir ara ölmüş; hekim daha yakın bir saat vermiyor.',
    ),
    L(
      'The coroner’s officer will sign it as an accident on Saturday at half past four unless you give him a reason not to.',
      'Aksini gösterecek bir sebep bulamazsan adli tıp memuru cumartesi saat dört buçukta dosyayı kaza diye imzalayacak.',
    ),
  ],
  knownWitnesses: ['ingrid', 'p-bodil'],
  objectives: [
    L('Find out how Halvor Tangen came to be on the floor of his study.', 'Halvor Tangen’in çalışma odasında neden yerde yattığını bul.'),
    L('Find out when he died: Thursday morning, or Thursday night.', 'Ne zaman öldüğünü bul: perşembe sabahı mı, perşembe gecesi mi?'),
    L('If somebody killed him: who, how and why. Prove it before the coroner signs on Saturday.', 'Biri öldürdüyse: kim, nasıl ve neden? Adli tıp cumartesi imzalamadan kanıtla.'),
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
    { time: '20:02', day: 'Thu 12 Nov', description: 'Ingrid rings from the train; it rings out. 21:40 Sindre lets himself in at the back, takes 2 000 kroner from the tea caddy, calls through the shut study door, leaves at 21:52 past the post box to the bus. 22:00 Bodil Sand sees the lamp and the cardigan on the chair, and thinks it is Halvor.', actors: ['ingrid', 'sindre'] },
    { time: '07:52', day: 'Fri 13 Nov', description: 'Alone in the office, Gunnar stamps the card with the counter date-stamp. 08:10 Ingrid finds her father. 09:05 Gunnar rings the police: he has “held back” the card.', actors: ['gunnar', 'ingrid'] },
  ],
  narrative: [
    L(
      'Halvor Tangen answered every move from Gdańsk the day it came, standing in the hall with a paper knife. In forty-one years he never kept Jerzy waiting.',
      'Halvor Tangen, Gdańsk’tan gelen her hamleye geldiği gün, holde elinde kâğıt bıçağıyla ayakta cevap verirdi. Kırk bir yılda Jerzy’yi bir kez bile bekletmedi.',
    ),
    L(
      'Since 2020 his old pupil Gunnar Fjell, the postmaster at the bottom of the lane, had been steaming open birthday cards with money in them to pay for his wife’s room at Solbakken. Three of Halvor’s arrived empty. On Thursday morning Halvor sent a letter to Posten’s security department in Oslo by his home help, and posted it in Gunnar’s box.',
      '2020’den beri eski öğrencisi, sokağın dibindeki postanenin müdürü Gunnar Fjell, karısının Solbakken’deki odasını ödemek için içinde para olan doğum günü kartlarını buharla açıyordu. Halvor’un gönderdiği üç kart boş gitti. Perşembe sabahı Halvor, Oslo’daki Posten güvenlik birimine yazdığı mektubu ev yardımcısıyla yolladı; mektup Gunnar’ın kutusuna atıldı.',
    ),
    L(
      'At a quarter past eleven the post bike stopped at his gate. In the study Gunnar took him by the arms and he went over backwards onto the stove. Then Gunnar gave him a Thursday night: he wrote a reply to Gdańsk on one of Halvor’s ready-addressed cards, copied the move from the top of the notepad, and stamped it at his own counter the next morning.',
      'On biri çeyrek geçe posta bisikleti kapısının önünde durdu. Çalışma odasında Gunnar onu kollarından tuttu; Halvor sırtüstü sobanın üstüne düştü. Sonra Gunnar ona bir perşembe gecesi verdi: Halvor’un önceden adres yazdığı kartlardan birine Gdańsk’a bir cevap yazdı, hamleyi not defterinin en üst satırından kopyaladı ve ertesi sabah kartı kendi gişesinde damgaladı.',
    ),
    L(
      'He had never looked at the game. Jerzy’s move, still sealed on the mat, was the knight; against the knight, Halvor’s own note said, that rook move loses the rook. The card answered a move Jerzy never made.',
      'Oyuna hiç bakmamıştı. Paspasta hâlâ açılmamış duran zarfta Jerzy atını oynamıştı. Halvor’un kendi notuna göre ata karşı o kale hamlesi kaleyi kaybettirir. Kart, Jerzy’nin hiç yapmadığı bir hamleye cevap veriyordu.',
    ),
    L(
      'The others lied for smaller reasons: Ingrid said she spoke to him at eight because she could not bear that she had not gone round; Sindre took money from the caddy that night and called through a shut door; Derya wrote nine o’clock in her log because her second job would cost her the first.',
      'Ötekiler daha küçük sebeplerle yalan söyledi: Ingrid, o akşam babasına uğramadığına dayanamadığı için saat sekizde onunla konuştuğunu söyledi; Sindre o gece çay kutusundan para aldı ve kapalı bir kapının ardından seslendi; Derya, ikinci işi yüzünden ilkini kaybetmemek için kayda saat dokuz yazdı.',
    ),
  ],
};

export const people: CaseDefinition['people'] = [
  {
    id: 'p-halvor', name: 'Halvor Tangen', role: L('Victim', 'Maktul'),
    description: L(
      '81. Taught mathematics and chess at Bakke school for thirty-eight years. Played Jerzy Wolski of Gdańsk by post since 1985. Wrote everything in green ink.',
      '81 yaşında. Bakke okulunda otuz sekiz yıl matematik ve satranç öğretti. 1985’ten beri Gdańsk’tan Jerzy Wolski’yle mektupla oynuyordu. Her şeyi yeşil mürekkeple yazardı.',
    ),
  },
  {
    id: 'p-bodil', name: 'Bodil Sand', role: L('Neighbour at number 9 (witness)', '9 numaradaki komşu (tanık)'),
    description: L(
      'Widow across the lane. Sits at her front window most evenings; Halvor was godfather to her granddaughter Mia.',
      'Sokağın karşısında oturan dul bir kadın. Çoğu akşam ön penceresinin önünde oturur; Halvor, kadının torunu Mia’nın vaftiz babasıydı.',
    ),
  },
  {
    id: 'p-jerzy', name: 'Jerzy Wolski', role: L('Halvor’s opponent, Gdańsk', 'Halvor’un rakibi, Gdańsk'),
    description: L(
      '84. Retired harbour engineer in Gdańsk; Halvor’s opponent and friend by post for forty-one years. They met twice.',
      '84 yaşında. Gdańsk’ta emekli liman mühendisi; kırk bir yıldır Halvor’un mektupla rakibi ve dostu. Yüz yüze yalnızca iki kez görüştüler.',
    ),
  },
];
