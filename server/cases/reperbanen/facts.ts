// SERVER-ONLY. Return to Sender — every finding (fact). Sources are declared where a fact is found (documents, zones,
// details, claims, lab results, the night fork). `about` only names people the sentence itself names: a trace on the
// scene is never filed under a suspect before the player has made that link. The card and the chess are filed under
// nobody: who wrote the card is the player's to work out.
import type { FactDef } from '../../engine/types.ts';
import { L } from '../text.ts';

export const facts: FactDef[] = [
  // ── the papers on the desk at the start: the first officer, the doctor, the neighbour, the daughter
  { id: 'f-rp-found-0810', time: '08:10', about: ['ingrid', 'p-halvor'], text: L('At 08:10 on Friday Ingrid Tangen found her father on the floor of his study.', 'Cuma sabahı 08:10’da Ingrid Tangen babasını çalışma odasının zemininde buldu.') },
  {
    // the daughter's first statement was written down before anyone questioned her — a second route
    id: 'f-rp-ingrid-said', about: ['ingrid'], records: ['s-rp-ingrid-call'],
    text: L('Ingrid Tangen says she rang her father at eight on Thursday evening and he was well.', 'Ingrid Tangen perşembe akşamı saat sekizde babasını aradığını ve iyi olduğunu söylüyor.'),
  },
  { id: 'f-rp-lamp-on', about: ['p-halvor'], text: L('On Friday morning the lamp by the chessboard was on and the stove was cold.', 'Cuma sabahı satranç tahtasının yanındaki lamba yanıyordu, soba ise soğuktu.') },
  { id: 'f-rp-back-wound', about: ['p-halvor'], text: L('A wound at the back of his head, where it lay against the top of the stove’s brass rail.', 'Başının arkasında, sobanın pirinç korkuluğunun üst kenarına dayandığı yerde bir yara.') },
  { id: 'f-rp-grip', about: ['p-halvor'], text: L('Fresh bruises on both upper arms: four small ones on the outside of each, one on the inside.', 'İki kolunun üst kısmında taze morluklar: her birinin dış yanında dört küçük, iç yanında bir tane.') },
  { id: 'f-rp-window', text: L('First estimate of the time of death: between 10:00 and 22:00 on Thursday.', 'Ölüm saati için ilk tahmin: perşembe 10:00 ile 22:00 arası.') },
  { id: 'f-rp-bodil-2140', time: '21:40', about: ['p-bodil', 'sindre'], text: L('At 21:40 on Thursday Bodil Sand saw a young man she took for Halvor’s grandson let himself in at the back of number 14.', 'Perşembe akşamı 21:40’ta Bodil Sand, Halvor’un torunu sandığı genç bir adamın 14 numaraya arka kapıdan anahtarıyla girdiğini gördü.') },
  { id: 'f-rp-bodil-2155', time: '21:50', about: ['p-bodil'], text: L('At 21:50 the young man walked down the lane past the post box on the corner.', '21:50’de genç adam sokaktan aşağı, köşedeki posta kutusunun önünden yürüdü.') },
  { id: 'f-rp-bodil-2200', time: '22:00', about: ['p-bodil', 'p-halvor'], text: L('At 22:00 Bodil Sand saw the study lamp on and, she says, Halvor at his board.', '22:00’de Bodil Sand çalışma odasının lambasını yanık gördü; söylediğine göre Halvor da tahtasının başındaydı.') },

  // ── the study
  { id: 'f-rp-rug-flat', text: L('The rug by the stove lies flat, its fringe combed straight.', 'Sobanın önündeki halı dümdüz duruyor; saçakları taranmış gibi.') },
  { id: 'f-rp-knife-floor', text: L('A bone paper knife lay on the study floor by the stove.', 'Çalışma odasında, sobanın dibinde, yerde kemik saplı bir kâğıt bıçağı duruyordu.') },
  { id: 'f-rp-one-fire', text: L('The stove burnt once, right down to ash, and was never fed again; the log basket is full.', 'Soba bir kez yanmış, kül olana kadar; bir daha odun atılmamış. Odun sepeti dolu.') },
  { id: 'f-rp-pad-plan', text: L('Halvor’s notepad: against queen to d6, rook to e1; against knight to f4, g3 — never rook to e1, which loses the rook.', 'Halvor’un not defteri: vezir d6’ya gelirse kale e1; at f4’e gelirse g3 — asla kale e1 değil, kale gider.') },
  { id: 'f-rp-cardigan', text: L('A brown cardigan hangs over the back of the armchair at the board, shoulders up.', 'Tahtanın başındaki koltuğun arkalığında kahverengi bir hırka asılı; omuzları dik.') },
  { id: 'f-rp-thursdays', text: L('In Game 9 every move from Gdańsk was received on a Thursday between 11:16 and 11:24 and answered the same day.', '9. oyunda Gdańsk’tan gelen her hamle perşembe günü 11:16 ile 11:24 arasında alınmış ve aynı gün cevaplanmış.') },
  { id: 'f-rp-book-empty', text: L('In the game book the line for Jerzy’s thirtieth move is empty: not received, not answered.', 'Oyun defterinde Jerzy’nin otuzuncu hamlesinin satırı boş: ne alınmış ne cevaplanmış.') },
  { id: 'f-rp-pen-missing', about: ['p-halvor'], text: L('Halvor’s green pen is not on his desk; the bottle of green ink is.', 'Halvor’un yeşil kalemi masasında yok; yeşil mürekkep şişesi duruyor.') },
  { id: 'f-rp-cards-ready', text: L('A box on the desk holds postcards already addressed to Jerzy Wolski and stamped; the top one is gone.', 'Masadaki bir kutuda Jerzy Wolski’ye adresi önceden yazılmış, pulu yapıştırılmış kartlar var; en üstteki eksik.') },
  { id: 'f-rp-typed', text: L('A used sheet of carbon paper is still in the typewriter: a letter was typed here with a copy.', 'Daktilonun silindirinde kullanılmış bir karbon kâğıdı duruyor: burada kopyasıyla birlikte bir mektup yazılmış.') },
  { id: 'f-rp-carbon', about: ['p-halvor'], text: L('Halvor’s letter to Posten’s security department: cards he sent with money arrived empty, and he believes they are opened at Reperbanen.', 'Halvor’un Posten güvenlik birimine mektubu: içine para koyup gönderdiği kartlar boş ulaşmış; kartların Reperbanen’de açıldığını düşünüyor.') },
  { id: 'f-rp-mia-card', about: ['p-bodil'], text: L('In the drawer, a birthday card to Mia Sand, sent back by her grandmother: “Empty again, Halvor.”', 'Çekmecede, Mia Sand’e gönderilmiş, büyükannesinin geri yolladığı bir doğum günü kartı: “Yine boş geldi, Halvor.”') },
  { id: 'f-rp-king-key', about: ['p-halvor'], text: L('Halvor kept the key of his desk drawer under the black king in the chess box.', 'Halvor yazı masasının çekmece anahtarını satranç kutusunda, siyah şahın altında saklardı.') },

  // ── the hall and the kitchen
  { id: 'f-rp-unopened', text: L('Jerzy’s letter from Gdańsk, delivered on Thursday, lay sealed on the hall mat.', 'Jerzy’nin perşembe günü gelen Gdańsk mektubu holde, paspasın üstünde, kapalı duruyordu.') },
  { id: 'f-rp-nf4', text: L('Jerzy’s thirtieth move, in the sealed letter: knight to f4.', 'Jerzy’nin kapalı mektuptaki otuzuncu hamlesi: at f4.') },
  { id: 'f-rp-missed-2002', time: '20:02', about: ['ingrid'], text: L('Halvor’s phone shows one missed call on Thursday at 20:02, from Ingrid’s mobile.', 'Halvor’un telefonunda perşembe 20:02’de Ingrid’in cep telefonundan bir cevapsız arama görünüyor.') },
  { id: 'f-rp-last-dialled', text: L('The last number dialled from Halvor’s phone was the town’s home-care office.', 'Halvor’un telefonundan en son aranan numara belediyenin evde bakım bürosu.') },
  { id: 'f-rp-crossword', about: ['p-halvor'], text: L('Thursday’s paper lies on the kitchen table, the crossword two-thirds done in green ink.', 'Perşembe gazetesi mutfak masasında duruyor; bulmacanın üçte ikisi yeşil mürekkeple çözülmüş.') },
  { id: 'f-rp-careplan', about: ['derya'], text: L('Halvor’s home-care plan: Derya Kaya, Monday to Friday, 09:00 to 09:45.', 'Halvor’un evde bakım planı: Derya Kaya, pazartesiden cumaya, 09:00 ile 09:45 arası.') },
  { id: 'f-rp-lunch-step', text: L('Thursday’s lunch from the meals service was still on the back step, untouched.', 'Yemek servisinin perşembe öğle yemeği arka basamakta, el sürülmeden duruyordu.') },
  { id: 'f-rp-caddy-short', text: L('The tea caddy holds one thousand kroner; Halvor’s slip inside it says three thousand.', 'Çay kutusunda bin kron var; içindeki Halvor’un notunda üç bin yazıyor.') },

  // ── the lane
  { id: 'f-rp-box-times', text: L('Box R-14 is emptied at 07:30 and 16:00 on weekdays.', 'R-14 numaralı kutu hafta içi 07:30’da ve 16:00’da boşaltılıyor.') },
  { id: 'f-rp-box-key', text: L('Only the post office holds a key to box R-14; the postmaster empties it himself.', 'R-14 numaralı kutunun anahtarı yalnızca postanede; kutuyu müdür kendisi boşaltıyor.') },
  { id: 'f-rp-bus-sched', text: L('Line 3 leaves the corner of Reperbanen for Torget at 10:48, 11:18 and 11:48.', '3 numaralı hat Reperbanen köşesinden Torget’e 10:48’de, 11:18’de ve 11:48’de kalkıyor.') },
  { id: 'f-rp-view', about: ['p-bodil'], text: L('From Bodil Sand’s chair you see the lamp and the back of Halvor’s armchair, never his face or the floor.', 'Bodil Sand’in koltuğundan lamba ve Halvor’un koltuğunun arkalığı görünüyor; yüzü de zemin de hiç görünmüyor.') },
  { id: 'f-rp-gatepost', text: L('Number 14’s gatepost is rubbed to bare wood at handlebar height.', '14 numaranın kapı direği gidon hizasında aşınıp çıplak tahtaya dönmüş.') },

  // ── the post office
  { id: 'f-rp-card-re1', text: L('Halvor’s card to Gdańsk answers with rook to e1.', 'Halvor’un Gdańsk’a yazdığı karttaki cevap: kale e1.') },
  { id: 'f-rp-card-dated', text: L('In green ink the card says it was received and sent on Thursday 12 November.', 'Kartta yeşil mürekkeple, perşembe 12 Kasım’da alınıp gönderildiği yazıyor.') },
  { id: 'f-rp-counter-stamp', time: '07:52', text: L('The card bears Reperbanen post office’s own counter stamp: Friday 13 November, 07:52.', 'Kartın üstünde Reperbanen postanesinin kendi gişe damgası var: 13 Kasım Cuma, 07:52.') },
  {
    id: 'f-rp-gunnar-said', about: ['gunnar'], records: ['s-rp-gunnar-box'],
    text: L('Gunnar Fjell wrote that the card came out of box R-14 at the 07:30 collection on Friday.', 'Gunnar Fjell kartın cuma sabahı 07:30 toplamasında R-14 numaralı kutudan çıktığını yazmış.'),
  },
  { id: 'f-rp-stamp-own', text: L('The counter date-stamp prints the day and the minute, and it is kept behind the counter.', 'Gişe damgası günü ve dakikayı basıyor; gişenin arkasında duruyor.') },
  { id: 'f-rp-hours', text: L('The post office counter opens at 09:00 on weekdays.', 'Postanenin gişesi hafta içi 09:00’da açılıyor.') },
  { id: 'f-rp-rota', about: ['gunnar'], text: L('Staff board: postmaster G. Fjell from 07:00, sorting and first collection; counter clerk K. Lund from 08:45.', 'Personel panosu: müdür G. Fjell 07:00’den itibaren, ayırma ve ilk toplama; gişe memuru K. Lund 08:45’ten itibaren.') },
  { id: 'f-rp-round-1115', time: '11:15', about: ['gunnar'], text: L('On Thursdays the postmaster rides the Reperbanen round himself; it reaches number 14 at about 11:15.', 'Perşembeleri Reperbanen dağıtımını müdür kendisi yapıyor; dağıtım 14 numaraya 11:15 sularında ulaşıyor.') },
  { id: 'f-rp-scanner-kept', text: L('Every scan the round’s handheld makes is kept by Posten for ninety days.', 'Dağıtımdaki el terminalinin her okuması Posten’de doksan gün saklanıyor.') },
  { id: 'f-rp-pupil', about: ['gunnar', 'p-halvor'], text: L('Gunnar Fjell was one of Halvor Tangen’s pupils at Bakke school.', 'Gunnar Fjell, Bakke okulunda Halvor Tangen’in öğrencilerinden biriydi.') },

  // ── the chess club
  { id: 'f-rp-never-late', about: ['p-halvor'], text: L('In forty-one years Halvor never used his thinking time: every move from Gdańsk was answered the day it came.', 'Kırk bir yılda Halvor düşünme süresini bir kez bile kullanmadı: Gdańsk’tan gelen her hamleye geldiği gün cevap verdi.') },
  { id: 'f-rp-suspended', about: ['sindre'], text: L('The club suspended Sindre Tangen in September for eight months of unpaid fees.', 'Kulüp eylülde Sindre Tangen’i sekiz aylık ödenmemiş aidat yüzünden üyelikten askıya aldı.') },
  { id: 'f-rp-blitz-thu', about: ['sindre'], text: L('Sindre Tangen is not on the sheet for Thursday’s blitz evening.', 'Perşembe akşamki yıldırım turnuvasının kâğıdında Sindre Tangen’in adı yok.') },

  // ── the postmaster's back room (search warrant)
  { id: 'f-rp-letter-tray', about: ['gunnar', 'p-halvor'], text: L('In the postmaster’s tray of undeliverables: Halvor’s typed letter to Posten’s Group Security, sealed and never postmarked.', 'Müdürün dağıtılamayan postalar tepsisinde: Halvor’un Posten Güvenlik Birimi’ne daktiloyla yazdığı mektup; kapalı, hiç damgalanmamış.') },
  { id: 'f-rp-green-pen', about: ['gunnar', 'p-halvor'], text: L('In the postmaster’s desk drawer: Halvor’s green fountain pen.', 'Müdürün masa çekmecesinde: Halvor’un yeşil dolmakalemi.') },
  { id: 'f-rp-envelopes', about: ['gunnar'], text: L('In a shoebox on the shelf, a notebook of dates, initials and sums since 2020, in the postmaster’s hand; one line reads “M.S. 500”.', 'Raftaki bir ayakkabı kutusunda, müdürün el yazısıyla 2020’den beri tarihler, baş harfler ve tutarlar yazılı bir defter; bir satırda “M.S. 500” yazıyor.') },
  { id: 'f-rp-kettle', text: L('On the back-room shelf, a small kettle with a length of rubber tube pushed onto its spout.', 'Arka odanın rafında, ağzına bir parça lastik hortum geçirilmiş küçük bir su ısıtıcısı.') },

  // ── the lab
  { id: 'f-rp-stomach', text: L('Post-mortem: porridge in the stomach, eaten two to three hours before death, and nothing after it.', 'Otopsi: midede, ölümden iki üç saat önce yenmiş yulaf lapası; ondan sonra hiçbir şey yok.') },
  { id: 'f-rp-grip-hands', text: L('Post-mortem: the arm bruises are a grip, two hands from in front, made minutes before death.', 'Otopsi: koldaki morluklar bir kavrama izi; iki el, karşıdan, ölümden birkaç dakika önce.') },
  { id: 'f-rp-backwards', text: L('Post-mortem: he went over backwards, and the top edge of the rail made the wound.', 'Otopsi: sırtüstü devrilmiş; yarayı korkuluğun üst kenarı açmış.') },
  { id: 'f-rp-fender-trace', text: L('On the top edge of the rail: Halvor’s hair and skin, in one place only; no smear, no slide.', 'Korkuluğun üst kenarında: Halvor’un saçı ve derisi, yalnızca tek bir yerde; ne sürtünme ne kayma izi.') },
  { id: 'f-rp-call-1031', time: '10:31', about: ['p-halvor'], text: L('At 10:31 on Thursday Halvor rang the home-care office: his helper had not come yet.', 'Perşembe 10:31’de Halvor evde bakım bürosunu aradı: yardımcısı henüz gelmemişti.') },
  { id: 'f-rp-call-0sec', time: '20:02', about: ['ingrid'], text: L('At 20:02 Ingrid’s call to her father rang out; nobody answered.', '20:02’de Ingrid’in babasını araması çaldı çaldı, kimse açmadı.') },
  { id: 'f-rp-caddy-prints', about: ['sindre'], text: L('Fresh prints on the caddy lid: Sindre Tangen’s.', 'Çay kutusunun kapağında taze izler: Sindre Tangen’in.') },
  { id: 'f-rp-jerzy-machine', text: L('Every card from Halvor kept in Gdańsk is postmarked by machine at Hallstedt Mail Centre, but one he handed over a counter himself in 2020.', 'Gdańsk’ta saklanan Halvor kartlarının hepsi Hallstedt Posta Merkezi’nde makineyle damgalanmış; yalnızca biri hariç: 2020’de gişeye kendi eliyle verdiği kart.') },
  { id: 'f-rp-jerzy-always', about: ['p-jerzy'], text: L('Jerzy Wolski: in forty-one years every card from Halvor answered the move Jerzy had just sent.', 'Jerzy Wolski: kırk bir yılda Halvor’dan gelen her kart, Jerzy’nin az önce gönderdiği hamleye cevap verdi.') },
  { id: 'f-rp-scan-1109', time: '11:09', text: L('The round’s handheld signed for a parcel at Reperbanen 10 at 11:09.', 'Dağıtımdaki el terminali 11:09’da Reperbanen 10’da imzalı bir paket teslim etti.') },
  { id: 'f-rp-gap', time: '11:34', about: ['gunnar'], text: L('After number 10 at 11:09 the handheld scanned nothing until number 18 at 11:34.', 'El terminali 11:09’daki 10 numaradan sonra, 11:34’teki 18 numaraya kadar hiçbir şey okutmadı.') },
  { id: 'f-rp-box-1141', time: '11:41', about: ['gunnar'], text: L('At 11:41 on Thursday box R-14 was opened with the post office’s key, outside its hours.', 'Perşembe 11:41’de R-14 numaralı kutu, toplama saati dışında postanenin anahtarıyla açıldı.') },

  // ── the night fork: the morning round with the postmaster
  { id: 'f-rp-bodil-nowave', about: ['p-bodil'], text: L('Bodil Sand: on Thursday the postman rode past her gate without a word, the first Thursday in years.', 'Bodil Sand: perşembe günü postacı kapısının önünden tek kelime etmeden geçti; yıllardır ilk kez.') },

  // ── what people said
  { id: 'f-rp-sindre-in', time: '21:40', about: ['sindre'], text: L('Sindre let himself in at the back at 21:40 and took two thousand kroner from the caddy.', 'Sindre 21:40’ta arka kapıdan girdi ve çay kutusundan iki bin kron aldı.') },
  { id: 'f-rp-door-shut', time: '21:45', about: ['sindre'], text: L('At 21:45 the study door was shut with the lamp on behind it; Sindre called through it and nobody answered.', '21:45’te çalışma odasının kapısı kapalıydı, arkasında lamba yanıyordu; Sindre kapının ardından seslendi, cevap gelmedi.') },
  { id: 'f-rp-sindre-row', about: ['sindre', 'p-halvor'], text: L('On Sunday Halvor refused Sindre any more money, and they quarrelled.', 'Pazar günü Halvor, Sindre’ye bir daha para vermeyeceğini söyledi ve tartıştılar.') },
  { id: 'f-rp-sindre-blunder', about: ['sindre'], text: L('Sindre: rook to e1 against the knight loses a rook; his grandfather would never have played it.', 'Sindre: ata karşı kale e1 kaleyi kaybettirir; dedesi bu hamleyi asla oynamazdı.') },
  { id: 'f-rp-pawn', time: '10:50', about: ['sindre'], text: L('Sindre stood at the pawnshop counter on Storgata from 10:50 to 11:31 on Thursday, twenty minutes from Reperbanen.', 'Sindre perşembe 10:50’den 11:31’e kadar Storgata’daki rehinci tezgâhının önündeydi; Reperbanen’e yirmi dakika uzakta.') },
  { id: 'f-rp-sindre-rang', time: '11:00', about: ['sindre', 'ingrid'], text: L('At about eleven on Thursday morning Sindre rang his mother from town, asking for money.', 'Perşembe sabahı on bir sularında Sindre şehirden annesini arayıp para istedi.') },
  { id: 'f-rp-ingrid-krs', about: ['ingrid'], text: L('Ingrid spent Thursday at the hospital in Kristiansand, from half past nine until five, and came home by train.', 'Ingrid perşembe gününü dokuz buçuktan beşe kadar Kristiansand’daki hastanede geçirdi, eve trenle döndü.') },
  { id: 'f-rp-paperknife', about: ['ingrid', 'p-halvor'], text: L('Halvor opened Jerzy’s letters the moment they came, standing in the hall with a paper knife.', 'Halvor, Jerzy’nin mektuplarını geldiği anda, holde ayakta, bir kâğıt bıçağıyla açardı.') },
  { id: 'f-rp-two-fires', about: ['p-halvor'], text: L('Halvor lit his stove twice a day: after breakfast, and again at seven in the evening.', 'Halvor sobasını günde iki kez yakardı: kahvaltıdan sonra ve akşam yedide.') },
  { id: 'f-rp-derya-1045', time: '10:45', about: ['derya'], text: L('Derya reached number 14 at 10:45 on Thursday, after a breakfast shift at the Strand Hotel; not at nine.', 'Derya perşembe günü 14 numaraya dokuzda değil, Strand Otel’deki kahvaltı vardiyasından sonra 10:45’te vardı.') },
  { id: 'f-rp-derya-letter', time: '11:10', about: ['derya', 'p-halvor'], text: L('At 11:10 Halvor gave Derya a typed letter to post; she put it in the corner box at 11:12.', '11:10’da Halvor, Derya’ya postalaması için daktiloyla yazılmış bir mektup verdi; Derya onu 11:12’de köşedeki kutuya attı.') },
  { id: 'f-rp-bike-gate', time: '11:18', about: ['derya'], text: L('As Derya’s bus pulled out at 11:18, the post bike was leaning on number 14’s gate.', 'Derya’nın otobüsü 11:18’de kalkarken posta bisikleti 14 numaranın bahçe kapısına yaslanmış duruyordu.') },
  { id: 'f-rp-bus-1118', time: '11:18', about: ['derya'], text: L('Derya’s ticket: line 3 from Reperbanen at 11:18 on Thursday.', 'Derya’nın bileti: perşembe 11:18, Reperbanen’den 3 numaralı hat.') },
  { id: 'f-rp-letter-oslo', about: ['derya'], text: L('The letter Derya posted was addressed to Posten Norge, Group Security, Oslo.', 'Derya’nın postaladığı mektubun üstünde Posten Norge, Güvenlik Birimi, Oslo yazıyordu.') },
  { id: 'f-rp-solveig', about: ['gunnar'], text: L('Gunnar’s wife Solveig has lived at Solbakken care home since 2020; some days she does not know him.', 'Gunnar’ın karısı Solveig 2020’den beri Solbakken bakımevinde kalıyor; bazı günler onu tanımıyor.') },
  { id: 'f-rp-gunnar-took', about: ['gunnar'], text: L('Gunnar admits he has steamed open birthday cards with money in them since 2020.', 'Gunnar 2020’den beri içinde para olan doğum günü kartlarını buharla açtığını kabul ediyor.') },
];
