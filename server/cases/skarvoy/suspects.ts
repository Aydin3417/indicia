// SERVER-ONLY. Night Passage — the four people in the interview room (v1 tiers + v2 claim cards).
//   Jorunn: the assistant warden. Warm, competent, the one who explains the birds to you. Lies for a structural reason
//           (the chicks, the coffee, the count) and steers the notebook's code at the visiting scientist.
//           Tic: rubs the pale band of skin on her little finger, where a ring used to be.
//   Mats:   the visiting ecologist. Quick, defensive, statistical. Lies that he slept, because he copied the station's
//           data at night. Tic: polishes his glasses on his scarf.
//   Arne:   the boatman. Few words, rope and weather. Lies that the boat never left, because he took it across alone
//           at night to his dying wife. Tic: ties a knot in a short piece of cord and undoes it.
//   Liv:    the volunteer. Young, exact about birds, frightened. Lies that she slept, because she was out on the heath
//           against the rules. Tic: chews the toggle of her hood string.
// Private words (VOICE_GUIDE §6), unique across the game:
//   Jorunn  the series, the net, a goldcrest / seri, ağ, çalıkuşu / die Reihe, das Netz, ein Goldhähnchen
//   Mats    significance, the sample, peer review / anlamlılık, örneklem, hakem / Signifikanz, die Stichprobe, der Gutachter
//   Arne    the swell, the lee, a line / ölü dalga, rüzgâraltı, halat / die Dünung, das Lee, eine Leine
//   Liv     the call, the spectrogram, the recorder / ötüş, spektrogram, kayıt cihazı / der Ruf, das Spektrogramm, das Aufnahmegerät
import type { SuspectDef } from '../../engine/types.ts';
import { L } from '../text.ts';

