// SERVER-ONLY. First Snow — the three people in the interview room (v1 tiers + v2 claim cards).
//   Viggo:  the sauna master, a plumber, seventeen years sober. Few words, all practical. Lies for a structural reason
//           (2009, and the night he never left). Tic: rubs at the soot in the creases of his fingers.
//   Henny:  Elias's mother, a night-ward nurse. Lies that she drove straight home, because she sat in the car park
//           for an hour watching his window. Tic: turns the fob watch pinned to her coat to read it.
//   Marit:  an ice swimmer with a selection test on Monday. Lies that she went to bed, because she broke the club's ban
//           and swam alone in the snow. Tic: blows into her cupped hands.
// Private words (VOICE_GUIDE §6), unique across the game:
//   Viggo  stove, draught, embers / soba, çekiş, kor
//   Henny  shift, chart, obs / nöbet, dosya, vizit
//   Marit  splits, degrees, the cold / derece, kulaç, soğuk
import type { SuspectDef } from '../../engine/types.ts';
import { L } from '../text.ts';

export const viggo: SuspectDef = {
  id: 'viggo',
  name: 'Viggo Strand',
  age: 44,
  occupation: L('Plumber; sauna master of the Nordbad club', 'Tesisatçı; Nordbad kulübünün sauna sorumlusu'),
  relationship: L('Kept Tor’s sauna for fifteen years; helped pull him out', 'On beş yıldır Tor’un saunasına bakıyor; onu sudan çıkarmaya yardım etti'),
  initials: 'VS',
  portraitTone: '#3b4240',
  background: 'On ladder duty, drunk, the night Elias Sørli drowned in 2009; Tor took the blame at the inquest. Sober since; sauna master; teaches the children’s water-safety course named after Elias. Lives on Kirkegata, ten minutes by van.',
  personality: 'Quiet, capable, ashamed in a way that has hardened into usefulness. The club and the course are the whole of his good life.',
  speakingStyle: 'Short practical sentences, fire and pipe words. Rubs at the soot in the creases of his fingers.',
  vulnerabilities: 'Tor; Elias; the children on his course.',
  publicProfile: L('The club’s sauna master. Lit the stove on Thursday evening and, he says, on Friday morning.', 'Kulübün sauna sorumlusu. Perşembe akşamı sobayı o yaktı; söylediğine göre cuma sabahı da.'),
  claimedAlibi: L('Home from 22:05; back at 06:15 to light the morning sauna.', '22:05’ten itibaren evde; sabah saunasını yakmak için 06:15’te geri geldi.'),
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
  ),
  deflections: [
    L('One thing at a time, if you would.', 'Bir seferde bir şey sorun, lütfen.'),
    L('Ask me about the stove, or the club. Those I know.', 'Bana sobayı sorun, ya da kulübü. Onları bilirim.'),
  ],
  dismissals: [
    L('That’s cold ash, Detective. Nothing in it.', 'Bu soğuk kül, Komiser. İçinde bir şey yok.'),
    L('(He rubs at the soot in his fingers.) No draught in that.', '(Parmaklarındaki isi ovar.) Bunda çekiş yok.'),
    L('Wet wood. It smokes; it doesn’t burn.', 'Yaş odun. Tüter, yanmaz.'),
    L('I fix pipes. That isn’t a pipe.', 'Ben boru tamir ederim. Bu boru değil.'),
    L('Tor would have put that in the stove.', 'Tor onu sobaya atardı.'),
    L('Wrong valve.', 'Yanlış vana.'),
  ],
  resists: [
    L('(The rubbing stops.) That’s one ember. It won’t light a stove on its own.', '(Ovuşturma durur.) Bu tek bir kor. Tek başına soba yakmaz.'),
    L('Bring me the rest of the fire, Detective.', 'Ateşin gerisini getirin, Komiser.'),
  ],
  pushback: [L('Shout on the deck if you like. Not in Tor’s sauna.', 'Bağırmak istiyorsanız güvertede bağırın. Tor’un saunasında değil.')],
  shutdownLines: [L('I need to see to the stove. Ten minutes.', 'Sobaya bakmam lazım. On dakika.')],
  guarded: [],
  topics: [
    {
      id: 't-night', label: L('His Thursday night', 'Onun perşembe gecesi'),
      keywords: [['night', 'thursday', 'home', 'left', 'signed', 'van', 'gece', 'perşembe', 'ev', 'çıkış', 'minibüs']],
      description: 'Where Viggo says he was after the late swim.',
      tiers: [
        {
          stance: 'lie', emotion: 'calm', statements: ['s-nb-viggo-home'],
          line: L(
            'Banked the stove at ten, signed the book at five past, drove home. Tor was having his swim and locking up, same as every Thursday for fifteen years.',
            'Saat onda sobayı külledim, onu beş geçe deftere yazdım, eve gittim. Tor yüzüp kapıyı kilitleyecekti; on beş yıldır her perşembe olduğu gibi.',
          ),
          facts: ['Says he signed out at 22:05 and drove home'],
          claims: [
            {
              id: 'c-nb-viggo-home', text: L('I signed out at five past ten and drove home.', 'Onu beş geçe çıkışımı yazıp eve gittim.'),
              anchor: L('Banked the stove at ten, signed the book at five past, drove home.', 'Saat onda sobayı külledim, onu beş geçe deftere yazdım, eve gittim.'),
              press: { line: L('(He rubs at the soot in his fingers.) Kirkegata. Ten minutes in the van.', '(Parmaklarındaki isi ovar.) Kirkegata. Minibüsle on dakika.') },
              breaks: [{ by: ['f-nb-van-snow', 'ev-nb-photos', 'd-nb-morning', 'd-nb-van'] }],
            },
            {
              id: 'c-nb-viggo-swim', text: L('Tor stayed for his last swim, as he did every night.', 'Tor her gece olduğu gibi son yüzüşü için kaldı.'),
              anchor: L('Tor was having his swim and locking up', 'Tor yüzüp kapıyı kilitleyecekti'),
              press: { line: L('Eleven o’clock, every night of the year. Christmas Eve too. He said the sea was the only thing in Hallstedt that kept time.', 'Her gece saat on birde. Noel arifesinde bile. Hallstedt’te saate uyan tek şeyin deniz olduğunu söylerdi.') },
            },
          ],
        },
        {
          // his last story, kept for the confrontation: the thermometer answers it there
          stance: 'lie', emotion: 'anxious', statements: ['s-nb-viggo-slept'], stress: 15,
          line: L(
            '(The rubbing stops.) All right. I never drove anywhere. Tor asked me to stay and we talked on the deck, about Sunday. About eleven I lay down on the top bench. I’d been up since five. I slept. I never saw him go in.',
            '(Ovuşturma durur.) Peki. Hiçbir yere gitmedim. Tor kalmamı istedi, güvertede pazarı konuştuk. On bir gibi üst banka uzandım. Sabah beşten beri ayaktaydım. Uyumuşum. Denize girdiğini hiç görmedim.',
          ),
          facts: ['Now admits he stayed and talked with Tor about Sunday; says he fell asleep in the sauna'],
          claims: [
            {
              id: 'c-nb-viggo-talked', text: L('Tor asked me to stay, and we talked on the deck about Sunday.', 'Tor kalmamı istedi; güvertede pazarı konuştuk.'),
              anchor: L('Tor asked me to stay and we talked on the deck, about Sunday.', 'Tor kalmamı istedi, güvertede pazarı konuştuk.'),
              facts: ['f-nb-viggo-talked'],
            },
            {
              id: 'c-nb-viggo-slept', text: L('I fell asleep in the sauna and never saw him go into the water.', 'Saunada uyuyakaldım; denize girdiğini hiç görmedim.'),
              anchor: L('I slept. I never saw him go in.', 'Uyumuşum. Denize girdiğini hiç görmedim.'),
              refutedBy: ['f-nb-stove-fed', 'f-nb-fed-again', 'ev-nb-saunalog', 'd-nb-fire', 'f-nb-sparks-2345', 'f-nb-soot-gloves'],
              caught: L(
                '(He looks at his fingers, black in the creases.) A thermometer. You’d put a man away on a thermometer.',
                '(Kıvrımları kararmış parmaklarına bakar.) Bir termometre. Bir adamı bir termometreyle mi içeri atacaksınız?',
              ),
            },
          ],
        },
      ],
    },
    {
      id: 't-morning', label: L('Friday morning', 'Cuma sabahı'),
      keywords: [['morning', 'friday', 'six', 'stove', 'light', 'ilse', 'sabah', 'cuma', 'altı', 'soba', 'yak']],
      description: 'Viggo’s story of how he came to be in the sauna when Ilse found Tor.',
      tiers: [{
        // a single tier, kept for the confrontation: the pier gate and the snow answer it there
        stance: 'lie', emotion: 'guarded', statements: ['s-nb-viggo-0615'],
        line: L(
          'Friday’s my morning. I came at a quarter past six, got the stove going, and I was filling the water bucket when Ilse screamed. I ran out. He was at the bottom of the ladder.',
          'Cuma sabahları benim nöbetim. Altıyı çeyrek geçe geldim, sobayı yaktım; su kovasını dolduruyordum ki Ilse çığlık attı. Dışarı koştum. Merdivenin dibindeydi.',
        ),
        facts: ['Says he came at 06:15 on Friday to light the morning sauna'],
        claims: [{
          id: 'c-nb-viggo-0615', text: L('I came at a quarter past six to light the stove.', 'Sobayı yakmak için altıyı çeyrek geçe geldim.'),
          anchor: L('I came at a quarter past six, got the stove going', 'Altıyı çeyrek geçe geldim, sobayı yaktım'),
          press: { line: L('Ilse’s always early. Twenty to seven: you could set the harbour clock by her.', 'Ilse hep erken gelir. Yediye yirmi kala; liman saatini ona göre ayarlayabilirsiniz.') },
          // playtest V10: Ilse's 80° at ten to seven and the stove's hour from cold already disprove him on day 1; a sharp
          // player who sees it is caught out for free (noted for the confrontation), never punished with a dismissal
          refutedBy: ['f-nb-pier-none', 'ev-nb-pierlog', 'f-nb-clean-pier', 'f-nb-one-line', 'd-nb-nobody', 'd-nb-morning', 'f-nb-van-snow', 'f-nb-sauna-80', 'f-nb-hour-to-heat'],
          caught: L(
            '(He draws his thumb slowly across his fingertips.) A hot stove, a keypad, a bit of snow. I walked that pier at six and I lit that fire. You weren’t there, Detective.',
            '(Başparmağını parmak uçlarında yavaşça gezdirir.) Sıcak bir soba, bir tuş takımı, biraz kar. Saat altıda o iskeleden yürüdüm, o ateşi de ben yaktım. Siz orada değildiniz, Komiser.',
          ),
        }],
      }],
    },
    {
      id: 't-2009', label: L('The boy at the ladder', 'Merdivendeki çocuk'),
      keywords: [['elias', '2009', 'boy', 'drowned', 'inquest', 'memorial', 'sunday', 'çocuk', 'boğul', 'soruşturma', 'anma', 'pazar']],
      description: 'Who was on the ladder the night Elias Sørli drowned.',
      tiers: [
        {
          stance: 'lie', emotion: 'guarded', statements: ['s-nb-viggo-2009'],
          line: L(
            'Elias? Tor was on the ladder that night. He told the inquest so and he never took it back. I was twenty-seven. I was in the sauna with everyone else.',
            'Elias mı? O gece merdivende Tor vardı. Soruşturmada da öyle söyledi, hiç geri almadı. Ben yirmi yedi yaşındaydım. Herkes gibi saunadaydım.',
          ),
          facts: ['Says Tor was on the ladder in 2009'],
          claims: [{
            id: 'c-nb-viggo-2009', text: L('Tor was on the ladder the night Elias drowned.', 'Elias’ın boğulduğu gece merdivende Tor vardı.'),
            anchor: L('Tor was on the ladder that night.', 'O gece merdivende Tor vardı.'),
            press: { line: L('(He rubs at his fingers.) Ten minutes, he said. Ten minutes is a long time on a ladder in December.', '(Parmaklarını ovar.) On dakika, dedi. Aralıkta bir merdivende on dakika uzun bir süredir.') },
            breaks: [{ by: ['f-nb-rota-2009', 'f-nb-letter-truth', 'ev-nb-letter', 'd-nb-why', 'f-nb-viggo-duty'] }],
          }],
        },
        {
          stance: 'truth', emotion: 'distressed', stress: 20,
          line: L(
            '(A long time with his hands still.) I was on the ladder. Four beers in the sauna, and the gate was a rope then. I never saw him go. Tor said, “You’ll stop drinking and you’ll never speak of it.” I did both. Seventeen years.',
            '(Uzun süre elleri kıpırdamadan durur.) Merdivende bendim. Saunada dört bira içmiştim; kapı o zamanlar bir ipti. Gittiğini görmedim bile. Tor, “İçkiyi bırakacaksın ve bundan hiç söz etmeyeceksin,” dedi. İkisini de yaptım. On yedi yıl.',
          ),
          facts: ['Admits he was on ladder duty, drinking, the night Elias drowned'],
          claims: [{
            id: 'c-nb-viggo-duty', text: L('I was on the ladder that night, and I had been drinking.', 'O gece merdivende bendim ve içmiştim.'),
            anchor: L('I was on the ladder.', 'Merdivende bendim.'),
            facts: ['f-nb-viggo-duty'],
          }],
        },
      ],
    },
    {
      id: 't-tor', label: L('Tor', 'Tor'),
      keywords: [['tor', 'brenna', 'chairman', 'friend', 'course', 'children', 'başkan', 'dost', 'kurs', 'çocuklar']],
      description: 'Viggo on the man who gave him the stove.',
      tiers: [{
        stance: 'truth', emotion: 'grieving',
        line: L(
          'He gave me his stove when nobody in Hallstedt would hire a drunk to fix a tap. Now I teach the little ones to be safe in the water: the Elias Course. Tor’s idea. My name on it.',
          'Hallstedt’te kimse bir musluk tamiri için bir ayyaşı çağırmazken o bana sobasını emanet etti. Şimdi küçüklere suda güvende kalmayı öğretiyorum: Elias Kursu. Fikir Tor’undu. Üstünde benim adım var.',
        ),
        facts: ['Teaches the club’s children’s water-safety course, named after Elias'],
        claims: [
          {
            id: 'c-nb-viggo-course', text: L('I teach the children’s water-safety course, the Elias Course.', 'Çocuklara su güvenliği kursu veriyorum: Elias Kursu.'),
            anchor: L('the Elias Course', 'Elias Kursu'),
            facts: ['f-nb-viggo-school'],
            press: { line: L('Twelve of them this winter. Tor paid for their caps out of his pension.', 'Bu kış on iki çocuk. Bonelerini Tor emekli maaşından aldı.') },
          },
          {
            id: 'c-nb-viggo-stove', text: L('Tor gave me the sauna when nobody would hire me.', 'Kimse beni işe almazken Tor saunayı bana emanet etti.'),
            anchor: L('He gave me his stove', 'bana sobasını emanet etti'),
            press: {
              line: L('Thursday, half past nine, Henny Sørli was shouting in his office: “Seventeen years, Tor.” You could hear it on the deck over the stove.', 'Perşembe dokuz buçukta Henny Sørli ofisinde bağırıyordu: “On yedi yıl, Tor.” Güvertede sobanın sesinin üstünden duyuluyordu.'),
              facts: ['f-nb-raised-voices'],
            },
          },
        ],
      }],
    },
  ],
  v2: { patience: 3 },
};

