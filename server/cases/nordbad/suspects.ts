// SERVER-ONLY. First Snow — the three people in the interview room (v1 tiers + v2 claim cards).
//   Viggo:  the sauna master, a plumber, seventeen years sober. Few words, all practical. Lies for a structural reason
//           (2009, and the night he never left). Tic: rubs at the soot in the creases of his fingers.
//   Henny:  Elias's mother, a night-ward nurse. Lies that she drove straight home, because she sat in the car park
//           for an hour watching his window. Tic: turns the fob watch pinned to her coat to read it.
//   Marit:  an ice swimmer with a selection test on Monday. Lies that she went to bed, because she broke the club's ban
//           and swam alone in the snow. Tic: blows into her cupped hands.
// Private words (VOICE_GUIDE §6), unique across the game:
//   Viggo  stove, draught, embers / soba, çekiş, kor / Ofen, Zug, Glut
//   Henny  shift, chart, obs / nöbet, dosya, vizit / Schicht, Kurve, Visite
//   Marit  splits, degrees, the cold / derece, kulaç, soğuk / Zwischenzeit, Grad, die Kälte
import type { SuspectDef } from '../../engine/types.ts';
import { L } from '../text.ts';

export const viggo: SuspectDef = {
  id: 'viggo',
  name: 'Viggo Strand',
  age: 44,
  occupation: L('Plumber; sauna master of the Nordbad club', 'Tesisatçı; Nordbad kulübünün sauna sorumlusu', 'Installateur; Saunameister des Nordbad-Clubs'),
  relationship: L('Kept Tor’s sauna for fifteen years; helped pull him out', 'On beş yıldır Tor’un saunasına bakıyor; onu sudan çıkarmaya yardım etti', 'Hält seit fünfzehn Jahren Tors Sauna in Gang; half, ihn herauszuziehen'),
  initials: 'VS',
  portraitTone: '#3b4240',
  background: 'On ladder duty, drunk, the night Elias Sørli drowned in 2009; Tor took the blame at the inquest. Sober since; sauna master; teaches the children’s water-safety course named after Elias. Lives on Kirkegata, ten minutes by van.',
  personality: 'Quiet, capable, ashamed in a way that has hardened into usefulness. The club and the course are the whole of his good life.',
  speakingStyle: 'Short practical sentences, fire and pipe words. Rubs at the soot in the creases of his fingers.',
  vulnerabilities: 'Tor; Elias; the children on his course.',
  publicProfile: L('The club’s sauna master. Lit the stove on Thursday evening and, he says, on Friday morning.', 'Kulübün sauna sorumlusu. Perşembe akşamı sobayı o yaktı; söylediğine göre cuma sabahı da.', 'Saunameister des Clubs. Hat am Donnerstagabend den Ofen angeheizt und, wie er sagt, auch am Freitagmorgen.'),
  claimedAlibi: L('Home from 22:05; back at 06:15 to light the morning sauna.', '22:05’ten itibaren evde; sabah saunasını yakmak için 06:15’te geri geldi.', 'Ab 22:05 zu Hause; um 06:15 zurück, um die Morgensauna anzuheizen.'),
  actualWhereabouts: 'Never left. Signed out 22:05, talked with Tor on the deck, took the letter from the office (23:00), struck Tor at the ladder gate (~23:14), wiped the hook. Stayed in the sauna through the snow, fed the stove 23:40, 01:50, 04:20, 06:10; came out when Ilse shouted at 06:40.',
  motive: 'On Sunday Tor would have told Henny that Viggo, not Tor, was on the ladder in 2009, drunk.',
  secrets: ['Was on ladder duty in 2009', 'Struck Tor with the boat hook', 'Stayed all night in the bathhouse', 'Took Tor’s letter'],
  knows: ['Everything'],
  doesNotKnow: ['That the pier gate logs every code', 'That the thermometer logs the stove', 'That PC Haug photographed his van before the ambulance came'],
  baseline: { trust: 60, stress: 30 },
  shutdownStress: 85,
  opening: L(
    'Detective. I pulled him out with Ilse. I’ve made the stove up for your people; it’s bitter on that deck. Ask what you want.',
    'Komiser. Onu Ilse’yle birlikte sudan ben çıkardım. Ekibiniz için sobayı yaktım; güverte buz gibi. Ne isterseniz sorun.',
    'Ich hab ihn mit Ilse rausgezogen. Für Ihre Leute hab ich den Ofen angeheizt; draußen auf dem Deck ist es bitterkalt. Fragen Sie, was Sie wollen.',
  ),
  deflections: [
    L('One thing at a time, if you would.', 'Bir seferde bir şey sorun, lütfen.', 'Eins nach dem anderen, bitte.'),
    L('Ask me about the stove, or the club. Those I know.', 'Bana sobayı sorun, ya da kulübü. Onları bilirim.', 'Fragen Sie mich nach dem Ofen oder nach dem Club. Davon verstehe ich was.'),
  ],
  dismissals: [
    L('That’s cold ash, Detective. Nothing in it.', 'Bu soğuk kül, Komiser. İçinde bir şey yok.', 'Das ist kalte Asche. Da ist nichts drin.'),
    L('(He rubs at the soot in his fingers.) No draught in that.', '(Parmaklarındaki isi ovar.) Bunda çekiş yok.', '(Er reibt am Ruß in seinen Fingern.) Da ist kein Zug drin.'),
    L('Wet wood. It smokes; it doesn’t burn.', 'Yaş odun. Tüter, yanmaz.', 'Nasses Holz. Es qualmt, aber es brennt nicht.'),
    L('I fix pipes. That isn’t a pipe.', 'Ben boru tamir ederim. Bu boru değil.', 'Ich repariere Rohre. Das ist kein Rohr.'),
    L('Tor would have put that in the stove.', 'Tor onu sobaya atardı.', 'Das hätte Tor in den Ofen gesteckt.'),
    L('Wrong valve.', 'Yanlış vana.', 'Falsches Ventil.'),
  ],
  resists: [
    L('(The rubbing stops.) That’s one ember. It won’t light a stove on its own.', '(Ovuşturma durur.) Bu tek bir kor. Tek başına soba yakmaz.', '(Das Reiben hört auf.) Das ist ein Stück Glut. Davon allein brennt kein Ofen.'),
    L('Bring me the rest of the fire, Detective.', 'Ateşin gerisini getirin, Komiser.', 'Bringen Sie mir den Rest vom Feuer.'),
  ],
  pushback: [L('Shout on the deck if you like. Not in Tor’s sauna.', 'Bağırmak istiyorsanız güvertede bağırın. Tor’un saunasında değil.', 'Schreien Sie draußen auf dem Deck, wenn Sie wollen. Nicht in Tors Sauna.')],
  shutdownLines: [L('I need to see to the stove. Ten minutes.', 'Sobaya bakmam lazım. On dakika.', 'Ich muss nach dem Ofen sehen. Zehn Minuten.')],
  guarded: [],
  topics: [
    {
      id: 't-night', label: L('His Thursday night', 'Onun perşembe gecesi', 'Seine Donnerstagnacht'),
      keywords: [['night', 'thursday', 'home', 'left', 'signed', 'van', 'gece', 'perşembe', 'ev', 'çıkış', 'minibüs', 'nacht', 'donnerstag', 'zuhause', 'zu hause', 'gegangen', 'unterschrieben', 'ausgetragen', 'lieferwagen']],
      description: 'Where Viggo says he was after the late swim.',
      tiers: [
        {
          stance: 'lie', emotion: 'calm', statements: ['s-nb-viggo-home'],
          line: L(
            'Banked the stove at ten, signed the book at five past, drove home. Tor was having his swim and locking up, same as every Thursday for fifteen years.',
            'Saat onda sobayı külledim, onu beş geçe deftere yazdım, eve gittim. Tor yüzüp kapıyı kilitleyecekti; on beş yıldır her perşembe olduğu gibi.',
            'Um zehn die Glut abgedeckt, um fünf nach ins Buch eingetragen, nach Hause gefahren. Tor schwamm noch seine Runde und schloss ab, wie jeden Donnerstag seit fünfzehn Jahren.',
          ),
          facts: ['Says he signed out at 22:05 and drove home'],
          claims: [
            {
              id: 'c-nb-viggo-home', text: L('I signed out at five past ten and drove home.', 'Onu beş geçe çıkışımı yazıp eve gittim.', 'Ich habe mich um fünf nach zehn ausgetragen und bin nach Hause gefahren.'),
              anchor: L('Banked the stove at ten, signed the book at five past, drove home.', 'Saat onda sobayı külledim, onu beş geçe deftere yazdım, eve gittim.', 'Um zehn die Glut abgedeckt, um fünf nach ins Buch eingetragen, nach Hause gefahren.'),
              press: { line: L('(He rubs at the soot in his fingers.) Kirkegata. Ten minutes in the van.', '(Parmaklarındaki isi ovar.) Kirkegata. Minibüsle on dakika.', '(Er reibt am Ruß in seinen Fingern.) Kirkegata. Zehn Minuten mit dem Transporter.') },
              breaks: [{ by: ['f-nb-van-snow', 'ev-nb-photos', 'd-nb-morning', 'd-nb-van'] }],
            },
            {
              id: 'c-nb-viggo-swim', text: L('Tor stayed for his last swim, as he did every night.', 'Tor her gece olduğu gibi son yüzüşü için kaldı.', 'Tor blieb für seine letzte Runde, wie jeden Abend.'),
              anchor: L('Tor was having his swim and locking up', 'Tor yüzüp kapıyı kilitleyecekti', 'Tor schwamm noch seine Runde und schloss ab'),
              press: { line: L('Eleven o’clock, every night of the year. Christmas Eve too. He said the sea was the only thing in Hallstedt that kept time.', 'Her gece saat on birde. Noel arifesinde bile. Hallstedt’te saate uyan tek şeyin deniz olduğunu söylerdi.', 'Um elf, jeden Abend im Jahr. Auch an Heiligabend. Er sagte, das Meer sei das Einzige in Hallstedt, das pünktlich ist.') },
            },
          ],
        },
        {
          // his last story, kept for the confrontation: the thermometer answers it there
          stance: 'lie', emotion: 'anxious', statements: ['s-nb-viggo-slept'], stress: 15,
          line: L(
            '(The rubbing stops.) All right. I never drove anywhere. Tor asked me to stay and we talked on the deck, about Sunday. About eleven I lay down on the top bench. I’d been up since five. I slept. I never saw him go in.',
            '(Ovuşturma durur.) Peki. Hiçbir yere gitmedim. Tor kalmamı istedi, güvertede pazarı konuştuk. On bir gibi üst banka uzandım. Sabah beşten beri ayaktaydım. Uyumuşum. Denize girdiğini hiç görmedim.',
            '(Das Reiben hört auf.) Gut. Ich bin nirgendwohin gefahren. Tor bat mich zu bleiben, und wir haben auf dem Deck geredet, über Sonntag. Gegen elf hab ich mich auf die oberste Bank gelegt. Ich war seit fünf auf. Ich bin eingeschlafen. Ich hab nicht gesehen, wie er reinging.',
          ),
          facts: ['Now admits he stayed and talked with Tor about Sunday; says he fell asleep in the sauna'],
          claims: [
            {
              id: 'c-nb-viggo-talked', text: L('Tor asked me to stay, and we talked on the deck about Sunday.', 'Tor kalmamı istedi; güvertede pazarı konuştuk.', 'Tor bat mich zu bleiben; wir haben auf dem Deck über Sonntag geredet.'),
              anchor: L('Tor asked me to stay and we talked on the deck, about Sunday.', 'Tor kalmamı istedi, güvertede pazarı konuştuk.', 'Tor bat mich zu bleiben, und wir haben auf dem Deck geredet, über Sonntag.'),
              facts: ['f-nb-viggo-talked'],
            },
            {
              id: 'c-nb-viggo-slept', text: L('I fell asleep in the sauna and never saw him go into the water.', 'Saunada uyuyakaldım; denize girdiğini hiç görmedim.', 'Ich bin in der Sauna eingeschlafen und habe nicht gesehen, wie er ins Wasser ging.'),
              anchor: L('I slept. I never saw him go in.', 'Uyumuşum. Denize girdiğini hiç görmedim.', 'Ich bin eingeschlafen. Ich hab nicht gesehen, wie er reinging.'),
              refutedBy: ['f-nb-stove-fed', 'f-nb-fed-again', 'ev-nb-saunalog', 'd-nb-fire', 'f-nb-sparks-2345', 'f-nb-soot-gloves'],
              caught: L(
                '(He looks at his fingers, black in the creases.) A thermometer. You’d put a man away on a thermometer.',
                '(Kıvrımları kararmış parmaklarına bakar.) Bir termometre. Bir adamı bir termometreyle mi içeri atacaksınız?',
                '(Er sieht auf seine Finger, schwarz in den Falten.) Ein Thermometer. Wegen eines Thermometers wollen Sie einen Mann einsperren.',
              ),
            },
          ],
        },
      ],
    },
    {
      id: 't-morning', label: L('Friday morning', 'Cuma sabahı', 'Freitagmorgen'),
      keywords: [['morning', 'friday', 'six', 'stove', 'light', 'ilse', 'sabah', 'cuma', 'altı', 'soba', 'yak', 'morgen', 'freitag', 'sechs uhr', 'ofen', 'angezündet', 'anzünden']],
      description: 'Viggo’s story of how he came to be in the sauna when Ilse found Tor.',
      tiers: [{
        // a single tier, kept for the confrontation: the pier gate and the snow answer it there
        stance: 'lie', emotion: 'guarded', statements: ['s-nb-viggo-0615'],
        line: L(
          'Friday’s my morning. I came at a quarter past six, got the stove going, and I was filling the water bucket when Ilse screamed. I ran out. He was at the bottom of the ladder.',
          'Cuma sabahları benim nöbetim. Altıyı çeyrek geçe geldim, sobayı yaktım; su kovasını dolduruyordum ki Ilse çığlık attı. Dışarı koştum. Merdivenin dibindeydi.',
          'Freitag ist mein Morgen. Ich kam um Viertel nach sechs, hab den Ofen angeheizt, und ich füllte gerade den Wassereimer, als Ilse schrie. Ich bin raus. Er lag unten an der Leiter.',
        ),
        facts: ['Says he came at 06:15 on Friday to light the morning sauna'],
        claims: [{
          id: 'c-nb-viggo-0615', text: L('I came at a quarter past six to light the stove.', 'Sobayı yakmak için altıyı çeyrek geçe geldim.', 'Ich kam um Viertel nach sechs, um den Ofen anzuheizen.'),
          anchor: L('I came at a quarter past six, got the stove going', 'Altıyı çeyrek geçe geldim, sobayı yaktım', 'Ich kam um Viertel nach sechs, hab den Ofen angeheizt'),
          press: { line: L('Ilse’s always early. Twenty to seven: you could set the harbour clock by her.', 'Ilse hep erken gelir. Yediye yirmi kala; liman saatini ona göre ayarlayabilirsiniz.', 'Ilse ist immer früh. Zwanzig vor sieben: Nach ihr könnte man die Hafenuhr stellen.') },
          // playtest V10: Ilse's 80° at ten to seven and the stove's hour from cold already disprove him on day 1; a sharp
          // player who sees it is caught out for free (noted for the confrontation), never punished with a dismissal
          refutedBy: ['f-nb-pier-none', 'ev-nb-pierlog', 'f-nb-clean-pier', 'f-nb-one-line', 'd-nb-nobody', 'd-nb-morning', 'f-nb-van-snow', 'f-nb-sauna-80', 'f-nb-hour-to-heat'],
          caught: L(
            '(He draws his thumb slowly across his fingertips.) A hot stove, a keypad, a bit of snow. I walked that pier at six and I lit that fire. You weren’t there, Detective.',
            '(Başparmağını parmak uçlarında yavaşça gezdirir.) Sıcak bir soba, bir tuş takımı, biraz kar. Saat altıda o iskeleden yürüdüm, o ateşi de ben yaktım. Siz orada değildiniz, Komiser.',
            '(Er zieht den Daumen langsam über die Fingerkuppen.) Ein heißer Ofen, ein Tastenfeld, ein bisschen Schnee. Ich bin um sechs über den Steg gegangen und hab das Feuer gemacht. Sie waren nicht dabei.',
          ),
        }],
      }],
    },
    {
      id: 't-2009', label: L('The boy at the ladder', 'Merdivendeki çocuk', 'Der Junge an der Leiter'),
      keywords: [['elias', '2009', 'boy', 'drowned', 'inquest', 'memorial', 'sunday', 'çocuk', 'boğul', 'soruşturma', 'anma', 'pazar', 'junge', 'ertrunken', 'untersuchung', 'gedenk', 'sonntag']],
      description: 'Who was on the ladder the night Elias Sørli drowned.',
      tiers: [
        {
          stance: 'lie', emotion: 'guarded', statements: ['s-nb-viggo-2009'],
          line: L(
            'Elias? Tor was on the ladder that night. He told the inquest so and he never took it back. I was twenty-seven. I was in the sauna with everyone else.',
            'Elias mı? O gece merdivende Tor vardı. Soruşturmada da öyle söyledi, hiç geri almadı. Ben yirmi yedi yaşındaydım. Herkes gibi saunadaydım.',
            'Elias? In der Nacht stand Tor an der Leiter. Das hat er bei der Untersuchung gesagt und nie zurückgenommen. Ich war siebenundzwanzig. Ich saß mit allen anderen in der Sauna.',
          ),
          facts: ['Says Tor was on the ladder in 2009'],
          claims: [{
            id: 'c-nb-viggo-2009', text: L('Tor was on the ladder the night Elias drowned.', 'Elias’ın boğulduğu gece merdivende Tor vardı.', 'In der Nacht, als Elias ertrank, stand Tor an der Leiter.'),
            anchor: L('Tor was on the ladder that night.', 'O gece merdivende Tor vardı.', 'In der Nacht stand Tor an der Leiter.'),
            press: { line: L('(He rubs at his fingers.) Ten minutes, he said. Ten minutes is a long time on a ladder in December.', '(Parmaklarını ovar.) On dakika, dedi. Aralıkta bir merdivende on dakika uzun bir süredir.', '(Er reibt an seinen Fingern.) Zehn Minuten, hat er gesagt. Zehn Minuten sind lang, an einer Leiter im Dezember.') },
            breaks: [{ by: ['f-nb-rota-2009', 'f-nb-letter-truth', 'ev-nb-letter', 'd-nb-why', 'f-nb-viggo-duty'] }],
          }],
        },
        {
          stance: 'truth', emotion: 'distressed', stress: 20,
          line: L(
            '(A long time with his hands still.) I was on the ladder. Four beers in the sauna, and the gate was a rope then. I never saw him go. Tor said, “You’ll stop drinking and you’ll never speak of it.” I did both. Seventeen years.',
            '(Uzun süre elleri kıpırdamadan durur.) Merdivende bendim. Saunada dört bira içmiştim; kapı o zamanlar bir ipti. Gittiğini görmedim bile. Tor, “İçkiyi bırakacaksın ve bundan hiç söz etmeyeceksin,” dedi. İkisini de yaptım. On yedi yıl.',
            '(Lange liegen seine Hände still.) Ich stand an der Leiter. Vier Bier in der Sauna, und die Pforte war damals ein Seil. Ich hab ihn nicht gehen sehen. Tor sagte: „Du hörst auf zu trinken, und du sprichst nie davon.“ Ich hab beides getan. Siebzehn Jahre.',
          ),
          facts: ['Admits he was on ladder duty, drinking, the night Elias drowned'],
          claims: [{
            id: 'c-nb-viggo-duty', text: L('I was on the ladder that night, and I had been drinking.', 'O gece merdivende bendim ve içmiştim.', 'Ich stand in der Nacht an der Leiter, und ich hatte getrunken.'),
            anchor: L('I was on the ladder.', 'Merdivende bendim.', 'Ich stand an der Leiter.'),
            facts: ['f-nb-viggo-duty'],
          }],
        },
      ],
    },
    {
      id: 't-tor', label: L('Tor', 'Tor', 'Tor'),
      keywords: [['tor', 'brenna', 'chairman', 'friend', 'course', 'children', 'başkan', 'dost', 'kurs', 'çocuklar', 'vorsitzend', 'freund', 'kindern', 'die kinder']],
      description: 'Viggo on the man who gave him the stove.',
      tiers: [{
        stance: 'truth', emotion: 'grieving',
        line: L(
          'He gave me his stove when nobody in Hallstedt would hire a drunk to fix a tap. Now I teach the little ones to be safe in the water: the Elias Course. Tor’s idea. My name on it.',
          'Hallstedt’te kimse bir musluk tamiri için bir ayyaşı çağırmazken o bana sobasını emanet etti. Şimdi küçüklere suda güvende kalmayı öğretiyorum: Elias Kursu. Fikir Tor’undu. Üstünde benim adım var.',
          'Er hat mir seinen Ofen gegeben, als in Hallstedt keiner einen Säufer an einen Wasserhahn ließ. Jetzt bringe ich den Kleinen bei, sicher im Wasser zu sein: der Elias-Kurs. Tors Idee. Mein Name drauf.',
        ),
        facts: ['Teaches the club’s children’s water-safety course, named after Elias'],
        claims: [
          {
            id: 'c-nb-viggo-course', text: L('I teach the children’s water-safety course, the Elias Course.', 'Çocuklara su güvenliği kursu veriyorum: Elias Kursu.', 'Ich gebe den Schwimmsicherheitskurs für Kinder, den Elias-Kurs.'),
            anchor: L('the Elias Course', 'Elias Kursu', 'der Elias-Kurs'),
            facts: ['f-nb-viggo-school'],
            press: { line: L('Twelve of them this winter. Tor paid for their caps out of his pension.', 'Bu kış on iki çocuk. Bonelerini Tor emekli maaşından aldı.', 'Zwölf sind es diesen Winter. Die Badekappen hat Tor von seiner Rente bezahlt.') },
          },
          {
            id: 'c-nb-viggo-stove', text: L('Tor gave me the sauna when nobody would hire me.', 'Kimse beni işe almazken Tor saunayı bana emanet etti.', 'Tor gab mir die Sauna, als mich keiner nehmen wollte.'),
            anchor: L('He gave me his stove', 'bana sobasını emanet etti', 'Er hat mir seinen Ofen gegeben'),
            press: {
              line: L('Thursday, half past nine, Henny Sørli was shouting in his office: “Seventeen years, Tor.” You could hear it on the deck over the stove.', 'Perşembe dokuz buçukta Henny Sørli ofisinde bağırıyordu: “On yedi yıl, Tor.” Güvertede sobanın sesinin üstünden duyuluyordu.', 'Donnerstag, halb zehn, hat Henny Sørli in seinem Büro geschrien: „Siebzehn Jahre, Tor.“ Man hat es auf dem Deck gehört, über den Ofen hinweg.'),
              facts: ['f-nb-raised-voices'],
            },
          },
        ],
      }],
    },
  ],
  v2: { patience: 4 },
};