export const jorunn: SuspectDef = {
  id: 'jorunn',
  name: 'Jorunn Vik',
  age: 38,
  occupation: L('Assistant warden and ringer, Skarvøy bird observatory', 'Skarvøy kuş gözlem istasyonunun müdür yardımcısı ve halkalamacısı', 'Stellvertretende Leiterin und Beringerin, Vogelwarte Skarvøy'),
  relationship: L('Rakel’s assistant for twelve years; meant to take over the station this winter', 'On iki yıldır Rakel’in yardımcısı; bu kış istasyonu devralacaktı', 'Seit zwölf Jahren Rakels Stellvertreterin; sollte die Station in diesem Winter übernehmen'),
  initials: 'JV',
  portraitTone: '#3f4a45',
  background: 'Came to Skarvøy in May 2014 as a seasonal ringer; assistant warden since 2016. Found the rule of Rakel\'s notebooks in her first winter. In July 2025, with the station broke, sold the three peregrine chicks she and Rakel had ringed, and paid for the boat\'s engine as an "anonymous donor". Wore the next ring off the string on her little finger.',
  personality: 'Warm, capable, generous with explanations; holds the station together and believes she saved it.',
  speakingStyle: 'Friendly, teacherly, bird facts offered unasked. Rubs the pale band of skin on her little finger.',
  vulnerabilities: 'Rakel; the station; the chicks.',
  publicProfile: L('Assistant warden. Took the night’s count over from Rakel on other nights; was in the station all Wednesday evening.', 'Müdür yardımcısı. Başka gecelerde sayımı Rakel’den devralırdı; çarşamba akşamı boyunca istasyondaydı.', 'Stellvertretende Leiterin. Übernahm in anderen Nächten die Zählung von Rakel; war den ganzen Mittwochabend auf der Station.'),
  claimedAlibi: L('In the ringing hut 21:30–23:00; then cribbage with Liv until one.', '21:30–23:00 halkalama kulübesinde; sonra bire kadar Liv’le kâğıt oyunu.', '21:30–23:00 in der Beringungshütte; danach bis eins Cribbage mit Liv.'),
  actualWhereabouts: 'Hut 21:30; coffee to the gallery 21:40–22:02 (Rakel tells her about Thursday); hut; 22:36 back up the tower; 22:46 forces Rakel over the rail; writes the count 22:50–00:30 in advance; 22:52 down, thermos, letter from the desk; common room from 23:00; Liv in at 23:25; cribbage until 00:58.',
  motive: 'On Thursday morning Rakel would have rung the Ringing Centre and the police about the sold peregrine chicks.',
  secrets: ['Sold the peregrine chicks', 'Knew the rule of the notebooks and lied about the Cuckoo', 'Went back up the tower at 22:36', 'Wrote the count after 22:46', 'Told Liv what to say'],
  knows: ['Everything'],
  doesNotKnow: ['That Liv\'s recorder was running on the heath', 'That the rain would make her count impossible', 'That the Ringing Centre keeps a copy of its letters'],
  baseline: { trust: 65, stress: 25 },
  shutdownStress: 85,
  opening: L(
    'Detective. There’s coffee on in the common room; you’ll want it, the wind gets into you up there. Ask me anything. Nobody on this island knew her better than I did.',
    'Komiser. Ortak salonda kahve var; içmek isteyeceksiniz, yukarıda rüzgâr insanın içine işliyor. Ne isterseniz sorun. Bu adada onu benden iyi tanıyan yoktu.',
    'Im Aufenthaltsraum steht Kaffee; den werden Sie brauchen, der Wind da oben geht einem in die Knochen. Fragen Sie mich, was Sie wollen. Niemand auf dieser Insel kannte sie besser als ich.',
  ),
  deflections: [
    L('Sorry, the wind’s still in my ears. Again?', 'Kusura bakmayın, rüzgâr hâlâ kulağımda. Bir daha?', 'Entschuldigung, ich hab noch den Wind in den Ohren. Noch mal?'),
    L('Ask me about the birds, or the station. Those I could do in my sleep.', 'Bana kuşları sorun ya da istasyonu. Onları uykumda anlatırım.', 'Fragen Sie mich nach den Vögeln oder nach der Station. Das kann ich im Schlaf.'),
  ],
  dismissals: [
    L('That’s a goldcrest’s weight of nothing, Detective.', 'Bunun bir çalıkuşu kadar bile ağırlığı yok, Komiser.', 'Das wiegt so viel wie ein Goldhähnchen: nichts.'),
    L('(She rubs the pale band on her little finger.) And?', '(Serçe parmağındaki soluk izi ovar.) Ee?', '(Sie reibt über den hellen Streifen an ihrem kleinen Finger.) Und?'),
    L('Wrong net.', 'Yanlış ağ.', 'Falsches Netz.'),
    L('I’d write that down as “unidentified” and move on.', 'Ben onu “tanımlanamadı” diye yazar geçerdim.', 'Das würde ich als „unbestimmt“ eintragen und weitermachen.'),
    L('That doesn’t go in the series.', 'Bu seriye girmez.', 'Das kommt nicht in die Reihe.'),
    L('A count’s a count. That isn’t in it.', 'Sayım sayımdır. Bu onun içinde yok.', 'Eine Zählung ist eine Zählung. Das steht nicht drin.'),
  ],
  resists: [
    L('(Her thumb stops on the pale band.) That’s one bird in the net. It’s the series that counts.', '(Başparmağı soluk izin üstünde durur.) Ağda tek bir kuş var. Önemli olan seri.', '(Ihr Daumen hält auf dem hellen Streifen inne.) Das ist ein Vogel im Netz. Was zählt, ist die Reihe.'),
    L('Come back with the whole night’s count.', 'Gecenin bütün sayımıyla gelin.', 'Kommen Sie mit der Zählung der ganzen Nacht wieder.'),
  ],
  pushback: [L('Don’t raise your voice in her station.', 'Onun istasyonunda sesinizi yükseltmeyin.', 'Werden Sie in ihrer Station nicht laut.')],
  shutdownLines: [L('I have to do the net round. Twenty minutes.', 'Ağ turunu yapmam lazım. Yirmi dakika.', 'Ich muss die Netzrunde machen. Zwanzig Minuten.')],
  guarded: [],
  topics: [
    {
      id: 't-night', label: L('Her Wednesday night', 'Çarşamba gecesi', 'Ihre Mittwochnacht'),
      keywords: [['night', 'wednesday', 'hut', 'coffee', 'count', 'cribbage', 'gece', 'çarşamba', 'kulübe', 'kahve', 'sayım', 'krib', 'kâğıt', 'iskambil', 'nacht', 'mittwoch', 'hütte', 'kaffee', 'zählung', 'gezählt']],
      description: 'Where Jorunn says she was on Wednesday evening.',
      tiers: [
        {
          stance: 'lie', emotion: 'calm', statements: ['s-sv-jorunn-hut'],
          line: L(
            'In the hut from half nine, writing up the day: forty-one birds. At eleven I went over to the common room; Liv came down at half eleven and we played cribbage till one. Rakel counted until half past twelve. You’ve seen her sheet.',
            'Dokuz buçuktan itibaren kulübedeydim, günü yazıyordum: kırk bir kuş. On birde ortak salona geçtim; Liv on bir buçukta indi, bire kadar kâğıt oynadık. Rakel gece yarısını yarım saat geçene kadar saydı. Kâğıdını gördünüz.',
            'In der Hütte ab halb zehn, den Tag eingetragen: einundvierzig Vögel. Um elf bin ich rüber in den Aufenthaltsraum; Liv kam um halb zwölf runter, und wir haben bis eins Cribbage gespielt. Rakel hat bis halb eins gezählt. Sie haben ihren Bogen gesehen.',
          ),
          facts: ['Says she was in the ringing hut 21:30–23:00, then played cribbage with Liv until one'],
          claims: [
            {
              id: 'c-sv-jorunn-hut', text: L('I was in the ringing hut from half past nine until eleven.', 'Dokuz buçuktan on bire kadar halkalama kulübesindeydim.', 'Ich war von halb zehn bis elf in der Beringungshütte.'),
              anchor: L('In the hut from half nine, writing up the day', 'Dokuz buçuktan itibaren kulübedeydim, günü yazıyordum', 'In der Hütte ab halb zehn, den Tag eingetragen'),
              press: { line: L('(She rubs the pale band on her little finger.) Forty-one birds: goldcrests mostly, two robins, one late redstart. Done properly, that takes an hour.', '(Serçe parmağındaki soluk izi ovar.) Kırk bir kuş: çoğu çalıkuşu, iki kızılgerdan, bir de geç kalmış bir kızılkuyruk. Doğru dürüst yapınca bir saat sürer.', '(Sie reibt über den hellen Streifen an ihrem kleinen Finger.) Einundvierzig Vögel: meist Goldhähnchen, zwei Rotkehlchen, ein später Gartenrotschwanz. Ordentlich gemacht dauert das eine Stunde.') },
              breaks: [{ by: ['d-sv-cuckoo', 'f-sv-first-2014', 'ev-sv-archive', 'f-sv-jorunn-knew', 'f-sv-hut-empty', 'f-sv-hut-torch'] }],
            },
            {
              id: 'c-sv-jorunn-cards', text: L('From eleven I sat in the common room, and Liv and I played cribbage until one.', 'On birden itibaren ortak salondaydım; Liv’le bire kadar kâğıt oynadık.', 'Ab elf saß ich im Aufenthaltsraum, und Liv und ich haben bis eins Cribbage gespielt.'),
              anchor: L('Liv came down at half eleven and we played cribbage till one', 'Liv on bir buçukta indi, bire kadar kâğıt oynadık', 'Liv kam um halb zwölf runter, und wir haben bis eins Cribbage gespielt'),
              facts: ['f-sv-cards'],
            },
            {
              id: 'c-sv-jorunn-count', text: L('Rakel was counting until half past twelve.', 'Rakel gece yarısını yarım saat geçene kadar sayıyordu.', 'Rakel hat bis halb eins gezählt.'),
              anchor: L('Rakel counted until half past twelve.', 'Rakel gece yarısını yarım saat geçene kadar saydı.', 'Rakel hat bis halb eins gezählt.'),
              press: { line: L('She stopped at half past twelve unless it was a big night. It’s all in her boxes, the way she liked it.', 'Büyük bir gece değilse yarımda bırakırdı. Hepsi onun kutucuklarında, sevdiği gibi.', 'Um halb eins hat sie aufgehört, außer in großen Nächten. Steht alles in ihren Kästchen, so wie sie es mochte.') },
              breaks: [{ by: ['d-sv-count', 'd-sv-time'] }],
            },
          ],
        },
        {
          // her last story, kept for the confrontation: the count sheet and the heath answer it there
          stance: 'lie', emotion: 'anxious', statements: ['s-sv-jorunn-once'], stress: 15,
          line: L(
            '(Her thumb stops on the pale band.) All right. I took Rakel her coffee at twenty to ten, like every count night, and came down at ten. Later I walked down to look at the boat’s lines; the wind was coming. I never went up that tower again.',
            '(Başparmağı soluk izin üstünde durur.) Peki. Her sayım gecesi olduğu gibi ona yirmi kala Rakel’e kahvesini götürdüm, onda indim. Sonra rüzgâr geliyordu, teknenin halatlarına bakmaya indim. O kuleye bir daha çıkmadım.',
            '(Ihr Daumen hält auf dem hellen Streifen inne.) Also gut. Ich habe Rakel um zwanzig vor zehn den Kaffee gebracht, wie in jeder Zählnacht, und war um zehn wieder unten. Später bin ich runter, um nach den Leinen vom Boot zu sehen; der Wind kam auf. Auf diesen Turm bin ich nie wieder gestiegen.',
          ),
          facts: ['Now admits she took the coffee up at 21:40; says she came down at ten and never went up again'],
          claims: [
            {
              id: 'c-sv-jorunn-coffee', text: L('I took Rakel her coffee on the gallery at twenty to ten and came down at ten.', 'Saat ona yirmi kala Rakel’in kahvesini balkona götürdüm, onda indim.', 'Ich habe Rakel um zwanzig vor zehn den Kaffee auf die Galerie gebracht und war um zehn wieder unten.'),
              anchor: L('I took Rakel her coffee at twenty to ten', 'ona yirmi kala Rakel’e kahvesini götürdüm', 'Ich habe Rakel um zwanzig vor zehn den Kaffee gebracht'),
              facts: ['f-sv-jorunn-coffee'],
            },
            {
              id: 'c-sv-jorunn-lines', text: L('Later I walked down to look at the boat’s lines.', 'Sonra teknenin halatlarına bakmaya indim.', 'Später bin ich runter, um nach den Leinen vom Boot zu sehen.'),
              anchor: L('Later I walked down to look at the boat’s lines', 'teknenin halatlarına bakmaya indim', 'Später bin ich runter, um nach den Leinen vom Boot zu sehen'),
              refutedBy: ['f-sv-jetty-alone', 'f-sv-hut-torch', 'd-sv-time'],
              caught: L(
                '(The thumb goes round the pale band, round again.) In that wind you don’t see a torch at twenty metres. He was looking at his phone.',
                '(Başparmağı soluk izin üstünde döner, bir daha döner.) O rüzgârda yirmi metreden el feneri görünmez. O telefonuna bakıyordu.',
                '(Der Daumen kreist um den hellen Streifen, noch einmal.) Bei dem Wind sieht man auf zwanzig Meter keine Taschenlampe. Er hat auf sein Handy geguckt.',
              ),
            },
            {
              id: 'c-sv-jorunn-once', text: L('I never went up the tower again after ten.', 'Saat ondan sonra o kuleye bir daha hiç çıkmadım.', 'Nach zehn bin ich nie wieder auf den Turm gestiegen.'),
              anchor: L('I never went up that tower again.', 'O kuleye bir daha çıkmadım.', 'Auf diesen Turm bin ich nie wieder gestiegen.'),
              refutedBy: ['d-sv-time', 'd-sv-count', 'f-sv-sevens', 'f-sv-hand-jv', 'f-sv-hut-torch', 'f-sv-ring-found', 'd-sv-ring', 'ev-sv-tally', 'f-sv-rec-latch'],
              caught: L(
                '(She looks at the pale band, not at you.) Rakel’s pencil, Rakel’s boxes. Anyone can put a bar through a seven, Detective.',
                '(Sana değil, soluk ize bakar.) Rakel’in kalemi, Rakel’in kutucukları. Yedinin ortasına çizgiyi herkes çeker, Komiser.',
                '(Sie sieht auf den hellen Streifen, nicht auf Sie.) Rakels Bleistift, Rakels Kästchen. Einen Strich durch eine Sieben kann jeder machen.',
              ),
            },
          ],
        },
      ],
    },
    {
      id: 't-birds', label: L('Her birds', 'Kuşları', 'Ihre Vögel'),
      keywords: [['birds', 'notebook', 'cuckoo', 'wryneck', 'names', 'code', 'kuş', 'defter', 'guguk', 'boyunçeviren', 'isim', 'şifre', 'vögel', 'vogel', 'notizbuch', 'kuckuck', 'wendehals', 'namen', 'decknamen']],
      description: 'Who the birds in Rakel’s notebook are.',
      v2: { requires: { deductions: ['d-sv-birds'] } },
      tiers: [
        {
          stance: 'lie', emotion: 'calm', statements: ['s-sv-jorunn-key'],
          line: L(
            'Her birds? Her joke. Mats is the Cuckoo: a cuckoo lays its egg in another bird’s nest, and that’s what he does with our series. She said it to his face at dinner. I’m a Goldcrest, she told me once. Small and busy.',
            'Kuşları mı? Onun şakası. Mats Guguk Kuşu: guguk kuşu yumurtasını başka bir kuşun yuvasına bırakır, o da bizim seriye bunu yapıyor. Yemekte yüzüne söyledi. Ben Çalıkuşu’ymuşum, demişti bir keresinde. Ufak ve telaşlı.',
            'Ihre Vögel? Ihr Scherz. Mats ist der Kuckuck: Ein Kuckuck legt sein Ei in ein fremdes Nest, und genau das macht er mit unserer Reihe. Sie hat es ihm beim Abendessen ins Gesicht gesagt. Ich sei ein Goldhähnchen, hat sie mir mal gesagt. Klein und fleißig.',
          ),
          facts: ['Says Rakel\'s Cuckoo is Mats Saltvik'],
          claims: [
            {
              id: 'c-sv-jorunn-key', text: L('Rakel’s Cuckoo is Mats.', 'Rakel’in Guguk Kuşu Mats.', 'Rakels Kuckuck ist Mats.'),
              anchor: L('Mats is the Cuckoo', 'Mats Guguk Kuşu', 'Mats ist der Kuckuck'),
              facts: ['f-sv-jorunn-key'],
              press: { line: L('(She rubs the pale band.) Ask him what he took off the office computer on Wednesday night. Then tell me he isn’t a cuckoo.', '(Soluk izi ovar.) Çarşamba gecesi ofis bilgisayarından ne aldığını ona sorun. Sonra bana onun guguk kuşu olmadığını söyleyin.', '(Sie reibt über den hellen Streifen.) Fragen Sie ihn, was er sich am Mittwochabend vom Bürocomputer gezogen hat. Und dann sagen Sie mir, er sei kein Kuckuck.') },
              breaks: [{ by: ['d-sv-cuckoo', 'd-sv-wryneck', 'ev-sv-archive', 'f-sv-first-2014', 'f-sv-first-2019', 'f-sv-jorunn-knew', 'f-sv-mats-wryneck'] }],
              // W23 (PLAYTEST_V11): the sharp day-1 reading is never punished. The notebook's own Wryneck wants the
              // series (that is the scientist), the Cuckoo answers for the July chicks, and the register says who ringed
              // them: showing her any of those catches the lie for free; only the archive breaks it.
              refutedBy: ['f-sv-nb-wryneck', 'f-sv-nb-july', 'f-sv-chicks', 'f-sv-nest-jv', 'f-sv-anchors'],
              caught: L(
                '(Her thumb stops on the pale band, then moves on.) You’ve been reading her book closely. She’d have liked you. It’s still a joke, Detective, not a register.',
                '(Başparmağı soluk izin üstünde durur, sonra yoluna devam eder.) Defterini dikkatle okumuşsunuz. Sizi severdi. Ama o bir şaka, Komiser; kayıt defteri değil.',
                '(Ihr Daumen hält auf dem hellen Streifen inne, dann reibt er weiter.) Sie haben ihr Buch genau gelesen. Sie hätten ihr gefallen. Es bleibt ein Scherz, kein Register.',
              ),
            },
            {
              id: 'c-sv-jorunn-goldcrest', text: L('She called me a Goldcrest.', 'Bana Çalıkuşu derdi.', 'Sie hat mich ein Goldhähnchen genannt.'),
              anchor: L('I’m a Goldcrest, she told me once.', 'Ben Çalıkuşu’ymuşum, demişti bir keresinde.', 'Ich sei ein Goldhähnchen, hat sie mir mal gesagt.'),
              press: { line: L('(She almost smiles.) Five and a half grams. Hold one and you can feel its heart in your fingertips.', '(Neredeyse gülümser.) Beş buçuk gram. Birini tuttuğunuzda kalbini parmak uçlarınızda hissedersiniz.', '(Sie lächelt beinahe.) Fünfeinhalb Gramm. Wenn man eins in der Hand hält, spürt man sein Herz in den Fingerspitzen.') },
            },
          ],
        },
        {
          stance: 'truth', emotion: 'distressed', stress: 20,
          line: L(
            '(Her thumb stops.) She had a rule. It’s inside the cover of her first notebook: the first bird she rang the day you came. I found it my first winter, tidying the shelf. I’ve been the Cuckoo since the day I stepped off the boat.',
            '(Başparmağı durur.) Bir kuralı vardı. İlk defterinin kapağının içinde yazıyor: geldiğin gün halkaladığı ilk kuş. İlk kışımda rafı toplarken buldum. Tekneden indiğim günden beri Guguk Kuşu’yum.',
            '(Ihr Daumen hält inne.) Sie hatte eine Regel. Sie steht innen im Deckel ihres ersten Notizbuchs: der erste Vogel, den sie an dem Tag beringte, an dem man kam. Ich habe sie in meinem ersten Winter gefunden, beim Aufräumen des Regals. Ich bin der Kuckuck, seit ich an dem Tag aus dem Boot gestiegen bin.',
          ),
          facts: ['Admits she knew the rule and that she is the Cuckoo'],
          claims: [{
            id: 'c-sv-jorunn-knew', text: L('I knew her rule. I’m the Cuckoo.', 'Kuralını biliyordum. Guguk Kuşu benim.', 'Ich kannte ihre Regel. Ich bin der Kuckuck.'),
            anchor: L('I’ve been the Cuckoo since the day I stepped off the boat.', 'Tekneden indiğim günden beri Guguk Kuşu’yum.', 'Ich bin der Kuckuck, seit ich an dem Tag aus dem Boot gestiegen bin.'),
            facts: ['f-sv-jorunn-knew'],
          }],
        },
      ],
    },
    {
      id: 't-chicks', label: L('The June chicks', 'Haziran yavruları', 'Die Jungen vom Juni'),
      keywords: [['falcon', 'peregrine', 'chicks', 'eyrie', 'owl', 'july', 'cliff', 'doğan', 'gökdoğan', 'yavru', 'yuva', 'puhu', 'temmuz', 'yar', 'falke', 'falken', 'wanderfalke', 'küken', 'horst', 'uhu', 'im juli', 'klippe']],
      description: 'What happened to the peregrine chicks on the north cliff in 2025.',
      v2: { chips: ['f-sv-chicks', 'f-sv-nest-jv', 'f-sv-nb-july', 'f-sv-recovery', 'f-sv-nb-home', 'f-sv-anchors'] },
      tiers: [
        {
          stance: 'lie', emotion: 'guarded', statements: ['s-sv-jorunn-owl'],
          line: L(
            'An eagle owl. A pair hunted the north cliff that summer. On the second of July the ledge was empty, a few feathers. I wrote the card. Rakel cried for a day; so did I.',
            'Bir puhu. O yaz kuzey yarda avlanan bir çift vardı. İki temmuzda çıkıntı boştu, birkaç tüy. Kartı ben yazdım. Rakel bir gün ağladı; ben de.',
            'Ein Uhu. Ein Paar hat in dem Sommer an der Nordklippe gejagt. Am zweiten Juli war der Sims leer, ein paar Federn. Ich habe die Karte geschrieben. Rakel hat einen Tag lang geweint; ich auch.',
          ),
          facts: ['Says an eagle owl took the peregrine chicks in July 2025'],
          claims: [{
            id: 'c-sv-jorunn-owl', text: L('An eagle owl took the chicks in July.', 'Yavruları temmuzda bir puhu kaptı.', 'Ein Uhu hat die Jungen im Juli geholt.'),
            anchor: L('An eagle owl.', 'Bir puhu.', 'Ein Uhu.'),
            press: { line: L('(She rubs the pale band.) You never see eagle owls. You find what they leave.', '(Soluk izi ovar.) Puhuyu hiç görmezsiniz. Geride bıraktığını bulursunuz.', '(Sie reibt über den hellen Streifen.) Uhus sieht man nie. Man findet, was sie übrig lassen.') },
            breaks: [
              { by: ['f-sv-recovery', 'ev-sv-recovery', 'f-sv-burned', 'd-sv-rings', 'f-sv-buyer', 'f-sv-jorunn-sold'] },
              {
                by: ['f-sv-no-owl', 'f-sv-nb-home', 'f-sv-nb-july', 'f-sv-nb-tomorrow'], requires: { facts: ['f-sv-recovery'] },
                resist: L('(The thumb goes round the pale band.) A list is a list. Owls don’t sign the station book, Detective.', '(Başparmağı soluk izin üstünde döner.) Liste liste işte. Puhular istasyon defterini imzalamaz, Komiser.', '(Der Daumen kreist um den hellen Streifen.) Eine Liste ist eine Liste. Uhus tragen sich nicht ins Stationsbuch ein.'),
              },
            ],
          }],
        },
        {
          stance: 'truth', emotion: 'resigned', stress: 20,
          line: L(
            '(She takes her hand off the band and lays it flat on the table.) The engine had died, the roof leaked, the board had nothing. A man in Bergen paid sixty thousand for three chicks. I thought rings never come home off a falconer’s glove.',
            '(Elini soluk izden çekip masaya düz koyar.) Motor bitmişti, çatı akıyordu, yönetim kurulunun hiç parası yoktu. Bergen’de bir adam üç yavruya altmış bin verdi. Bir şahincinin eldiveninden halka geri gelmez sanıyordum.',
            '(Sie nimmt die Hand vom Streifen und legt sie flach auf den Tisch.) Der Motor war hin, das Dach undicht, der Vorstand hatte nichts. Ein Mann in Bergen hat sechzigtausend für drei Junge bezahlt. Ich dachte, vom Handschuh eines Falkners kommt nie ein Ring heim.',
          ),
          facts: ['Admits she sold the three chicks for 60 000 and paid the station\'s bills'],
          claims: [{
            id: 'c-sv-jorunn-sold', text: L('I sold the three chicks and paid the station’s bills with the money.', 'Üç yavruyu sattım, istasyonun borçlarını o parayla ödedim.', 'Ich habe die drei Jungen verkauft und mit dem Geld die Rechnungen der Station bezahlt.'),
            anchor: L('A man in Bergen paid sixty thousand for three chicks.', 'Bergen’de bir adam üç yavruya altmış bin verdi.', 'Ein Mann in Bergen hat sechzigtausend für drei Junge bezahlt.'),
            facts: ['f-sv-jorunn-sold', 'f-sv-donation'],
          }],
        },
      ],
    },
    {
      id: 't-rakel', label: L('Rakel', 'Rakel', 'Rakel'),
      keywords: [['rakel', 'warden', 'station', 'job', 'hand over', 'money', 'rakel', 'müdür', 'istasyon', 'iş', 'devir', 'para', 'leiterin', 'vogelwarte', 'beringungsstation', 'stelle', 'übergabe', 'nachfolge', 'das geld', 'ihr geld', 'sein geld', 'kein geld', 'um geld', 'viel geld', 'geldes', 'geldsorgen']],
      description: 'Jorunn on Rakel and the station.',
      tiers: [{
        stance: 'truth', emotion: 'grieving',
        line: L(
          'She hired me when I was twenty-six and couldn’t tell a redwing from a radio. Twelve years. This winter she was going to hand me the station. (Her thumb rubs the pale band.) I don’t know what happens to it now.',
          'Yirmi altı yaşındayken beni işe aldı; kızıl ardıçla radyoyu ayırt edemiyordum. On iki yıl. Bu kış istasyonu bana devredecekti. (Başparmağı soluk izi ovar.) Şimdi ne olacak, bilmiyorum.',
          'Sie hat mich eingestellt, als ich sechsundzwanzig war und eine Rotdrossel nicht von einem Radio unterscheiden konnte. Zwölf Jahre. In diesem Winter wollte sie mir die Station übergeben. (Ihr Daumen reibt über den hellen Streifen.) Ich weiß nicht, was jetzt aus ihr wird.',
        ),
        facts: ['Rakel meant to hand her the station this winter'],
        claims: [
          {
            id: 'c-sv-jorunn-heir', text: L('This winter Rakel was going to hand me the station.', 'Rakel bu kış istasyonu bana devredecekti.', 'In diesem Winter wollte Rakel mir die Station übergeben.'),
            anchor: L('This winter she was going to hand me the station.', 'Bu kış istasyonu bana devredecekti.', 'In diesem Winter wollte sie mir die Station übergeben.'),
            facts: ['f-sv-heir'],
          },
          {
            id: 'c-sv-jorunn-money', text: L('The station has no money.', 'İstasyonun parası yok.', 'Die Station hat kein Geld.'),
            press: {
              line: L('The board has nothing. Last summer an anonymous donor paid for the boat’s new engine, or we’d have shut in August. I handled the letter.', 'Yönetim kurulunda beş kuruş yok. Geçen yaz adı verilmeyen bir bağışçı teknenin yeni motorunu ödedi, yoksa ağustosta kapanırdık. Mektubu ben hallettim.', 'Der Vorstand hat nichts. Letzten Sommer hat ein anonymer Spender den neuen Bootsmotor bezahlt, sonst hätten wir im August zugemacht. Den Brief habe ich erledigt.'),
              facts: ['f-sv-donation'],
            },
          },
        ],
      }],
    },
  ],
  v2: { patience: 4 },
};

