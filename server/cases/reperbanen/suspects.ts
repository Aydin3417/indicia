// SERVER-ONLY. Return to Sender — the four people in the interview room (v1 tiers + v2 claim cards).
//   Gunnar: the postmaster at the bottom of the lane, Halvor's old pupil. Kind, slow, everybody's friend. Lies for a
//           structural reason (the death was at a quarter past eleven, and so was he). Tic: knocks whatever paper is in
//           front of him square against the table, like a bundle of letters.
//   Sindre: the grandson, the club's best player, in debt. Lies that he was at the club on Thursday night, because he let
//           himself in and took money from the caddy while his grandfather lay behind the study door. Tic: lines small
//           things up in a row on the table.
//   Ingrid: the daughter, a school secretary. Lies that she spoke to her father at eight, because she was in
//           Kristiansand for her own results, nobody answered, and she did not go round. Tic: folds a tissue smaller.
//   Derya:  the home-care worker. Lies that she came at nine, because she works an undeclared breakfast shift first and
//           would lose the care job. Tic: turns her phone face down on the table.
// Private words (VOICE_GUIDE §6), unique across the game:
//   Gunnar  the round, first collection, signed for / dağıtım, ilk toplama, imzalı
//   Sindre  tempo, blunder, endgame / tempo, gaf, oyun sonu
//   Ingrid  term, timetable, register / dönem, ders programı, yoklama
//   Derya   visit, my list, the log / ziyaret, listem, kayıt
// DE (W34): Gunnar die Runde, erste Leerung, quittieren · Sindre Tempo, Patzer, Endspiel (Morfar stays) ·
//   Ingrid Halbjahr, Stundenplan, Klassenbuch · Derya Besuch, meine Liste, Protokoll.
//   Tics: Gunnar stößt Papier gerade · Sindre legt Dinge in eine Reihe · Ingrid faltet das Taschentuch ·
//   Derya dreht das Handy mit dem Display nach unten.
import type { SuspectDef } from '../../engine/types.ts';
import { L } from '../text.ts';