export const henny: SuspectDef = {
  id: 'henny',
  name: 'Henny Sørli',
  age: 52,
  occupation: L('Night-ward nurse, Hallstedt hospital', 'Gece servisi hemşiresi, Hallstedt hastanesi', 'Nachtschwester, Krankenhaus Hallstedt'),
  relationship: L('Mother of Elias Sørli, who drowned at the Nordbad ladder in 2009; still a member', '2009’da Nordbad merdiveninde boğulan Elias Sørli’nin annesi; hâlâ kulüp üyesi', 'Mutter von Elias Sørli, der 2009 an der Nordbad-Leiter ertrank; noch immer Mitglied'),
  initials: 'HS',
  portraitTone: '#46403d',
  background: 'Lost her only son at the ladder in 2009; kept swimming at Nordbad because it was the last place he was happy. Has blamed Tor for seventeen years. Was at the late swim on Thursday and quarrelled with him.',
  personality: 'Tired, exact, dry; grief worn down to a habit of precision.',
  speakingStyle: 'Nurse’s shorthand, short and level. Turns the fob watch pinned to her coat to read it.',
  vulnerabilities: 'Elias; that she sat and watched Tor’s window instead of going back in.',
  publicProfile: L('A nurse and a club member. Her son Elias drowned at the ladder in 2009.', 'Hemşire ve kulüp üyesi. Oğlu Elias 2009’da merdivende boğuldu.', 'Krankenschwester und Clubmitglied. Ihr Sohn Elias ertrank 2009 an der Leiter.'),
  claimedAlibi: L('Drove straight home at 21:50.', '21:50’de doğruca eve gitti.', 'Um 21:50 direkt nach Hause gefahren.'),
  actualWhereabouts: 'Signed out 21:50; sat in her car in the harbour car park until 23:08; saw Tor on the deck at 23:05; drove home.',
  motive: 'Revenge for Elias, as anyone would read it. Not one she acted on.',
  secrets: ['Sat in the car park for an hour', 'Shouted at Tor at 21:30'],
  knows: ['Tor was alive on the deck at 23:05', 'The office light was on while he was outside'],
  doesNotKnow: ['What Tor meant to tell her'],
  baseline: { trust: 45, stress: 40 },
  shutdownStress: 85,
  opening: L(
    'I’m due on the ward at eight tonight. Ask what you need to, Detective. I’ve had seventeen years of people asking how I am.',
    'Bu akşam sekizde serviste olmam lazım. Ne sormanız gerekiyorsa sorun, Komiser. On yedi yıldır insanlar bana nasıl olduğumu soruyor.',
    'Heute Abend um acht beginnt meine Schicht. Fragen Sie, was Sie fragen müssen. Seit siebzehn Jahren fragen mich die Leute, wie es mir geht.',
  ),
  deflections: [
    L('Again, please. I’ve been up all night.', 'Bir daha, lütfen. Bütün gece ayaktaydım.', 'Noch einmal, bitte. Ich war die ganze Nacht wach.'),
    L('Ask me about the club. I know it better than I’d like.', 'Bana kulübü sorun. İstediğimden iyi bilirim.', 'Fragen Sie mich nach dem Club. Den kenne ich besser, als mir lieb ist.'),
  ],
  dismissals: [
    L('That’s not on my chart.', 'Bu benim dosyamda yok.', 'Das steht nicht in meiner Kurve.'),
    L('(She turns the watch on her coat to read it.) Is that all?', '(Paltosuna iğneli saati çevirip okur.) Bu kadar mı?', '(Sie dreht die Uhr an ihrem Mantel, um sie zu lesen.) War das alles?'),
    L('I’ve seen worse at four in the morning.', 'Sabahın dördünde bundan betersini gördüm.', 'Um vier Uhr morgens hab ich Schlimmeres gesehen.'),
    L('That’s somebody else’s obs. Not mine.', 'Bu başkasının vizit notu. Benim değil.', 'Das ist eine fremde Visite. Nicht meine.'),
    L('Next patient.', 'Sıradaki hasta.', 'Nächster Patient.'),
    L('Tor’s club. Tor’s business.', 'Tor’un kulübü. Tor’un işi.', 'Tors Club. Tors Sache.'),
  ],
  resists: [
    L('(The watch stops turning.) That’s one reading, Detective. You don’t diagnose on one.', '(Saat dönmeyi bırakır.) Bu tek bir ölçüm, Komiser. Tek ölçümle teşhis konmaz.', '(Die Uhr hört auf, sich zu drehen.) Das ist ein einzelner Wert. Mit einem stellt man keine Diagnose.'),
    L('Come back with the whole chart.', 'Dosyanın tamamıyla gelin.', 'Kommen Sie mit der ganzen Kurve wieder.'),
  ],
  pushback: [L('Lower your voice. Men have shouted at me on the ward with better reasons.', 'Sesinizi alçaltın. Serviste bana bundan daha iyi sebeplerle bağıran adamlar oldu.', 'Nicht so laut. Auf Station haben mich Männer mit besseren Gründen angeschrien.')],
  shutdownLines: [L('I need some air. The cold kind.', 'Biraz hava almam lazım. Soğuk olanından.', 'Ich brauche Luft. Kalte.')],
  guarded: [],
  topics: [
    {
      id: 't-night', label: L('Her Thursday night', 'Onun perşembe gecesi', 'Ihre Donnerstagnacht'),
      keywords: [['night', 'thursday', 'home', 'car', 'left', 'gece', 'perşembe', 'ev', 'araba', 'çıktı', 'nacht', 'donnerstag', 'zuhause', 'zu hause', 'das auto', 'dem auto', 'ein auto', 'autos', 'gegangen', 'gefahren']],
      description: 'Where Henny went after the late swim.',
      tiers: [
        {
          stance: 'lie', emotion: 'guarded', statements: ['s-nb-henny-home'],
          line: L('I signed the book at ten to ten and drove home. I had a shift to sleep for.', 'Ona on kala deftere yazdım ve eve gittim. Uyumam gereken bir nöbet vardı.', 'Ich habe mich um zehn vor zehn ausgetragen und bin nach Hause gefahren. Ich musste vor einer Schicht schlafen.'),
          facts: ['Says she drove straight home at 21:50'],
          claims: [{
            id: 'c-nb-henny-home', text: L('I signed out at ten to ten and drove straight home.', 'Ona on kala çıkışımı yazıp doğruca eve gittim.', 'Ich habe mich um zehn vor zehn ausgetragen und bin direkt nach Hause gefahren.'),
            anchor: L('I signed the book at ten to ten and drove home.', 'Ona on kala deftere yazdım ve eve gittim.', 'Ich habe mich um zehn vor zehn ausgetragen und bin nach Hause gefahren.'),
            press: { line: L('(She turns the watch on her coat.) Twenty minutes to Bakkehus. I didn’t look at the clock.', '(Paltosundaki saati çevirir.) Bakkehus’a yirmi dakika. Saate bakmadım.', '(Sie dreht die Uhr an ihrem Mantel.) Zwanzig Minuten bis Bakkehus. Auf die Uhr hab ich nicht gesehen.') },
            breaks: [{ by: ['f-nb-car-2308', 'ev-nb-barrier', 'd-nb-car'] }],
          }],
        },
        {
          stance: 'truth', emotion: 'grieving', statements: ['s-nb-henny-car'], stress: 15,
          line: L(
            '(The watch stops.) I sat in the car. Over an hour, engine off, looking at his window. At five past eleven he came out on the deck in his towel, under the lamp, and lifted a hand to me. I drove home.',
            '(Saat durur.) Arabada oturdum. Bir saatten fazla, motor kapalı, penceresine bakarak. On biri beş geçe havlusuyla güverteye, lambanın altına çıktı ve bana elini kaldırdı. Eve gittim.',
            '(Die Uhr steht still.) Ich saß im Auto. Über eine Stunde, Motor aus, den Blick auf seinem Fenster. Um fünf nach elf kam er im Handtuch aufs Deck, unter die Lampe, und hob die Hand zu mir. Dann bin ich gefahren.',
          ),
          facts: ['Sat in her car until 23:08; saw Tor on the deck at 23:05'],
          claims: [
            {
              id: 'c-nb-henny-car', text: L('I sat in my car until eight minutes past eleven; at five past he waved to me from the deck.', 'On biri sekiz geçeye kadar arabamda oturdum; beş geçe güverteden bana el salladı.', 'Ich saß bis acht nach elf im Auto; um fünf nach hat er mir vom Deck zugewinkt.'),
              anchor: L('At five past eleven he came out on the deck in his towel', 'On biri beş geçe havlusuyla güverteye', 'Um fünf nach elf kam er im Handtuch aufs Deck'),
              facts: ['f-nb-henny-car', 'f-nb-tor-2305'],
            },
            {
              id: 'c-nb-henny-light', text: L('His office light was on the whole time.', 'Ofisinin ışığı hep yanıyordu.', 'In seinem Büro brannte die ganze Zeit Licht.'),
              press: {
                line: L('Even while he stood on the deck, his office light was on. Tor never left a light burning in his life. He counted the kroner on the electricity.', 'Güvertede dururken bile ofisinin ışığı yanıyordu. Tor ömründe bir ışığı yanık bırakmamıştır. Elektriğin kuruşunu hesaplardı.', 'Selbst als er auf dem Deck stand, brannte in seinem Büro Licht. Tor hat in seinem Leben kein Licht brennen lassen. Beim Strom zählte er jede Krone.'),
                facts: ['f-nb-office-2300'],
              },
            },
          ],
        },
      ],
    },
    {
      id: 't-elias', label: L('Elias', 'Elias', 'Elias'),
      keywords: [['elias', 'son', 'boy', '2009', 'drowned', 'inquest', 'oğul', 'oğlu', 'çocuk', 'boğul', 'sohn', 'junge', 'ertrunken', 'untersuchung']],
      description: 'Henny on her son and on Tor.',
      tiers: [{
        stance: 'truth', emotion: 'grieving',
        line: L(
          'Elias was fifteen. He went in off that ladder at night on a dare, and the man on the ladder had stepped away. Tor told the inquest: ten minutes. Seventeen years I’ve hated him for ten minutes.',
          'Elias on beş yaşındaydı. Gece bir iddiaya girip o merdivenden denize atladı; merdivendeki adam da bir yere gitmişti. Tor soruşturmada söyledi: on dakika. On yedi yıl boyunca ondan o on dakika yüzünden nefret ettim.',
          'Elias war fünfzehn. Er ist nachts auf eine Wette hin von dieser Leiter ins Wasser, und der Mann an der Leiter war weggegangen. Tor sagte bei der Untersuchung: zehn Minuten. Siebzehn Jahre hasse ich ihn für zehn Minuten.',
        ),
        facts: ['Has blamed Tor for her son’s death for seventeen years'],
        claims: [{
          id: 'c-nb-henny-elias', text: L('I have blamed Tor for Elias for seventeen years.', 'On yedi yıldır Elias için Tor’u suçluyorum.', 'Seit siebzehn Jahren gebe ich Tor die Schuld an Elias’ Tod.'),
          anchor: L('Seventeen years I’ve hated him for ten minutes.', 'On yedi yıl boyunca ondan o on dakika yüzünden nefret ettim.', 'Siebzehn Jahre hasse ich ihn für zehn Minuten.'),
          facts: ['f-nb-henny-blame'],
          press: {
            line: L('On Thursday he said, “Sunday, Henny. All of it, on Sunday.” All of what? There was nothing left to tell me.', 'Perşembe günü, “Pazar, Henny. Her şeyi, pazar günü,” dedi. Neyi anlatacaktı? Bana anlatacak bir şey kalmamıştı ki.', 'Am Donnerstag sagte er: „Sonntag, Henny. Alles, am Sonntag.“ Alles was? Es gab nichts mehr, was er mir hätte sagen können.'),
            facts: ['f-nb-sunday-promise'],
          },
        }],
      }],
    },
    {
      id: 't-quarrel', label: L('The office at half past nine', 'Dokuz buçukta ofis', 'Das Büro um halb zehn'),
      keywords: [['quarrel', 'argue', 'shout', 'office', 'words', 'tartış', 'bağır', 'ofis', 'kavga', 'streit', 'gestritten', 'geschrien', 'im büro', 'ins büro', 'dem büro', 'das büro', 'worte']],
      description: 'What Henny and Tor said to each other on Thursday.',
      tiers: [
        {
          stance: 'lie', emotion: 'calm', statements: ['s-nb-henny-calm'],
          line: L('We talked about Sunday: the order of the swim, the wreath. Tor and I were always civil.', 'Pazarı konuştuk: yüzüşün sırası, çelenk. Tor’la hep kibar konuşurduk.', 'Wir haben über Sonntag gesprochen: die Reihenfolge beim Schwimmen, der Kranz. Tor und ich waren immer höflich zueinander.'),
          facts: ['Says she and Tor only talked about the memorial'],
          claims: [{
            id: 'c-nb-henny-calm', text: L('We only talked about the memorial.', 'Yalnızca anma törenini konuştuk.', 'Wir haben nur über die Gedenkfeier gesprochen.'),
            anchor: L('Tor and I were always civil.', 'Tor’la hep kibar konuşurduk.', 'Tor und ich waren immer höflich zueinander.'),
            press: { line: L('White carnations. He wanted red. We settled on white.', 'Beyaz karanfil. O kırmızı istedi. Beyazda anlaştık.', 'Weiße Nelken. Er wollte rote. Wir haben uns auf weiße geeinigt.') },
            breaks: [{ by: ['f-nb-raised-voices'] }],
          }],
        },
        {
          stance: 'truth', emotion: 'distressed', statements: ['s-nb-henny-row'], stress: 15,
          line: L(
            '(She turns the watch and doesn’t read it.) I shouted. I said seventeen years of “my fault” came cheap. He held my wrist and said, “Sunday.” The way a doctor says it when he already knows.',
            '(Saati çevirir ama okumaz.) Bağırdım. On yedi yıllık “benim suçum” lafının ucuz olduğunu söyledim. Bileğimi tuttu, “Pazar,” dedi. Bir doktorun, sonucu bildiği zaman söylediği gibi.',
            '(Sie dreht die Uhr und liest sie nicht.) Ich habe geschrien. Ich sagte, siebzehn Jahre „meine Schuld“ seien billig zu haben. Er hielt mein Handgelenk und sagte: „Sonntag.“ So, wie ein Arzt es sagt, wenn er es schon weiß.',
          ),
          facts: ['Admits she shouted at Tor; he promised to tell her everything on Sunday'],
          claims: [{
            id: 'c-nb-henny-row', text: L('I shouted at him; he said he would tell me on Sunday.', 'Ona bağırdım; pazar günü anlatacağını söyledi.', 'Ich habe ihn angeschrien; er sagte, er würde es mir am Sonntag sagen.'),
            anchor: L('He held my wrist and said, “Sunday.”', 'Bileğimi tuttu, “Pazar,” dedi.', 'Er hielt mein Handgelenk und sagte: „Sonntag.“'),
            facts: ['f-nb-sunday-promise'],
          }],
        },
      ],
    },
  ],
  v2: { patience: 3 },
};