export const mats: SuspectDef = {
  id: 'mats',
  name: 'Mats Saltvik',
  age: 47,
  occupation: L('Ecologist, Nordvik University; guest researcher at the station', 'Ekolog, Nordvik Üniversitesi; istasyonda misafir araştırmacı', 'Ökologe, Universität Nordvik; Gastwissenschaftler an der Station'),
  relationship: L('Has used the station’s thirty-four-year series since 2019; Rakel withdrew her consent last month', '2019’dan beri istasyonun otuz dört yıllık serisini kullanıyor; Rakel geçen ay iznini geri çekti', 'Nutzt seit 2019 die vierunddreißigjährige Reihe der Station; Rakel zog letzten Monat ihre Zustimmung zurück'),
  initials: 'MS',
  portraitTone: '#40444a',
  background: 'Came to Skarvøy first in September 2019. His paper on earlier autumn arrivals rests on the station\'s series; on 30 September Rakel drafted a letter to his dean withdrawing her consent, then (unknown to him) decided not to send it. Came on Monday\'s boat to copy the data before she could stop him.',
  personality: 'Clever, impatient, defensive; honest about numbers, less so about himself.',
  speakingStyle: 'Quick, precise, statistical. Polishes his glasses on his scarf.',
  vulnerabilities: 'The paper; his dean; being the outsider.',
  publicProfile: L('Visiting scientist from Nordvik University. Arrived on Monday’s boat.', 'Nordvik Üniversitesi’nden misafir bilim insanı. Pazartesi teknesiyle geldi.', 'Gastwissenschaftler der Universität Nordvik. Kam mit dem Boot am Montag.'),
  claimedAlibi: L('Asleep in the dormitory from ten.', 'Saat ondan itibaren yatakhanede uyuyormuş.', 'Ab zehn schlafend im Schlafsaal.'),
  actualWhereabouts: 'Office from 21:31 starting a copy of the database; left it running at 21:34; walked past the empty ringing hut (22:40) to the end of the jetty and phoned his wife 22:43–22:58; back in the office after 23:00; logged out 00:11.',
  motive: 'Rakel had withdrawn her consent to his paper, as anyone would read it. Not one he acted on.',
  secrets: ['Copied the station\'s database at night', 'Left the office for the jetty'],
  knows: ['The ringing hut was empty at 22:40', 'Nobody came down to the jetty 22:43–22:58'],
  doesNotKnow: ['That Rakel had decided to let him have the series'],
  baseline: { trust: 45, stress: 35 },
  shutdownStress: 85,
  opening: L(
    'Detective. The man from the university, with a laptop, on an island of birders. Ask what you like. I’d like to be on Monday’s boat.',
    'Komiser. Kuşçularla dolu bir adada, dizüstüyle gelmiş üniversiteli adam. Ne isterseniz sorun. Pazartesi teknesinde olmak istiyorum.',
    'Der Mann von der Universität, mit Laptop, auf einer Insel voller Vogelkundler. Fragen Sie, was Sie wollen. Ich würde gern das Boot am Montag nehmen.',
  ),
  deflections: [
    L('Rephrase that, please. I like a clean question.', 'Soruyu bir daha kurun, lütfen. Temiz soruları severim.', 'Formulieren Sie das bitte um. Ich mag saubere Fragen.'),
    L('Ask me about the data. That I can answer precisely.', 'Bana veriyi sorun. Ona kesin cevap verebilirim.', 'Fragen Sie mich nach den Daten. Darauf kann ich präzise antworten.'),
  ],
  dismissals: [
    L('Not significant, Detective.', 'Anlamlı değil, Komiser.', 'Nicht signifikant.'),
    L('(He polishes his glasses on his scarf.) A sample of one.', '(Gözlüğünü atkısıyla siler.) Örneklem: bir.', '(Er putzt seine Brille am Schal.) Eine Stichprobe von eins.'),
    L('That wouldn’t survive peer review.', 'Bu hakem değerlendirmesinden geçmez.', 'Das käme an keinem Gutachter vorbei.'),
    L('Noise. Not signal.', 'Gürültü. Sinyal değil.', 'Rauschen. Kein Signal.'),
    L('That’s an anecdote, not a dataset.', 'Bu bir anekdot, veri seti değil.', 'Das ist eine Anekdote, kein Datensatz.'),
    L('I don’t see the correlation.', 'Bağıntıyı göremiyorum.', 'Ich sehe keine Korrelation.'),
  ],
  resists: [
    L('(The glasses stop halfway to the scarf.) One data point. I’d want the whole series before I concluded anything.', '(Gözlük atkıya varmadan durur.) Tek bir veri noktası. Bir sonuca varmadan önce serinin tamamını görmek isterim.', '(Die Brille hält auf halbem Weg zum Schal inne.) Ein Datenpunkt. Ich würde die ganze Reihe sehen wollen, bevor ich irgendetwas schließe.'),
    L('Show me the rest of the distribution.', 'Dağılımın geri kalanını gösterin.', 'Zeigen Sie mir den Rest der Verteilung.'),
  ],
  pushback: [L('Shouting doesn’t enlarge the sample.', 'Bağırmak örneklemi büyütmez.', 'Lautstärke vergrößert die Stichprobe nicht.')],
  shutdownLines: [L('I need a minute. Somewhere with a signal.', 'Bir dakikaya ihtiyacım var. Telefonun çektiği bir yerde.', 'Ich brauche eine Minute. Irgendwo mit Empfang.')],
  guarded: [],
  topics: [
    {
      id: 't-night', label: L('His Wednesday night', 'Çarşamba gecesi', 'Seine Mittwochnacht'),
      keywords: [['night', 'wednesday', 'sleep', 'bed', 'dormitory', 'office', 'computer', 'copy', 'gece', 'çarşamba', 'uyku', 'yatak', 'yatakhane', 'ofis', 'bilgisayar', 'kopya', 'nacht', 'mittwoch', 'geschlafen', 'im bett', 'ins bett', 'schlafsaal', 'im büro', 'ins büro', 'dem büro', 'das büro', 'kopie', 'kopiert']],
      description: 'Where Mats says he was on Wednesday night.',
      tiers: [
        {
          stance: 'lie', emotion: 'calm', statements: ['s-sv-mats-bed'],
          line: L(
            'Asleep by ten. Dormitory, top bunk by the window, earplugs in. The wind didn’t wake me; nothing wakes me. I heard about Rakel when Jorunn hammered on the door.',
            'Saat onda uyuyordum. Yatakhane, pencere tarafındaki üst ranza, kulak tıkaçları takılı. Rüzgâr beni uyandırmadı; beni hiçbir şey uyandırmaz. Rakel’in haberini, Jorunn kapıyı yumruklayınca aldım.',
            'Um zehn habe ich geschlafen. Schlafsaal, obere Koje am Fenster, Ohrstöpsel drin. Der Wind hat mich nicht geweckt; mich weckt nichts. Von Rakel habe ich erfahren, als Jorunn an die Tür gehämmert hat.',
          ),
          facts: ['Says he was asleep in the dormitory from ten'],
          claims: [{
            id: 'c-sv-mats-bed', text: L('I was asleep in the dormitory by ten.', 'Saat onda yatakhanede uyuyordum.', 'Um zehn habe ich im Schlafsaal geschlafen.'),
            anchor: L('Asleep by ten.', 'Saat onda uyuyordum.', 'Um zehn habe ich geschlafen.'),
            press: { line: L('(He polishes his glasses on his scarf.) Sea air. I sleep like a log out here. Ask my wife.', '(Gözlüğünü atkısıyla siler.) Deniz havası. Burada kütük gibi uyurum. Karıma sorun.', '(Er putzt seine Brille am Schal.) Seeluft. Hier draußen schlafe ich wie ein Stein. Fragen Sie meine Frau.') },
            breaks: [{ by: ['d-sv-copy', 'f-sv-pc-copy', 'ev-sv-pclog', 'f-sv-earplugs'] }],
          }],
        },
        {
          stance: 'lie', emotion: 'anxious', statements: ['s-sv-mats-sat'], stress: 15,
          line: L(
            '(He takes his glasses off.) Fine. I was in the office from half past nine, copying the station’s database to my own drive. It finished at ten past twelve. I sat with it the whole time. I never went near the tower.',
            '(Gözlüğünü çıkarır.) Peki. Dokuz buçuktan itibaren ofisteydim, istasyonun veritabanını kendi diskime kopyalıyordum. On ikiyi on geçe bitti. Bütün o süre başında oturdum. Kuleye yaklaşmadım bile.',
            '(Er nimmt die Brille ab.) Schön. Ich war ab halb zehn im Büro und habe die Datenbank der Station auf meine eigene Festplatte kopiert. Um zehn nach zwölf war es fertig. Ich saß die ganze Zeit dabei. In die Nähe des Turms bin ich nicht gekommen.',
          ),
          facts: ['Admits he copied the database in the office; says he sat with it the whole time'],
          claims: [
            {
              id: 'c-sv-mats-copy', text: L('I copied the station’s database to my own drive.', 'İstasyonun veritabanını kendi diskime kopyaladım.', 'Ich habe die Datenbank der Station auf meine eigene Festplatte kopiert.'),
              anchor: L('copying the station’s database to my own drive', 'istasyonun veritabanını kendi diskime kopyalıyordum', 'die Datenbank der Station auf meine eigene Festplatte kopiert'),
              facts: ['f-sv-mats-copy'],
              press: { line: L('She’d taken the series back. Thirty-four autumns of arrival dates, the best series in the north. Copying it isn’t publishing it.', 'Seriyi geri almıştı. Otuz dört sonbaharın geliş tarihleri; kuzeyin en iyi serisi. Kopyalamak yayımlamak demek değil.', 'Sie hatte mir die Reihe wieder weggenommen. Vierunddreißig Herbste Ankunftsdaten, die beste Reihe im Norden. Kopieren ist nicht veröffentlichen.') },
            },
            {
              id: 'c-sv-mats-sat', text: L('I sat with the copy the whole time.', 'Kopyalama boyunca başında oturdum.', 'Ich saß die ganze Zeit bei der Kopie.'),
              anchor: L('I sat with it the whole time.', 'Bütün o süre başında oturdum.', 'Ich saß die ganze Zeit dabei.'),
              breaks: [{ by: ['f-sv-pc-idle', 'f-sv-mats-seen', 'f-sv-mast-mats'] }],
            },
          ],
        },
        {
          stance: 'truth', emotion: 'distressed', statements: ['s-sv-mats-jetty'], stress: 15,
          line: L(
            '(He leaves the glasses off.) There’s no signal in the house. At twenty to eleven I walked to the end of the jetty and rang my wife: a quarter of an hour in that wind. On the way I passed the ringing hut. Light on, door open, nobody in.',
            '(Gözlüğü geri takmaz.) Evde telefon çekmiyor. On bire yirmi kala iskelenin ucuna yürüdüm, karımı aradım; o rüzgârda çeyrek saat. Yolda halkalama kulübesinin önünden geçtim. Işık yanıyor, kapı açık, içeride kimse yok.',
            '(Er setzt die Brille nicht wieder auf.) Im Haus gibt es keinen Empfang. Um zwanzig vor elf bin ich ans Ende des Anlegers gegangen und habe meine Frau angerufen: eine Viertelstunde, bei dem Wind. Auf dem Weg kam ich an der Beringungshütte vorbei. Licht an, Tür offen, niemand drin.',
          ),
          facts: ['Rang his wife from the jetty 22:43–22:58; the ringing hut was empty at 22:40'],
          claims: [
            {
              id: 'c-sv-mats-jetty', text: L('At twenty to eleven I went to the end of the jetty and rang my wife.', 'On bire yirmi kala iskelenin ucuna gidip karımı aradım.', 'Um zwanzig vor elf bin ich ans Ende des Anlegers gegangen und habe meine Frau angerufen.'),
              anchor: L('At twenty to eleven I walked to the end of the jetty and rang my wife', 'On bire yirmi kala iskelenin ucuna yürüdüm, karımı aradım', 'Um zwanzig vor elf bin ich ans Ende des Anlegers gegangen und habe meine Frau angerufen'),
              facts: ['f-sv-mats-jetty'],
            },
            {
              id: 'c-sv-mats-hut', text: L('On the way the ringing hut was lit and empty.', 'Yolda halkalama kulübesi ışıklı ve boştu.', 'Auf dem Weg war die Beringungshütte hell und leer.'),
              anchor: L('Light on, door open, nobody in.', 'Işık yanıyor, kapı açık, içeride kimse yok.', 'Licht an, Tür offen, niemand drin.'),
              facts: ['f-sv-hut-empty'],
            },
            {
              id: 'c-sv-mats-alone', text: L('Nobody came down to the jetty while I was there.', 'Ben oradayken iskeleye kimse inmedi.', 'Solange ich da war, kam niemand zum Anleger herunter.'),
              press: {
                line: L('I’d have seen a torch. It’s the only light on that side of the island, apart from the boatman’s window.', 'El feneri olsa görürdüm. Adanın o tarafında teknecinin penceresinden başka ışık yok.', 'Ich hätte eine Taschenlampe gesehen. Auf der Seite der Insel ist das das einzige Licht, außer dem Fenster des Bootsmanns.'),
                facts: ['f-sv-jetty-alone'],
              },
            },
          ],
        },
      ],
    },
    {
      id: 't-paper', label: L('The paper', 'Makale', 'Der Aufsatz'),
      keywords: [['paper', 'series', 'data', 'dean', 'letter', 'consent', 'makale', 'seri', 'veri', 'dekan', 'mektup', 'izin', 'artikel', 'aufsatz', 'veröffentlich', 'messreihe', 'daten', 'den brief', 'der brief', 'dem brief', 'einen brief', 'briefumschlag', 'zustimmung', 'erlaubnis']],
      description: 'Mats on the station’s series and Rakel’s letter to his dean.',
      tiers: [{
        stance: 'truth', emotion: 'guarded',
        line: L(
          'She gave me the series in 2019 and took it back last month; wrote to my dean. Academic manners. I’d have won in the end. Nobody owns thirty-four years of thrushes.',
          'Seriyi 2019’da bana verdi, geçen ay geri aldı; dekanıma yazdı. Akademik görgü. Sonunda ben kazanırdım. Otuz dört yıllık ardıç kuşlarının sahibi olmaz.',
          'Sie hat mir die Reihe 2019 gegeben und sie mir letzten Monat wieder weggenommen; hat an meinen Dekan geschrieben. Akademische Umgangsformen. Am Ende hätte ich gewonnen. Vierunddreißig Jahre Drosseln gehören niemandem.',
        ),
        facts: ['Rakel refused him the series and wrote to his dean'],
        claims: [{
          id: 'c-sv-mats-dean', text: L('Rakel took the series back and wrote to my dean.', 'Rakel seriyi geri aldı ve dekanıma yazdı.', 'Rakel hat mir die Reihe weggenommen und an meinen Dekan geschrieben.'),
          anchor: L('took it back last month; wrote to my dean', 'geçen ay geri aldı; dekanıma yazdı', 'sie mir letzten Monat wieder weggenommen; hat an meinen Dekan geschrieben'),
          facts: ['f-sv-mats-refused'],
          press: { line: L('(He polishes his glasses.) The thrushes come nine days earlier than in 1992. That’s the paper. That’s the whole paper.', '(Gözlüğünü siler.) Ardıç kuşları 1992’ye göre dokuz gün erken geliyor. Makale bu. Makalenin tamamı bu.', '(Er putzt seine Brille.) Die Drosseln kommen neun Tage früher als 1992. Das ist der Aufsatz. Das ist der ganze Aufsatz.') },
        }],
      }],
    },
    {
      id: 't-birds', label: L('Her birds', 'Kuşları', 'Ihre Vögel'),
      keywords: [['birds', 'wryneck', 'cuckoo', 'name', 'notebook', 'kuş', 'boyunçeviren', 'guguk', 'isim', 'defter', 'vögel', 'vogel', 'wendehals', 'kuckuck', 'namen', 'notizbuch']],
      description: 'What Rakel called Mats.',
      v2: { requires: { deductions: ['d-sv-key'] } },
      tiers: [{
        stance: 'truth', emotion: 'calm',
        line: L(
          'She called me a wryneck once, the autumn I first came. A bird that twists its head right round and hisses when you hold it. I took it as a compliment. (He polishes his glasses.) Apparently it wasn’t one.',
          'İlk geldiğim sonbahar bana bir keresinde boyunçeviren dedi. Elinde tutunca başını tamamen çevirip yılan gibi tıslayan bir kuş. Övgü sandım. (Gözlüğünü atkısıyla siler.) Anlaşılan değilmiş.',
          'Sie hat mich einmal einen Wendehals genannt, in dem Herbst, als ich zum ersten Mal kam. Ein Vogel, der den Kopf ganz herumdreht und zischt, wenn man ihn in der Hand hält. Ich habe es als Kompliment genommen. (Er putzt seine Brille.) Offenbar war es keins.',
        ),
        facts: ['Rakel once called him a wryneck'],
        claims: [{
          id: 'c-sv-mats-wryneck', text: L('Rakel once called me a wryneck.', 'Rakel bir keresinde bana boyunçeviren dedi.', 'Rakel hat mich einmal einen Wendehals genannt.'),
          anchor: L('She called me a wryneck once', 'bana bir keresinde boyunçeviren dedi', 'Sie hat mich einmal einen Wendehals genannt'),
          facts: ['f-sv-mats-wryneck'],
        }],
      }],
    },
    {
      id: 't-people', label: L('The others', 'Ötekiler', 'Die anderen'),
      keywords: [['jorunn', 'arne', 'liv', 'people', 'others', 'colleagues', 'ring', 'ötekiler', 'insanlar', 'halka', 'leute', 'andere', 'kollegen', 'beringung']],
      description: 'Mats on the others on the island.',
      tiers: [{
        stance: 'truth', emotion: 'calm',
        line: L(
          'Jorunn runs the place; Rakel let her. Arne mends everything and says nothing. The girl, Liv, counts calls on her own little machine when she thinks nobody is looking.',
          'Burayı Jorunn yönetiyor; Rakel izin veriyordu. Arne her şeyi tamir eder, hiçbir şey söylemez. O kız, Liv, kimse bakmıyor sanınca kendi küçük makinesiyle ötüş sayıyor.',
          'Jorunn führt den Laden; Rakel ließ sie. Arne repariert alles und sagt nichts. Das Mädchen, Liv, zählt Rufe mit ihrer eigenen kleinen Maschine, wenn sie glaubt, dass keiner hinsieht.',
        ),
        facts: ['Describes the others on the island'],
        claims: [{
          id: 'c-sv-mats-people', text: L('Jorunn runs the station.', 'İstasyonu Jorunn yönetiyor.', 'Jorunn leitet die Station.'),
          anchor: L('Jorunn runs the place', 'Burayı Jorunn yönetiyor', 'Jorunn führt den Laden'),
          press: {
            line: L('(He polishes his glasses.) She’s worn a falcon ring on her little finger since last summer. Not since Thursday, now I think of it.', '(Gözlüğünü siler.) Geçen yazdan beri serçe parmağında bir doğan halkası taşıyordu. Şimdi düşünüyorum da, perşembeden beri yok.', '(Er putzt seine Brille.) Seit letztem Sommer trägt sie einen Falkenring am kleinen Finger. Seit Donnerstag nicht mehr, jetzt, wo ich darüber nachdenke.'),
            facts: ['f-sv-ring-finger'],
            requires: { deductions: ['d-sv-time'] },
          },
        }],
      }],
    },
  ],
  v2: { patience: 3 },
};

