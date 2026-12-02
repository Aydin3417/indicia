// SERVER-ONLY. First Snow — every finding (fact). Sources are declared where a fact is found (documents, zones,
// details, claims, lab results, the night fork). `about` only names people the sentence itself names: a trace on the
// scene is never filed under a suspect before the player has made that link.
import type { FactDef } from '../../engine/types.ts';
import { L } from '../text.ts';

export const facts: FactDef[] = [
  // ── the papers on the desk at the start: the first officer, Ilse Varga, the doctor, the weather station
  { id: 'f-nb-found-0640', time: '06:40', about: ['p-varga', 'p-tor'], text: L('At 06:40 on Friday Ilse Varga found Tor Brenna in the sea at the foot of the bathhouse ladder.', 'Cuma sabahı 06:40’ta Ilse Varga, Tor Brenna’yı sauna evinin merdiveninin dibinde, denizde buldu.') },
  {
    // the first officer wrote down the sauna master's morning story before anyone questioned him — a second route
    id: 'f-nb-viggo-said-0615', about: ['viggo'], records: ['s-nb-viggo-0615'],
    text: L('Viggo Strand told the first officer he had come at a quarter past six to light the morning sauna.', 'Viggo Strand ilk gelen polise sabah saunasını yakmak için altıyı çeyrek geçe geldiğini söyledi.'),
  },
  { id: 'f-nb-sauna-80', about: ['p-varga'], text: L('At ten to seven the sauna thermometer read eighty degrees.', 'Yediye on kala sauna termometresi seksen dereceyi gösteriyordu.') },
  { id: 'f-nb-ilse-0638', time: '06:38', about: ['p-varga'], text: L('Ilse Varga keyed in at the pier gate at 06:38.', 'Ilse Varga iskele kapısına 06:38’de şifresini girdi.') },
  { id: 'f-nb-bruise', text: L('A curved bruise behind his right ear, about three centimetres, the skin broken.', 'Sağ kulağının arkasında üç santim kadar, kavisli bir morluk; deri yarılmış.') },
  { id: 'f-nb-window', text: L('First estimate of the time of death: between 22:00 and 01:00.', 'Ölüm saati için ilk tahmin: 22:00 ile 01:00 arası.') },
  { id: 'f-nb-snow-start', time: '23:20', text: L('The first snow of the winter began at 23:20 on Thursday.', 'Kışın ilk karı perşembe gecesi 23:20’de başladı.') },
  { id: 'f-nb-snow-stop', time: '00:50', text: L('The snow stopped at 00:50, four centimetres deep; no more fell before noon.', 'Kar 00:50’de dindi; dört santim birikmişti. Öğlene kadar bir daha yağmadı.') },

  // ── the deck and the sauna
  { id: 'f-nb-gate-2309', time: '23:09', about: ['p-tor'], text: L('At 23:09 Tor Brenna opened the ladder gate with his own code.', 'Tor Brenna 23:09’da merdiven kapısını kendi şifresiyle açtı.') },
  { id: 'f-nb-gate-never', text: L('After 23:09 the ladder gate did not open again, from either side, until 06:41.', '23:09’dan sonra merdiven kapısı 06:41’e kadar iki taraftan da bir daha açılmadı.') },
  { id: 'f-nb-iced', text: L('The top rungs of the ladder are iced; the lower ones are wet and clean.', 'Merdivenin üst basamakları buz tutmuş; alttakiler ıslak ve temiz.') },
  { id: 'f-nb-towel-under', text: L('His towel and slippers lay on the bench under the night’s snow, unbroken: they were put there before it began.', 'Havlusu ve terlikleri banktaydı; üstlerindeki gece karı hiç bozulmamış. Kar başlamadan önce oraya konmuşlar.') },
  { id: 'f-nb-hook-wiped', text: L('The boat hook’s shaft is crusted with salt, but its iron head has been wiped clean.', 'Kancanın sapı tuzdan kabuk bağlamış, ama demir başı silinip temizlenmiş.') },
  { id: 'f-nb-hook-peg', text: L('The boat hook hangs on the peg marked for the lifebuoy, and the lifebuoy on the hook’s.', 'Kanca can simidinin çivisinde, can simidi de kancanın çivisinde asılı.') },
  { id: 'f-nb-aquavit', text: L('A half bottle of aquavit stands on the deck rail, nearly full, its cap screwed on.', 'Güverte korkuluğunda yarımlık bir akvavit şişesi duruyor; neredeyse dolu, kapağı kapalı.') },
  { id: 'f-nb-hour-to-heat', text: L('The sauna stove takes about an hour to heat from cold to eighty degrees.', 'Sauna sobası soğuktan seksen dereceye yaklaşık bir saatte ısınıyor.') },
  { id: 'f-nb-ash-full', text: L('The stove’s ash pan is full to the lip: more than one firing since it was emptied.', 'Sobanın kül tablası ağzına kadar dolu: boşaltıldığından beri birden fazla kez yakılmış.') },
  { id: 'f-nb-thermo-logs', text: L('The sauna thermometer sends a reading every ten minutes to the club’s app.', 'Sauna termometresi on dakikada bir kulübün uygulamasına ölçüm gönderiyor.') },

  // ── the club rooms
  { id: 'f-nb-henny-signout', time: '21:50', about: ['henny'], text: L('Henny Sørli signed out of the members’ book at 21:50.', 'Henny Sørli üye defterine 21:50’de çıkışını yazdı.') },
  { id: 'f-nb-marit-signout', time: '21:58', about: ['marit'], text: L('Marit Ek signed out of the members’ book at 21:58.', 'Marit Ek üye defterine 21:58’de çıkışını yazdı.') },
  { id: 'f-nb-viggo-signout', time: '22:05', about: ['viggo'], text: L('Viggo Strand signed out at 22:05: “stove banked”.', 'Viggo Strand 22:05’te çıkışını yazdı: “soba küllendi”.') },
  { id: 'f-nb-tell-h', about: ['p-tor'], text: L('Tor’s diary, Sunday: “Memorial, 11:00. Tell H. all of it. Speak to him first.”', 'Tor’un ajandası, pazar: “Anma, 11:00. H.’ye her şeyi anlat. Önce onunla konuş.”') },
  { id: 'f-nb-envelope-empty', about: ['p-tor'], text: L('On Tor’s desk, an envelope addressed “Henny” in his hand: unsealed and empty.', 'Tor’un masasında, onun el yazısıyla “Henny” yazılı bir zarf: ağzı açık ve boş.') },
  { id: 'f-nb-memorial', text: L('A memorial swim on Sunday 13 December at 11:00, for Elias Sørli, 1994–2009.', '13 Aralık Pazar saat 11:00’de Elias Sørli (1994–2009) için bir anma yüzüşü.') },
  { id: 'f-nb-elias-2009', about: ['p-tor'], text: L('In December 2009 Elias Sørli, 15, drowned off the Nordbad ladder; Tor Brenna told the inquest he had been on ladder duty and stepped away.', 'Aralık 2009’da 15 yaşındaki Elias Sørli Nordbad’ın merdiveninden düşüp boğuldu; Tor Brenna soruşturmada merdiven nöbetinde kendisinin olduğunu ve bir ara ayrıldığını söyledi.') },
  { id: 'f-nb-marit-banned', about: ['marit', 'p-tor'], text: L('In November Tor banned Marit Ek from night swimming for swimming alone.', 'Kasımda Tor, tek başına yüzdüğü için Marit Ek’e gece yüzüşü yasağı koydu.') },
  { id: 'f-nb-rota-thufri', about: ['viggo'], text: L('The sauna rota: Thursday evening and Friday morning, V.S.', 'Sauna nöbet çizelgesi: perşembe akşamı ve cuma sabahı, V.S.') },
  { id: 'f-nb-rota-2009', about: ['viggo'], text: L('The club’s own ladder rota for 14 December 2009 names V. Strand on ladder duty, not Tor.', 'Kulübün 14 Aralık 2009 tarihli kendi merdiven çizelgesinde nöbette Tor değil, V. Strand yazıyor.') },
  { id: 'f-nb-clothes', about: ['p-tor'], text: L('Tor’s clothes are folded under peg 1, his keys and phone tucked in a shoe.', 'Tor’un giysileri 1 numaralı askının altında katlanmış; anahtarları ve telefonu bir ayakkabının içinde.') },
  { id: 'f-nb-sober', about: ['viggo'], text: L('In Viggo Strand’s jacket pocket, a sobriety coin: seventeen years.', 'Viggo Strand’ın ceketinin cebinde bir ayıklık jetonu: on yedi yıl.') },

  // ── the shore: the pier gate, the car park, the slipway
  { id: 'f-nb-gate-codes', text: L('After 22:00 the pier gate opens from the shore only by a member’s code, and the lock company logs every code.', '22:00’den sonra iskele kapısı karadan yalnızca bir üyenin şifresiyle açılıyor; kilit firması her şifreyi kaydediyor.') },
  { id: 'f-nb-car-in', time: '19:51', about: ['henny'], text: L('Henny Sørli’s car came into the harbour car park at 19:51.', 'Henny Sørli’nin arabası liman otoparkına 19:51’de girdi.') },
  { id: 'f-nb-car-2308', time: '23:08', about: ['henny'], text: L('Henny Sørli’s car left the harbour car park at 23:08.', 'Henny Sørli’nin arabası liman otoparkından 23:08’de çıktı.') },
  { id: 'f-nb-trampled', text: L('By 07:05 the pier had been trampled by the ambulance crew; no prints were kept.', 'İskele 07:05’e kadar ambulans ekibince çiğnenmişti; hiçbir iz korunamadı.') },
  { id: 'f-nb-saab-snow', about: ['p-tor'], text: L('Tor’s car stood in the car park all night under four centimetres of untouched snow.', 'Tor’un arabası bütün gece otoparkta, dört santim dokunulmamış karın altında durdu.') },
  { id: 'f-nb-red-strap', text: L('Under the bench at the slipway: the broken red strap of a head torch.', 'Kızaktaki bankın altında bir kafa lambasının kopmuş kırmızı kayışı.') },

  // ── the harbourmaster's office
  { id: 'f-nb-slipway-swimmer', time: '23:38', text: L('At 23:38 a swimmer with a red head torch walked down the slipway into the sea.', '23:38’de kırmızı kafa lambalı bir yüzücü kızaktan denize girdi.') },
  { id: 'f-nb-swimmer-out', time: '00:06', text: L('At 00:06 the swimmer came out and left towards Strandvei.', 'Yüzücü 00:06’da sudan çıktı ve Strandvei’e doğru gitti.') },
  { id: 'f-nb-hm-lights', text: L('The harbourmaster noted the Nordbad lights on at 22:30, and could not see the pier for snow by 23:30.', 'Liman başkanı 22:30’da Nordbad’ın ışıklarının yandığını, 23:30’da da kar yüzünden iskeleyi göremediğini yazmış.') },

  // ── the van (search warrant)
  { id: 'f-nb-letter-found', about: ['viggo', 'p-tor'], text: L('Tor’s letter to Henny was in the glovebox of Viggo Strand’s van.', 'Tor’un Henny’ye yazdığı mektup Viggo Strand’ın minibüsünün torpidosundaydı.') },
  { id: 'f-nb-letter-truth', about: ['p-tor', 'viggo'], text: L('Tor’s letter: he was not on the ladder when Elias drowned; Viggo was, and had been drinking, and Tor covered for him.', 'Tor’un mektubu: Elias boğulduğunda merdivende o değil Viggo vardı; Viggo içmişti, Tor da onu korumuştu.') },
  { id: 'f-nb-soot-gloves', about: ['viggo'], text: L('On the van’s passenger seat, a club towel smelling of wood smoke and work gloves black with soot.', 'Minibüsün yolcu koltuğunda odun dumanı kokan bir kulüp havlusu ve isten kararmış iş eldivenleri.') },
  { id: 'f-nb-viggo-school', about: ['viggo'], text: L('Viggo Strand teaches the club’s water-safety course for children, named after Elias.', 'Viggo Strand kulübün çocuklara yönelik, adını Elias’tan alan su güvenliği kursunu veriyor.') },

  // ── the lab
  { id: 'f-nb-drowned-alive', text: L('Post-mortem: he drowned; he was alive when he went under.', 'Otopsi: boğularak öldü; suya battığında yaşıyordu.') },
  { id: 'f-nb-rust', text: L('The bruise behind his ear was struck before death by a narrow curved edge; rust flakes in the wound.', 'Kulağının arkasındaki morluk ölümden önce, dar ve kavisli bir kenarla açılmış; yarada pas kırıntıları var.') },
  { id: 'f-nb-low-alcohol', text: L('His blood alcohol was 0.2 per mille: about one small glass.', 'Kanındaki alkol binde 0,2: küçük bir kadeh kadar.') },
  { id: 'f-nb-tod', text: L('Post-mortem: death between 23:00 and 23:30.', 'Otopsi: ölüm 23:00 ile 23:30 arasında.') },
  { id: 'f-nb-hook-hair', text: L('A short grey hair is caught in the hinge of the hook’s head; the iron was wiped with cotton.', 'Kanca başının menteşesine kısa, kır bir saç takılmış; demir pamuklu bir bezle silinmiş.') },
  { id: 'f-nb-stove-fed', time: '23:40', text: L('At 23:40 the cooling sauna began to warm again: someone fed the stove.', 'Soğumakta olan sauna 23:40’ta yeniden ısınmaya başladı: biri sobayı besledi.') },
  { id: 'f-nb-fed-again', time: '01:50', text: L('The stove was fed again at 01:50 and 04:20; the sauna never fell below 55 degrees all night.', 'Soba 01:50’de ve 04:20’de yeniden beslendi; sauna bütün gece 55 derecenin altına inmedi.') },
  { id: 'f-nb-pier-none', text: L('Nobody keyed in at the pier gate between 20:15 on Thursday and 06:38 on Friday.', 'Perşembe 20:15 ile cuma 06:38 arasında iskele kapısına kimse şifre girmedi.') },
  { id: 'f-nb-one-line', text: L('At 06:58 the pier snow held one line of small prints, out and back, the witness’s. No others.', '06:58’de iskeledeki karda tek sıra küçük iz vardı; gidiş ve dönüş, tanığınki. Başka iz yok.') },
  { id: 'f-nb-van-snow', about: ['viggo'], text: L('At 06:59 Viggo Strand’s van stood behind the bathhouse under four centimetres of snow, no prints round it.', '06:59’da Viggo Strand’ın minibüsü sauna evinin arkasında, dört santim karın altında duruyordu; çevresinde hiç iz yoktu.') },

  // ── the night fork: the pier at dawn with Ilse
  { id: 'f-nb-clean-pier', about: ['p-varga'], text: L('Ilse Varga: the pier snow was clean when she came, not one print from the gate to the door.', 'Ilse Varga: geldiğinde iskeledeki kar tertemizdi; kapıdan sauna evine tek bir iz yoktu.') },

  // ── what people said
  { id: 'f-nb-tor-2305', time: '23:05', about: ['henny', 'p-tor'], text: L('At 23:05 Henny saw Tor on the deck in his towel, under the lamp; he lifted a hand.', 'Henny 23:05’te Tor’u güvertede, lambanın altında, havlusuyla gördü; elini kaldırdı.') },
  { id: 'f-nb-office-2300', time: '23:00', about: ['henny'], text: L('At about 23:00, while Tor stood on the deck, the light in the club office was on.', 'Saat 23:00 sularında Tor güvertedeyken kulüp ofisinin ışığı yanıyordu.') },
  { id: 'f-nb-henny-car', about: ['henny'], text: L('Henny sat in her car in the harbour car park from 21:52 until 23:08.', 'Henny 21:52’den 23:08’e kadar liman otoparkında arabasında oturdu.') },
  { id: 'f-nb-sunday-promise', about: ['henny', 'p-tor'], text: L('On Thursday Tor told Henny he would tell her “all of it” on Sunday.', 'Perşembe günü Tor, Henny’ye pazar günü ona “her şeyi” anlatacağını söyledi.') },
  { id: 'f-nb-henny-blame', about: ['henny', 'p-tor'], text: L('Henny Sørli has blamed Tor for her son’s death for seventeen years.', 'Henny Sørli on yedi yıldır oğlunun ölümü için Tor’u suçluyor.') },
  { id: 'f-nb-raised-voices', time: '21:30', about: ['henny', 'p-tor'], text: L('At 21:30 Henny and Tor had words in the office: “Seventeen years, Tor.” “Sunday.”', '21:30’da Henny ile Tor ofiste tartıştı: “On yedi yıl, Tor.” “Pazar.”') },
  { id: 'f-nb-watch-home', time: '22:09', about: ['marit'], text: L('Marit’s watch: home on Strandvei, at rest, from 22:09 until 23:31.', 'Marit’in saati: 22:09’dan 23:31’e kadar Strandvei’de, evde, hareketsiz.') },
  { id: 'f-nb-marit-swim', about: ['marit'], text: L('Marit swam alone at the slipway from 23:38 to 00:06: twenty-eight minutes in a four-degree sea.', 'Marit 23:38’den 00:06’ya kadar kızakta tek başına yüzdü: dört derecelik denizde yirmi sekiz dakika.') },
  { id: 'f-nb-sparks-2345', time: '23:45', about: ['marit'], text: L('At 23:45, from the slipway, Marit saw sparks from the bathhouse chimney and a light in the sauna window.', 'Marit 23:45’te kızaktan sauna evinin bacasından kıvılcım çıktığını ve sauna penceresinde ışık yandığını gördü.') },
  { id: 'f-nb-viggo-talked', about: ['viggo', 'p-tor'], text: L('Viggo admits he stayed after signing out and talked with Tor on the deck about Sunday.', 'Viggo çıkışını yazdıktan sonra kaldığını ve güvertede Tor’la pazar hakkında konuştuğunu kabul ediyor.') },
  { id: 'f-nb-viggo-duty', about: ['viggo'], text: L('Viggo admits he was on the ladder the night Elias drowned, and had been drinking.', 'Viggo, Elias’ın boğulduğu gece merdivende kendisinin olduğunu ve içtiğini kabul ediyor.') },
];