export const marit: SuspectDef = {
  id: 'marit',
  name: 'Marit Ek',
  age: 29,
  occupation: L('Fish auction clerk; ice swimmer', 'Balık mezadında kâtip; buz yüzücüsü', 'Angestellte bei der Fischauktion; Eisschwimmerin'),
  relationship: L('Club member; banned by Tor from night swimming in November', 'Kulüp üyesi; Tor kasımda ona gece yüzüşü yasağı koydu', 'Clubmitglied; von Tor im November fürs Nachtschwimmen gesperrt'),
  initials: 'ME',
  portraitTone: '#3e4348',
  background: 'The club’s best winter swimmer; a selection test for the national ice-swimming team on Monday. Swam alone at night in November and was banned from night swims. Works the early shift at the fish auction.',
  personality: 'Blunt, driven, honest about everything except the one thing that could cost her the selection.',
  speakingStyle: 'Clipped, in times and temperatures. Blows into her cupped hands.',
  vulnerabilities: 'Monday’s selection; the ban.',
  publicProfile: L('Club member and ice swimmer. Was at the late swim on Thursday.', 'Kulüp üyesi ve buz yüzücüsü. Perşembe gece yüzüşündeydi.', 'Clubmitglied und Eisschwimmerin. War am Donnerstag beim Spätschwimmen.'),
  claimedAlibi: L('Cycled home at 21:58 and went to bed.', '21:58’de bisikletle eve gidip yattı.', 'Um 21:58 mit dem Rad nach Hause und ins Bett.'),
  actualWhereabouts: 'Signed out 21:58; home 22:09–23:31 (watch); swam alone at the slipway 23:38–00:06; home 00:31.',
  motive: 'The ban, if anyone wanted one. Not one she acted on.',
  secrets: ['Swam alone at the slipway during the snow'],
  knows: ['Henny and Tor quarrelled at 21:30', 'The bathhouse chimney was sparking at 23:45'],
  doesNotKnow: ['Who was in the sauna'],
  baseline: { trust: 55, stress: 35 },
  shutdownStress: 85,
  opening: L(
    'Straight from the auction, sorry about the smell. I heard at six. I don’t believe it. He swam better than me at sixty-eight.',
    'Doğruca mezattan geldim, koku için kusura bakmayın. Saat altıda duydum. İnanamıyorum. Altmış sekiz yaşında benden iyi yüzüyordu.',
    'Direkt von der Auktion, entschuldigen Sie den Geruch. Ich hab es um sechs gehört. Ich glaub es nicht. Mit achtundsechzig ist er besser geschwommen als ich.',
  ),
  deflections: [
    L('Again? Slower.', 'Bir daha mı? Daha yavaş.', 'Noch mal? Langsamer.'),
    L('Ask me about swimming. That I can talk about.', 'Bana yüzmeyi sorun. Onu konuşabilirim.', 'Fragen Sie mich nach dem Schwimmen. Darüber kann ich reden.'),
  ],
  dismissals: [
    L('That’s a warm-up, Detective. Nothing.', 'Bu ısınma turu, Komiser. Bir şey değil.', 'Das ist Einschwimmen. Nichts.'),
    L('(She blows into her cupped hands.) Next heat.', '(Avuçlarına üfler.) Sıradaki seri.', '(Sie haucht in ihre hohlen Hände.) Nächster Lauf.'),
    L('Four degrees colder and I might care.', 'Dört derece daha soğuk olsa belki umursardım.', 'Vier Grad kälter, dann vielleicht.'),
    L('Wrong lane.', 'Yanlış kulvar.', 'Falsche Bahn.'),
    L('That doesn’t touch my times.', 'Bu benim derecelerime dokunmaz.', 'Das berührt meine Zeiten nicht.'),
    L('Ask the fish.', 'Balıklara sorun.', 'Fragen Sie die Fische.'),
  ],
  resists: [
    L('(Her hands stop at her mouth.) That’s one split. I want the whole race.', '(Elleri ağzında durur.) Bu tek bir ara derece. Ben yarışın tamamını isterim.', '(Ihre Hände halten vor dem Mund inne.) Das ist eine Zwischenzeit. Ich will das ganze Rennen.'),
    L('Half a length. Show me the rest.', 'Yarım havuz. Gerisini gösterin.', 'Eine halbe Bahn. Zeigen Sie mir den Rest.'),
  ],
  pushback: [L('Don’t shout. Coaches have shouted at me; it never made anyone faster.', 'Bağırmayın. Bana antrenörler bağırdı; kimseyi hızlandırmadı.', 'Schreien Sie nicht. Mich haben schon Trainer angeschrien; schneller wurde davon keiner.')],
  shutdownLines: [L('I need to warm my hands. Give me five.', 'Ellerimi ısıtmam lazım. Beş dakika verin.', 'Ich muss meine Hände wärmen. Fünf Minuten.')],
  guarded: [],
  topics: [
    {
      id: 't-night', label: L('Her Thursday night', 'Onun perşembe gecesi', 'Ihre Donnerstagnacht'),
      keywords: [['night', 'thursday', 'home', 'bed', 'bike', 'slipway', 'gece', 'perşembe', 'ev', 'yatak', 'bisiklet', 'kızak', 'nacht', 'donnerstag', 'zuhause', 'zu hause', 'im bett', 'ins bett', 'fahrrad', 'slipanlage', 'rampe']],
      description: 'Where Marit was after the late swim.',
      tiers: [
        {
          stance: 'lie', emotion: 'guarded', statements: ['s-nb-marit-home'],
          line: L('Signed out at two to ten, cycled home, bed by eleven. I’m on the auction floor at five.', 'Ona iki kala çıkışımı yazdım, bisikletle eve gittim, on birde yataktaydım. Sabah beşte mezattayım.', 'Um zwei vor zehn ausgetragen, mit dem Rad nach Hause, um elf im Bett. Um fünf stehe ich in der Auktionshalle.'),
          facts: ['Says she cycled home at 21:58 and went to bed'],
          claims: [{
            id: 'c-nb-marit-home', text: L('I cycled home at two to ten and went to bed.', 'Ona iki kala bisikletle eve gidip yattım.', 'Ich bin um zwei vor zehn mit dem Rad nach Hause und ins Bett.'),
            anchor: L('cycled home, bed by eleven', 'bisikletle eve gittim, on birde yataktaydım', 'mit dem Rad nach Hause, um elf im Bett'),
            press: { line: L('(She blows into her hands.) Eleven. Lights out. Always.', '(Avuçlarına üfler.) On bir. Işıklar söner. Her zaman.', '(Sie haucht in ihre Hände.) Elf. Licht aus. Immer.') },
            breaks: [{ by: ['f-nb-slipway-swimmer', 'ev-nb-camera', 'f-nb-red-strap'] }],
          }],
        },
        {
          stance: 'truth', emotion: 'anxious', statements: ['s-nb-marit-swim'], revealsEvidence: ['ev-nb-watch'], stress: 15,
          line: L(
            '(Her hands drop.) That was me. At half eleven I walked down to the slipway and swam: twenty-eight minutes at four degrees, alone. My selection is Monday. Tor banned me from night swims; if the federation hears, I’m out. My watch has all of it.',
            '(Elleri iner.) O bendim. On bir buçukta kızağa yürüdüm ve yüzdüm: dört derecede yirmi sekiz dakika, tek başıma. Seçmem pazartesi. Tor gece yüzüşlerini yasaklamıştı; federasyon duyarsa elenirim. Saatimde hepsi var.',
            '(Ihre Hände sinken.) Das war ich. Um halb zwölf bin ich runter zur Slipanlage und geschwommen: achtundzwanzig Minuten bei vier Grad, allein. Montag ist meine Ausscheidung. Tor hat mir das Nachtschwimmen verboten; erfährt das der Verband, bin ich raus. Meine Uhr hat alles.',
          ),
          facts: ['Swam alone at the slipway 23:38–00:06; hands over her watch export'],
          claims: [
            {
              id: 'c-nb-marit-swim', text: L('I swam alone at the slipway from twenty to twelve to six past.', 'On ikiye yirmi kaladan on ikiyi altı geçeye kadar kızakta tek başıma yüzdüm.', 'Ich bin von zwanzig vor zwölf bis sechs nach zwölf allein an der Slipanlage geschwommen.'),
              anchor: L('twenty-eight minutes at four degrees, alone', 'dört derecede yirmi sekiz dakika, tek başıma', 'achtundzwanzig Minuten bei vier Grad, allein'),
              facts: ['f-nb-marit-swim'],
            },
            {
              id: 'c-nb-marit-sparks', text: L('From the water I could see the bathhouse.', 'Sudan sauna evini görebiliyordum.', 'Vom Wasser aus konnte ich das Badehaus sehen.'),
              press: {
                line: L('You see it end-on from the slipway. At a quarter to twelve the chimney was throwing sparks and the sauna window was lit. I thought: Tor’s warming up after his swim. I was jealous.', 'Kızaktan tam karşıdan görünür. On ikiye çeyrek kala bacadan kıvılcım çıkıyordu, sauna penceresi de aydınlıktı. Tor yüzdü, şimdi ısınıyor, diye düşündüm. Kıskandım.', 'Von der Slipanlage sieht man die Stirnseite. Um Viertel vor zwölf sprühte der Schornstein Funken, und das Saunafenster war hell. Ich dachte: Tor wärmt sich nach dem Schwimmen auf. Ich war neidisch.'),
                facts: ['f-nb-sparks-2345'],
              },
            },
          ],
        },
      ],
    },
    {
      id: 't-ban', label: L('The ban', 'Yasak', 'Das Verbot'),
      keywords: [['ban', 'banned', 'suspended', 'alone', 'selection', 'yasak', 'men', 'tek', 'seçme', 'verbot', 'verboten', 'gesperrt', 'suspendiert', 'allein', 'auswahl', 'nominier']],
      description: 'Tor’s ban on her night swimming.',
      tiers: [{
        stance: 'truth', emotion: 'calm',
        line: L(
          'He banned me in November for swimming alone at night. He was right; I’d have done the same. Then he lent me his own thermometer for the selection.',
          'Kasımda gece tek başıma yüzdüğüm için beni men etti. Haklıydı; ben de aynısını yapardım. Sonra seçme için kendi termometresini bana ödünç verdi.',
          'Er hat mich im November gesperrt, weil ich nachts allein geschwommen bin. Er hatte recht; ich hätte es genauso gemacht. Dann hat er mir für die Ausscheidung sein eigenes Thermometer geliehen.',
        ),
        facts: ['Tor banned her from night swimming in November'],
        claims: [{
          id: 'c-nb-marit-ban', text: L('Tor banned me from night swimming in November.', 'Tor kasımda beni gece yüzüşünden men etti.', 'Tor hat mich im November fürs Nachtschwimmen gesperrt.'),
          anchor: L('He banned me in November for swimming alone at night.', 'Kasımda gece tek başıma yüzdüğüm için beni men etti.', 'Er hat mich im November gesperrt, weil ich nachts allein geschwommen bin.'),
          facts: ['f-nb-marit-banned'],
          press: { line: L('(She blows into her hands.) Forty seconds faster than me over a kilometre, at his age. In the cold that’s a lifetime.', '(Avuçlarına üfler.) O yaşta bir kilometrede benden kırk saniye hızlıydı. Soğukta bu bir ömür demek.', '(Sie haucht in ihre Hände.) Vierzig Sekunden schneller als ich auf einen Kilometer, in seinem Alter. In der Kälte ist das ein ganzes Leben.') },
        }],
      }],
    },
    {
      id: 't-heard', label: L('Half past nine', 'Dokuz buçuk', 'Halb zehn'),
      keywords: [['heard', 'office', 'henny', 'shout', 'wall', 'duydu', 'ofis', 'bağır', 'duvar', 'gehört', 'im büro', 'ins büro', 'dem büro', 'das büro', 'geschrien', 'die wand', 'der wand', 'wände', 'umkleide']],
      description: 'What Marit heard through the changing-room wall.',
      tiers: [{
        stance: 'truth', emotion: 'calm',
        line: L(
          'At half nine I was changing, next to his office. Henny Sørli was shouting: “Seventeen years, Tor.” And Tor, very quiet: “Sunday.”',
          'Dokuz buçukta ofisinin yanında üstümü değiştiriyordum. Henny Sørli bağırıyordu: “On yedi yıl, Tor.” Tor da çok alçak sesle: “Pazar.”',
          'Um halb zehn hab ich mich umgezogen, gleich neben seinem Büro. Henny Sørli schrie: „Siebzehn Jahre, Tor.“ Und Tor, ganz leise: „Sonntag.“',
        ),
        facts: ['Heard Henny and Tor quarrel at 21:30'],
        claims: [{
          id: 'c-nb-marit-heard', text: L('At half nine I heard Henny shouting at Tor in his office.', 'Dokuz buçukta Henny’nin ofiste Tor’a bağırdığını duydum.', 'Um halb zehn hörte ich Henny in seinem Büro Tor anschreien.'),
          anchor: L('Henny Sørli was shouting: “Seventeen years, Tor.”', 'Henny Sørli bağırıyordu: “On yedi yıl, Tor.”', 'Henny Sørli schrie: „Siebzehn Jahre, Tor.“'),
          facts: ['f-nb-raised-voices'],
        }],
      }],
    },
  ],
  v2: { patience: 4 },
};

export const suspects: SuspectDef[] = [henny, marit, viggo];