export const gunnar: SuspectDef = {
  id: 'gunnar',
  name: 'Gunnar Fjell',
  age: 61,
  occupation: L('Postmaster, Reperbanen post office', 'Reperbanen postanesinin müdürü', 'Postmeister, Postamt Reperbanen'),
  relationship: L('Brought Halvor’s post for forty years; his pupil at Bakke school', 'Kırk yıl Halvor’un postasını getirdi; Bakke okulunda öğrencisiydi', 'Brachte Halvor vierzig Jahre lang die Post; sein Schüler an der Bakke-Schule'),
  initials: 'GF',
  portraitTone: '#40403a',
  background: 'Halvor’s pupil in 1977; postman on the Reperbanen round from 1985, postmaster since 1995; rides the Thursday round himself. His wife Solveig has dementia and has been at Solbakken care home since 2020 (22 000 kroner a month). Since then he has steamed open birthday cards that felt like they held a note.',
  personality: 'Warm, patient, liked by the whole lane. Methodical. Ashamed in a way he has filed away like undeliverable post.',
  speakingStyle: 'Slow, kind, in the words of the job. Knocks whatever paper is in front of him square against the table.',
  vulnerabilities: 'Solveig; Halvor; the idea of being the man who opens letters.',
  publicProfile: L('The postmaster at the bottom of the lane. Rides the Reperbanen round himself on Thursdays. Held back Halvor’s card for the police.', 'Sokağın dibindeki postanenin müdürü. Perşembeleri Reperbanen dağıtımını kendisi yapıyor. Halvor’un kartını polis için ayırdı.', 'Der Postmeister unten an der Gasse. Fährt donnerstags die Runde am Reperbanen selbst. Hat Halvors Karte für die Polizei zurückgehalten.'),
  claimedAlibi: L('Put Thursday’s post through the flap at 11:15 and rode on.', 'Perşembe postasını 11:15’te aralıktan atıp yoluna devam etti.', 'Warf die Donnerstagspost um 11:15 Uhr durch den Schlitz und fuhr weiter.'),
  actualWhereabouts: 'At number 14 11:13–11:33: Halvor confronted him at the door; in the study he gripped him by the arms and Halvor fell backwards onto the stove rail (~11:20). Wrote the card with Halvor’s green pen from the notepad; pushed Jerzy’s letter through the flap; scanned no. 18 at 11:34; opened box R-14 at 11:41 and took the letter to Oslo. Friday 07:52 stamped the card at his counter.',
  motive: 'Halvor’s letter to Posten Group Security would have ended six years of stolen birthday money, his job and Solveig’s room.',
  secrets: ['Steams open cards with money', 'Killed Halvor', 'Wrote and stamped the card', 'Took the letter out of the box'],
  knows: ['Everything'],
  doesNotKnow: ['What the move on the card means', 'That Halvor kept a carbon', 'That the handheld’s silence is kept', 'That Jerzy kept every card'],
  baseline: { trust: 65, stress: 25 },
  shutdownStress: 85,
  opening: L(
    'Detective. I held his card back the minute I heard; it’s at the counter for you. Forty years of Halvor’s Thursdays. Ask me anything about the round.',
    'Komiser. Haberi alır almaz kartını ayırdım; gişede sizi bekliyor. Kırk yıllık Halvor perşembeleri. Dağıtımla ilgili ne isterseniz sorun.',
    'Ich habe seine Karte zurückgelegt, sobald ich es gehört habe; sie liegt für Sie am Schalter. Vierzig Jahre lang Halvors Donnerstage. Fragen Sie mich alles über die Runde.',
  ),
  deflections: [
    L('One at a time, Detective. I sort better that way.', 'Teker teker, Komiser. Ben öyle daha iyi ayırırım.', 'Eins nach dem anderen. So sortiere ich besser.'),
    L('Ask me about the round. That I could do asleep.', 'Bana dağıtımı sorun. Onu uykumda yaparım.', 'Fragen Sie mich nach der Runde. Die fahre ich im Schlaf.'),
  ],
  dismissals: [
    L('(He looks at it for a long moment.) I’ve nothing to say to that, Detective.', '(Uzun uzun bakar.) Buna söyleyecek bir sözüm yok, Komiser.', '(Er sieht es lange an.) Dazu habe ich nichts zu sagen.'),
    L('(He knocks a paper square against the table.) That one goes back to sender.', '(Bir kâğıdı masaya vurup hizalar.) Bu göndericisine geri döner.', '(Er stößt ein Blatt auf dem Tisch gerade.) Das geht zurück an den Absender.'),
    L('Nothing in that I’d sign for.', 'Bunda imza atacağım bir şey yok.', 'Dafür würde ich nichts quittieren.'),
    L('(He sets it down square to the table edge.) Ask me something I can answer.', '(Masanın kenarına tam hizalayıp bırakır.) Cevap verebileceğim bir şey sorun.', '(Er legt es genau an die Tischkante.) Fragen Sie mich etwas, das ich beantworten kann.'),
    L('Halvor would have marked that in green: see me.', 'Halvor bunun kenarına yeşille yazardı: yanıma gel.', 'Das hätte Halvor grün angestrichen: nach der Stunde zu mir.'),
    L('Address unknown.', 'Adres bilinmiyor.', 'Empfänger unbekannt.'),
  ],
  resists: [
    L('(The paper stops halfway to the table.) That’s one letter, Detective. A round is forty doors.', '(Kâğıt masaya inmeden durur.) Bu tek bir mektup, Komiser. Bir dağıtım kırk kapıdır.', '(Das Blatt hält auf halbem Weg zum Tisch inne.) Das ist ein Brief. Eine Runde sind vierzig Türen.'),
    L('Bring me the whole bag, not one envelope.', 'Bana tek zarf değil, bütün çuvalı getirin.', 'Bringen Sie mir den ganzen Sack, nicht einen Umschlag.'),
  ],
  pushback: [L('Thirty-one years at that counter and nobody has raised their voice at me. Don’t be the first.', 'Otuz bir yıldır o gişede kimse bana sesini yükseltmedi. İlk siz olmayın.', 'Einunddreißig Jahre an diesem Schalter, und niemand hat mich je angeschrien. Fangen Sie nicht damit an.')],
  shutdownLines: [L('The two o’clock bag goes in ten minutes. Let me see to it.', 'Saat ikinin çuvalı on dakikaya çıkıyor. İzin verin, onu halledeyim.', 'Der Sack für zwei Uhr geht in zehn Minuten raus. Lassen Sie mich das erledigen.')],
  guarded: [],
  topics: [
    {
      id: 't-round', label: L('Thursday’s round', 'Perşembe dağıtımı', 'Die Runde am Donnerstag'),
      keywords: [['round', 'thursday', 'post', 'delivery', 'bike', 'flap', 'eleven', 'dağıtım', 'perşembe', 'posta', 'bisiklet', 'aralık', 'on bir', 'runde', 'zustell', 'donnerstag', 'briefklappe', 'briefschlitz', 'fahrrad', 'elf uhr']],
      description: 'What Gunnar says happened when he reached number 14 on Thursday.',
      tiers: [
        {
          stance: 'lie', emotion: 'calm', statements: ['s-rp-gunnar-slot'],
          line: L(
            'Quarter past eleven, give or take. One letter from Gdańsk through the flap, and on to eighteen. I didn’t knock; Thursdays he hears the flap and comes for it himself.',
            'On biri çeyrek geçe, aşağı yukarı. Gdańsk’tan tek bir mektup, aralıktan içeri; sonra on sekize. Kapıyı çalmadım; perşembeleri aralığın sesini duyar, mektubu kendisi gelip alır.',
            'Viertel nach elf, ungefähr. Ein Brief aus Gdańsk durch den Schlitz, und weiter zur Achtzehn. Geklopft habe ich nicht; donnerstags hört er den Schlitz und holt ihn sich selbst.',
          ),
          facts: ['Says he put the post through the flap at 11:15 and rode on'],
          claims: [
            {
              id: 'c-rp-gunnar-slot', text: L('I put the post through the flap at a quarter past eleven and rode on.', 'Postayı on biri çeyrek geçe aralıktan atıp yoluma devam ettim.', 'Ich habe die Post um Viertel nach elf durch den Schlitz geworfen und bin weitergefahren.'),
              anchor: L('One letter from Gdańsk through the flap, and on to eighteen.', 'Gdańsk’tan tek bir mektup, aralıktan içeri; sonra on sekize.', 'Ein Brief aus Gdańsk durch den Schlitz, und weiter zur Achtzehn.'),
              press: { line: L('(He knocks the edge of his cap square on his knee.) Number ten had a parcel to be signed for. Eighteen has a dog that hates me. That’s the round.', '(Kasketinin kenarını dizine vurup düzeltir.) On numarada imzayla teslim edilecek bir paket vardı. On sekizde benden nefret eden bir köpek var. Dağıtım budur.', '(Er stößt den Schirm seiner Mütze auf dem Knie gerade.) Bei Nummer zehn war ein Paket zu quittieren. Bei der Achtzehn ist ein Hund, der mich hasst. Das ist die Runde.') },
              breaks: [{ by: ['f-rp-gap', 'ev-rp-scanner', 'f-rp-bike-gate', 'd-rp-sender', 'd-rp-thursday'] }],
            },
            {
              id: 'c-rp-gunnar-1115', text: L('Thursday’s round reaches number 14 at about a quarter past eleven.', 'Perşembe dağıtımı 14 numaraya on biri çeyrek geçe gibi varır.', 'Die Runde am Donnerstag ist gegen Viertel nach elf bei Nummer 14.'),
              anchor: L('Quarter past eleven, give or take.', 'On biri çeyrek geçe, aşağı yukarı.', 'Viertel nach elf, ungefähr.'),
              facts: ['f-rp-round-1115'],
            },
          ],
        },
        {
          // his last story, kept for the confrontation: the handheld and the box answer it there
          stance: 'lie', emotion: 'anxious', statements: ['s-rp-gunnar-hall'], stress: 15,
          line: L(
            '(He squares a form against the table, then again.) All right. He called me in. He was upset about Mia’s birthday money; he blamed the post. I said, write to Oslo, Halvor. Five minutes in the hall. He was on his feet when I left.',
            '(Bir formu masaya vurup hizalar, sonra bir daha.) Peki. Beni içeri çağırdı. Mia’nın doğum günü parası yüzünden üzgündü, postayı suçluyordu. Oslo’ya yaz, Halvor, dedim. Holde beş dakika. Çıkarken ayaktaydı.',
            '(Er stößt ein Formular auf dem Tisch gerade, dann noch einmal.) Na gut. Er hat mich hereingerufen. Er war aufgebracht wegen Mias Geburtstagsgeld; er gab der Post die Schuld. Ich sagte: Schreib nach Oslo, Halvor. Fünf Minuten im Flur. Er stand auf seinen Beinen, als ich ging.',
          ),
          facts: ['Now says Halvor called him into the hall for five minutes about Mia’s money; alive when he left'],
          claims: [{
            id: 'c-rp-gunnar-hall', text: L('He called me into the hall for five minutes, and he was standing when I left.', 'Beni beş dakikalığına hole çağırdı; çıkarken ayaktaydı.', 'Er hat mich für fünf Minuten in den Flur gerufen, und als ich ging, stand er.'),
            anchor: L('Five minutes in the hall. He was on his feet when I left.', 'Holde beş dakika. Çıkarken ayaktaydı.', 'Fünf Minuten im Flur. Er stand auf seinen Beinen, als ich ging.'),
            refutedBy: ['f-rp-gap', 'ev-rp-scanner', 'f-rp-box-1141', 'f-rp-letter-tray', 'd-rp-sender', 'd-rp-thursday'],
            caught: L(
              '(He lays the form down without squaring it.) A gap on a handheld. They lose the signal behind the church every week, Detective. Ask anyone at Posten.',
              '(Formu hizalamadan bırakır.) El terminalinde bir boşluk. Kilisenin arkasında her hafta çekmez o aletler, Komiser. Posten’de kime sorsanız söyler.',
              '(Er legt das Formular hin, ohne es gerade zu stoßen.) Eine Lücke auf einem Handscanner. Hinter der Kirche verlieren die jede Woche das Netz. Fragen Sie irgendwen bei Posten.',
            ),
          }],
        },
      ],
    },
    {
      id: 't-card', label: L('The card to Gdańsk', 'Gdańsk’a giden kart', 'Die Karte nach Gdańsk'),
      keywords: [['card', 'gdańsk', 'gdansk', 'jerzy', 'box', 'stamp', 'postmark', 'collection', 'kart', 'kutu', 'damga', 'toplama', 'die karte', 'der karte', 'diese karte', 'postkarte', 'karten', 'danzig', 'briefkasten', 'briefmarke', 'poststempel', 'leerung']],
      description: 'Where Gunnar says Halvor’s card came from.',
      tiers: [
        {
          stance: 'lie', emotion: 'calm', statements: ['s-rp-gunnar-box'],
          line: L(
            'Half past seven Friday, first collection, it was on top in the box. His capitals, his green ink, Gdańsk, same as every week. When the news came up the lane I pulled it out of the bag for you.',
            'Cuma yedi buçuk, ilk toplama; kutuda en üstteydi. Onun büyük harfleri, onun yeşil mürekkebi, Gdańsk, her hafta olduğu gibi. Haber sokağa yayılınca çuvaldan çıkarıp sizin için ayırdım.',
            'Halb acht am Freitag, erste Leerung, sie lag obenauf im Kasten. Seine Großbuchstaben, seine grüne Tinte, Gdańsk, wie jede Woche. Als die Nachricht die Gasse heraufkam, habe ich sie für Sie aus dem Sack gezogen.',
          ),
          facts: ['Says the card came out of box R-14 at 07:30 on Friday'],
          claims: [{
            id: 'c-rp-gunnar-box', text: L('Halvor’s card was in the corner box at the 07:30 collection on Friday.', 'Halvor’un kartı cuma 07:30 toplamasında köşedeki kutudaydı.', 'Halvors Karte lag bei der Leerung um 07:30 am Freitag im Eckbriefkasten.'),
            anchor: L('Half past seven Friday, first collection, it was on top in the box.', 'Cuma yedi buçuk, ilk toplama; kutuda en üstteydi.', 'Halb acht am Freitag, erste Leerung, sie lag obenauf im Kasten.'),
            press: { line: L('He walked down with it every night at nine, after his supper. You could set the church by him.', 'Her akşam dokuzda, yemekten sonra, kartını alıp aşağı inerdi. Kilise saatini ona göre ayarlayabilirdiniz.', 'Jeden Abend um neun, nach dem Essen, ist er damit hinuntergegangen. Nach ihm hätte man die Kirchturmuhr stellen können.') },
            breaks: [{ by: ['d-rp-reply', 'f-rp-nf4', 'ev-rp-jletter', 'f-rp-sindre-blunder', 'f-rp-jerzy-always', 'd-rp-stamp', 'f-rp-pad-plan'] }],
          }],
        },
        {
          // kept for the confrontation: Gdańsk's shoebox answers it there
          stance: 'lie', emotion: 'guarded', statements: ['s-rp-gunnar-always'], stress: 10,
          line: L(
            '(He knocks the card’s envelope square, slowly.) Then somebody else put it in my box. I only stamped it. I stamp Halvor’s Gdańsk cards at my counter myself, always have; he liked HALLSTEDT on them, not the mail centre’s wavy lines.',
            '(Kartın zarfını yavaşça masaya vurup hizalar.) O zaman kutuma başkası atmış. Ben yalnızca damgaladım. Halvor’un Gdańsk kartlarını hep kendi gişemde, kendim damgalarım; üstünde HALLSTEDT yazsın isterdi, posta merkezinin dalgalı çizgileri değil.',
            '(Er stößt den Umschlag der Karte langsam gerade.) Dann hat sie eben jemand anders in meinen Kasten gesteckt. Ich habe sie nur gestempelt. Halvors Karten nach Gdańsk stemple ich selbst an meinem Schalter, schon immer; er wollte HALLSTEDT darauf, nicht die Wellenlinien vom Briefzentrum.',
          ),
          facts: ['Now says someone else posted it; he stamps Halvor’s Gdańsk cards at his counter, always has'],
          claims: [{
            id: 'c-rp-gunnar-always', text: L('I have always stamped Halvor’s Gdańsk cards at my own counter.', 'Halvor’un Gdańsk kartlarını hep kendi gişemde damgalarım.', 'Halvors Karten nach Gdańsk habe ich immer an meinem eigenen Schalter gestempelt.'),
            anchor: L('I stamp Halvor’s Gdańsk cards at my counter myself, always have', 'Halvor’un Gdańsk kartlarını hep kendi gişemde, kendim damgalarım', 'Halvors Karten nach Gdańsk stemple ich selbst an meinem Schalter, schon immer'),
            refutedBy: ['f-rp-jerzy-machine', 'ev-rp-jerzy', 'd-rp-stamp', 'f-rp-green-pen'],
            caught: L(
              '(He turns the envelope over and squares it the other way.) A shoebox in Poland. The mail centre misses one now and then, Detective; I catch them. That’s all that is.',
              '(Zarfı çevirip öbür yönden hizalar.) Polonya’da bir ayakkabı kutusu. Posta merkezi arada bir kaçırır, Komiser; ben yakalarım. O kadar.',
              '(Er dreht den Umschlag um und stößt ihn andersherum gerade.) Ein Schuhkarton in Polen. Das Briefzentrum übersieht mal eine, und ich fange sie ab. Mehr ist das nicht.',
            ),
          }],
        },
      ],
    },
    {
      id: 't-halvor', label: L('Halvor', 'Halvor', 'Halvor'),
      keywords: [['halvor', 'teacher', 'school', 'chess', 'pupil', 'solveig', 'wife', 'öğretmen', 'okul', 'satranç', 'öğrenci', 'karısı', 'lehrer', 'schule', 'schach', 'schüler', 'ehefrau', 'seine frau', 'ihre frau']],
      description: 'Gunnar on his old schoolmaster, and on his wife.',
      tiers: [{
        stance: 'truth', emotion: 'grieving',
        line: L(
          'He taught me sums at Bakke in 1977 and tried to teach me chess. I never got past the knight. Forty years I’ve carried his moves across this town and never once looked to see what they were.',
          '1977’de Bakke’de bana hesap öğretti, satranç da öğretmeye çalıştı. Atı hiç geçemedim. Kırk yıldır hamlelerini bu şehrin bir ucundan öbürüne taşıdım, ne olduklarına bir kez bile bakmadım.',
          'Er hat mir 1977 in Bakke Rechnen beigebracht und versucht, mir Schach beizubringen. Über den Springer bin ich nie hinausgekommen. Vierzig Jahre habe ich seine Züge durch diese Stadt getragen und nicht ein einziges Mal nachgesehen, was sie waren.',
        ),
        facts: ['Was Halvor’s pupil; carried his moves for forty years and never looked at them'],
        claims: [
          {
            id: 'c-rp-gunnar-pupil', text: L('Halvor was my teacher at Bakke school.', 'Halvor, Bakke okulunda öğretmenimdi.', 'Halvor war mein Lehrer an der Bakke-Schule.'),
            anchor: L('He taught me sums at Bakke in 1977', '1977’de Bakke’de bana hesap öğretti', 'Er hat mir 1977 in Bakke Rechnen beigebracht'),
            facts: ['f-rp-pupil'],
          },
          {
            id: 'c-rp-gunnar-wife', text: L('I never learned the game.', 'Oyunu hiç öğrenemedim.', 'Ich habe das Spiel nie gelernt.'),
            anchor: L('I never got past the knight.', 'Atı hiç geçemedim.', 'Über den Springer bin ich nie hinausgekommen.'),
            press: {
              line: L('(The squaring stops.) Solveig used to play him, not me. She’s at Solbakken now, since the spring of 2020. Some days she knows me. Some days I’m the man who brings the post.', '(Hizalama durur.) Onunla Solveig oynardı, ben değil. Solveig şimdi Solbakken’de, 2020 baharından beri. Bazı günler beni tanıyor. Bazı günler postayı getiren adamım.', '(Das Geradestoßen hört auf.) Mit ihm gespielt hat Solveig, nicht ich. Sie ist jetzt in Solbakken, seit dem Frühjahr 2020. An manchen Tagen erkennt sie mich. An anderen bin ich der Mann, der die Post bringt.'),
              facts: ['f-rp-solveig'],
            },
          },
        ],
      }],
    },
    {
      id: 't-money', label: L('Money in the post', 'Postadaki para', 'Geld in der Post'),
      keywords: [['money', 'cards', 'birthday', 'empty', 'steam', 'mia', 'oslo', 'complaint', 'para', 'kart', 'doğum günü', 'boş', 'buhar', 'şikâyet', 'das geld', 'ihr geld', 'sein geld', 'kein geld', 'um geld', 'viel geld', 'geldes', 'geldsorgen', 'karten', 'geburtstag', 'leere', 'leeren', 'dampf', 'beschwerde']],
      description: 'Gunnar on the cards that arrived empty.',
      v2: { chips: ['f-rp-carbon', 'f-rp-envelopes', 'f-rp-letter-tray', 'f-rp-mia-card'] },
      tiers: [
        {
          stance: 'lie', emotion: 'guarded', statements: ['s-rp-gunnar-money'],
          line: L(
            'Cards go light in every sorting office in the country, Detective: the mail centre, the vans, the airport. Not at my counter. Thirty-one years, never a complaint.',
            'Bu ülkenin her ayırma merkezinde kartlar hafifler, Komiser: posta merkezi, kamyonetler, havalimanı. Benim gişemde değil. Otuz bir yıl, tek bir şikâyet gelmedi.',
            'Karten werden in jedem Sortierzentrum im Land leichter: im Briefzentrum, in den Transportern, am Flughafen. Nicht an meinem Schalter. Einunddreißig Jahre, nie eine Beschwerde.',
          ),
          facts: ['Says money goes missing elsewhere in the post, never at his counter'],
          claims: [{
            id: 'c-rp-gunnar-money', text: L('If money goes missing from cards, it goes missing somewhere else.', 'Kartlardan para eksiliyorsa başka bir yerde eksiliyordur.', 'Wenn aus Karten Geld verschwindet, dann woanders.'),
            anchor: L('Not at my counter.', 'Benim gişemde değil.', 'Nicht an meinem Schalter.'),
            press: { line: L('(He knocks a stack of forms square.) A note shows through an envelope against the light. Anybody on the line could see it.', '(Bir deste formu masaya vurup hizalar.) Işığa tutunca zarfın içinden banknot görünür. Arada eli değen herkes görebilir.', '(Er stößt einen Stapel Formulare gerade.) Gegen das Licht sieht man einen Schein durch den Umschlag. Das kann jeder auf dem Weg sehen.') },
            breaks: [{ by: ['f-rp-envelopes', 'f-rp-kettle', 'f-rp-letter-tray', 'd-rp-why', 'f-rp-carbon', 'ev-rp-complaint', 'f-rp-gunnar-took'] }],
          }],
        },
        {
          stance: 'truth', emotion: 'resigned', statements: ['s-rp-gunnar-took'], stress: 20,
          line: L(
            '(He puts the forms down and doesn’t square them.) Twenty-two thousand a month, Solbakken. A room with a window on the fjord; she still knows the fjord. I steamed the ones that felt like a note. Six years. I never kept a letter. I never once threw a letter away.',
            '(Formları bırakır, hizalamaz.) Solbakken ayda yirmi iki bin. Fiyorda bakan pencereli bir oda; fiyordu hâlâ tanıyor. İçinde banknot varmış gibi duranları buharla açtım. Altı yıl. Hiçbir mektubu alıkoymadım. Tek bir mektubu bile çöpe atmadım.',
            '(Er legt die Formulare hin und stößt sie nicht gerade.) Zweiundzwanzigtausend im Monat, Solbakken. Ein Zimmer mit Fenster zum Fjord; den Fjord erkennt sie noch. Ich habe die aufgedampft, in denen sich ein Schein anfühlte. Sechs Jahre. Ich habe nie einen Brief behalten. Ich habe nie einen einzigen Brief weggeworfen.',
          ),
          facts: ['Admits steaming open cards with money since 2020, for Solveig’s room'],
          claims: [{
            id: 'c-rp-gunnar-took', text: L('I have steamed open cards with money in them since 2020.', '2020’den beri içinde para olan kartları buharla açtım.', 'Ich habe seit 2020 Karten mit Geld darin aufgedampft.'),
            anchor: L('I steamed the ones that felt like a note. Six years.', 'İçinde banknot varmış gibi duranları buharla açtım. Altı yıl.', 'Ich habe die aufgedampft, in denen sich ein Schein anfühlte. Sechs Jahre.'),
            facts: ['f-rp-gunnar-took'],
          }],
        },
      ],
    },
  ],
  v2: { patience: 4 },
};