export const henny: SuspectDef = {
  id: 'henny',
  name: 'Henny Sørli',
  age: 52,
  occupation: L('Night-ward nurse, Hallstedt hospital', 'Gece servisi hemşiresi, Hallstedt hastanesi'),
  relationship: L('Mother of Elias Sørli, who drowned at the Nordbad ladder in 2009; still a member', '2009’da Nordbad merdiveninde boğulan Elias Sørli’nin annesi; hâlâ kulüp üyesi'),
  initials: 'HS',
  portraitTone: '#46403d',
  background: 'Lost her only son at the ladder in 2009; kept swimming at Nordbad because it was the last place he was happy. Has blamed Tor for seventeen years. Was at the late swim on Thursday and quarrelled with him.',
  personality: 'Tired, exact, dry; grief worn down to a habit of precision.',
  speakingStyle: 'Nurse’s shorthand, short and level. Turns the fob watch pinned to her coat to read it.',
  vulnerabilities: 'Elias; that she sat and watched Tor’s window instead of going back in.',
  publicProfile: L('A nurse and a club member. Her son Elias drowned at the ladder in 2009.', 'Hemşire ve kulüp üyesi. Oğlu Elias 2009’da merdivende boğuldu.'),
  claimedAlibi: L('Drove straight home at 21:50.', '21:50’de doğruca eve gitti.'),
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
  ),
  deflections: [
    L('Again, please. I’ve been up all night.', 'Bir daha, lütfen. Bütün gece ayaktaydım.'),
    L('Ask me about the club. I know it better than I’d like.', 'Bana kulübü sorun. İstediğimden iyi bilirim.'),
  ],
  dismissals: [
    L('That’s not on my chart.', 'Bu benim dosyamda yok.'),
    L('(She turns the watch on her coat to read it.) Is that all?', '(Paltosuna iğneli saati çevirip okur.) Bu kadar mı?'),
    L('I’ve seen worse at four in the morning.', 'Sabahın dördünde bundan betersini gördüm.'),
    L('That’s somebody else’s obs. Not mine.', 'Bu başkasının vizit notu. Benim değil.'),
    L('Next patient.', 'Sıradaki hasta.'),
    L('Tor’s club. Tor’s business.', 'Tor’un kulübü. Tor’un işi.'),
  ],
  resists: [
    L('(The watch stops turning.) That’s one reading, Detective. You don’t diagnose on one.', '(Saat dönmeyi bırakır.) Bu tek bir ölçüm, Komiser. Tek ölçümle teşhis konmaz.'),
    L('Come back with the whole chart.', 'Dosyanın tamamıyla gelin.'),
  ],
  pushback: [L('Lower your voice. Men have shouted at me on the ward with better reasons.', 'Sesinizi alçaltın. Serviste bana bundan daha iyi sebeplerle bağıran adamlar oldu.')],
  shutdownLines: [L('I need some air. The cold kind.', 'Biraz hava almam lazım. Soğuk olanından.')],
  guarded: [],
  topics: [
    {
      id: 't-night', label: L('Her Thursday night', 'Onun perşembe gecesi'),
      keywords: [['night', 'thursday', 'home', 'car', 'left', 'gece', 'perşembe', 'ev', 'araba', 'çıktı']],
      description: 'Where Henny went after the late swim.',
      tiers: [
        {
          stance: 'lie', emotion: 'guarded', statements: ['s-nb-henny-home'],
          line: L('I signed the book at ten to ten and drove home. I had a shift to sleep for.', 'Ona on kala deftere yazdım ve eve gittim. Uyumam gereken bir nöbet vardı.'),
          facts: ['Says she drove straight home at 21:50'],
          claims: [{
            id: 'c-nb-henny-home', text: L('I signed out at ten to ten and drove straight home.', 'Ona on kala çıkışımı yazıp doğruca eve gittim.'),
            anchor: L('I signed the book at ten to ten and drove home.', 'Ona on kala deftere yazdım ve eve gittim.'),
            press: { line: L('(She turns the watch on her coat.) Twenty minutes to Bakkehus. I didn’t look at the clock.', '(Paltosundaki saati çevirir.) Bakkehus’a yirmi dakika. Saate bakmadım.') },
            breaks: [{ by: ['f-nb-car-2308', 'ev-nb-barrier', 'd-nb-car'] }],
          }],
        },
        {
          stance: 'truth', emotion: 'grieving', statements: ['s-nb-henny-car'], stress: 15,
          line: L(
            '(The watch stops.) I sat in the car. Over an hour, engine off, looking at his window. At five past eleven he came out on the deck in his towel, under the lamp, and lifted a hand to me. I drove home.',
            '(Saat durur.) Arabada oturdum. Bir saatten fazla, motor kapalı, penceresine bakarak. On biri beş geçe havlusuyla güverteye, lambanın altına çıktı ve bana elini kaldırdı. Eve gittim.',
          ),
          facts: ['Sat in her car until 23:08; saw Tor on the deck at 23:05'],
          claims: [
            {
              id: 'c-nb-henny-car', text: L('I sat in my car until eight minutes past eleven; at five past he waved to me from the deck.', 'On biri sekiz geçeye kadar arabamda oturdum; beş geçe güverteden bana el salladı.'),
              anchor: L('At five past eleven he came out on the deck in his towel', 'On biri beş geçe havlusuyla güverteye'),
              facts: ['f-nb-henny-car', 'f-nb-tor-2305'],
            },
            {
              id: 'c-nb-henny-light', text: L('His office light was on the whole time.', 'Ofisinin ışığı hep yanıyordu.'),
              press: {
                line: L('Even while he stood on the deck, his office light was on. Tor never left a light burning in his life. He counted the kroner on the electricity.', 'Güvertede dururken bile ofisinin ışığı yanıyordu. Tor ömründe bir ışığı yanık bırakmamıştır. Elektriğin kuruşunu hesaplardı.'),
                facts: ['f-nb-office-2300'],
              },
            },
          ],
        },
      ],
    },
    {
      id: 't-elias', label: L('Elias', 'Elias'),
      keywords: [['elias', 'son', 'boy', '2009', 'drowned', 'inquest', 'oğul', 'oğlu', 'çocuk', 'boğul']],
      description: 'Henny on her son and on Tor.',
      tiers: [{
        stance: 'truth', emotion: 'grieving',
        line: L(
          'Elias was fifteen. He went in off that ladder at night on a dare, and the man on the ladder had stepped away. Tor told the inquest: ten minutes. Seventeen years I’ve hated him for ten minutes.',
          'Elias on beş yaşındaydı. Gece bir iddiaya girip o merdivenden denize atladı; merdivendeki adam da bir yere gitmişti. Tor soruşturmada söyledi: on dakika. On yedi yıl boyunca ondan o on dakika yüzünden nefret ettim.',
        ),
        facts: ['Has blamed Tor for her son’s death for seventeen years'],
        claims: [{
          id: 'c-nb-henny-elias', text: L('I have blamed Tor for Elias for seventeen years.', 'On yedi yıldır Elias için Tor’u suçluyorum.'),
          anchor: L('Seventeen years I’ve hated him for ten minutes.', 'On yedi yıl boyunca ondan o on dakika yüzünden nefret ettim.'),
          facts: ['f-nb-henny-blame'],
          press: {
            line: L('On Thursday he said, “Sunday, Henny. All of it, on Sunday.” All of what? There was nothing left to tell me.', 'Perşembe günü, “Pazar, Henny. Her şeyi, pazar günü,” dedi. Neyi anlatacaktı? Bana anlatacak bir şey kalmamıştı ki.'),
            facts: ['f-nb-sunday-promise'],
          },
        }],
      }],
    },
    {
      id: 't-quarrel', label: L('The office at half past nine', 'Dokuz buçukta ofis'),
      keywords: [['quarrel', 'argue', 'shout', 'office', 'words', 'tartış', 'bağır', 'ofis', 'kavga']],
      description: 'What Henny and Tor said to each other on Thursday.',
      tiers: [
        {
          stance: 'lie', emotion: 'calm', statements: ['s-nb-henny-calm'],
          line: L('We talked about Sunday: the order of the swim, the wreath. Tor and I were always civil.', 'Pazarı konuştuk: yüzüşün sırası, çelenk. Tor’la hep kibar konuşurduk.'),
          facts: ['Says she and Tor only talked about the memorial'],
          claims: [{
            id: 'c-nb-henny-calm', text: L('We only talked about the memorial.', 'Yalnızca anma törenini konuştuk.'),
            anchor: L('Tor and I were always civil.', 'Tor’la hep kibar konuşurduk.'),
            press: { line: L('White carnations. He wanted red. We settled on white.', 'Beyaz karanfil. O kırmızı istedi. Beyazda anlaştık.') },
            breaks: [{ by: ['f-nb-raised-voices'] }],
          }],
        },
        {
          stance: 'truth', emotion: 'distressed', statements: ['s-nb-henny-row'], stress: 15,
          line: L(
            '(She turns the watch and doesn’t read it.) I shouted. I said seventeen years of “my fault” came cheap. He held my wrist and said, “Sunday.” The way a doctor says it when he already knows.',
            '(Saati çevirir ama okumaz.) Bağırdım. On yedi yıllık “benim suçum” lafının ucuz olduğunu söyledim. Bileğimi tuttu, “Pazar,” dedi. Bir doktorun, sonucu bildiği zaman söylediği gibi.',
          ),
          facts: ['Admits she shouted at Tor; he promised to tell her everything on Sunday'],
          claims: [{
            id: 'c-nb-henny-row', text: L('I shouted at him; he said he would tell me on Sunday.', 'Ona bağırdım; pazar günü anlatacağını söyledi.'),
            anchor: L('He held my wrist and said, “Sunday.”', 'Bileğimi tuttu, “Pazar,” dedi.'),
            facts: ['f-nb-sunday-promise'],
          }],
        },
      ],
    },
  ],
  v2: { patience: 4 },
};