export const arne: SuspectDef = {
  id: 'arne',
  name: 'Arne Rønning',
  age: 61,
  occupation: L('Boatman and caretaker, Skarvøy bird observatory', 'Skarvøy kuş gözlem istasyonunun teknecisi ve bakımcısı', 'Bootsmann und Hausmeister, Vogelwarte Skarvøy'),
  relationship: L('Took Rakel out and back for thirty-three years', 'Otuz üç yıl Rakel’i götürüp getirdi', 'Hat Rakel dreiunddreißig Jahre lang hinaus- und zurückgefahren'),
  initials: 'AR',
  portraitTone: '#3d4246',
  background: 'Islander; the station\'s boatman since April 1993. His wife Eva has been on the long-stay ward of Hallstedt hospital since March. Station rule: never take the boat out alone at night.',
  personality: 'Quiet, stubborn, kind in deeds rather than words.',
  speakingStyle: 'Short sentences, weather and rope words. Ties a knot in a short piece of cord and undoes it.',
  vulnerabilities: 'Eva; his job; the boat.',
  publicProfile: L('The station’s boatman. Lives in the cabin at the jetty.', 'İstasyonun teknecisi. İskeledeki kulübede oturuyor.', 'Der Bootsmann der Station. Wohnt in der Hütte am Anleger.'),
  claimedAlibi: L('In his cabin by ten; the boat never left the jetty.', 'Saat onda kulübesindeymiş; tekne iskeleden hiç ayrılmamış.', 'Ab zehn in seiner Hütte; das Boot hat den Anleger nie verlassen.'),
  actualWhereabouts: 'Cabin; the ward rang at 22:41; down to the boat at 22:50 (saw Mats at the end of the jetty); off the jetty 23:05; ward 23:52–04:30; back 05:25; moored in the dark with half hitches.',
  motive: 'None anyone could name, except a job he broke the rules of.',
  secrets: ['Took the boat across alone at night'],
  knows: ['Mats was on the jetty at 22:50', 'Jorunn climbed with Rakel every June', 'Jorunn handled the donor\'s letter'],
  doesNotKnow: ['Anything that happened at the tower'],
  baseline: { trust: 50, stress: 35 },
  shutdownStress: 85,
  opening: L(
    'Detective. I took her across this morning, under a sheet. Thirty-three years I’ve had her in that boat. Ask.',
    'Komiser. Bu sabah onu bir çarşafın altında karşıya geçirdim. Otuz üç yıl o teknede taşıdım onu. Sorun.',
    'Ich hab sie heute Morgen rübergefahren, unter einem Laken. Dreiunddreißig Jahre hatte ich sie in dem Boot. Fragen Sie.',
  ),
  deflections: [
    L('Say it plain. I’m a boatman.', 'Düz söyleyin. Ben tekneciyim.', 'Sagen Sie’s gerade heraus. Ich bin Bootsmann.'),
    L('Ask me about the boat, or the weather. Those I know.', 'Bana tekneyi sorun ya da havayı. Onları bilirim.', 'Fragen Sie mich nach dem Boot oder nach dem Wetter. Davon versteh ich was.'),
  ],
  dismissals: [
    L('That won’t hold in a swell.', 'Bu ölü dalgada tutmaz.', 'Das hält in keiner Dünung.'),
    L('(He ties a knot in the cord and pulls it tight.) No.', '(İpe bir düğüm atıp sıkıca çeker.) Hayır.', '(Er knotet die Schnur und zieht sie fest.) Nein.'),
    L('Wrong side of the island.', 'Adanın yanlış tarafı.', 'Falsche Seite der Insel.'),
    L('That’s weed in the net. No fish.', 'Bu ağa takılmış yosun. Balık yok.', 'Das ist Tang im Netz. Kein Fisch.'),
    L('In the lee, maybe. Not out here.', 'Rüzgâraltında belki. Burada değil.', 'Im Lee vielleicht. Hier draußen nicht.'),
    L('I don’t read papers. I read water.', 'Ben kâğıt okumam. Su okurum.', 'Ich lese keine Papiere. Ich lese Wasser.'),
  ],
  resists: [
    L('(He stops with the knot half made.) That’s one line. A boat wants two before you leave her.', '(Düğüm yarımken durur.) Bu tek bir halat. Tekne, başından ayrılmadan önce iki halat ister.', '(Er hält mit dem halb fertigen Knoten inne.) Das ist eine Leine. Ein Boot will zwei, bevor man es allein lässt.'),
    L('Bring me the rest of the rope.', 'Halatın gerisini getirin.', 'Bringen Sie mir den Rest der Leine.'),
  ],
  pushback: [L('Shout at the sea, Detective. It listens as well as I do.', 'Denize bağırın, Komiser. O da benim kadar dinler.', 'Schreien Sie das Meer an. Es hört so gut zu wie ich.')],
  shutdownLines: [L('I need to see to the boat.', 'Tekneye bakmam lazım.', 'Ich muss nach dem Boot sehen.')],
  guarded: [],
  topics: [
    {
      id: 't-night', label: L('His Wednesday night', 'Çarşamba gecesi', 'Seine Mittwochnacht'),
      keywords: [['night', 'wednesday', 'boat', 'cabin', 'sleep', 'jetty', 'crossing', 'gece', 'çarşamba', 'tekne', 'kulübe', 'uyku', 'iskele', 'geçiş', 'nacht', 'mittwoch', 'das boot', 'dem boot', 'bootes', 'kajüte', 'hütte', 'geschlafen', 'steg', 'überfahrt']],
      description: 'Where Arne and the boat were on Wednesday night.',
      tiers: [
        {
          stance: 'lie', emotion: 'guarded', statements: ['s-sv-arne-boat'],
          line: L(
            'In my cabin by ten. The boat sat on her lines all night. In a south-westerly you don’t take her out; you look her over and you go to bed.',
            'Saat onda kulübemdeydim. Tekne bütün gece halatlarında durdu. Lodosta tekne çıkarılmaz; bir göz atarsın, sonra yatarsın.',
            'Um zehn in meiner Hütte. Das Boot lag die ganze Nacht an seinen Leinen. Bei Südwest fährt man nicht raus; man sieht noch mal nach ihm und geht ins Bett.',
          ),
          facts: ['Says the boat never left the jetty and he slept in his cabin'],
          claims: [{
            id: 'c-sv-arne-boat', text: L('The boat never left the jetty.', 'Tekne iskeleden hiç ayrılmadı.', 'Das Boot hat den Anleger nie verlassen.'),
            anchor: L('The boat sat on her lines all night.', 'Tekne bütün gece halatlarında durdu.', 'Das Boot lag die ganze Nacht an seinen Leinen.'),
            press: { line: L('(He ties a knot in the cord.) Thirty-three years. I know where she is without looking.', '(İpe bir düğüm atar.) Otuz üç yıl. Bakmadan nerede olduğunu bilirim.', '(Er knotet die Schnur.) Dreiunddreißig Jahre. Ich weiß, wo es liegt, ohne hinzusehen.') },
            breaks: [{ by: ['d-sv-boat', 'f-sv-hours', 'f-sv-knot', 'f-sv-salt', 'ev-sv-track', 'f-sv-track', 'f-sv-oilskin'] }],
          }],
        },
        {
          stance: 'lie', emotion: 'anxious', statements: ['s-sv-arne-round'], stress: 15,
          line: L(
            '(He pulls the knot tight.) All right. She went out. At eleven I took her round to the lee to bring the south nets in before the gale. Back by half past. That’s all.',
            '(Düğümü sıkıca çeker.) Peki. Tekne çıktı. On birde fırtınadan önce güney ağlarını toplamak için rüzgâraltına dolaştırdım. Buçukta dönmüştüm. Hepsi bu.',
            '(Er zieht den Knoten fest.) Also gut. Es war draußen. Um elf hab ich es ins Lee gebracht, um die Südnetze vor dem Sturm einzuholen. Um halb zwölf zurück. Das ist alles.',
          ),
          facts: ['Now says he took the boat round the island to bring in the south nets'],
          claims: [{
            id: 'c-sv-arne-round', text: L('At eleven I took the boat round to the lee to bring the south nets in.', 'On birde güney ağlarını toplamak için tekneyi rüzgâraltına dolaştırdım.', 'Um elf habe ich das Boot ins Lee gebracht, um die Südnetze einzuholen.'),
            anchor: L('At eleven I took her round to the lee to bring the south nets in', 'On birde fırtınadan önce güney ağlarını toplamak için rüzgâraltına dolaştırdım', 'Um elf hab ich es ins Lee gebracht'),
            breaks: [{ by: ['f-sv-track', 'ev-sv-track', 'f-sv-ward-2352', 'ev-sv-wardlog', 'f-sv-call-2241', 'd-sv-arne', 'f-sv-arne-ward', 'f-sv-net-board'] }],
          }],
        },
        {
          stance: 'truth', emotion: 'grieving', statements: ['s-sv-arne-ward'], stress: 20,
          line: L(
            '(The cord goes still.) Eva. The ward rang at twenty to eleven: tonight, maybe. I took the boat across alone in that sea. Thirty-three years and never alone at night; Rakel would have had my job. I held Eva’s hand till half four.',
            '(İp elinde hareketsiz kalır.) Eva. Servis on bire yirmi kala aradı: bu gece olabilir, dediler. O denizde tekneyle tek başıma geçtim. Otuz üç yılda geceleyin bir kez bile tek başıma çıkmadım; Rakel beni işten atardı. Dört buçuğa kadar Eva’nın elini tuttum.',
            '(Die Schnur liegt still.) Eva. Die Klinik hat um zwanzig vor elf angerufen: heute Nacht vielleicht. Ich bin allein mit dem Boot rüber, bei der See. Dreiunddreißig Jahre und nie allein bei Nacht; Rakel hätte mich rausgeworfen. Ich hab Evas Hand gehalten bis halb fünf.',
          ),
          facts: ['The ward rang at 22:41; crossed alone to his wife and sat with her until 04:30'],
          claims: [
            {
              id: 'c-sv-arne-ward', text: L('The ward rang at twenty to eleven and I crossed alone to my wife.', 'Servis on bire yirmi kala aradı; karıma tek başıma geçtim.', 'Die Klinik hat um zwanzig vor elf angerufen, und ich bin allein zu meiner Frau rübergefahren.'),
              anchor: L('The ward rang at twenty to eleven', 'Servis on bire yirmi kala aradı', 'Die Klinik hat um zwanzig vor elf angerufen'),
              facts: ['f-sv-arne-ward'],
            },
            {
              id: 'c-sv-arne-mats', text: L('Going down to the boat, I saw the professor on the jetty.', 'Tekneye inerken profesörü iskelede gördüm.', 'Auf dem Weg zum Boot hab ich den Professor auf dem Anleger gesehen.'),
              press: {
                line: L('Ten to eleven. He was at the very end with his phone held up into the wind, like a man feeding gulls.', 'On bire on kala. En uçtaydı; telefonunu rüzgâra doğru kaldırmıştı, martı besleyen bir adam gibi.', 'Zehn vor elf. Er stand ganz vorn am Ende, das Handy hoch in den Wind gehalten, wie einer, der Möwen füttert.'),
                facts: ['f-sv-mats-seen'],
              },
            },
          ],
        },
      ],
    },
    {
      id: 't-rakel', label: L('Rakel', 'Rakel', 'Rakel'),
      keywords: [['rakel', 'warden', 'years', 'cliff', 'falcons', 'rope', 'rakel', 'müdür', 'yıl', 'yar', 'doğan', 'ip', 'leiterin', 'jahre', 'klippe', 'falken', 'seil']],
      description: 'Arne on Rakel.',
      tiers: [{
        stance: 'truth', emotion: 'grieving',
        line: L(
          'Thirty-three years I took her out and back. She never once said thank you and never once forgot my birthday. Any weather, she stood in the bow with her glasses up.',
          'Otuz üç yıl onu götürüp getirdim. Bir kez olsun teşekkür etmedi, bir kez olsun doğum günümü unutmadı. Hava ne olursa olsun pruvada durur, dürbünü gözünde olurdu.',
          'Dreiunddreißig Jahre hab ich sie rausgefahren und zurück. Nicht ein Mal hat sie danke gesagt, und nicht ein Mal hat sie meinen Geburtstag vergessen. Bei jedem Wetter stand sie im Bug, das Fernglas oben.',
        ),
        facts: ['Took Rakel out and back for thirty-three years'],
        claims: [{
          id: 'c-sv-arne-years', text: L('I took Rakel out and back for thirty-three years.', 'Otuz üç yıl Rakel’i götürüp getirdim.', 'Ich habe Rakel dreiunddreißig Jahre lang rausgefahren und zurück.'),
          anchor: L('Thirty-three years I took her out and back.', 'Otuz üç yıl onu götürüp getirdim.', 'Dreiunddreißig Jahre hab ich sie rausgefahren und zurück.'),
          press: {
            line: L('(He ties a knot in the cord.) Every June she went down the north cliff on the rope for the falcons. Jorunn went with her. Nobody else would.', '(İpe bir düğüm atar.) Her haziran doğanlar için iple kuzey yardan inerdi. Jorunn da onunla inerdi. Başka kimse inmezdi.', '(Er knotet die Schnur.) Jeden Juni ist sie am Seil die Nordklippe runter, zu den Falken. Jorunn ging mit. Sonst wollte keiner.'),
            facts: ['f-sv-climb-jv'],
            requires: { deductions: ['d-sv-key'] },
          },
        }],
      }],
    },
    {
      id: 't-boat', label: L('The new engine', 'Yeni motor', 'Der neue Motor'),
      keywords: [['engine', 'money', 'donor', 'board', 'boat', 'motor', 'para', 'bağış', 'kurul', 'tekne', 'bootsmotor', 'der motor', 'neuen motor', 'neue motor', 'das geld', 'ihr geld', 'sein geld', 'kein geld', 'um geld', 'viel geld', 'geldes', 'geldsorgen', 'spender', 'spende', 'vorstand', 'das boot', 'dem boot', 'bootes']],
      description: 'Where the boat’s new engine came from.',
      v2: { requires: { deductions: ['d-sv-arne'] } },
      tiers: [{
        stance: 'truth', emotion: 'calm',
        line: L(
          'The new engine came last August. An anonymous donor, Jorunn said; she handled the letter. Rakel never asked who. I never ask anything.',
          'Yeni motor geçen ağustos geldi. Adı verilmeyen bir bağışçı, dedi Jorunn; mektubu o halletti. Rakel kim diye hiç sormadı. Ben zaten hiçbir şey sormam.',
          'Der neue Motor kam letzten August. Ein anonymer Spender, sagte Jorunn; sie hat den Brief erledigt. Rakel hat nie gefragt, wer. Ich frag nie was.',
        ),
        facts: ['An anonymous donor paid for the engine; Jorunn handled the letter'],
        claims: [{
          id: 'c-sv-arne-engine', text: L('An anonymous donor paid for the new engine last summer.', 'Yeni motoru geçen yaz adı verilmeyen bir bağışçı ödedi.', 'Ein anonymer Spender hat letzten Sommer den neuen Motor bezahlt.'),
          anchor: L('An anonymous donor, Jorunn said', 'Adı verilmeyen bir bağışçı, dedi Jorunn', 'Ein anonymer Spender, sagte Jorunn'),
          facts: ['f-sv-donation'],
        }],
      }],
    },
  ],
  v2: { patience: 4 },
};