export const sindre: SuspectDef = {
  id: 'sindre',
  name: 'Sindre Tangen',
  age: 27,
  occupation: L('Chess player; between jobs', 'Satranççı; şu sıralar işsiz', 'Schachspieler; zurzeit ohne Arbeit'),
  relationship: L('Halvor’s grandson, Ingrid’s son', 'Halvor’un torunu, Ingrid’in oğlu', 'Halvors Enkel, Ingrids Sohn'),
  initials: 'ST',
  portraitTone: '#3a3f46',
  background: 'Halvor taught him chess at four; the club’s strongest player at fifteen. Online poker and debts since university; Halvor paid twice, then stopped. Suspended by the club for unpaid fees. Has a key to the back door of number 14.',
  personality: 'Quick, proud, bad at being caught; sees every conversation as a position.',
  speakingStyle: 'Fast, chess words, a little contempt to cover the shame. Lines small things up on the table in a row.',
  vulnerabilities: 'The caddy; the last thing he said to his grandfather on Sunday.',
  publicProfile: L('Halvor’s grandson, the strongest player at the Hallstedt club. Has a key to number 14.', 'Halvor’un torunu, Hallstedt kulübünün en güçlü oyuncusu. 14 numaranın anahtarı onda.', 'Halvors Enkel, der stärkste Spieler im Klub von Hallstedt. Hat einen Schlüssel zu Nummer 14.'),
  claimedAlibi: L('At the chess club on Thursday evening; in bed on Thursday morning.', 'Perşembe akşamı satranç kulübünde; perşembe sabahı yatakta.', 'Am Donnerstagabend im Schachklub; am Donnerstagvormittag im Bett.'),
  actualWhereabouts: 'Thursday 10:50–11:31 at Hallstedt Pant on Storgata pawning his laptop (rang Ingrid ~11:00 for money first). Evening: let himself in at the back of number 14 at 21:40, took 2 000 kroner from the caddy, called “Morfar?” through the shut study door, no answer; left 21:50 past the post box to the bus.',
  motive: 'Money, and a quarrel on Sunday, as anyone would read it. Not one he acted on.',
  secrets: ['Took money from the caddy on Thursday night', 'Called through the study door and did not open it', 'Pawned his laptop on Thursday morning'],
  knows: ['The study door was shut with the lamp on at 21:45', 'Rook to e1 against the knight loses a rook'],
  doesNotKnow: ['That his grandfather was already dead behind the door'],
  baseline: { trust: 35, stress: 45 },
  shutdownStress: 80,
  opening: L(
    'Detective. Mum says you want me. I was the one he taught, you know; I was beating him at twelve. Go on.',
    'Komiser. Annem beni görmek istediğinizi söyledi. Bana o öğretti, biliyorsunuz; on iki yaşımda onu yeniyordum. Buyurun.',
    'Mama sagt, Sie wollen mich sprechen. Mir hat er es beigebracht, wissen Sie; mit zwölf habe ich ihn geschlagen. Bitte.',
  ),
  deflections: [
    L('That’s not a question, that’s a waiting move.', 'Bu soru değil, bekleme hamlesi.', 'Das ist keine Frage, das ist ein Wartezug.'),
    L('Ask me about the game. I can actually help with that.', 'Bana oyunu sorun. Onda gerçekten yardımım dokunur.', 'Fragen Sie mich nach der Partie. Da kann ich wirklich helfen.'),
  ],
  dismissals: [
    L('Blunder, Detective. You’ve dropped a piece.', 'Gaf, Komiser. Taş verdiniz.', 'Patzer. Sie haben eine Figur eingestellt.'),
    L('(He sets three sugar packets in a row.) That doesn’t threaten anything.', '(Üç şeker paketini yan yana dizer.) Bu hiçbir şeyi tehdit etmiyor.', '(Er legt drei Zuckertütchen in eine Reihe.) Das droht gar nichts.'),
    L('You’re spending tempo on nothing.', 'Boşa tempo harcıyorsunuz.', 'Sie verschenken Tempo für nichts.'),
    L('That’s an opening trap. Nobody over eight falls for it.', 'Bu bir açılış tuzağı. Sekiz yaşından büyük kimse düşmez.', 'Das ist eine Eröffnungsfalle. Darauf fällt niemand über acht herein.'),
    L('Wrong board.', 'Yanlış tahta.', 'Falsches Brett.'),
    L('Morfar would have resigned for you there.', 'Dedem orada sizin yerinize terk ederdi.', 'Morfar hätte da für Sie aufgegeben.'),
  ],
  resists: [
    L('(He moves one packet out of the row and back.) One move. Show me the line.', '(Sıradan bir paketi çekip geri koyar.) Tek hamle. Bana devamını gösterin.', '(Er zieht ein Tütchen aus der Reihe und schiebt es zurück.) Ein Zug. Zeigen Sie mir die Variante.'),
    L('That’s a threat, not a mate. Keep going.', 'Bu tehdit, mat değil. Devam edin.', 'Das ist eine Drohung, kein Matt. Weiter.'),
  ],
  pushback: [L('Shouting is what people do when they’ve lost the endgame.', 'Bağırmak, oyun sonunu kaybedenlerin işidir.', 'Schreien tut man, wenn man das Endspiel verloren hat.')],
  shutdownLines: [L('I need a cigarette. Adjourned.', 'Bir sigara içmem lazım. Oyun ertelendi.', 'Ich brauche eine Zigarette. Hängepartie.')],
  guarded: [],
  topics: [
    {
      id: 't-night', label: L('His Thursday night', 'Perşembe gecesi', 'Sein Donnerstagabend'),
      keywords: [['night', 'thursday', 'evening', 'club', 'house', 'key', 'back door', 'gece', 'perşembe', 'akşam', 'kulüp', 'ev', 'anahtar', 'arka kapı', 'nacht', 'donnerstag', 'abend', 'klub', 'verein', 'haus', 'schlüssel', 'hintertür']],
      description: 'Where Sindre says he was on Thursday evening.',
      tiers: [
        {
          stance: 'lie', emotion: 'guarded', statements: ['s-rp-sindre-club'],
          line: L(
            'I haven’t been near that house since Sunday. Thursday is blitz night at the club; I was there till eleven, five-minute games. Ask anyone.',
            'Pazardan beri o eve yaklaşmadım bile. Perşembe kulüpte yıldırım gecesi; on bire kadar oradaydım, beş dakikalık oyunlar. Kime isterseniz sorun.',
            'Ich war seit Sonntag nicht in der Nähe von dem Haus. Donnerstag ist Blitzabend im Klub; ich war bis elf da, Fünf-Minuten-Partien. Fragen Sie, wen Sie wollen.',
          ),
          facts: ['Says he was at the club blitz until eleven and never went to the house'],
          claims: [{
            id: 'c-rp-sindre-club', text: L('I was at the chess club on Thursday evening, not at the house.', 'Perşembe akşamı evde değil, satranç kulübündeydim.', 'Ich war am Donnerstagabend im Schachklub, nicht im Haus.'),
            anchor: L('I was there till eleven, five-minute games.', 'on bire kadar oradaydım, beş dakikalık oyunlar.', 'ich war bis elf da, Fünf-Minuten-Partien.'),
            press: { line: L('(He lines up three coins.) I won most of them. That’s what I do on Thursdays.', '(Üç bozuk parayı yan yana dizer.) Çoğunu kazandım. Perşembeleri ben bunu yaparım.', '(Er legt drei Münzen in eine Reihe.) Die meisten habe ich gewonnen. Das mache ich donnerstags.') },
            breaks: [{ by: ['f-rp-bodil-2140', 'ev-rp-bodil', 'f-rp-caddy-prints', 'f-rp-blitz-thu', 'd-rp-visitor'] }],
          }],
        },
        {
          stance: 'truth', emotion: 'distressed', statements: ['s-rp-sindre-in'], stress: 20,
          line: L(
            '(The coins stop.) Twenty to ten. Back door, my key. I took two thousand from the caddy; I’ve done it before. The study door was shut, lamp on under it. I said, “Morfar?” through the door. Nothing. I thought he was still angry about Sunday, so I left.',
            '(Paralar durur.) Ona yirmi kala. Arka kapı, kendi anahtarım. Çay kutusundan iki bin aldım; daha önce de yaptım. Çalışma odasının kapısı kapalıydı, altından lamba ışığı geliyordu. Kapının arkasından “Dede?” dedim. Ses yok. Pazar yüzünden hâlâ kızgın sandım, çıkıp gittim.',
            '(Die Münzen halten still.) Zwanzig vor zehn. Hintertür, mein Schlüssel. Ich habe zweitausend aus der Teedose genommen; das habe ich schon öfter gemacht. Die Tür zum Arbeitszimmer war zu, darunter Licht. Ich habe durch die Tür „Morfar?“ gesagt. Nichts. Ich dachte, er ist noch sauer wegen Sonntag, also bin ich gegangen.',
          ),
          facts: ['Let himself in at 21:40, took 2 000 from the caddy, called through the shut study door, no answer'],
          claims: [
            {
              id: 'c-rp-sindre-in', text: L('I let myself in at twenty to ten and took two thousand from the caddy.', 'Ona yirmi kala arka kapıdan girdim ve çay kutusundan iki bin aldım.', 'Ich habe um zwanzig vor zehn aufgeschlossen und zweitausend aus der Teedose genommen.'),
              anchor: L('I took two thousand from the caddy', 'Çay kutusundan iki bin aldım', 'Ich habe zweitausend aus der Teedose genommen'),
              facts: ['f-rp-sindre-in'],
            },
            {
              id: 'c-rp-sindre-door', text: L('The study door was shut, and he didn’t answer.', 'Çalışma odasının kapısı kapalıydı ve cevap vermedi.', 'Die Tür zum Arbeitszimmer war zu, und er hat nicht geantwortet.'),
              anchor: L('I said, “Morfar?” through the door. Nothing.', 'Kapının arkasından “Dede?” dedim. Ses yok.', 'Ich habe durch die Tür „Morfar?“ gesagt. Nichts.'),
              press: {
                line: L('(He doesn’t look up.) A quarter to ten. I had my hand on the handle. Then I thought of his face and I didn’t open it. I walked down past the post box to the bus.', '(Başını kaldırmaz.) Ona çeyrek vardı. Elim kapı kolundaydı. Sonra yüzü aklıma geldi, açmadım. Posta kutusunun önünden aşağı, otobüse yürüdüm.', '(Er sieht nicht auf.) Viertel vor zehn. Ich hatte die Hand schon auf der Klinke. Dann dachte ich an sein Gesicht und habe nicht aufgemacht. Ich bin am Briefkasten vorbei hinunter zum Bus.'),
                facts: ['f-rp-door-shut'],
              },
            },
          ],
        },
      ],
    },
    {
      id: 't-morning', label: L('Thursday morning', 'Perşembe sabahı', 'Donnerstagvormittag'),
      keywords: [['morning', 'thursday', 'bed', 'eleven', 'pawn', 'laptop', 'sabah', 'perşembe', 'yatak', 'on bir', 'rehin', 'morgen', 'donnerstag', 'im bett', 'ins bett', 'elf uhr', 'pfandhaus', 'pfandleih', 'pfandschein', 'verpfändet']],
      description: 'Where Sindre was on Thursday morning.',
      tiers: [
        {
          stance: 'lie', emotion: 'irritated', statements: ['s-rp-sindre-bed'],
          line: L('In bed till noon. I play online till four; mornings don’t exist for me.', 'Öğlene kadar yataktaydım. Gece dörde kadar internette oynarım; sabah diye bir şey yok benim için.', 'Bis Mittag im Bett. Ich spiele online bis vier; Vormittage gibt es für mich nicht.'),
          facts: ['Says he was in bed until noon on Thursday'],
          claims: [{
            id: 'c-rp-sindre-bed', text: L('I was in bed until noon on Thursday.', 'Perşembe öğlene kadar yataktaydım.', 'Ich lag am Donnerstag bis Mittag im Bett.'),
            anchor: L('In bed till noon.', 'Öğlene kadar yataktaydım.', 'Bis Mittag im Bett.'),
            press: { line: L('Alone, before you ask. That’s the whole line.', 'Yalnız, sormadan söyleyeyim. Varyantın tamamı bu.', 'Allein, bevor Sie fragen. Das ist die ganze Variante.') },
            breaks: [{ by: ['f-rp-sindre-rang'] }],
          }],
        },
        {
          stance: 'truth', emotion: 'resigned', statements: ['s-rp-sindre-pawn'], revealsEvidence: ['ev-rp-pawn'], stress: 10,
          line: L(
            '(He lines up the coins again, slower.) Mum told you I rang. I was on Storgata, at the pawnshop, with my laptop under my arm. Ten to eleven till half past. The man wrote the camera times on the ticket because I asked him to. Here.',
            '(Paraları yine dizer, bu sefer yavaş.) Annem aradığımı söylemiş. Storgata’daydım, rehincide, koltuğumun altında dizüstüyle. On bire on kala ile on bir buçuk arası. Adam kamera saatlerini fişin arkasına yazdı, ben istedim diye. Buyurun.',
            '(Er legt die Münzen wieder in eine Reihe, langsamer.) Mama hat Ihnen erzählt, dass ich angerufen habe. Ich war in der Storgata, im Pfandhaus, den Laptop unterm Arm. Zehn vor elf bis halb zwölf. Der Mann hat die Kamerazeiten auf den Schein geschrieben, weil ich ihn darum gebeten habe. Hier.',
          ),
          facts: ['Was at the pawnshop on Storgata 10:50–11:31 on Thursday; hands over the ticket'],
          claims: [{
            id: 'c-rp-sindre-pawn', text: L('I was at the pawnshop on Storgata from ten to eleven until half past.', 'On bire on kala ile on bir buçuk arası Storgata’da rehincideydim.', 'Ich war von zehn vor elf bis halb zwölf im Pfandhaus in der Storgata.'),
            anchor: L('Ten to eleven till half past.', 'On bire on kala ile on bir buçuk arası.', 'Zehn vor elf bis halb zwölf.'),
            facts: ['f-rp-pawn'],
          }],
        },
      ],
    },
    {
      id: 't-morfar', label: L('His grandfather', 'Dedesi', 'Sein Großvater'),
      keywords: [['grandfather', 'morfar', 'halvor', 'sunday', 'quarrel', 'money', 'dede', 'pazar', 'kavga', 'tartış', 'para', 'großvater', 'mein opa', 'ihr opa', 'dein opa', 'sonntag', 'streit', 'gestritten', 'das geld', 'ihr geld', 'sein geld', 'kein geld', 'um geld', 'viel geld', 'geldes', 'geldsorgen']],
      description: 'Sindre on Halvor, and on Sunday.',
      tiers: [{
        stance: 'truth', emotion: 'grieving',
        line: L(
          'Sunday he said no. Not shouting; he never shouted. He said, “You play like you live, Sindre: fast and for nothing.” I told him he played like a dead man, one move a week. That was the last thing.',
          'Pazar günü hayır dedi. Bağırmadan; hiç bağırmazdı. “Yaşadığın gibi oynuyorsun, Sindre: hızlı ve boşuna,” dedi. Ben de ona ölü bir adam gibi oynadığını söyledim, haftada bir hamle. Son konuşmamız buydu.',
          'Am Sonntag hat er Nein gesagt. Ohne Geschrei; er hat nie geschrien. Er sagte: „Du spielst, wie du lebst, Sindre: schnell und für nichts.“ Ich habe ihm gesagt, er spielt wie ein Toter, ein Zug die Woche. Das war das Letzte.',
        ),
        facts: ['Halvor refused him money on Sunday; they quarrelled'],
        claims: [
          {
            id: 'c-rp-sindre-row', text: L('On Sunday he refused me money and we quarrelled.', 'Pazar günü bana para vermedi ve tartıştık.', 'Am Sonntag hat er mir kein Geld mehr gegeben, und wir haben gestritten.'),
            anchor: L('Sunday he said no.', 'Pazar günü hayır dedi.', 'Am Sonntag hat er Nein gesagt.'),
            facts: ['f-rp-sindre-row'],
          },
          {
            id: 'c-rp-sindre-week', text: L('He played one move a week, and never late.', 'Haftada bir hamle oynardı, hiç geç kalmadan.', 'Er spielte einen Zug pro Woche, und nie zu spät.'),
            anchor: L('one move a week', 'haftada bir hamle', 'ein Zug die Woche'),
            press: {
              line: L('Forty-one years and he never once used his clock. Jerzy’s letter came at a quarter past eleven, the answer went that night. He said thinking time was for people who hadn’t done their homework.', 'Kırk bir yılda saatini bir kez bile kullanmadı. Jerzy’nin mektubu on biri çeyrek geçe gelir, cevap o gece giderdi. Düşünme süresi ödevini yapmayanlar içindir, derdi.', 'Einundvierzig Jahre, und er hat nicht ein einziges Mal seine Bedenkzeit genommen. Jerzys Brief kam um Viertel nach elf, die Antwort ging am selben Abend raus. Er sagte, Bedenkzeit ist für Leute, die ihre Hausaufgaben nicht gemacht haben.'),
              facts: ['f-rp-never-late'],
            },
          },
        ],
      }],
    },
    {
      id: 't-card', label: L('The move on the card', 'Karttaki hamle', 'Der Zug auf der Karte'),
      keywords: [['card', 'move', 'rook', 'knight', 'blunder', 'e1', 'f4', 'kart', 'hamle', 'kale', 'at', 'gaf', 'die karte', 'der karte', 'diese karte', 'postkarte', 'karten', 'zug', 'turm', 'springer', 'patzer', 'fehler']],
      description: 'Sindre reads the move on the card against the position.',
      v2: { chips: ['ev-rp-card', 'f-rp-card-re1'] },
      tiers: [{
        stance: 'truth', emotion: 'anxious',
        line: L(
          '(He reads it twice and sets it down square in front of him.) Re1? Against the knight on f4? That’s not a move, that’s a resignation: knight takes on e2, check, and the rook’s gone. Morfar wouldn’t play that blindfold, drunk, at ninety.',
          '(İki kez okur, kartı önüne düzgünce koyar.) Ke1 mi? f4’teki ata karşı mı? Bu hamle değil, düpedüz terk: at e2’yi alır, şah, kale gider. Dedem bunu gözü bağlı, sarhoş, doksan yaşında oynamazdı.',
          '(Er liest sie zweimal und legt sie genau vor sich hin.) Te1? Gegen den Springer auf f4? Das ist kein Zug, das ist eine Aufgabe: Springer schlägt e2, Schach, und der Turm ist weg. Morfar hätte das nicht gespielt, nicht blind, nicht betrunken, nicht mit neunzig.',
        ),
        facts: ['Reads the card: rook to e1 against the knight loses a rook; his grandfather would never play it'],
        claims: [{
          id: 'c-rp-sindre-blunder', text: L('Rook to e1 against the knight loses a rook; my grandfather would never have played it.', 'Ata karşı kale e1 kaleyi kaybettirir; dedem bunu asla oynamazdı.', 'Turm e1 gegen den Springer verliert einen Turm; mein Großvater hätte das nie gespielt.'),
          anchor: L('That’s not a move, that’s a resignation', 'Bu hamle değil, düpedüz terk', 'Das ist kein Zug, das ist eine Aufgabe'),
          facts: ['f-rp-sindre-blunder'],
        }],
      }],
    },
  ],
  v2: { patience: 3 },
};

