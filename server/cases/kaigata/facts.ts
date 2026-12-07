// SERVER-ONLY. The Last Request — every finding (fact). Sources are declared where a fact is found (documents, zones,
// details, claims, lab results, the night fork). `about` only names people the sentence itself names: a trace on the
// scene is never filed under a suspect before the player has made that link. The flask, the honey and the poison are
// filed under nobody but the person the sentence names: whom the poison was meant for is the player's to work out.
import type { FactDef } from '../../engine/types.ts';
import { L } from '../text.ts';

export const facts: FactDef[] = [
  // ── the papers on the desk at the start: the first officer, the duty doctor, the porter's book, the technician
  { id: 'f-lr-found', time: '00:25', about: ['oda', 'p-peder'], text: L('At 00:25 the night technician, Oda Lien, found Peder Solum on the floor of Studio 2.', 'Gece teknisyeni Oda Lien 00:25’te Peder Solum’u 2 numaralı stüdyonun zemininde buldu.') },
  { id: 'f-lr-deadair', time: '00:21', text: L('From 00:21 to 00:25 Radio Hallstedt broadcast silence.', 'Radio Hallstedt 00:21’den 00:25’e kadar sessizlik yayınladı.') },
  { id: 'f-lr-heart-meds', about: ['p-peder'], text: L('Peder Solum took digoxin for his heart.', 'Peder Solum kalbi için digoksin kullanıyordu.') },
  { id: 'f-lr-sick', about: ['p-peder'], text: L('He had been sick into the wastepaper basket, and his pulse had dropped to thirty-two.', 'Çöp sepetine kusmuştu; nabzı otuz ikiye düşmüştü.') },
  { id: 'f-lr-door-locked', time: '22:00', text: L('The front door was locked at 22:00; the quay door is alarmed and was never opened.', 'Ön kapı 22:00’de kilitlendi; rıhtım kapısı alarmlı ve hiç açılmadı.') },
  { id: 'f-lr-called-back', time: '22:08', about: ['p-peder', 'lise'], text: L('At 22:08 the porter called Peder Solum back from the front door to do Night Requests in Lise Aamodt’s place.', '22:08’de kapıcı, Peder Solum’u ön kapıdan geri çağırdı: Gece İstekleri’ne Lise Aamodt’un yerine o çıkacaktı.') },
  { id: 'f-lr-torbjorn-in', time: '22:45', about: ['torbjorn'], text: L('At 22:45 Torbjørn Aamodt signed in at the lodge to collect his wife.', '22:45’te Torbjørn Aamodt karısını almak için kapıcı kulübesinde deftere imza attı.') },
  { id: 'f-lr-out-2258', time: '22:58', about: ['lise', 'torbjorn'], text: L('At 22:58 Lise and Torbjørn Aamodt signed out together.', '22:58’de Lise ve Torbjørn Aamodt birlikte çıkış imzası attı.') },
  { id: 'f-lr-call-0031', time: '00:31', about: ['lise'], text: L('At 00:31 the switchboard took a call from the Aamodts’ number: Lise, whispering, asking what had happened.', '00:31’de santrale Aamodt’ların numarasından bir arama geldi: Lise fısıltıyla ne olduğunu soruyordu.') },
  { id: 'f-lr-voice-2205', time: '22:05', about: ['lise'], text: L('At 22:05 Lise Aamodt tried her voice on the Studio 2 microphone and it gave out completely.', '22:05’te Lise Aamodt 2 numaralı stüdyonun mikrofonunda sesini denedi; sesi tamamen gitti.') },
  { id: 'f-lr-oda-flask', time: '22:15', about: ['lise'], text: L('At 22:15 Lise Aamodt set her tartan flask down by the microphone in Studio 2.', '22:15’te Lise Aamodt ekoseli termosunu 2 numaralı stüdyoda mikrofonun yanına bıraktı.') },
  { id: 'f-lr-oda-saw-kris', time: '23:48', about: ['kristoffer'], text: L('At 23:48, during a long record, Kristoffer Bye went into Studio 2.', '23:48’de, uzun bir plak çalarken Kristoffer Bye 2 numaralı stüdyoya girdi.') },
  {
    // the technician's first statement was written down before anyone questioned her — a second route
    id: 'f-lr-oda-said', about: ['oda'], records: ['s-lr-oda-desk'],
    text: L('Oda Lien says she never left her desk during the show.', 'Oda Lien yayın boyunca masasından hiç kalkmadığını söylüyor.'),
  },

  // ── Studio 2
  { id: 'f-lr-flask-lise', text: L('By the microphone, a red tartan flask with L.A. painted on the lid: a finger of honey tea left, and a thick sediment at the bottom.', 'Mikrofonun yanında, kapağına L.A. yazılmış kırmızı ekoseli bir termos: dibinde bir parmak ballı çay ve kalın bir tortu.') },
  { id: 'f-lr-cup', text: L('His cup holds three dried rings of honey tea, one inside the other.', 'Fincanında iç içe üç kurumuş ballı çay halkası var.') },
  { id: 'f-lr-runout', text: L('The record on the left turntable has played to the end; the needle sits ticking in the run-out groove.', 'Soldaki pikaptaki plak sonuna kadar çalmış; iğne son oluğun içinde tıkırdıyor.') },
  { id: 'f-lr-pillbox', about: ['p-peder'], text: L('Peder’s pill box: Tuesday’s digoxin taken; Wednesday’s, one small yellow tablet, still in its compartment.', 'Peder’in ilaç kutusu: salının digoksini alınmış; çarşambanınki, küçük sarı bir hap, gözünde duruyor.') },
  { id: 'f-lr-leaflet', text: L('The leaflet with his tablets: too much digoxin shows as sickness, a very slow pulse and yellow vision.', 'Haplarının prospektüsü: fazla digoksin bulantı, çok yavaş nabız ve sarı görmeyle kendini belli eder.') },
  { id: 'f-lr-iou', about: ['kristoffer'], text: L('In Peder’s wallet, a slip in his hand: “K.B. — 30 000 — by 1 November.”', 'Peder’in cüzdanında kendi el yazısıyla bir kâğıt: “K.B. — 30 000 — 1 Kasım’a kadar.”') },
  { id: 'f-lr-bolero', time: '23:44', text: L('At 23:44 Peder put on a fifteen-minute record that ran to the midnight news.', '23:44’te Peder gece yarısı haberlerine kadar süren on beş dakikalık bir plak koydu.') },

  // ── the control room
  { id: 'f-lr-lastreq', time: '00:14', text: L('The programme log: the last request announced at 00:14; the next line, in another pen, the emergency tape at 00:25.', 'Yayın akışı: son istek 00:14’te anons edilmiş; bir sonraki satır başka bir kalemle: 00:25, acil durum bandı.') },
  { id: 'f-lr-desk-view', text: L('From the technician’s chair you see the presenter through the glass; from the fire-stair door you see nothing of the studio.', 'Teknisyen koltuğundan cam ardındaki sunucu görünür; yangın merdiveni kapısından stüdyonun hiçbir yeri görünmez.') },
  { id: 'f-lr-talkback', text: L('The talkback key is taped down with a strip of yellow tape marked “O.L. — back in 2”.', 'Konuşma düğmesi, üstüne “O.L. — 2 dk’ya dönerim” yazılmış sarı bir bantla bastırılmış.') },

  // ── the porter's lodge
  { id: 'f-lr-rota-pencil', about: ['lise', 'p-peder'], text: L('On the duty board “Night Requests: L. AAMODT” is crossed out and “P. SOLUM” written in pencil.', 'Nöbet panosunda “Gece İstekleri: L. AAMODT” üstü çizilmiş, kurşunkalemle “P. SOLUM” yazılmış.') },
  { id: 'f-lr-pad-note', about: ['lise', 'torbjorn'], text: L('Lise’s note for her husband on the lodge pad: “Torbjørn — my coat and bag, office 3. Then home. L.”', 'Lise’nin kapıcı kulübesindeki bloknota kocası için yazdığı not: “Torbjørn — paltom ve çantam, 3 numaralı oda. Sonra eve. L.”') },
  { id: 'f-lr-call-2210', time: '22:10', about: ['lise', 'torbjorn'], text: L('At 22:10 Lise rang home from the lodge and whispered: “Torbjørn. Come and get me.”', '22:10’da Lise kapıcı kulübesinden evi aradı ve fısıldadı: “Torbjørn. Gel beni al.”') },
  { id: 'f-lr-tissues', about: ['lise'], text: L('In the lodge’s back room, a cup of cold tea with lemon and a heap of tissues: Lise waited there from 22:20.', 'Kapıcı kulübesinin arka odasında limonlu, soğumuş bir fincan çay ve bir yığın mendil: Lise 22:20’den itibaren orada bekledi.') },

  // ── the newsroom
  { id: 'f-lr-memo', about: ['lise', 'p-peder'], text: L('The November schedule: from 1 November Night Requests goes to Peder Solum, and Lise Aamodt to weekend mornings.', 'Kasım yayın akışı: 1 Kasım’dan itibaren Gece İstekleri Peder Solum’a geçiyor, Lise Aamodt hafta sonu sabahlarına.') },
  { id: 'f-lr-memo-seen', about: ['lise'], text: L('The copy in Lise’s pigeonhole is initialled “seen — L.A. 14/10”.', 'Lise’nin gözündeki kopyanın köşesinde “görüldü — L.A. 14/10” paraf var.') },
  { id: 'f-lr-warning', about: ['oda', 'p-peder'], text: L('Oda Lien was given a final warning on 12 October, after a complaint by Peder Solum.', 'Oda Lien’e 12 Ekim’de, Peder Solum’un şikâyeti üzerine son uyarı verildi.') },
  { id: 'f-lr-stairs-butts', text: L('On the fire-stair landing: two fresh cigarette ends of two different brands, and two paper cups.', 'Yangın merdiveni sahanlığında: iki farklı markadan iki taze izmarit ve iki karton bardak.') },
  { id: 'f-lr-news-log', time: '00:00', about: ['kristoffer'], text: L('Studio 1’s log: midnight news 00:00 to 00:05, read by K. Bye.', '1 numaralı stüdyonun kaydı: gece yarısı haberleri 00:00–00:05, okuyan K. Bye.') },
  { id: 'f-lr-betting', about: ['kristoffer'], text: L('In Kristoffer’s desk drawer, a month of betting slips from the trotting track.', 'Kristoffer’in çekmecesinde koşu pistinden bir aylık bahis kuponu.') },

  // ── Peder's flat
  { id: 'f-lr-yellow-tabs', about: ['p-peder'], text: L('Peder’s own digoxin tablets are small and yellow, 125 micrograms; the count in the bottle is right.', 'Peder’in kendi digoksin hapları küçük ve sarı, 125 mikrogram; şişedeki sayı tutuyor.') },
  { id: 'f-lr-diary', about: ['p-peder', 'lise'], text: L('Peder’s diary, Tuesday: “L. furious about November. Can’t blame her. It wasn’t my idea.”', 'Peder’in ajandası, salı: “L. kasım yüzünden çok öfkeli. Haksız değil. Benim fikrim değildi.”') },
  { id: 'f-lr-photo', about: ['p-peder', 'lise'], text: L('Lise and Peder started at Radio Hallstedt the same week in 2001.', 'Lise ve Peder, Radio Hallstedt’te 2001’de aynı hafta işe başladı.') },

  // ── Bakkevei 7
  { id: 'f-lr-jar-new', text: L('On the Aamodts’ kitchen shelf, a jar of heather honey from Torget Helsekost, a third gone.', 'Aamodt’ların mutfak rafında Torget Helsekost’tan bir kavanoz funda balı; üçte biri bitmiş.') },
  { id: 'f-lr-tag', about: ['torbjorn'], text: L('Tied to the new jar with string, a luggage label: “For the voice. — T.”', 'Yeni kavanoza iple bağlanmış bir bagaj etiketi: “Ses için. — T.”') },
  { id: 'f-lr-old-jar', text: L('In the wheelie bin by the gate, an older jar of honey, still a third full.', 'Bahçe kapısının yanındaki çöp kovasında daha eski bir kavanoz bal; hâlâ üçte biri dolu.') },
  { id: 'f-lr-receipt', time: '13:40', about: ['torbjorn'], text: L('In Torbjørn’s work jacket, a receipt: Torget Helsekost, Tuesday 13:40, heather honey, paid by his card.', 'Torbjørn’un iş ceketinde bir fiş: Torget Helsekost, salı 13:40, funda balı, onun kartıyla ödenmiş.') },
  { id: 'f-lr-radio-tuned', text: L('The kitchen radio is tuned to Radio Hallstedt, with the volume turned up high.', 'Mutfaktaki radyo Radio Hallstedt’e ayarlı, sesi sonuna kadar açık.') },
  { id: 'f-lr-house-hers', about: ['lise'], text: L('The deeds in Lise’s bureau: Bakkevei 7 belongs to Lise alone, inherited from her parents in 2009.', 'Lise’nin çekmeceli masasındaki tapu: Bakkevei 7 yalnızca Lise’nin; 2009’da annesiyle babasından kalmış.') },
  { id: 'f-lr-gerd-bottle', about: ['p-gerd'], text: L('In a box of Gerd Aamodt’s things in the garage, her bottle of blue digoxin tablets, dispensed in July, empty.', 'Garajda Gerd Aamodt’un eşyalarıyla dolu bir kutuda, temmuzda verilmiş mavi digoksin şişesi; boş.') },

  // ── the lab
  { id: 'f-lr-digoxin', text: L('Lab: the honey tea in the flask holds digoxin, enough to kill several people.', 'Laboratuvar: termostaki ballı çayda birkaç kişiyi öldürmeye yetecek kadar digoksin var.') },
  { id: 'f-lr-sediment', text: L('Lab: nearly all of it is in the honey at the bottom, ground in; the tea was poured on top of it.', 'Laboratuvar: neredeyse hepsi dipteki balın içinde, ezilip karıştırılmış; çay onun üstüne dökülmüş.') },
  { id: 'f-lr-blue-dye', text: L('Lab: the ground tablets in the honey carry a blue dye.', 'Laboratuvar: baldaki ezilmiş hapların mavi bir boyası var.') },
  { id: 'f-lr-flask-prints', about: ['lise', 'p-peder'], text: L('Lab: only two people left prints on the flask, Lise Aamodt and Peder Solum.', 'Laboratuvar: termosta yalnızca iki kişinin izi var: Lise Aamodt ve Peder Solum.') },
  { id: 'f-lr-blood', text: L('Post-mortem: digoxin in the blood at many times his daily dose, taken in over the last hour of his life.', 'Otopsi: kanda günlük dozunun kat kat üstünde digoksin; hayatının son bir saatinde alınmış.') },
  { id: 'f-lr-jar-dosed', text: L('Lab: the honey in the jar from the Aamodts’ kitchen is laced with ground blue tablets all the way through.', 'Laboratuvar: Aamodt’ların mutfağından gelen kavanozdaki bal baştan aşağı ezilmiş mavi haplarla karıştırılmış.') },
  { id: 'f-lr-gerd-rx', about: ['p-gerd'], text: L('Hallstedt Apotek: blue 62.5-microgram digoxin, a hundred tablets, dispensed to Gerd Aamodt of Bakkevei 7 on 28 July; never returned.', 'Hallstedt Eczanesi: mavi, 62,5 mikrogramlık digoksin, yüz tablet, 28 Temmuz’da Bakkevei 7’den Gerd Aamodt’a verilmiş; hiç iade edilmemiş.') },
  { id: 'f-lr-hr-enquiry', about: ['torbjorn', 'lise'], text: L('Station personnel note, 16 September: Torbjørn Aamodt rang to ask what the station pays a spouse if Lise dies in service.', 'İstasyonun personel notu, 16 Eylül: Torbjørn Aamodt arayıp Lise görev başında ölürse istasyonun eşine ne ödediğini sormuş.') },
  { id: 'f-lr-benefit', about: ['lise'], text: L('If Lise died in service, the station would pay her husband three years of her salary.', 'Lise görev başında ölürse istasyon kocasına onun üç yıllık maaşını öderdi.') },

  // ── the logging tape (the lab's transcript)
  { id: 'f-lr-tape-lent', time: '23:05', about: ['lise'], text: L('On air at 23:05 Peder said Lise had lent him her famous honey tea.', '23:05’te Peder yayında, Lise’nin meşhur ballı çayını ona ödünç verdiğini söyledi.') },
  { id: 'f-lr-tape-torbjorn', time: '23:05', about: ['torbjorn'], text: L('On air at 23:05: “…and her husband has just tried to steal it back. Not tonight, Torbjørn.”', '23:05’te yayında: “…kocası da az önce onu geri çalmaya kalktı. Bu gece olmaz, Torbjørn.”') },
  { id: 'f-lr-tape-yellow', time: '00:06', text: L('On air at 00:06 Peder said the lights in the studio had all gone yellow.', '00:06’da Peder yayında stüdyodaki bütün ışıkların sarardığını söyledi.') },

  // ── the night fork: dawn on Bakkevei
  { id: 'f-lr-mortar', time: '06:50', about: ['torbjorn'], text: L('At 06:50 on Thursday Torbjørn put a carrier bag on the bin lorry: a mortar and pestle dusted blue, and rubber gloves.', 'Perşembe 06:50’de Torbjørn çöp kamyonuna bir naylon torba verdi: içinde mavi tozlu bir havan ve tokmağı, bir de lastik eldiven.') },

  // ── what people said
  { id: 'f-lr-gave-flask', time: '22:15', about: ['lise', 'p-peder'], text: L('Lise gave Peder her flask at 22:15 because he was saving her show.', 'Lise termosunu 22:15’te Peder’e verdi, çünkü Peder onun programını kurtarıyordu.') },
  { id: 'f-lr-made-1730', time: '17:30', about: ['lise'], text: L('Lise made her flask at home at 17:30: two spoons of honey, lemon, then the boiling water.', 'Lise termosunu 17:30’da evde hazırladı: iki kaşık bal, limon, sonra kaynar su.') },
  { id: 'f-lr-new-jar', about: ['lise', 'torbjorn'], text: L('On Tuesday Torbjørn brought Lise a new jar of honey; he said the old one was finished.', 'Salı günü Torbjørn, Lise’ye yeni bir kavanoz bal getirdi; eskisinin bittiğini söyledi.') },
  { id: 'f-lr-laryngitis', time: '15:40', about: ['lise'], text: L('At 15:40 on Tuesday a throat doctor found laryngitis and told Lise to rest her voice for three days.', 'Salı 15:40’ta bir kulak burun boğaz hekimi Lise’de larenjit buldu ve sesini üç gün dinlendirmesini söyledi.') },
  { id: 'f-lr-whisper', about: ['lise'], text: L('Lise told the doctor she would do her show if she had to whisper.', 'Lise hekime, fısıldayarak da olsa programını yapacağını söyledi.') },
  { id: 'f-lr-lise-honey', about: ['lise'], text: L('Nobody at Bakkevei 7 eats that honey but Lise.', 'Bakkevei 7’de o baldan Lise’den başka kimse yemez.') },
  { id: 'f-lr-divorce', about: ['lise', 'torbjorn'], text: L('In September Lise asked Torbjørn for a divorce.', 'Lise eylülde Torbjørn’dan boşanmak istedi.') },
  { id: 'f-lr-row', time: '21:30', about: ['lise', 'p-peder'], text: L('At 21:30 in the canteen Lise told Peder he would have her show “over my dead body”.', '21:30’da kantinde Lise, Peder’e programını ancak “cesedini çiğneyerek” alabileceğini söyledi.') },
  { id: 'f-lr-hates-honey', about: ['torbjorn'], text: L('Torbjørn Aamodt says he cannot stand honey and never eats it.', 'Torbjørn Aamodt baldan nefret ettiğini ve hiç yemediğini söylüyor.') },
  { id: 'f-lr-gerd-lived', about: ['torbjorn', 'p-gerd'], text: L('Torbjørn’s mother Gerd lived at Bakkevei 7 until she died there in August.', 'Torbjørn’un annesi Gerd, ağustosta ölene kadar Bakkevei 7’de yaşadı.') },
  { id: 'f-lr-oda-stairs', time: '00:09', about: ['oda', 'kristoffer'], text: L('Oda left the desk at 00:09 for the fire stairs, where Kristoffer joined her; she was back at 00:24.', 'Oda 00:09’da masadan kalkıp yangın merdivenine çıktı, Kristoffer de yanına geldi; 00:24’te döndü.') },
  { id: 'f-lr-kris-saw', time: '23:48', about: ['kristoffer', 'p-peder'], text: L('At 23:48 Kristoffer found Peder grey and sweating, sick in the basket; Peder told him to go away.', '23:48’de Kristoffer, Peder’i kül gibi, terler içinde, sepete kusmuş buldu; Peder ona gitmesini söyledi.') },
  { id: 'f-lr-kris-stairs', time: '00:10', about: ['kristoffer', 'oda'], text: L('At 00:10, straight off the news, Kristoffer joined Oda on the fire stairs and stayed until 00:24.', '00:10’da, haberleri okur okumaz Kristoffer yangın merdiveninde Oda’nın yanına çıktı ve 00:24’e kadar kaldı.') },
  { id: 'f-lr-kris-saw-tor', time: '22:52', about: ['kristoffer', 'torbjorn'], text: L('At 22:52 Kristoffer saw Torbjørn Aamodt at the door of Studio 2, asking Peder for the flask.', '22:52’de Kristoffer, Torbjørn Aamodt’u 2 numaralı stüdyonun kapısında, Peder’den termosu isterken gördü.') },
  { id: 'f-lr-debt', about: ['kristoffer', 'p-peder'], text: L('Kristoffer owes Peder thirty thousand kroner, lost at the trotting track.', 'Kristoffer, koşu pistinde kaybettiği otuz bin kronu Peder’e borçlu.') },
];