export const liv: SuspectDef = {
  id: 'liv',
  name: 'Liv Sandberg',
  age: 20,
  occupation: L('Volunteer ringer, autumn season', 'Gönüllü halkalamacı, sonbahar dönemi', 'Freiwillige Beringerin, Herbstsaison'),
  relationship: L('Volunteer since August; found Rakel at 06:10', 'Ağustostan beri gönüllü; Rakel’i 06:10’da buldu', 'Freiwillige seit August; fand Rakel um 06:10'),
  initials: 'LS',
  portraitTone: '#454a4e',
  background: 'Came to Skarvøy on 3 August 2026 for the autumn season. Wants a place on the ornithology course in Tromsø; Rakel was to write her reference. Station rule since 2019: no volunteer outside alone after dark. Goes out on the heath at night with her own recorder.',
  personality: 'Earnest, exact about birds, frightened, honest by nature.',
  speakingStyle: 'Quick, breathless, technical about calls. Chews the toggle of her hood string.',
  vulnerabilities: 'Her reference; Rakel; that she heard it and did nothing.',
  publicProfile: L('Volunteer ringer. Found Rakel at the foot of the tower at 06:10.', 'Gönüllü halkalamacı. Rakel’i 06:10’da kulenin dibinde buldu.', 'Freiwillige Beringerin. Fand Rakel um 06:10 am Fuß des Turms.'),
  claimedAlibi: L('Asleep until the wind woke her at 23:30; then cribbage with Jorunn until one.', 'Rüzgâr 23:30’da uyandırana kadar uyuyormuş; sonra bire kadar Jorunn’la kâğıt oyunu.', 'Schlief, bis der Wind sie um 23:30 weckte; danach bis eins Cribbage mit Jorunn.'),
  actualWhereabouts: 'On the heath with her recorder 21:50–23:20, four hundred metres from the tower; heard the cry at 22:46; ran in at 23:25 in the rain; Jorunn told her to say the wind woke her; cribbage until 00:58.',
  motive: 'None.',
  secrets: ['Was out on the heath at night with her recorder', 'Heard the cry at 22:46 and did nothing'],
  knows: ['A cry and a fall at 22:46', 'Jorunn told her what to say'],
  doesNotKnow: ['Who was on the gallery'],
  baseline: { trust: 55, stress: 45 },
  shutdownStress: 85,
  opening: L(
    'Detective. Sorry, I haven’t slept. I keep seeing her on the rocks. Ask whatever you need.',
    'Komiser. Kusura bakmayın, hiç uyumadım. Gözümün önünden kayalıktaki hâli gitmiyor. Ne gerekiyorsa sorun.',
    'Entschuldigung, ich hab nicht geschlafen. Ich sehe sie immer noch auf den Felsen. Fragen Sie, was Sie brauchen.',
  ),
  deflections: [
    L('I don’t— could you ask that another way?', 'Ben— bunu başka türlü sorabilir misiniz?', 'Ich weiß nicht – können Sie das anders fragen?'),
    L('Ask me about the birds. I know the birds.', 'Bana kuşları sorun. Kuşları bilirim.', 'Fragen Sie mich nach den Vögeln. Die Vögel kenne ich.'),
  ],
  dismissals: [
    L('That’s not a call I know.', 'Bu tanıdığım bir ötüş değil.', 'Den Ruf kenne ich nicht.'),
    L('(She chews the toggle of her hood string.) I don’t— no.', '(Kapüşon ipinin ucunu dişler.) Ben— hayır.', '(Sie kaut auf dem Kordelstopper ihrer Kapuze.) Ich weiß nicht – nein.'),
    L('That’s just wind on the microphone.', 'Bu sadece mikrofona çarpan rüzgâr.', 'Das ist nur Wind am Mikrofon.'),
    L('Nothing on the spectrogram there.', 'Spektrogramda orada bir şey yok.', 'Da ist nichts im Spektrogramm.'),
    L('I’d have to play it back. It isn’t there.', 'Geri sarıp dinlemem lazım. Orada yok.', 'Da müsste ich zurückspulen. Das ist nicht drauf.'),
    L('Jorunn would know. I’ve only been here since August.', 'Onu Jorunn bilir. Ben ağustostan beri buradayım.', 'Jorunn wüsste das. Ich bin erst seit August hier.'),
  ],
  resists: [
    L('(The toggle drops from her teeth.) That’s one call. You can’t name a bird from one call.', '(İpin ucu dişlerinin arasından düşer.) Bu tek bir ötüş. Tek bir ötüşten kuşun adı konmaz.', '(Der Kordelstopper fällt ihr aus dem Mund.) Das ist ein Ruf. Nach einem Ruf kann man keinen Vogel bestimmen.'),
    L('Play me the whole night.', 'Bana bütün geceyi dinletin.', 'Spielen Sie mir die ganze Nacht vor.'),
  ],
  pushback: [L('Please don’t shout. I’ll tell you. I’m trying.', 'Lütfen bağırmayın. Anlatacağım. Uğraşıyorum.', 'Bitte schreien Sie nicht. Ich sag’s Ihnen ja. Ich versuch’s.')],
  shutdownLines: [L('Can I go outside for a minute?', 'Bir dakika dışarı çıkabilir miyim?', 'Kann ich kurz rausgehen?')],
  guarded: [],
  topics: [
    {
      id: 't-night', label: L('Her Wednesday night', 'Çarşamba gecesi', 'Ihre Mittwochnacht'),
      keywords: [['night', 'wednesday', 'sleep', 'wind', 'cribbage', 'heath', 'recorder', 'gece', 'çarşamba', 'uyku', 'rüzgâr', 'krib', 'kâğıt', 'iskambil', 'fundalık', 'kayıt', 'nacht', 'mittwoch', 'geschlafen', 'der wind', 'den wind', 'windes', 'heide', 'rekorder', 'aufnahmegerät']],
      description: 'Where Liv was on Wednesday night.',
      tiers: [
        {
          stance: 'lie', emotion: 'anxious', statements: ['s-sv-liv-slept'],
          line: L(
            'I was asleep. The wind woke me about half past eleven and I went down; Jorunn was still up, by the stove. We played cribbage till one. She beat me.',
            'Uyuyordum. Rüzgâr beni on bir buçuk gibi uyandırdı, aşağı indim; Jorunn hâlâ uyanıktı, sobanın yanındaydı. Bire kadar kâğıt oynadık. Beni yendi.',
            'Ich habe geschlafen. Gegen halb zwölf hat mich der Wind geweckt, und ich bin runter; Jorunn war noch auf, am Ofen. Wir haben bis eins Cribbage gespielt. Sie hat gewonnen.',
          ),
          facts: ['Says she slept until 23:30, then played cribbage with Jorunn until one'],
          claims: [
            {
              id: 'c-sv-liv-slept', text: L('I was asleep until the wind woke me at half past eleven.', 'Rüzgâr on bir buçukta uyandırana kadar uyuyordum.', 'Ich habe geschlafen, bis mich der Wind um halb zwölf geweckt hat.'),
              anchor: L('I was asleep.', 'Uyuyordum.', 'Ich habe geschlafen.'),
              press: { line: L('(She chews the toggle of her hood string.) The dormitory’s right under the roof. You hear every gust.', '(Kapüşon ipinin ucunu dişler.) Yatakhane tam çatının altında. Her rüzgârı duyarsınız.', '(Sie kaut auf dem Kordelstopper ihrer Kapuze.) Der Schlafsaal ist direkt unterm Dach. Da hört man jede Böe.') },
              breaks: [{ by: ['ev-sv-recorder', 'f-sv-recorder-ls', 'f-sv-boots', 'ev-sv-recording', 'f-sv-rec-whisper', 'd-sv-liv'] }],
            },
            {
              id: 'c-sv-liv-cards', text: L('Then I played cribbage with Jorunn until one.', 'Sonra bire kadar Jorunn’la kâğıt oynadım.', 'Danach habe ich bis eins mit Jorunn Cribbage gespielt.'),
              anchor: L('We played cribbage till one.', 'Bire kadar kâğıt oynadık.', 'Wir haben bis eins Cribbage gespielt.'),
              facts: ['f-sv-cards'],
            },
          ],
        },
        {
          stance: 'truth', emotion: 'distressed', statements: ['s-sv-liv-heath'], revealsEvidence: ['ev-sv-recording'], stress: 20,
          line: L(
            '(The toggle drops.) I was out on the heath with my recorder from ten to ten. Volunteers aren’t allowed out alone at night. At a quarter to eleven something screamed by the tower and hit the ground. I thought a gull, and the boathouse door.',
            '(İpin ucu düşer.) Ona on kala kayıt cihazımla fundalığa çıktım. Gönüllülerin geceleyin tek başına dışarı çıkması yasak. On bire çeyrek kala kulenin orada bir şey çığlık attı ve yere düştü. Martı sandım, bir de kayıkhanenin kapısı.',
            '(Der Kordelstopper fällt ihr aus dem Mund.) Ich war ab zehn vor zehn mit meinem Aufnahmegerät draußen in der Heide. Freiwillige dürfen nachts nicht allein raus. Um Viertel vor elf hat beim Turm etwas geschrien und ist auf den Boden geschlagen. Ich dachte, eine Möwe, und die Tür vom Bootshaus.',
          ),
          facts: ['Was on the heath with her recorder from 21:50; heard a cry and a fall at 22:46; hands over the recording'],
          claims: [
            {
              id: 'c-sv-liv-heath', text: L('I was out on the heath with my recorder from ten to ten.', 'Ona on kala kayıt cihazımla fundalığa çıktım.', 'Ich war ab zehn vor zehn mit meinem Aufnahmegerät draußen in der Heide.'),
              anchor: L('I was out on the heath with my recorder from ten to ten.', 'Ona on kala kayıt cihazımla fundalığa çıktım.', 'Ich war ab zehn vor zehn mit meinem Aufnahmegerät draußen in der Heide.'),
              facts: ['f-sv-liv-heath'],
            },
            {
              id: 'c-sv-liv-scream', text: L('At a quarter to eleven something screamed by the tower and hit the ground.', 'On bire çeyrek kala kulenin orada bir şey çığlık attı ve yere düştü.', 'Um Viertel vor elf hat beim Turm etwas geschrien und ist auf den Boden geschlagen.'),
              anchor: L('At a quarter to eleven something screamed by the tower and hit the ground.', 'On bire çeyrek kala kulenin orada bir şey çığlık attı ve yere düştü.', 'Um Viertel vor elf hat beim Turm etwas geschrien und ist auf den Boden geschlagen.'),
              facts: ['f-sv-liv-2246'],
            },
            {
              id: 'c-sv-liv-promise', text: L('When I ran in, Jorunn told me what to say.', 'İçeri koşunca Jorunn bana ne söyleyeceğimi söyledi.', 'Als ich reingerannt kam, hat Jorunn mir gesagt, was ich sagen soll.'),
              press: {
                line: L('She was by the stove. She said, “Say the wind woke you. I won’t tell Rakel.” I was so grateful.', 'Sobanın yanındaydı. “Rüzgâr uyandırdı de. Rakel’e söylemem,” dedi. O kadar minnettar kaldım ki.', 'Sie war am Ofen. Sie sagte: „Sag, der Wind hat dich geweckt. Ich sag’s Rakel nicht.“ Ich war so dankbar.'),
                facts: ['f-sv-liv-promise'],
              },
            },
          ],
        },
      ],
    },
    {
      id: 't-found', label: L('Finding her', 'Onu buluşu', 'Der Fund'),
      keywords: [['found', 'morning', 'rocks', 'nets', 'six', 'torch', 'buldu', 'sabah', 'kayalık', 'ağ', 'altı', 'lamba', 'gefunden', 'morgen', 'felsen', 'netze', 'sechs uhr', 'taschenlampe']],
      description: 'How Liv found Rakel.',
      tiers: [{
        stance: 'truth', emotion: 'grieving',
        line: L(
          'Ten past six, on my way to open the nets. She was on the rocks under the gallery, on her back. Her head torch was off. She never switched it off up there.',
          'Altıyı on geçe, ağları açmaya giderken. Balkonun altında, kayalıkta, sırtüstü yatıyordu. Kafa lambası kapalıydı. Yukarıda onu hiç kapatmazdı.',
          'Zehn nach sechs, auf dem Weg zum Öffnen der Netze. Sie lag auf den Felsen unter der Galerie, auf dem Rücken. Ihre Stirnlampe war aus. Da oben hat sie die nie ausgemacht.',
        ),
        facts: ['Found Rakel at 06:10; her head torch was off'],
        claims: [{
          id: 'c-sv-liv-torch', text: L('Her head torch was switched off.', 'Kafa lambası kapalıydı.', 'Ihre Stirnlampe war ausgeschaltet.'),
          anchor: L('Her head torch was off.', 'Kafa lambası kapalıydı.', 'Ihre Stirnlampe war aus.'),
          facts: ['f-sv-lamp-off'],
        }],
      }],
    },
    {
      id: 't-rakel', label: L('Rakel', 'Rakel', 'Rakel'),
      keywords: [['rakel', 'reference', 'warden', 'course', 'tromsø', 'rakel', 'referans', 'müdür', 'bölüm', 'referenz', 'zeugnis', 'empfehlung', 'leiterin', 'studium']],
      description: 'Liv on Rakel.',
      tiers: [{
        stance: 'truth', emotion: 'grieving',
        line: L(
          'She was going to write my reference for the ornithology course in Tromsø. On Tuesday she said, “The heath’s lovely at night, isn’t it, Liv?” and I went red to the ears.',
          'Tromsø’deki ornitoloji bölümü için referansımı o yazacaktı. Salı günü, “Fundalık geceleri çok güzel, değil mi Liv?” dedi; kulaklarıma kadar kızardım.',
          'Sie wollte mir die Empfehlung schreiben, für den Ornithologiekurs in Tromsø. Am Dienstag sagte sie: „Die Heide ist nachts wunderschön, nicht wahr, Liv?“, und ich bin bis über beide Ohren rot geworden.',
        ),
        facts: ['Rakel was to write her reference; hinted she knew Liv went out at night'],
        claims: [{
          id: 'c-sv-liv-ref', text: L('Rakel was going to write my reference.', 'Referansımı Rakel yazacaktı.', 'Rakel wollte mir die Empfehlung schreiben.'),
          anchor: L('She was going to write my reference', 'referansımı o yazacaktı', 'Sie wollte mir die Empfehlung schreiben'),
          press: { line: L('(She chews the toggle.) She knew I went out. She never said so. She just said the heath was lovely.', '(İpin ucunu dişler.) Dışarı çıktığımı biliyordu. Hiç söylemedi. Sadece fundalığın güzel olduğunu söyledi.', '(Sie kaut auf dem Kordelstopper.) Sie wusste, dass ich rausging. Sie hat es nie gesagt. Sie hat nur gesagt, die Heide sei wunderschön.') },
        }],
      }],
    },
  ],
  v2: { patience: 5 },
};

export const suspects: SuspectDef[] = [mats, arne, jorunn, liv];