export const ingrid: SuspectDef = {
  id: 'ingrid',
  name: 'Ingrid Tangen',
  age: 52,
  occupation: L('School secretary, Bakke school', 'Okul sekreteri, Bakke okulu', 'Schulsekretärin, Bakke-Schule'),
  relationship: L('Halvor’s daughter; found him on Friday morning', 'Halvor’un kızı; onu cuma sabahı buldu', 'Halvors Tochter; fand ihn am Freitagmorgen'),
  initials: 'IT',
  portraitTone: '#46423e',
  background: 'Only child; rings her father every evening at eight and looks in most days. On Thursday she was at Sørlandet hospital in Kristiansand for her own scan results (she has told no one). Rang at 20:02 from the train; no answer; did not go round when she got home at 23:00. Sindre’s mother.',
  personality: 'Organised, tired, kind to everyone but herself.',
  speakingStyle: 'Neat school-office sentences that fray at the ends. Folds a tissue smaller and smaller.',
  vulnerabilities: 'That she did not go round; her results; Sindre.',
  publicProfile: L('Halvor’s daughter, a school secretary. Found him on Friday at ten past eight.', 'Halvor’un kızı, okul sekreteri. Onu cuma sabahı sekizi on geçe buldu.', 'Halvors Tochter, Schulsekretärin. Fand ihn am Freitag um zehn nach acht.'),
  claimedAlibi: L('Rang her father at eight on Thursday evening; he was well.', 'Perşembe akşamı sekizde babasını aradı; iyiydi.', 'Rief ihren Vater am Donnerstagabend um acht an; es ging ihm gut.'),
  actualWhereabouts: 'Thursday 06:10 train to Kristiansand; Sørlandet hospital 09:30–16:15; train 17:12; rang her father from the train at 20:02, rang out; home 23:00, did not go round.',
  motive: 'An inheritance, if anyone looked for one. Not one she acted on.',
  secrets: ['Never spoke to her father on Thursday', 'Was at the hospital for her own results'],
  knows: ['Halvor opened Jerzy’s letters the moment they came', 'He lit the stove twice a day', 'Sindre rang her for money at eleven on Thursday'],
  doesNotKnow: ['Anything about the post office'],
  baseline: { trust: 55, stress: 45 },
  shutdownStress: 85,
  opening: L(
    'Detective. I’ve rung the undertaker and the school and Jerzy’s club in Gdańsk. I don’t know what else you do. Ask me.',
    'Komiser. Cenaze firmasını, okulu, Jerzy’nin Gdańsk’taki kulübünü aradım. Başka ne yapılır bilmiyorum. Sorun.',
    'Ich habe den Bestatter angerufen, die Schule und Jerzys Klub in Gdańsk. Ich weiß nicht, was man sonst noch tut. Fragen Sie.',
  ),
  deflections: [
    L('Sorry. Could you say that again, slowly?', 'Kusura bakmayın. Bir daha söyler misiniz, yavaşça?', 'Entschuldigung. Könnten Sie das noch einmal sagen, langsam?'),
    L('Ask me about Dad. I can do Dad.', 'Bana babamı sorun. Babamı anlatabilirim.', 'Fragen Sie mich nach Papa. Papa kann ich.'),
  ],
  dismissals: [
    L('That’s not on the timetable, Detective.', 'Bu ders programında yok, Komiser.', 'Das steht nicht im Stundenplan.'),
    L('(She folds the tissue once more.) I don’t know what that is.', '(Mendili bir kez daha katlar.) Bunun ne olduğunu bilmiyorum.', '(Sie faltet das Taschentuch noch einmal.) Ich weiß nicht, was das ist.'),
    L('I file things all day. That isn’t one of mine.', 'Bütün gün dosyalarım. Bu benim dosyalarımdan değil.', 'Ich lege den ganzen Tag Sachen ab. Das ist keine von meinen.'),
    L('Next term, perhaps.', 'Belki gelecek dönem.', 'Nächstes Halbjahr vielleicht.'),
    L('Dad would have known. I don’t.', 'Babam bilirdi. Ben bilmiyorum.', 'Papa hätte es gewusst. Ich nicht.'),
    L('Not in my register.', 'Benim yoklamamda yok.', 'Steht nicht in meinem Klassenbuch.'),
  ],
  resists: [
    L('(The tissue stops, half folded.) That’s one absence, Detective. It isn’t a pattern yet.', '(Mendil yarı katlı durur.) Bu tek bir devamsızlık, Komiser. Henüz bir düzen değil.', '(Das Taschentuch hält still, halb gefaltet.) Das ist ein Fehltag. Ein Muster ist das noch nicht.'),
    L('Show me the whole week, not one day.', 'Bana tek günü değil, bütün haftayı gösterin.', 'Zeigen Sie mir die ganze Woche, nicht einen Tag.'),
  ],
  pushback: [L('I spend all day with fourteen-year-olds. Raising your voice doesn’t work on them either.', 'Bütün günüm on dört yaşındakilerle geçiyor. Ses yükseltmek onlarda da işe yaramaz.', 'Ich verbringe den ganzen Tag mit Vierzehnjährigen. Bei denen hilft Lautwerden auch nicht.')],
  shutdownLines: [L('I need a minute. Just a minute.', 'Bir dakikaya ihtiyacım var. Sadece bir dakika.', 'Ich brauche eine Minute. Nur eine Minute.')],
  guarded: [],
  topics: [
    {
      id: 't-call', label: L('The call at eight', 'Saat sekizdeki telefon', 'Der Anruf um acht'),
      keywords: [['call', 'phone', 'eight', 'evening', 'thursday', 'rang', 'telefon', 'arama', 'sekiz', 'akşam', 'perşembe', 'aradı', 'anruf', 'angerufen', 'telefoniert', 'das telefon', 'am telefon', 'acht uhr', 'abend', 'donnerstag']],
      description: 'What Ingrid says about her call to her father on Thursday evening.',
      tiers: [
        {
          stance: 'lie', emotion: 'guarded', statements: ['s-rp-ingrid-call'],
          line: L(
            'Eight o’clock, like every evening. He sounded tired. He said Jerzy’s letter had come and he’d post his answer on his walk. That was all. I said goodnight.',
            'Saat sekizde, her akşam olduğu gibi. Yorgun geliyordu sesi. Jerzy’nin mektubunun geldiğini, cevabını yürüyüşünde atacağını söyledi. O kadar. İyi geceler dedim.',
            'Um acht, wie jeden Abend. Er klang müde. Er sagte, Jerzys Brief sei gekommen und er bringe seine Antwort bei seinem Spaziergang zum Kasten. Das war alles. Ich habe gute Nacht gesagt.',
          ),
          facts: ['Says she spoke to her father at eight on Thursday; he was tired, he would post his card'],
          claims: [{
            id: 'c-rp-ingrid-call', text: L('I spoke to him at eight on Thursday evening, and he was well.', 'Perşembe akşamı sekizde onunla konuştum; iyiydi.', 'Ich habe am Donnerstagabend um acht mit ihm gesprochen, und es ging ihm gut.'),
            anchor: L('Eight o’clock, like every evening. He sounded tired.', 'Saat sekizde, her akşam olduğu gibi. Yorgun geliyordu sesi.', 'Um acht, wie jeden Abend. Er klang müde.'),
            press: { line: L('(She folds the tissue in half.) Two minutes. He never stayed on long; it was the price of the call, in his head, from 1980.', '(Mendili ikiye katlar.) İki dakika. Hiç uzun konuşmazdı; aklında hâlâ 1980’in telefon tarifesi vardı.', '(Sie faltet das Taschentuch einmal.) Zwei Minuten. Er hat nie lange telefoniert; in seinem Kopf galt noch der Gebührentarif von 1980.') },
            breaks: [{ by: ['f-rp-missed-2002', 'f-rp-call-0sec', 'ev-rp-phonelog', 'd-rp-call'] }],
          }],
        },
        {
          stance: 'truth', emotion: 'grieving', statements: ['s-rp-ingrid-krs'], revealsEvidence: ['ev-rp-appt'], stress: 20,
          line: L(
            '(The tissue is very small now.) He didn’t answer. I was on the train from Kristiansand; I’d been at the hospital all day, for my own results. I thought, he’s asleep. I got home at eleven and I didn’t go round. Nobody knows about the hospital. Not even Sindre.',
            '(Mendil artık çok küçük.) Açmadı. Kristiansand’dan dönen trendeydim; bütün gün hastanedeydim, kendi sonuçlarım için. Uyumuştur, dedim. On birde eve geldim ve uğramadım. Hastaneyi kimse bilmiyor. Sindre bile.',
            '(Das Taschentuch ist jetzt sehr klein.) Er hat nicht abgenommen. Ich saß im Zug aus Kristiansand; ich war den ganzen Tag im Krankenhaus gewesen, wegen meiner eigenen Befunde. Ich dachte, er schläft. Um elf war ich zu Hause, und ich bin nicht hinübergegangen. Vom Krankenhaus weiß niemand. Nicht einmal Sindre.',
          ),
          facts: ['Was at the hospital in Kristiansand all Thursday; rang from the train, no answer; did not go round'],
          claims: [{
            id: 'c-rp-ingrid-krs', text: L('I was at the hospital in Kristiansand all day, and nobody answered when I rang.', 'Bütün gün Kristiansand’da hastanedeydim; aradığımda kimse açmadı.', 'Ich war den ganzen Tag im Krankenhaus in Kristiansand, und als ich anrief, nahm niemand ab.'),
            anchor: L('I’d been at the hospital all day, for my own results.', 'bütün gün hastanedeydim, kendi sonuçlarım için.', 'ich war den ganzen Tag im Krankenhaus gewesen, wegen meiner eigenen Befunde.'),
            facts: ['f-rp-ingrid-krs'],
          }],
        },
      ],
    },
    {
      id: 't-father', label: L('Her father', 'Babası', 'Ihr Vater'),
      keywords: [['father', 'dad', 'halvor', 'habits', 'jerzy', 'letters', 'stove', 'baba', 'alışkanlık', 'mektup', 'soba', 'vater', 'gewohnheit', 'die briefe', 'seine briefe', 'ofen']],
      description: 'Ingrid on her father’s habits.',
      tiers: [{
        stance: 'truth', emotion: 'grieving',
        line: L(
          'Thursdays were Jerzy. He’d be in the hall with the paper knife before the flap had shut; he opened them standing up, like a boy. Forty-one years. Mum used to say Jerzy was the other woman.',
          'Perşembeler Jerzy günüydü. Mektup aralığı kapanmadan holde, elinde kâğıt bıçağıyla beklerdi; zarfları ayakta, çocuk gibi açardı. Kırk bir yıl. Annem, Jerzy öbür kadın, derdi.',
          'Donnerstags war Jerzy. Er stand mit dem Brieföffner im Flur, bevor der Schlitz wieder zu war; er hat sie im Stehen aufgemacht, wie ein Junge. Einundvierzig Jahre. Mama hat immer gesagt, Jerzy sei die andere Frau.',
        ),
        facts: ['Halvor opened Jerzy’s letters in the hall the moment they came, with a paper knife'],
        claims: [
          {
            id: 'c-rp-ingrid-knife', text: L('He opened Jerzy’s letters the moment they came, in the hall, with a paper knife.', 'Jerzy’nin mektuplarını geldiği anda, holde, kâğıt bıçağıyla açardı.', 'Er öffnete Jerzys Briefe, sobald sie kamen, im Flur, mit einem Brieföffner.'),
            anchor: L('He’d be in the hall with the paper knife before the flap had shut', 'Mektup aralığı kapanmadan holde, elinde kâğıt bıçağıyla beklerdi', 'Er stand mit dem Brieföffner im Flur, bevor der Schlitz wieder zu war'),
            facts: ['f-rp-paperknife'],
          },
          {
            id: 'c-rp-ingrid-habits', text: L('He kept to his habits.', 'Alışkanlıklarından şaşmazdı.', 'Er hielt sich an seine Gewohnheiten.'),
            anchor: L('Forty-one years.', 'Kırk bir yıl.', 'Einundvierzig Jahre.'),
            press: {
              line: L('Porridge at nine, crossword in green, the stove after breakfast and again at seven, a walk to the box at nine. You could have run a school timetable off him.', 'Dokuzda yulaf lapası, yeşil mürekkeple bulmaca, kahvaltıdan sonra soba, akşam yedide yine soba, dokuzda kutuya kadar yürüyüş. Onun üstüne bir okulun ders programını kurabilirdiniz.', 'Um neun Haferbrei, das Kreuzworträtsel in Grün, nach dem Frühstück der Ofen und abends um sieben noch einmal, um neun der Gang zum Kasten. Nach ihm hätte man einen Stundenplan machen können.'),
              facts: ['f-rp-two-fires'],
            },
          },
        ],
      }],
    },
    {
      id: 't-son', label: L('Sindre', 'Sindre', 'Sindre'),
      keywords: [['sindre', 'son', 'grandson', 'money', 'debt', 'oğul', 'oğlu', 'torun', 'para', 'borç', 'sohn', 'enkel', 'das geld', 'ihr geld', 'sein geld', 'kein geld', 'um geld', 'viel geld', 'geldes', 'geldsorgen', 'schulden']],
      description: 'Ingrid on her son.',
      tiers: [{
        stance: 'truth', emotion: 'anxious',
        line: L(
          'He rang me on Thursday, about eleven, in the middle of my scan. Asking for two thousand. There was traffic behind him, a bus; he was in town somewhere. I said no. I’ve said no a lot this year.',
          'Perşembe on bir sularında aradı, tam taramanın ortasında. İki bin istedi. Arkasından trafik sesi geliyordu, bir otobüs; şehirde bir yerdeydi. Hayır dedim. Bu yıl çok hayır dedim.',
          'Er hat mich am Donnerstag angerufen, gegen elf, mitten in meiner Untersuchung. Er wollte zweitausend. Hinter ihm war Verkehr, ein Bus; er war irgendwo in der Stadt. Ich habe Nein gesagt. Ich habe dieses Jahr oft Nein gesagt.',
        ),
        facts: ['Sindre rang her at about eleven on Thursday from town, asking for money'],
        claims: [{
          id: 'c-rp-ingrid-son', text: L('Sindre rang me from town at about eleven on Thursday, asking for money.', 'Sindre perşembe on bir sularında şehirden arayıp para istedi.', 'Sindre hat mich am Donnerstag gegen elf aus der Stadt angerufen und um Geld gebeten.'),
          anchor: L('He rang me on Thursday, about eleven', 'Perşembe on bir sularında aradı', 'Er hat mich am Donnerstag angerufen, gegen elf'),
          facts: ['f-rp-sindre-rang'],
        }],
      }],
    },
  ],
  v2: { patience: 5 },
};

