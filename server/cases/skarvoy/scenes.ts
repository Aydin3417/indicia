// SERVER-ONLY. Night Passage — v2 scenes: zones on the 0..1 canvas (they match the plans in places.ts), close-up cards
// and their details. Art keys: scenes "skarvoy/<room>", close-ups by zone id (docs/art/skarvoy.md).
// Close-up and detail texts describe; they never conclude (gameplay review §1b).
import type { SceneDef } from '../../engine/types.ts';
import { L } from '../text.ts';

export const scenes: SceneDef[] = [
  {
    locationId: 'loc-sv-tower', art: 'skarvoy/tower',
    zones: [
      {
        id: 'z-sv-foot', label: L('Foot of the tower', 'Kulenin dibi'), shape: { kind: 'rect', x: 0.06, y: 0.6, w: 0.3, h: 0.3 }, hotspotId: 'h-sv-jacket',
        closeUp: {
          art: 'skarvoy/foot',
          text: L(
            'Grey rock at the foot of the tower, black with lichen, a square of police tape on pegs. Her field jacket lies folded where the doctor left it, the pockets still buttoned.',
            'Kulenin dibinde likenden kararmış gri kaya, kazıklara gerilmiş kare bir polis şeridi. Saha ceketi doktorun bıraktığı yerde katlı duruyor; cepleri hâlâ düğmeli.',
          ),
        },
        details: [
          { id: 'dt-sv-headtorch', label: L('Head torch', 'Kafa lambası'), text: L('A head torch on its strap among the stones. The switch is at OFF.', 'Taşların arasında kayışıyla bir kafa lambası. Düğmesi KAPALI’da.'), x: 0.3, y: 0.62, facts: ['f-sv-lamp-off'] },
          { id: 'dt-sv-pockets', label: L('The pockets', 'Cepler'), text: L('A pencil stub, a tide table folded small, and the tower key on a loop of string. In the breast pocket, an oilcloth notebook.', 'Bir kurşun kalem ucu, küçük katlanmış bir gelgit çizelgesi ve bir ip halkasına geçirilmiş kule anahtarı. Göğüs cebinde muşamba kaplı bir defter.'), x: 0.7, y: 0.4, facts: ['f-sv-door-shut'] },
        ],
      },
      {
        id: 'z-sv-door', label: L('Tower door', 'Kule kapısı'), shape: { kind: 'rect', x: 0.42, y: 0.8, w: 0.16, h: 0.1 },
        closeUp: {
          art: 'skarvoy/door',
          text: L('A heavy door at the foot of the tower, painted white long ago. A black iron latch on the outside; a plain handle on the inside.', 'Kulenin dibinde, uzun zaman önce beyaza boyanmış ağır bir kapı. Dışında kara demir bir mandal; içinde sade bir kol.'),
        },
        details: [
          { id: 'dt-sv-latch', label: L('The latch', 'Mandal'), text: L('Pull the door to and let go: the latch drops with a clang that rings off the rocks. From inside, a turn of the handle lifts it.', 'Kapıyı çekip bırak: mandal kayalarda yankılanan bir şangırtıyla düşüyor. İçeriden kolu çevirince kalkıyor.'), x: 0.62, y: 0.48, facts: ['f-sv-latch'] },
        ],
      },
      {
        id: 'z-sv-gallery', label: L('The gallery', 'Balkon'), shape: { kind: 'rect', x: 0.62, y: 0.3, w: 0.3, h: 0.12 }, hotspotId: 'h-sv-ring',
        closeUp: {
          art: 'skarvoy/gallery',
          text: L(
            'The iron gallery round the lantern, twenty metres up. A solid rail, pitted with salt. Wet boards. Far below, the rocks and the square of tape.',
            'Fener odasını saran, yirmi metre yükseklikteki demir balkon. Tuzdan delik deşik olmuş som bir korkuluk. Islak tahtalar. Çok aşağıda kayalar ve kare şerit.',
          ),
        },
        details: [
          { id: 'dt-sv-rail', label: L('The rail', 'Korkuluk'), text: L('The doctor’s tape, from the boards to the top of the rail: one hundred and twenty centimetres.', 'Doktorun şerit metresi, tahtalardan korkuluğun tepesine: yüz yirmi santimetre.'), x: 0.5, y: 0.3, facts: ['f-sv-rail-120'] },
          { id: 'dt-sv-scuffs', label: L('The boards', 'Tahtalar'), text: L('Two pale curved scrapes in the wet grey wood, running towards the rail and stopping at its foot.', 'Islak gri tahtada, korkuluğa doğru uzanıp dibinde biten iki soluk, kavisli sürtme izi.'), x: 0.4, y: 0.74, facts: ['f-sv-scuffs'] },
          { id: 'dt-sv-boardring', label: L('Between the boards', 'Tahtaların arası'), text: L('In the gap between two boards, something bright: a small aluminium ring, stamped 4A1135.', 'İki tahtanın arasındaki aralıkta parlak bir şey: üstüne 4A1135 basılmış küçük bir alüminyum halka.'), x: 0.74, y: 0.8, facts: ['f-sv-ring-found'] },
        ],
      },
      {
        id: 'z-sv-clip', label: L('Count sheet', 'Sayım kâğıdı'), shape: { kind: 'rect', x: 0.62, y: 0.48, w: 0.14, h: 0.1 }, hotspotId: 'h-sv-clip',
        closeUp: {
          art: 'skarvoy/clip',
          text: L('A clipboard on a nail by the lantern-room door: a printed grid in a plastic sleeve, a pencil on a string.', 'Fener odasının kapısının yanında bir çiviye asılı pano: plastik kılıfta basılı bir çizelge, ipe bağlı bir kurşun kalem.'),
        },
        details: [
          { id: 'dt-sv-numerals', label: L('The numerals', 'Rakamlar'), text: L('Down to the 22:40 line the sevens are plain hooks. From 22:50 on, every seven has a small bar through its middle.', '22:40 satırına kadar yediler düz birer kanca. 22:50’den itibaren her yedinin ortasında küçük bir çizgi var.'), x: 0.5, y: 0.6, facts: ['f-sv-sevens'] },
        ],
      },
      {
        id: 'z-sv-lantern', label: L('Lantern room', 'Fener odası'), shape: { kind: 'rect', x: 0.36, y: 0.2, w: 0.22, h: 0.22 },
        closeUp: {
          art: 'skarvoy/lantern',
          text: L('Inside the lantern room the great lens turns slowly over a folding stool and a blanket.', 'Fener odasının içinde koca mercek, bir portatif taburenin ve bir battaniyenin üstünde ağır ağır dönüyor.'),
        },
        details: [
          { id: 'dt-sv-mug', label: L('By the stool', 'Taburenin yanında'), text: L('An enamel mug with RAKEL painted on it, a skin of cold coffee in the bottom. No thermos anywhere.', 'Üstüne RAKEL yazılmış emaye bir kupa; dibinde soğumuş bir kat kahve. Hiçbir yerde termos yok.'), x: 0.32, y: 0.7, facts: ['f-sv-one-mug'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-sv-house', art: 'skarvoy/house',
    zones: [
      {
        id: 'z-sv-office', label: L('Rakel’s desk', 'Rakel’in masası'), shape: { kind: 'rect', x: 0.06, y: 0.08, w: 0.3, h: 0.22 }, hotspotId: 'h-sv-desk',
        closeUp: {
          art: 'skarvoy/office',
          text: L('A cluttered desk under the window: binoculars, a bird skull on a saucer, a stack of post, and a typed draft on top.', 'Pencerenin altında dağınık bir masa: bir dürbün, bir tabağın üstünde bir kuş kafatası, bir yığın mektup ve en üstte daktiloyla yazılmış bir taslak.'),
        },
        details: [
          { id: 'dt-sv-envelope', label: L('Under the stapler', 'Zımbanın altında'), text: L('An envelope printed RINGING CENTRE · HALLSTEDT, postmarked 2 October. Slit open. Empty.', 'Üstünde HALKALAMA MERKEZİ · HALLSTEDT yazan, 2 Ekim damgalı bir zarf. Ağzı açılmış. Boş.'), x: 0.7, y: 0.66, facts: ['f-sv-envelope'], evidence: ['ev-sv-envelope'] },
          { id: 'dt-sv-margin', label: L('The margin', 'Kenar'), text: L('Beside the typed lines, in pencil, with Tuesday’s date: “Don’t send. Let him.”', 'Daktilo satırlarının yanında, kurşun kalemle, salı tarihiyle: “Gönderme. Bırak alsın.”'), x: 0.3, y: 0.3, facts: ['f-sv-dontsend'] },
        ],
      },
      {
        id: 'z-sv-pc', label: L('Office computer', 'Ofis bilgisayarı'), shape: { kind: 'rect', x: 0.38, y: 0.08, w: 0.14, h: 0.14 }, hotspotId: 'h-sv-pc',
        closeUp: {
          art: 'skarvoy/pc',
          text: L('The station computer, an old grey tower under the desk, its screen still awake.', 'İstasyon bilgisayarı: masanın altında eski, gri bir kasa; ekranı hâlâ açık.'),
        },
        details: [
          { id: 'dt-sv-screen', label: L('The screen', 'Ekran'), text: L('A small grey window in the corner: “Copy complete 00:10 — 412 000 records, 1992–2026.”', 'Köşede küçük, gri bir pencere: “Kopyalama tamamlandı 00:10 — 412 000 kayıt, 1992–2026.”'), x: 0.6, y: 0.4, facts: ['f-sv-copy-screen'] },
        ],
      },
      {
        // opens once the player knows the notebook's birds are people
        id: 'z-sv-shelf', label: L('Her old notebooks', 'Eski defterleri'), shape: { kind: 'rect', x: 0.06, y: 0.34, w: 0.3, h: 0.08 }, requires: { deductions: ['d-sv-birds'] },
        closeUp: {
          art: 'skarvoy/shelf',
          text: L('A shelf of oilcloth notebooks, one for every year since 1992, the oldest gone soft as cloth.', 'Her yıl için bir tane olmak üzere 1992’den beri muşamba kaplı defterlerin dizildiği bir raf; en eskisi bez gibi yumuşamış.'),
        },
        details: [
          { id: 'dt-sv-first', label: L('1992', '1992'), text: L('Inside the cover, in a young hand: “House rule for my books: whoever comes to Skarvøy gets the name of the first bird I ring the day they arrive. Then I’ll never forget the day, and they’ll never know.”', 'Kapağın içinde genç bir el yazısıyla: “Defterlerimin kuralı: Skarvøy’e gelen herkes, geldiği gün halkaladığım ilk kuşun adını alır. Böylece o günü hiç unutmam, onlar da hiç bilmez.”'), x: 0.2, y: 0.5, facts: ['f-sv-rule'] },
        ],
      },
      {
        id: 'z-sv-staff', label: L('Station book', 'İstasyon defteri'), shape: { kind: 'rect', x: 0.56, y: 0.08, w: 0.16, h: 0.12 }, hotspotId: 'h-sv-staff',
        closeUp: {
          art: 'skarvoy/staff',
          text: L('A fat book on the hall shelf with a pen on a chain. The first page is dated 1993; the last is this week.', 'Holdeki rafta, zincire bağlı bir kalemi olan kalın bir defter. İlk sayfası 1993 tarihli; sonuncusu bu hafta.'),
        },
        details: [],
      },
      {
        id: 'z-sv-common', label: L('Common room', 'Ortak salon'), shape: { kind: 'rect', x: 0.06, y: 0.52, w: 0.4, h: 0.3 },
        closeUp: {
          art: 'skarvoy/common',
          text: L('A long table, a cold stove, two mugs, and a cribbage board with its pegs still in.', 'Uzun bir masa, soğumuş bir soba, iki kupa ve çivileri hâlâ yerinde duran bir krib tahtası.'),
        },
        details: [
          { id: 'dt-sv-crib', label: L('The score', 'Skor'), text: L('A pencilled score on the back of a feed bill: “J 121 – L 96, 00:58”.', 'Bir yem faturasının arkasına kurşun kalemle yazılmış skor: “J 121 – L 96, 00:58”.'), x: 0.6, y: 0.5, facts: ['f-sv-crib'] },
        ],
      },
      {
        id: 'z-sv-dorm', label: L('Dormitory', 'Yatakhane'), shape: { kind: 'rect', x: 0.56, y: 0.5, w: 0.36, h: 0.2 },
        closeUp: {
          art: 'skarvoy/dorm',
          text: L('Six bunks under a sloping ceiling. One is made up, with a canvas bag at its foot.', 'Eğimli bir tavanın altında altı ranza. Biri yapılmış; ayakucunda bir bez çanta.'),
        },
        details: [
          { id: 'dt-sv-drive', label: L('The bag', 'Çanta'), text: L('A laptop, cables, and an external drive with a strip of tape on it: “SKARVØY 1992–2026”. The tag on the bag reads M. SALTVIK.', 'Bir dizüstü, kablolar ve üstüne bant yapıştırılmış harici bir disk: “SKARVØY 1992–2026”. Çantanın etiketinde M. SALTVIK yazıyor.'), x: 0.7, y: 0.7, facts: ['f-sv-drive'] },
          { id: 'dt-sv-pillow', label: L('The pillow', 'Yastık'), text: L('A small box of foam earplugs on the pillow, its cellophane still on.', 'Yastığın üstünde küçük bir kutu sünger kulak tıkacı; jelatini hâlâ üstünde.'), x: 0.3, y: 0.3, facts: ['f-sv-earplugs'] },
        ],
      },
      {
        id: 'z-sv-drying', label: L('Drying room', 'Kurutma odası'), shape: { kind: 'rect', x: 0.76, y: 0.08, w: 0.18, h: 0.2 },
        closeUp: {
          art: 'skarvoy/drying',
          text: L('A narrow room of hooks and hot pipes: waterproofs, gloves, a row of boots, the air thick and wet.', 'Askılar ve sıcak borularla dolu dar bir oda: yağmurluklar, eldivenler, bir sıra bot; hava ağır ve nemli.'),
        },
        details: [
          { id: 'dt-sv-boots', label: L('The boots', 'Botlar'), text: L('A small pair marked L.S. on the heel tab: soaked through inside, heather seeds caught in the laces.', 'Topuk etiketinde L.S. yazan küçük bir çift: içleri sırılsıklam, bağcıklarına funda tohumları takılmış.'), x: 0.5, y: 0.78, facts: ['f-sv-boots'] },
        ],
      },
      {
        // opens with the signed search warrant (granted with "The Cuckoo")
        id: 'z-sv-jroom', label: L('Jorunn’s room', 'Jorunn’un odası'), shape: { kind: 'rect', x: 0.56, y: 0.74, w: 0.36, h: 0.18 }, requires: { evidence: ['ev-sv-warrant'] },
        closeUp: {
          art: 'skarvoy/jroom',
          text: L('A small neat room: a bed, a desk under the window, a cast-iron stove, a photograph of the north cliff pinned over the bed.', 'Küçük, derli toplu bir oda: bir yatak, pencerenin altında bir masa, dökme demir bir soba ve yatağın üstüne iğnelenmiş bir kuzey yar fotoğrafı.'),
        },
        details: [
          { id: 'dt-sv-stove', label: L('The stove', 'Soba'), text: L('In the ash, the corner of a printed letter that did not burn: “…4A1133… falconry… Abu Dhabi…”.', 'Külün içinde yanmamış, basılı bir mektubun köşesi: “…4A1133… şahin terbiyesi… Abu Dabi…”.'), x: 0.3, y: 0.6, facts: ['f-sv-burned'] },
          { id: 'dt-sv-drawer', label: L('The desk drawer', 'Masa çekmecesi'), text: L('Under a box of rings, a folded note in a round hand: “Bergen — 3 peregrine chicks — 60 000 — paid 18.7.”', 'Bir kutu halkanın altında, yuvarlak bir el yazısıyla katlanmış bir not: “Bergen — 3 gökdoğan yavrusu — 60 000 — ödendi 18.7.”'), x: 0.7, y: 0.4, facts: ['f-sv-buyer'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-sv-hut', art: 'skarvoy/hut',
    zones: [
      {
        id: 'z-sv-register', label: L('Ring register', 'Halka defteri'), shape: { kind: 'rect', x: 0.06, y: 0.1, w: 0.36, h: 0.2 }, hotspotId: 'h-sv-register',
        closeUp: {
          art: 'skarvoy/register',
          text: L('The register open on the long table: columns of dates, species, ring numbers, wing, weight and initials.', 'Uzun masada açık duran halka defteri: tarih, tür, halka numarası, kanat, ağırlık ve baş harf sütunları.'),
        },
        details: [
          { id: 'dt-sv-hands', label: L('Two hands', 'İki el yazısı'), text: L('Two hands fill the columns: a small upright one signed R.H., and a rounder one signed J.V. The rounder hand puts a bar through every seven.', 'Sütunları iki el yazısı dolduruyor: R.H. imzalı küçük, dik bir yazı ve J.V. imzalı daha yuvarlak bir yazı. Yuvarlak olanı her yedinin ortasına bir çizgi çekiyor.'), x: 0.6, y: 0.6, facts: ['f-sv-hand-jv'] },
        ],
      },
      {
        id: 'z-sv-strings', label: L('Ring strings', 'Halka dizileri'), shape: { kind: 'rect', x: 0.46, y: 0.1, w: 0.16, h: 0.12 },
        closeUp: {
          art: 'skarvoy/strings',
          text: L('A board of hooks, each with a wire of rings by size, the smallest on the left, the falcon size on the right.', 'Çivilerle dolu bir tahta; her çivide boylarına göre dizilmiş bir tel halka, en küçükler solda, doğan boyu sağda.'),
        },
        details: [
          { id: 'dt-sv-string', label: L('Size 4A', '4A boyu'), text: L('The falcon wire, size 4A. The first ring on it is 4A1136.', 'Doğan teli, 4A boyu. Üstündeki ilk halka 4A1136.'), x: 0.8, y: 0.5, facts: ['f-sv-string-gap'] },
        ],
      },
      {
        id: 'z-sv-poster', label: L('Count rules', 'Sayım kuralları'), shape: { kind: 'rect', x: 0.66, y: 0.1, w: 0.28, h: 0.1 },
        closeUp: {
          art: 'skarvoy/poster',
          text: L('A laminated sheet pinned by the door, curling at the corners: NIGHT COUNT — RULES.', 'Kapının yanına iğnelenmiş, köşeleri kıvrılmış plastik kaplı bir kâğıt: GECE SAYIMI — KURALLAR.'),
        },
        details: [
          { id: 'dt-sv-rules', label: L('Rule 4', 'Kural 4'), text: L('“4. In rain or a headwind the thrushes do not pass. Write RAIN and a nought. Never guess.”', '“4. Yağmurda ya da karşı rüzgârda ardıç kuşları geçmez. YAĞMUR yaz, yanına sıfır koy. Asla tahmin yürütme.”'), x: 0.5, y: 0.6, facts: ['f-sv-rain-rule'] },
        ],
      },
      {
        id: 'z-sv-binder', label: L('Count binder', 'Sayım klasörü'), shape: { kind: 'rect', x: 0.06, y: 0.4, w: 0.22, h: 0.14 },
        closeUp: {
          art: 'skarvoy/binder',
          text: L('A ring binder of night-count sheets, one for every night since the first of September.', 'Bir eylülden beri her gece için bir kâğıt olan, gece sayımlarının tutulduğu bir klasör.'),
        },
        details: [
          { id: 'dt-sv-tuesday', label: L('Tuesday', 'Salı'), text: L('Tuesday’s sheet, R.H.: counts every ten minutes until 23:00; then “23:10 RAIN · 0” on every line to the end.', 'Salı kâğıdı, R.H.: 23:00’e kadar her on dakikada bir sayı; sonra sonuna kadar her satırda “23:10 YAĞMUR · 0”.'), x: 0.4, y: 0.4, facts: ['f-sv-tue-rain'] },
          { id: 'dt-sv-rhsevens', label: L('Her sevens', 'Yedileri'), text: L('Leaf back through September: R.H.’s sevens, every one of them, a plain hook without a bar.', 'Eylüle doğru geri çevir: R.H.’nin yedileri, istisnasız hepsi, çizgisiz düz birer kanca.'), x: 0.7, y: 0.7, facts: ['f-sv-hand-rh'] },
        ],
      },
      {
        id: 'z-sv-nests', label: L('Nest cards', 'Yuva kartları'), shape: { kind: 'rect', x: 0.32, y: 0.4, w: 0.22, h: 0.14 },
        closeUp: {
          art: 'skarvoy/nests',
          text: L('A shoebox card index of nests, divided by species with coloured tabs; a typed list pinned inside the lid.', 'Türlere göre renkli sekmelerle ayrılmış, ayakkabı kutusunda bir yuva kartı dizini; kapağın içine iğnelenmiş daktiloyla yazılmış bir liste.'),
        },
        details: [
          { id: 'dt-sv-eyrie', label: L('Peregrine', 'Gökdoğan'), text: L('North cliff, 2025. “12 June: 3 chicks ringed, R.H./J.V.” Below, in the rounder hand: “2 July: nest empty. Eagle owl suspected. J.V.”', 'Kuzey yar, 2025. “12 Haziran: 3 yavru halkalandı, R.H./J.V.” Altında, yuvarlak el yazısıyla: “2 Temmuz: yuva boş. Puhudan şüpheleniliyor. J.V.”'), x: 0.3, y: 0.5, facts: ['f-sv-nest-jv'] },
          { id: 'dt-sv-list', label: L('Inside the lid', 'Kapağın içi'), text: L('The island list, typed: “… Eagle owl — last recorded 2011 …”', 'Ada listesi, daktiloyla: “… Puhu — en son kayıt 2011 …”'), x: 0.74, y: 0.2, facts: ['f-sv-no-owl'] },
        ],
      },
      {
        id: 'z-sv-sink', label: L('Sink', 'Lavabo'), shape: { kind: 'rect', x: 0.66, y: 0.5, w: 0.26, h: 0.16 },
        closeUp: {
          art: 'skarvoy/sink',
          text: L('A steel sink, a tap that drips, a wooden drying rack over the draining board.', 'Çelik bir lavabo, damlayan bir musluk, süzgecin üstünde tahta bir kurutmalık.'),
        },
        details: [
          { id: 'dt-sv-thermos', label: L('The rack', 'Kurutmalık'), text: L('The station thermos, the one that goes up the tower, washed and upside down. A dry ring on the board under it.', 'İstasyonun kuleye çıkan termosu, yıkanmış ve ters çevrilmiş. Altındaki tahtada kurumuş bir halka.'), x: 0.5, y: 0.4, facts: ['f-sv-thermos'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-sv-jetty', art: 'skarvoy/jetty',
    zones: [
      {
        id: 'z-sv-boat', label: L('The boat', 'Tekne'), shape: { kind: 'rect', x: 0.5, y: 0.36, w: 0.3, h: 0.2 }, hotspotId: 'h-sv-plotter',
        closeUp: {
          art: 'skarvoy/boat',
          text: L('The station’s open boat, a big outboard on the stern, a small plotter screen on the console under a spray hood.', 'İstasyonun açık teknesi: kıçta büyük bir dıştan takma motor, serpinti tentesinin altında, konsolda küçük bir rota cihazı ekranı.'),
        },
        details: [
          { id: 'dt-sv-meter', label: L('Engine hours', 'Motor saati'), text: L('The hour meter on the console: 1 414.0.', 'Konsoldaki saat sayacı: 1 414,0.'), x: 0.6, y: 0.4, facts: ['f-sv-hours'] },
          { id: 'dt-sv-salt', label: L('The windscreen', 'Ön cam'), text: L('A fresh crust of salt across the windscreen; spray dried white on the seats.', 'Ön camın boydan boya taze bir tuz kabuğu; koltuklarda bembeyaz kurumuş serpinti.'), x: 0.3, y: 0.3, facts: ['f-sv-salt'] },
        ],
      },
      {
        id: 'z-sv-mooring', label: L('The lines', 'Halatlar'), shape: { kind: 'rect', x: 0.5, y: 0.6, w: 0.3, h: 0.08 },
        closeUp: {
          art: 'skarvoy/mooring',
          text: L('The boat’s lines on two bollards; along the jetty, the other lines, old and neat.', 'Teknenin halatları iki babaya bağlı; iskele boyunca öbür halatlar, eski ve düzgün.'),
        },
        details: [
          { id: 'dt-sv-knots', label: L('The knots', 'Düğümler'), text: L('The boat’s lines are thrown round the bollards in hasty half hitches. Every other line on the jetty ends in a bowline.', 'Teknenin halatları babalara aceleyle yarım bağla dolanmış. İskeledeki öbür bütün halatlar izbarço bağıyla bitiyor.'), x: 0.5, y: 0.5, facts: ['f-sv-knot'] },
        ],
      },
      {
        id: 'z-sv-boatlog', label: L('Boat log', 'Tekne defteri'), shape: { kind: 'rect', x: 0.08, y: 0.1, w: 0.2, h: 0.14 }, hotspotId: 'h-sv-boatlog',
        closeUp: {
          art: 'skarvoy/boatlog',
          text: L('A tide-stained ledger on a shelf in the boathouse, a pencil pushed into its spine.', 'Kayıkhanede bir rafta, gelgit lekeleri olan bir defter; sırtına bir kurşun kalem sokulmuş.'),
        },
        details: [],
      },
      {
        id: 'z-sv-cabin', label: L('Arne’s cabin', 'Arne’nin kulübesi'), shape: { kind: 'rect', x: 0.08, y: 0.56, w: 0.3, h: 0.3 },
        closeUp: {
          art: 'skarvoy/cabin',
          text: L('A one-room cabin: a bunk, a stove, a kettle, a photograph on the wall, an oilskin on a hook.', 'Tek odalı bir kulübe: bir ranza, bir soba, bir çaydanlık, duvarda bir fotoğraf, bir askıda bir muşamba.'),
        },
        details: [
          { id: 'dt-sv-card', label: L('By the phone', 'Telefonun yanında'), text: L('A card propped against the phone: “Long-stay ward, Hallstedt hospital — ring any time, day or night.”', 'Telefona dayanmış bir kart: “Uzun süreli bakım servisi, Hallstedt hastanesi — gece gündüz arayabilirsiniz.”'), x: 0.3, y: 0.4, facts: ['f-sv-ward-card'] },
          { id: 'dt-sv-oilskin', label: L('The oilskin', 'Muşamba'), text: L('Still damp to the touch, the sleeves stiff with dried salt.', 'Elle dokununca hâlâ nemli; kolları kurumuş tuzdan kaskatı.'), x: 0.75, y: 0.35, facts: ['f-sv-oilskin'] },
        ],
      },
      {
        id: 'z-sv-signal', label: L('End of the jetty', 'İskelenin ucu'), shape: { kind: 'rect', x: 0.84, y: 0.1, w: 0.1, h: 0.14 },
        closeUp: {
          art: 'skarvoy/signal',
          text: L('The end of the jetty: a bollard, a lifebuoy in a frame, a tin sign screwed to a post.', 'İskelenin ucu: bir baba, çerçevesinde bir can simidi, bir direğe vidalanmış teneke bir tabela.'),
        },
        details: [
          { id: 'dt-sv-sign', label: L('The sign', 'Tabela'), text: L('Hand-painted: “Mobile signal: here, and nowhere else on the island.”', 'Elle boyanmış: “Telefon çeker: burada, adanın başka hiçbir yerinde değil.”'), x: 0.5, y: 0.4, facts: ['f-sv-signal'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-sv-heath', art: 'skarvoy/heath',
    zones: [
      {
        id: 'z-sv-recorder', label: L('The recorder', 'Kayıt cihazı'), shape: { kind: 'rect', x: 0.12, y: 0.6, w: 0.14, h: 0.14 }, hotspotId: 'h-sv-recorder',
        closeUp: {
          art: 'skarvoy/recorder',
          text: L('In the heather, a grey box the size of a paperback on a wooden stake, a furry windshield over its microphone, beaded with rain.', 'Fundalıkta, tahta bir kazığa takılmış cep kitabı büyüklüğünde gri bir kutu; mikrofonunun üstünde yağmur damlalarıyla kaplı tüylü bir rüzgârlık.'),
        },
        details: [
          { id: 'dt-sv-label', label: L('The label', 'Etiket'), text: L('A strip of tape on the back, in felt pen: “L. Sandberg — night calls”.', 'Arkasında keçeli kalemle yazılmış bir bant: “L. Sandberg — gece ötüşleri”.'), x: 0.6, y: 0.7, facts: ['f-sv-recorder-ls'] },
          { id: 'dt-sv-view', label: L('The view', 'Manzara'), text: L('From the stake the tower is a white stub across the heather. The police measure it: four hundred metres.', 'Kazığın yanından kule, fundalığın öbür ucunda beyaz bir kütük gibi görünüyor. Polis ölçüyor: dört yüz metre.'), x: 0.3, y: 0.2, facts: ['f-sv-heath-400'] },
        ],
      },
      {
        id: 'z-sv-nets', label: L('Net lanes', 'Ağ koridorları'), shape: { kind: 'rect', x: 0.36, y: 0.4, w: 0.3, h: 0.12 },
        closeUp: {
          art: 'skarvoy/nets',
          text: L('Mist nets furled on their poles in long lanes through the juniper; a board on a post at the end of the first lane.', 'Ardıçların arasından açılmış uzun koridorlarda direklerine sarılmış sis ağları; ilk koridorun sonunda bir direğe çakılmış bir pano.'),
        },
        details: [
          { id: 'dt-sv-netboard', label: L('The board', 'Pano'), text: L('Chalk: “WED last round 17:30. THU first round 06:10.”', 'Tebeşirle: “ÇAR son tur 17:30. PER ilk tur 06:10.”'), x: 0.5, y: 0.5, facts: ['f-sv-net-board'] },
        ],
      },
      {
        id: 'z-sv-cliff', label: L('North cliff', 'Kuzey yar'), shape: { kind: 'rect', x: 0.7, y: 0.08, w: 0.24, h: 0.2 },
        closeUp: {
          art: 'skarvoy/cliff',
          text: L('A sheer drop to the sea; two-thirds of the way down, a ledge streaked white with old droppings.', 'Denize dik bir iniş; üçte ikisinde eski kuş pisliğiyle beyaz beyaz çizilmiş bir çıkıntı.'),
        },
        details: [
          { id: 'dt-sv-anchors', label: L('Above the ledge', 'Çıkıntının üstü'), text: L('Two climbing anchors drilled into the rock, bright steel, with a plastic tag: “R.H. / J.V. 2025”.', 'Kayaya delinip çakılmış, parlak çelikten iki tırmanış ankrajı ve plastik bir etiket: “R.H. / J.V. 2025”.'), x: 0.5, y: 0.3, facts: ['f-sv-anchors'] },
        ],
      },
      {
        id: 'z-sv-path', label: L('The boardwalk', 'Tahta yol'), shape: { kind: 'rect', x: 0.74, y: 0.6, w: 0.2, h: 0.3 },
        closeUp: {
          art: 'skarvoy/path',
          text: L('Ninety metres of boardwalk over the wet ground from the ringing hut to the tower door, a lamp on a post at each end.', 'Islak toprağın üstünden halkalama kulübesinden kule kapısına uzanan doksan metrelik tahta yol; iki ucunda direğe takılı birer lamba.'),
        },
        details: [],
      },
    ],
  },
  {
    locationId: 'loc-sv-ward', art: 'skarvoy/ward',
    zones: [
      {
        id: 'z-sv-wardlog', label: L('Nurses’ station', 'Hemşire masası'), shape: { kind: 'rect', x: 0.06, y: 0.1, w: 0.3, h: 0.2 }, hotspotId: 'h-sv-wardlog',
        closeUp: {
          art: 'skarvoy/wardlog',
          text: L('A nurses’ station: a lamp, a phone, the night log open at Wednesday in small exact writing.', 'Bir hemşire masası: bir lamba, bir telefon ve küçük, titiz bir el yazısıyla çarşamba sayfasında açık duran gece defteri.'),
        },
        details: [],
      },
      {
        id: 'z-sv-ward-room', label: L('Room 6', '6 numara'), shape: { kind: 'rect', x: 0.5, y: 0.4, w: 0.4, h: 0.4 },
        closeUp: {
          art: 'skarvoy/room6',
          text: L('A bed by the window, a woman asleep under a knitted blanket, the harbour lights below.', 'Pencerenin yanında bir yatak; örgü bir battaniyenin altında uyuyan bir kadın; aşağıda limanın ışıkları.'),
        },
        details: [
          { id: 'dt-sv-chair', label: L('The chair', 'Sandalye'), text: L('A plastic chair pulled right up to the bed. On the floor under it, a ring of salt dried white.', 'Yatağın dibine kadar çekilmiş plastik bir sandalye. Altında, yerde bembeyaz kurumuş bir tuz halkası.'), x: 0.3, y: 0.7, facts: ['f-sv-chair'] },
        ],
      },
      {
        id: 'z-sv-ward-board', label: L('Ward board', 'Servis panosu'), shape: { kind: 'rect', x: 0.06, y: 0.5, w: 0.3, h: 0.14 },
        closeUp: {
          art: 'skarvoy/wardboard',
          text: L('A whiteboard of rooms and names behind the desk, a few postcards pinned round its frame.', 'Masanın arkasında oda ve isimlerin yazılı olduğu bir beyaz tahta; çerçevesine birkaç kartpostal iğnelenmiş.'),
        },
        details: [
          { id: 'dt-sv-patient', label: L('Room 6', '6 numara'), text: L('“6 — Eva Rønning, 59. Admitted March. Husband: Arne, Skarvøy (boat).”', '“6 — Eva Rønning, 59. Yatış: mart. Eşi: Arne, Skarvøy (tekne).”'), x: 0.7, y: 0.4, facts: ['f-sv-eva'] },
        ],
      },
    ],
  },
];