export const marit: SuspectDef = {
  id: 'marit',
  name: 'Marit Ek',
  age: 29,
  occupation: L('Fish auction clerk; ice swimmer', 'Balık mezadında kâtip; buz yüzücüsü'),
  relationship: L('Club member; banned by Tor from night swimming in November', 'Kulüp üyesi; Tor kasımda ona gece yüzüşü yasağı koydu'),
  initials: 'ME',
  portraitTone: '#3e4348',
  background: 'The club’s best winter swimmer; a selection test for the national ice-swimming team on Monday. Swam alone at night in November and was banned from night swims. Works the early shift at the fish auction.',
  personality: 'Blunt, driven, honest about everything except the one thing that could cost her the selection.',
  speakingStyle: 'Clipped, in times and temperatures. Blows into her cupped hands.',
  vulnerabilities: 'Monday’s selection; the ban.',
  publicProfile: L('Club member and ice swimmer. Was at the late swim on Thursday.', 'Kulüp üyesi ve buz yüzücüsü. Perşembe gece yüzüşündeydi.'),
  claimedAlibi: L('Cycled home at 21:58 and went to bed.', '21:58’de bisikletle eve gidip yattı.'),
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
  ),
  deflections: [
    L('Again? Slower.', 'Bir daha mı? Daha yavaş.'),
    L('Ask me about swimming. That I can talk about.', 'Bana yüzmeyi sorun. Onu konuşabilirim.'),
  ],
  dismissals: [
    L('That’s a warm-up, Detective. Nothing.', 'Bu ısınma turu, Komiser. Bir şey değil.'),
    L('(She blows into her cupped hands.) Next heat.', '(Avuçlarına üfler.) Sıradaki seri.'),
    L('Four degrees colder and I might care.', 'Dört derece daha soğuk olsa belki umursardım.'),
    L('Wrong lane.', 'Yanlış kulvar.'),
    L('That doesn’t touch my times.', 'Bu benim derecelerime dokunmaz.'),
    L('Ask the fish.', 'Balıklara sorun.'),
  ],
  resists: [
    L('(Her hands stop at her mouth.) That’s one split. I want the whole race.', '(Elleri ağzında durur.) Bu tek bir ara derece. Ben yarışın tamamını isterim.'),
    L('Half a length. Show me the rest.', 'Yarım havuz. Gerisini gösterin.'),
  ],
  pushback: [L('Don’t shout. Coaches have shouted at me; it never made anyone faster.', 'Bağırmayın. Bana antrenörler bağırdı; kimseyi hızlandırmadı.')],
  shutdownLines: [L('I need to warm my hands. Give me five.', 'Ellerimi ısıtmam lazım. Beş dakika verin.')],
  guarded: [],
  topics: [
    {
      id: 't-night', label: L('Her Thursday night', 'Onun perşembe gecesi'),
      keywords: [['night', 'thursday', 'home', 'bed', 'bike', 'slipway', 'gece', 'perşembe', 'ev', 'yatak', 'bisiklet', 'kızak']],
      description: 'Where Marit was after the late swim.',
      tiers: [
        {
          stance: 'lie', emotion: 'guarded', statements: ['s-nb-marit-home'],
          line: L('Signed out at two to ten, cycled home, bed by eleven. I’m on the auction floor at five.', 'Ona iki kala çıkışımı yazdım, bisikletle eve gittim, on birde yataktaydım. Sabah beşte mezattayım.'),
          facts: ['Says she cycled home at 21:58 and went to bed'],
          claims: [{
            id: 'c-nb-marit-home', text: L('I cycled home at two to ten and went to bed.', 'Ona iki kala bisikletle eve gidip yattım.'),
            anchor: L('cycled home, bed by eleven', 'bisikletle eve gittim, on birde yataktaydım'),
            press: { line: L('(She blows into her hands.) Eleven. Lights out. Always.', '(Avuçlarına üfler.) On bir. Işıklar söner. Her zaman.') },
            breaks: [{ by: ['f-nb-slipway-swimmer', 'ev-nb-camera', 'f-nb-red-strap'] }],
          }],
        },
        {
          stance: 'truth', emotion: 'anxious', statements: ['s-nb-marit-swim'], revealsEvidence: ['ev-nb-watch'], stress: 15,
          line: L(
            '(Her hands drop.) That was me. At half eleven I walked down to the slipway and swam: twenty-eight minutes at four degrees, alone. My selection is Monday. Tor banned me from night swims; if the federation hears, I’m out. My watch has all of it.',
            '(Elleri iner.) O bendim. On bir buçukta kızağa yürüdüm ve yüzdüm: dört derecede yirmi sekiz dakika, tek başıma. Seçmem pazartesi. Tor gece yüzüşlerini yasaklamıştı; federasyon duyarsa elenirim. Saatimde hepsi var.',
          ),
          facts: ['Swam alone at the slipway 23:38–00:06; hands over her watch export'],
          claims: [
            {
              id: 'c-nb-marit-swim', text: L('I swam alone at the slipway from twenty to twelve to six past.', 'On ikiye yirmi kaladan on ikiyi altı geçeye kadar kızakta tek başıma yüzdüm.'),
              anchor: L('twenty-eight minutes at four degrees, alone', 'dört derecede yirmi sekiz dakika, tek başıma'),
              facts: ['f-nb-marit-swim'],
            },
            {
              id: 'c-nb-marit-sparks', text: L('From the water I could see the bathhouse.', 'Sudan sauna evini görebiliyordum.'),
              press: {
                line: L('You see it end-on from the slipway. At a quarter to twelve the chimney was throwing sparks and the sauna window was lit. I thought: Tor’s warming up after his swim. I was jealous.', 'Kızaktan tam karşıdan görünür. On ikiye çeyrek kala bacadan kıvılcım çıkıyordu, sauna penceresi de aydınlıktı. Tor yüzdü, şimdi ısınıyor, diye düşündüm. Kıskandım.'),
                facts: ['f-nb-sparks-2345'],
              },
            },
          ],
        },
      ],
    },
    {
      id: 't-ban', label: L('The ban', 'Yasak'),
      keywords: [['ban', 'banned', 'suspended', 'alone', 'selection', 'yasak', 'men', 'tek', 'seçme']],
      description: 'Tor’s ban on her night swimming.',
      tiers: [{
        stance: 'truth', emotion: 'calm',
        line: L(
          'He banned me in November for swimming alone at night. He was right; I’d have done the same. Then he lent me his own thermometer for the selection.',
          'Kasımda gece tek başıma yüzdüğüm için beni men etti. Haklıydı; ben de aynısını yapardım. Sonra seçme için kendi termometresini bana ödünç verdi.',
        ),
        facts: ['Tor banned her from night swimming in November'],
        claims: [{
          id: 'c-nb-marit-ban', text: L('Tor banned me from night swimming in November.', 'Tor kasımda beni gece yüzüşünden men etti.'),
          anchor: L('He banned me in November for swimming alone at night.', 'Kasımda gece tek başıma yüzdüğüm için beni men etti.'),
          facts: ['f-nb-marit-banned'],
          press: { line: L('(She blows into her hands.) Forty seconds faster than me over a kilometre, at his age. In the cold that’s a lifetime.', '(Avuçlarına üfler.) O yaşta bir kilometrede benden kırk saniye hızlıydı. Soğukta bu bir ömür demek.') },
        }],
      }],
    },
    {
      id: 't-heard', label: L('Half past nine', 'Dokuz buçuk'),
      keywords: [['heard', 'office', 'henny', 'shout', 'wall', 'duydu', 'ofis', 'bağır', 'duvar']],
      description: 'What Marit heard through the changing-room wall.',
      tiers: [{
        stance: 'truth', emotion: 'calm',
        line: L(
          'At half nine I was changing, next to his office. Henny Sørli was shouting: “Seventeen years, Tor.” And Tor, very quiet: “Sunday.”',
          'Dokuz buçukta ofisinin yanında üstümü değiştiriyordum. Henny Sørli bağırıyordu: “On yedi yıl, Tor.” Tor da çok alçak sesle: “Pazar.”',
        ),
        facts: ['Heard Henny and Tor quarrel at 21:30'],
        claims: [{
          id: 'c-nb-marit-heard', text: L('At half nine I heard Henny shouting at Tor in his office.', 'Dokuz buçukta Henny’nin ofiste Tor’a bağırdığını duydum.'),
          anchor: L('Henny Sørli was shouting: “Seventeen years, Tor.”', 'Henny Sørli bağırıyordu: “On yedi yıl, Tor.”'),
          facts: ['f-nb-raised-voices'],
        }],
      }],
    },
  ],
  v2: { patience: 4 },
};

export const suspects: SuspectDef[] = [viggo, henny, marit];