export const derya: SuspectDef = {
  id: 'derya',
  name: 'Derya Kaya',
  age: 34,
  occupation: L('Home-care worker, Hallstedt municipality', 'Evde bakım çalışanı, Hallstedt belediyesi', 'Pflegerin, Stadt Hallstedt'),
  relationship: L('Visited Halvor every weekday morning for two years', 'İki yıldır her hafta içi sabahı Halvor’a gidiyordu', 'War seit zwei Jahren jeden Werktagmorgen bei Halvor'),
  initials: 'DK',
  portraitTone: '#43403f',
  background: 'Came to Hallstedt from İzmir eleven years ago; municipal home-care worker with eight clients. Also works an undeclared breakfast shift at the Strand Hotel until 10:30, cash, to pay off her mother’s flat. Her care log shows Halvor 09:00–09:45 every day; in truth she has come at about 10:45 for months.',
  personality: 'Brisk, warm, funny with her clients, frightened of losing the job.',
  speakingStyle: 'Quick, practical, in times and lists. Turns her phone face down on the table.',
  vulnerabilities: 'The log; the hotel; that Halvor rang her office.',
  publicProfile: L('Halvor’s home-care worker, every weekday morning. Has a key to number 14.', 'Halvor’un evde bakım çalışanı, her hafta içi sabahı. 14 numaranın anahtarı onda.', 'Halvors Pflegerin, jeden Werktagmorgen. Hat einen Schlüssel zu Nummer 14.'),
  claimedAlibi: L('Visited Halvor 09:00–09:45 on Thursday; he was well.', 'Perşembe 09:00–09:45 arası Halvor’u ziyaret etti; iyiydi.', 'War am Donnerstag von 09:00 bis 09:45 Uhr bei Halvor; es ging ihm gut.'),
  actualWhereabouts: 'Strand Hotel 06:30–10:30; number 14 10:45–11:10; posted Halvor’s letter in box R-14 at 11:12; bus 11:18 to Torget; next client 11:40.',
  motive: 'A complaint about her hours, if anyone looked for one. Not one she acted on.',
  secrets: ['Falsified her care log', 'Works a second job', 'Posted Halvor’s letter to Oslo at 11:12'],
  knows: ['Halvor was alive at 11:10', 'The post bike was at his gate at 11:18', 'The drawer key is under the black king'],
  doesNotKnow: ['What was in the letter'],
  baseline: { trust: 50, stress: 50 },
  shutdownStress: 80,
  opening: L(
    'Detective. I have Mrs Olsen at twelve and she can’t do her own drops. Ask me what you need. He was a good man. He was my favourite on the list.',
    'Komiser. On ikide Olsen Hanım’a gitmem lazım, göz damlasını kendi damlatamıyor. Ne lazımsa sorun. İyi bir adamdı. Listemdeki en sevdiğimdi.',
    'Ich muss um zwölf zu Frau Olsen, die schafft ihre Tropfen nicht allein. Fragen Sie, was Sie brauchen. Er war ein guter Mann. Er war mein Liebster auf der Liste.',
  ),
  deflections: [
    L('Sorry, again? I have eight people in my head today.', 'Pardon, bir daha? Bugün kafamda sekiz kişi var.', 'Entschuldigung, noch mal? Ich habe heute acht Leute im Kopf.'),
    L('Ask me about his visits. Those I know by heart.', 'Bana ziyaretleri sorun. Onları ezbere bilirim.', 'Fragen Sie mich nach seinen Besuchen. Die kenne ich auswendig.'),
  ],
  dismissals: [
    L('That’s not on my list, Detective.', 'Bu benim listemde yok, Komiser.', 'Das steht nicht auf meiner Liste.'),
    L('(She turns her phone face down.) I don’t know that.', '(Telefonunu masaya ters çevirir.) Onu bilmiyorum.', '(Sie dreht ihr Handy mit dem Display nach unten.) Das weiß ich nicht.'),
    L('I do pills and porridge. Not that.', 'Ben ilaçtan, yulaf lapasından anlarım. Ondan değil.', 'Ich mache Tabletten und Haferbrei. Das nicht.'),
    L('That’s for the office, not for me.', 'Bu büronun işi, benim değil.', 'Das ist Sache vom Büro, nicht meine.'),
    L('Nobody on my list has one of those.', 'Listemdeki kimsede ondan yok.', 'Keiner auf meiner Liste hat so etwas.'),
    L('Next visit.', 'Sıradaki ziyaret.', 'Nächster Besuch.'),
  ],
  resists: [
    L('(Her hand stays flat on the phone.) That’s one line in a log, Detective. Logs say all sorts.', '(Eli telefonun üstünde düz kalır.) Bu kayıttaki tek bir satır, Komiser. Kayıtlarda neler yazmaz ki.', '(Ihre Hand bleibt flach auf dem Handy.) Das ist eine Zeile im Protokoll. In Protokollen steht alles Mögliche.'),
    L('You need more than that before you ring my office.', 'Büromu aramadan önce bundan fazlası lazım.', 'Da brauchen Sie mehr, bevor Sie in meinem Büro anrufen.'),
  ],
  pushback: [L('I get shouted at by people who can’t find their teeth. You I don’t have to take.', 'Dişini bulamayan insanlardan bağırış yiyorum. Sizinkini çekmek zorunda değilim.', 'Mich schreien Leute an, die ihre Zähne nicht finden. Von Ihnen muss ich mir das nicht gefallen lassen.')],
  shutdownLines: [L('I have to ring Mrs Olsen. Two minutes.', 'Olsen Hanım’ı aramam lazım. İki dakika.', 'Ich muss Frau Olsen anrufen. Zwei Minuten.')],
  guarded: [],
  topics: [
    {
      id: 't-visit', label: L('Thursday’s visit', 'Perşembe ziyareti', 'Der Besuch am Donnerstag'),
      keywords: [['visit', 'thursday', 'morning', 'nine', 'log', 'time', 'ziyaret', 'perşembe', 'sabah', 'dokuz', 'kayıt', 'saat', 'besuch', 'donnerstag', 'morgen', 'neun uhr', 'protokoll', 'uhrzeit']],
      description: 'When Derya says she was at number 14 on Thursday.',
      tiers: [
        {
          stance: 'lie', emotion: 'guarded', statements: ['s-rp-derya-log'],
          line: L(
            'Nine to quarter to ten, like every day; it’s in my log. Porridge, his pills, the bins. He was fine. Doing his crossword, complaining about the government.',
            'Dokuzdan ona çeyrek kalaya kadar, her gün olduğu gibi; kayıtta yazıyor. Yulaf lapası, ilaçları, çöpler. İyiydi. Bulmacasını çözüyor, hükümete söyleniyordu.',
            'Von neun bis Viertel vor zehn, wie jeden Tag; das steht in meinem Protokoll. Haferbrei, seine Tabletten, der Müll. Es ging ihm gut. Er hat sein Kreuzworträtsel gemacht und über die Regierung geschimpft.',
          ),
          facts: ['Says she visited 09:00–09:45 on Thursday and he was well'],
          claims: [{
            id: 'c-rp-derya-log', text: L('I was with him from nine to a quarter to ten, as my log says.', 'Kaydımda yazdığı gibi dokuzdan ona çeyrek kalaya kadar yanındaydım.', 'Ich war von neun bis Viertel vor zehn bei ihm, wie es in meinem Protokoll steht.'),
            anchor: L('Nine to quarter to ten, like every day; it’s in my log.', 'Dokuzdan ona çeyrek kalaya kadar, her gün olduğu gibi; kayıtta yazıyor.', 'Von neun bis Viertel vor zehn, wie jeden Tag; das steht in meinem Protokoll.'),
            press: { line: L('(She turns the phone face down.) Forty-five minutes is what the municipality pays for. Not one more.', '(Telefonu ters çevirir.) Belediyenin parasını ödediği süre kırk beş dakika. Bir dakika fazla değil.', '(Sie dreht das Handy mit dem Display nach unten.) Fünfundvierzig Minuten bezahlt die Stadt. Keine einzige mehr.') },
            // the redial on his hall phone (day 1) is the first road; the phone company's list (lab) the second
            breaks: [{ by: ['f-rp-call-1031', 'ev-rp-phonelog', 'f-rp-last-dialled'] }],
          }],
        },
        {
          stance: 'truth', emotion: 'anxious', statements: ['s-rp-derya-real'], revealsEvidence: ['ev-rp-ticket'], stress: 20,
          line: L(
            '(Her hand stays on the phone.) I do breakfasts at the Strand till half ten, cash. I got to him at quarter to eleven. He was cross; he’d rung my office. At ten past he gave me a letter: “Today, Derya, not tomorrow.” I put it in the box at twelve past and ran for the eleven-eighteen.',
            '(Eli telefonun üstünde kalır.) On buçuğa kadar Strand’da kahvaltıda çalışıyorum, kayıt dışı. Yanına on bire çeyrek kala vardım. Kızgındı; büromu aramış. On biri on geçe bana bir mektup verdi: “Bugün, Derya, yarın değil.” On biri on iki geçe kutuya attım, on biri on sekiz otobüsüne koştum.',
            '(Ihre Hand bleibt auf dem Handy.) Ich mache bis halb elf Frühstück im Strand, bar auf die Hand. Bei ihm war ich um Viertel vor elf. Er war sauer; er hatte in meinem Büro angerufen. Um zehn nach gab er mir einen Brief: „Heute, Derya, nicht morgen.“ Um zwölf nach habe ich ihn in den Kasten gesteckt und bin zum Bus um 11:18 gerannt.',
          ),
          facts: ['Came at 10:45 after a hotel shift; at 11:10 Halvor gave her a letter, posted 11:12; caught the 11:18 bus'],
          claims: [
            {
              id: 'c-rp-derya-late', text: L('I got there at a quarter to eleven, not at nine.', 'Oraya dokuzda değil, on bire çeyrek kala vardım.', 'Ich war um Viertel vor elf da, nicht um neun.'),
              anchor: L('I got to him at quarter to eleven.', 'Yanına on bire çeyrek kala vardım.', 'Bei ihm war ich um Viertel vor elf.'),
              facts: ['f-rp-derya-1045'],
            },
            {
              id: 'c-rp-derya-letter', text: L('At ten past eleven he gave me a letter, and I posted it at twelve past.', 'On biri on geçe bana bir mektup verdi; on biri on iki geçe postaladım.', 'Um zehn nach elf gab er mir einen Brief, und um zwölf nach habe ich ihn eingeworfen.'),
              anchor: L('At ten past he gave me a letter', 'On biri on geçe bana bir mektup verdi', 'Um zehn nach gab er mir einen Brief'),
              facts: ['f-rp-derya-letter'],
              press: {
                line: L('He typed it on that old machine on Wednesday; I heard it from the kitchen. The copy went in his drawer. He keeps that key under the black king in the chess box, like a child.', 'Çarşamba o eski makinede yazdı; mutfaktan duydum. Kopyası çekmecesine girdi. Çekmecenin anahtarını satranç kutusunda, siyah şahın altında saklar; çocuk gibi.', 'Er hat ihn am Mittwoch auf der alten Maschine getippt; ich habe es aus der Küche gehört. Die Kopie kam in seine Schublade. Den Schlüssel dafür hat er unter dem schwarzen König im Schachkasten, wie ein Kind.'),
                facts: ['f-rp-king-key'],
              },
            },
            {
              id: 'c-rp-derya-bus', text: L('I caught the eleven-eighteen bus at the corner.', 'Köşeden on biri on sekiz otobüsüne bindim.', 'Ich habe an der Ecke den Bus um 11:18 erwischt.'),
              anchor: L('ran for the eleven-eighteen', 'on biri on sekiz otobüsüne koştum', 'bin zum Bus um 11:18 gerannt'),
              press: {
                line: L('(She looks at the face-down phone.) When the bus pulled out I looked back up the lane. The post bike was leaning on his gate. Gunnar was early, I thought. Or I was late again.', '(Ters duran telefona bakar.) Otobüs kalkarken sokağa doğru dönüp baktım. Posta bisikleti onun bahçe kapısına yaslanmıştı. Gunnar erken geldi, dedim. Ya da ben yine geç kaldım.', '(Sie sieht auf das umgedrehte Handy.) Als der Bus abfuhr, habe ich die Gasse hinaufgeschaut. Das Postfahrrad lehnte an seinem Tor. Gunnar ist früh dran, dachte ich. Oder ich war wieder zu spät.'),
                facts: ['f-rp-bike-gate'],
              },
            },
          ],
        },
      ],
    },
    {
      id: 't-halvor', label: L('Halvor', 'Halvor', 'Halvor'),
      keywords: [['halvor', 'chess', 'porridge', 'stove', 'routine', 'satranç', 'yulaf', 'soba', 'alışkanlık', 'schach', 'haferbrei', 'brei', 'ofen', 'gewohnheit']],
      description: 'Derya on her client.',
      tiers: [{
        stance: 'truth', emotion: 'grieving',
        line: L(
          'He taught me one chess move a day, whether I wanted it or not. He called me “Fru Kaya”, like a teacher. Two years. I can do the knight now. I don’t know who I’ll show.',
          'İstesem de istemesem de bana her gün bir satranç hamlesi öğretirdi. Bana öğretmen gibi “Kaya Hanım” derdi. İki yıl. Atı artık oynayabiliyorum. Kime göstereceğimi bilmiyorum.',
          'Er hat mir jeden Tag einen Schachzug beigebracht, ob ich wollte oder nicht. Er nannte mich „Fru Kaya“, wie ein Lehrer. Zwei Jahre. Den Springer kann ich jetzt. Ich weiß nicht, wem ich ihn zeigen soll.',
        ),
        facts: ['Halvor taught her one chess move a day'],
        claims: [{
          id: 'c-rp-derya-moves', text: L('He taught me one chess move a day.', 'Bana her gün bir satranç hamlesi öğretirdi.', 'Er hat mir jeden Tag einen Schachzug beigebracht.'),
          anchor: L('He taught me one chess move a day', 'bana her gün bir satranç hamlesi öğretirdi', 'Er hat mir jeden Tag einen Schachzug beigebracht'),
          press: {
            line: L('His porridge he made himself at nine, he was proud of that. Then he lit the stove, and again at seven at night. My list says “stove: client”.', 'Yulaf lapasını dokuzda kendisi yapardı, bununla gurur duyardı. Sonra sobayı yakardı, akşam yedide de bir daha. Listemde “soba: danışan” yazar.', 'Seinen Haferbrei hat er um neun selbst gekocht, darauf war er stolz. Dann hat er den Ofen angemacht, und abends um sieben noch einmal. Auf meiner Liste steht „Ofen: Klient“.'),
            facts: ['f-rp-two-fires'],
          },
        }],
      }],
    },
    {
      id: 't-letter', label: L('The letter for Oslo', 'Oslo’ya giden mektup', 'Der Brief nach Oslo'),
      keywords: [['letter', 'oslo', 'envelope', 'post', 'box', 'mektup', 'zarf', 'posta', 'kutu', 'den brief', 'der brief', 'dem brief', 'einen brief', 'briefumschlag', 'umschlag', 'briefkasten', 'eingeworfen']],
      description: 'Derya on the letter Halvor gave her.',
      v2: { requires: { facts: ['f-rp-derya-letter'] } },
      tiers: [{
        stance: 'truth', emotion: 'calm',
        line: L(
          'Long and white, typed, a stamp already on. Posten Norge, something in English, Group Security, Oslo. I thought he was complaining about me. I nearly didn’t post it. I posted it.',
          'Uzun, beyaz, daktiloyla yazılmış, pulu yapıştırılmış. Posten Norge, İngilizce bir şey, Group Security, Oslo. Benden şikâyet ediyor sandım. Az kalsın atmıyordum. Attım.',
          'Lang und weiß, getippt, schon eine Marke drauf. Posten Norge, irgendwas auf Englisch, Group Security, Oslo. Ich dachte, er beschwert sich über mich. Fast hätte ich ihn nicht eingeworfen. Ich habe ihn eingeworfen.',
        ),
        facts: ['The letter was addressed to Posten Norge, Group Security, Oslo'],
        claims: [{
          id: 'c-rp-derya-oslo', text: L('The letter was to Posten Norge, Group Security, in Oslo.', 'Mektup Oslo’daki Posten Norge Güvenlik Birimi’neydi.', 'Der Brief ging an Posten Norge, Group Security, in Oslo.'),
          anchor: L('Posten Norge, something in English, Group Security, Oslo.', 'Posten Norge, İngilizce bir şey, Group Security, Oslo.', 'Posten Norge, irgendwas auf Englisch, Group Security, Oslo.'),
          facts: ['f-rp-letter-oslo'],
        }],
      }],
    },
  ],
  v2: { patience: 4 },
};

export const suspects: SuspectDef[] = [sindre, gunnar, ingrid, derya];
