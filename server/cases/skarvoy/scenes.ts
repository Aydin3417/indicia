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
        id: 'z-sv-foot', label: L('Foot of the tower', 'Kulenin dibi', 'Fuß des Turms'), shape: { kind: 'rect', x: 0.06, y: 0.6, w: 0.3, h: 0.3 }, hotspotId: 'h-sv-jacket',
        closeUp: {
          art: 'skarvoy/foot',
          text: L(
            'Grey rock at the foot of the tower, black with lichen, a square of police tape on pegs. Her field jacket lies folded where the doctor left it, the pockets still buttoned.',
            'Kulenin dibinde likenden kararmış gri kaya, kazıklara gerilmiş kare bir polis şeridi. Saha ceketi doktorun bıraktığı yerde katlı duruyor; cepleri hâlâ düğmeli.',
            'Grauer Fels am Fuß des Turms, schwarz von Flechten, ein Viereck aus Absperrband an Heringen. Ihre Feldjacke liegt gefaltet da, wo der Arzt sie hingelegt hat, die Taschen noch zugeknöpft.',
          ),
        },
        details: [
          { id: 'dt-sv-headtorch', label: L('Head torch', 'Kafa lambası', 'Stirnlampe'), text: L('A head torch on its strap among the stones. The switch is at OFF.', 'Taşların arasında kayışıyla bir kafa lambası. Düğmesi KAPALI’da.', 'Eine Stirnlampe am Band zwischen den Steinen. Der Schalter steht auf AUS.'), x: 0.3, y: 0.62, facts: ['f-sv-lamp-off'] },
          { id: 'dt-sv-pockets', label: L('The pockets', 'Cepler', 'Die Taschen'), text: L('A pencil stub, a tide table folded small, and the tower key on a loop of string. In the breast pocket, an oilcloth notebook.', 'Kısalmış bir kurşun kalem, küçük katlanmış bir gelgit çizelgesi ve bir ip halkasına geçirilmiş kule anahtarı. Göğüs cebinde muşamba kaplı bir defter.', 'Ein Bleistiftstummel, ein klein gefalteter Gezeitenkalender und der Turmschlüssel an einer Schnur. In der Brusttasche ein Notizbuch mit Wachstuchdeckel.'), x: 0.51, y: 0.42, facts: ['f-sv-door-shut'] },
        ],
      },
      {
        id: 'z-sv-door', label: L('Tower door', 'Kule kapısı', 'Turmtür'), shape: { kind: 'rect', x: 0.42, y: 0.8, w: 0.16, h: 0.1 },
        closeUp: {
          art: 'skarvoy/door',
          text: L('A heavy door at the foot of the tower, painted white long ago. A black iron latch on the outside; a plain handle on the inside.', 'Kulenin dibinde, uzun zaman önce beyaza boyanmış ağır bir kapı. Dışında kara demir bir mandal; içinde sade bir kol.', 'Eine schwere Tür am Fuß des Turms, vor langer Zeit weiß gestrichen. Außen ein schwarzer Eisenriegel; innen eine einfache Klinke.'),
        },
        details: [
          { id: 'dt-sv-latch', label: L('The latch', 'Mandal', 'Der Riegel'), text: L('Pull the door to and let go: the latch drops with a clang that rings off the rocks. From inside, a turn of the handle lifts it.', 'Kapıyı çekip bırak: mandal kayalarda yankılanan bir şangırtıyla düşüyor. İçeriden kolu çevirince kalkıyor.', 'Tür zuziehen und loslassen: Der Riegel fällt mit einem Scheppern, das von den Felsen widerhallt. Von innen hebt ihn ein Druck auf die Klinke.'), x: 0.62, y: 0.48, facts: ['f-sv-latch'] },
        ],
      },
      {
        id: 'z-sv-gallery', label: L('The gallery', 'Balkon', 'Die Galerie'), shape: { kind: 'rect', x: 0.62, y: 0.3, w: 0.3, h: 0.12 }, hotspotId: 'h-sv-ring',
        closeUp: {
          art: 'skarvoy/gallery',
          text: L(
            'The iron gallery round the lantern, twenty metres up. A solid rail, pitted with salt. Wet boards. Far below, the rocks and the square of tape.',
            'Fener odasını saran, yirmi metre yükseklikteki demir balkon. Tuzdan delik deşik olmuş som bir korkuluk. Islak tahtalar. Çok aşağıda kayalar ve kare şerit.',
            'Die eiserne Galerie um die Laterne, zwanzig Meter hoch. Ein massives Geländer, vom Salz zerfressen. Nasse Bohlen. Tief unten die Felsen und das Viereck aus Absperrband.',
          ),
        },
        details: [
          { id: 'dt-sv-rail', label: L('The rail', 'Korkuluk', 'Das Geländer'), text: L('The doctor’s tape, from the boards to the top of the rail: one hundred and twenty centimetres.', 'Doktorun şerit metresi, tahtalardan korkuluğun tepesine: yüz yirmi santimetre.', 'Das Maßband des Arztes, von den Bohlen bis zur Oberkante des Geländers: hundertzwanzig Zentimeter.'), x: 0.5, y: 0.42, facts: ['f-sv-rail-120'] },
          { id: 'dt-sv-scuffs', label: L('The boards', 'Tahtalar', 'Die Bohlen'), text: L('Two pale curved scrapes in the wet grey wood, running towards the rail and stopping at its foot.', 'Islak gri tahtada, korkuluğa doğru uzanıp dibinde biten iki soluk, kavisli sürtme izi.', 'Zwei helle, gebogene Schleifspuren im nassen grauen Holz, die zum Geländer führen und an seinem Fuß enden.'), x: 0.62, y: 0.48, facts: ['f-sv-scuffs'] },
          { id: 'dt-sv-boardring', label: L('Between the boards', 'Tahtaların arası', 'Zwischen den Bohlen'), text: L('In the gap between two boards, something bright: a small aluminium ring, stamped 4A1135.', 'İki tahtanın arasındaki aralıkta parlak bir şey: üstüne 4A1135 basılmış küçük bir alüminyum halka.', 'In der Fuge zwischen zwei Bohlen etwas Helles: ein kleiner Aluminiumring, gestempelt 4A1135.'), x: 0.75, y: 0.48, facts: ['f-sv-ring-found'] },
        ],
      },
      {
        id: 'z-sv-clip', label: L('Count sheet', 'Sayım kâğıdı', 'Zählbogen'), shape: { kind: 'rect', x: 0.62, y: 0.48, w: 0.14, h: 0.1 }, hotspotId: 'h-sv-clip',
        closeUp: {
          art: 'skarvoy/clip',
          text: L('A clipboard on a nail by the lantern-room door: a printed grid in a plastic sleeve, a pencil on a string.', 'Fener odasının kapısının yanında bir çiviye asılı pano: plastik kılıfta basılı bir çizelge, ipe bağlı bir kurşun kalem.', 'Ein Klemmbrett an einem Nagel neben der Tür zum Laternenraum: ein vorgedrucktes Raster in einer Plastikhülle, ein Bleistift an einer Schnur.'),
        },
        details: [
          { id: 'dt-sv-numerals', label: L('The numerals', 'Rakamlar', 'Die Ziffern'), text: L('Down to the 22:40 line the sevens are plain hooks. From 22:50 on, every seven has a small bar through its middle.', '22:40 satırına kadar yediler düz birer kanca. 22:50’den itibaren her yedinin ortasında küçük bir çizgi var.', 'Bis zur Zeile 22:40 sind die Siebenen schlichte Haken. Ab 22:50 hat jede Sieben einen kleinen Querstrich in der Mitte.'), x: 0.5, y: 0.6, facts: ['f-sv-sevens'] },
        ],
      },
      {
        id: 'z-sv-lantern', label: L('Lantern room', 'Fener odası', 'Laternenraum'), shape: { kind: 'rect', x: 0.36, y: 0.2, w: 0.22, h: 0.22 },
        closeUp: {
          art: 'skarvoy/lantern',
          text: L('Inside the lantern room the great lens turns slowly over a folding stool and a blanket.', 'Fener odasının içinde koca mercek, bir portatif taburenin ve bir battaniyenin üstünde ağır ağır dönüyor.', 'Im Laternenraum dreht sich die große Linse langsam über einem Klapphocker und einer Decke.'),
        },
        details: [
          { id: 'dt-sv-mug', label: L('By the stool', 'Taburenin yanında', 'Beim Hocker'), text: L('An enamel mug with RAKEL painted on it, a skin of cold coffee in the bottom. No thermos anywhere.', 'Üstüne RAKEL yazılmış emaye bir kupa; dibinde soğumuş bir kat kahve. Hiçbir yerde termos yok.', 'Ein Emaillebecher, RAKEL draufgemalt, am Boden eine Haut aus kaltem Kaffee. Nirgends eine Thermoskanne.'), x: 0.34, y: 0.58, facts: ['f-sv-one-mug'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-sv-house', art: 'skarvoy/house',
    zones: [
      {
        id: 'z-sv-office', label: L('Rakel’s desk', 'Rakel’in masası', 'Rakels Schreibtisch'), shape: { kind: 'rect', x: 0.06, y: 0.08, w: 0.3, h: 0.22 }, hotspotId: 'h-sv-desk',
        closeUp: {
          art: 'skarvoy/office',
          text: L('A cluttered desk under the window: binoculars, a bird skull on a saucer, a stack of post, and a typed draft on top.', 'Pencerenin altında dağınık bir masa: bir dürbün, bir tabağın üstünde bir kuş kafatası, bir yığın mektup ve en üstte daktiloyla yazılmış bir taslak.', 'Ein vollgeräumter Schreibtisch unter dem Fenster: ein Fernglas, ein Vogelschädel auf einer Untertasse, ein Stapel Post und obenauf ein getippter Entwurf.'),
        },
        details: [
          { id: 'dt-sv-envelope', label: L('Under the stapler', 'Zımbanın altında', 'Unter dem Tacker'), text: L('An envelope printed RINGING CENTRE · HALLSTEDT, postmarked 2 October. Slit open. Empty.', 'Üstünde HALKALAMA MERKEZİ · HALLSTEDT yazan, 2 Ekim damgalı bir zarf. Ağzı açılmış. Boş.', 'Ein Umschlag mit dem Aufdruck BERINGUNGSZENTRALE · HALLSTEDT, Poststempel 2. Oktober. Aufgeschlitzt. Leer.'), x: 0.51, y: 0.36, facts: ['f-sv-envelope'], evidence: ['ev-sv-envelope'] },
          { id: 'dt-sv-margin', label: L('The margin', 'Kenar', 'Der Rand'), text: L('Beside the typed lines, in pencil, with Tuesday’s date: “Don’t send. Let him.”', 'Daktilo satırlarının yanında, kurşun kalemle, salı tarihiyle: “Gönderme. Bırak alsın.”', 'Neben den getippten Zeilen, mit Bleistift und dem Datum vom Dienstag: „Nicht abschicken. Lass ihn.“'), x: 0.3, y: 0.3, facts: ['f-sv-dontsend'] },
        ],
      },
      {
        id: 'z-sv-pc', label: L('Office computer', 'Ofis bilgisayarı', 'Bürocomputer'), shape: { kind: 'rect', x: 0.38, y: 0.08, w: 0.14, h: 0.14 }, hotspotId: 'h-sv-pc',
        closeUp: {
          art: 'skarvoy/pc',
          text: L('The station computer, an old grey tower under the desk, its screen still awake.', 'İstasyon bilgisayarı: masanın altında eski, gri bir kasa; ekranı hâlâ açık.', 'Der Stationscomputer, ein alter grauer Turm unter dem Schreibtisch, der Bildschirm noch wach.'),
        },
        details: [
          { id: 'dt-sv-screen', label: L('The screen', 'Ekran', 'Der Bildschirm'), text: L('A small grey window in the corner: “Copy complete 00:10 — 412 000 records, 1992–2026.”', 'Köşede küçük, gri bir pencere: “Kopyalama tamamlandı 00:10 — 412 000 kayıt, 1992–2026.”', 'Ein kleines graues Fenster in der Ecke: „Kopie abgeschlossen 00:10 — 412 000 Datensätze, 1992–2026.“'), x: 0.5, y: 0.32, facts: ['f-sv-copy-screen'] },
        ],
      },
      {
        // opens once the player knows the notebook's birds are people
        id: 'z-sv-shelf', label: L('Her old notebooks', 'Eski defterleri', 'Ihre alten Notizbücher'), shape: { kind: 'rect', x: 0.06, y: 0.34, w: 0.3, h: 0.08 }, requires: { deductions: ['d-sv-birds'] },
        closeUp: {
          art: 'skarvoy/shelf',
          text: L('A shelf of oilcloth notebooks, one for every year since 1992, the oldest gone soft as cloth.', '1992’den bu yana her yıla bir tane, muşamba kaplı defterlerle dolu bir raf; en eskisi bez gibi yumuşamış.', 'Ein Regal voller Notizbücher mit Wachstuchdeckel, eines für jedes Jahr seit 1992, das älteste weich wie Stoff.'),
        },
        details: [
          { id: 'dt-sv-first', label: L('1992', '1992', '1992'), text: L('Inside the cover, in a young hand: “House rule for my books: whoever comes to Skarvøy gets the name of the first bird I ring the day they arrive. Then I’ll never forget the day, and they’ll never know.”', 'Kapağın içinde genç bir el yazısıyla: “Defterlerimin kuralı: Skarvøy’e gelen herkes, geldiği gün halkaladığım ilk kuşun adını alır. Böylece o günü hiç unutmam, onlar da hiç bilmez.”', 'Innen im Deckel, in junger Handschrift: „Hausregel für meine Bücher: Wer nach Skarvøy kommt, bekommt den Namen des ersten Vogels, den ich am Tag seiner Ankunft beringe. Dann vergesse ich den Tag nie, und er erfährt es nie.“'), x: 0.2, y: 0.5, facts: ['f-sv-rule'] },
        ],
      },
      {
        id: 'z-sv-staff', label: L('Station book', 'İstasyon defteri', 'Stationsbuch'), shape: { kind: 'rect', x: 0.56, y: 0.08, w: 0.16, h: 0.12 }, hotspotId: 'h-sv-staff',
        closeUp: {
          art: 'skarvoy/staff',
          text: L('A fat book on the hall shelf with a pen on a chain. The first page is dated 1993; the last is this week.', 'Holdeki rafta, zincire bağlı bir kalemi olan kalın bir defter. İlk sayfası 1993 tarihli; sonuncusu bu hafta.', 'Ein dickes Buch im Flurregal, mit einem Stift an einer Kette. Die erste Seite ist von 1993, die letzte von dieser Woche.'),
        },
        details: [],
      },
      {
        id: 'z-sv-common', label: L('Common room', 'Ortak salon', 'Aufenthaltsraum'), shape: { kind: 'rect', x: 0.06, y: 0.52, w: 0.4, h: 0.3 },
        closeUp: {
          art: 'skarvoy/common',
          text: L('A long table, a cold stove, two mugs, and a cribbage board with its pegs still in.', 'Uzun bir masa, soğumuş bir soba, iki kupa ve çivileri hâlâ yerinde duran bir puan tahtası.', 'Ein langer Tisch, ein kalter Ofen, zwei Becher und ein Cribbage-Brett, die Stifte noch drin.'),
        },
        details: [
          { id: 'dt-sv-crib', label: L('The score', 'Skor', 'Der Spielstand'), text: L('A pencilled score on the back of a feed bill: “J 121 – L 96, 00:58”.', 'Bir yem faturasının arkasına kurşun kalemle yazılmış skor: “J 121 – L 96, 00:58”.', 'Ein Spielstand mit Bleistift auf der Rückseite einer Futterrechnung: „J 121 – L 96, 00:58“.'), x: 0.6, y: 0.5, facts: ['f-sv-crib'] },
        ],
      },
      {
        id: 'z-sv-dorm', label: L('Dormitory', 'Yatakhane', 'Schlafsaal'), shape: { kind: 'rect', x: 0.56, y: 0.5, w: 0.36, h: 0.2 },
        closeUp: {
          art: 'skarvoy/dorm',
          text: L('Six bunks under a sloping ceiling. One is made up, with a canvas bag at its foot.', 'Eğimli bir tavanın altında altı ranza. Biri yapılmış; ayakucunda bir bez çanta.', 'Sechs Stockbetten unter einer Dachschräge. Eines ist gemacht, am Fußende eine Segeltuchtasche.'),
        },
        details: [
          { id: 'dt-sv-drive', label: L('The bag', 'Çanta', 'Die Tasche'), text: L('A laptop, cables, and an external drive with a strip of tape on it: “SKARVØY 1992–2026”. The tag on the bag reads M. SALTVIK.', 'Bir dizüstü, kablolar ve üstüne bant yapıştırılmış harici bir disk: “SKARVØY 1992–2026”. Çantanın etiketinde M. SALTVIK yazıyor.', 'Ein Laptop, Kabel und eine externe Festplatte mit einem Klebestreifen: „SKARVØY 1992–2026“. Auf dem Anhänger der Tasche steht M. SALTVIK.'), x: 0.7, y: 0.52, facts: ['f-sv-drive'] },
          { id: 'dt-sv-pillow', label: L('The pillow', 'Yastık', 'Das Kopfkissen'), text: L('A small box of foam earplugs on the pillow, its cellophane still on.', 'Yastığın üstünde küçük bir kutu sünger kulak tıkacı; jelatini hâlâ üstünde.', 'Eine kleine Schachtel Schaumstoff-Ohrstöpsel auf dem Kissen, noch in der Folie.'), x: 0.48, y: 0.4, facts: ['f-sv-earplugs'] },
        ],
      },
      {
        id: 'z-sv-drying', label: L('Drying room', 'Kurutma odası', 'Trockenraum'), shape: { kind: 'rect', x: 0.76, y: 0.08, w: 0.18, h: 0.2 },
        closeUp: {
          art: 'skarvoy/drying',
          text: L('A narrow room of hooks and hot pipes: waterproofs, gloves, a row of boots, the air thick and wet.', 'Askılar ve sıcak borularla dolu dar bir oda: yağmurluklar, eldivenler, bir sıra bot; hava ağır ve nemli.', 'Ein schmaler Raum voller Haken und heißer Rohre: Regenzeug, Handschuhe, eine Reihe Stiefel, die Luft dick und feucht.'),
        },
        details: [
          { id: 'dt-sv-boots', label: L('The boots', 'Botlar', 'Die Stiefel'), text: L('A small pair marked L.S. on the heel tab: soaked through inside, heather seeds caught in the laces.', 'Topuk etiketinde L.S. yazan küçük bir çift: içleri sırılsıklam, bağcıklarına funda tohumları takılmış.', 'Ein kleines Paar, L.S. auf der Fersenlasche: innen durchnässt, Heidesamen in den Schnürsenkeln.'), x: 0.5, y: 0.54, facts: ['f-sv-boots'] },
        ],
      },
      {
        // opens with the signed search warrant (granted with "The Cuckoo")
        id: 'z-sv-jroom', label: L('Jorunn’s room', 'Jorunn’un odası', 'Jorunns Zimmer'), shape: { kind: 'rect', x: 0.56, y: 0.74, w: 0.36, h: 0.18 }, requires: { evidence: ['ev-sv-warrant'] },
        closeUp: {
          art: 'skarvoy/jroom',
          text: L('A small neat room: a bed, a desk under the window, a cast-iron stove, a photograph of the north cliff pinned over the bed.', 'Küçük, derli toplu bir oda: bir yatak, pencerenin altında bir masa, dökme demir bir soba ve yatağın üstüne iğnelenmiş bir kuzey yar fotoğrafı.', 'Ein kleines, ordentliches Zimmer: ein Bett, ein Schreibtisch unter dem Fenster, ein gusseiserner Ofen, über dem Bett ein Foto der Nordklippe.'),
        },
        details: [
          { id: 'dt-sv-stove', label: L('The stove', 'Soba', 'Der Ofen'), text: L('In the ash, the corner of a printed letter that did not burn: “…4A1133… falconry… Abu Dhabi…”.', 'Külün içinde yanmamış, basılı bir mektubun köşesi: “…4A1133… şahin terbiyesi… Abu Dabi…”.', 'In der Asche die Ecke eines gedruckten Briefs, die nicht verbrannt ist: „…4A1133… Falknerei… Abu Dhabi…“.'), x: 0.48, y: 0.63, facts: ['f-sv-burned'] },
          { id: 'dt-sv-drawer', label: L('The desk drawer', 'Masa çekmecesi', 'Die Schreibtischschublade'), text: L('Under a box of rings, a folded note in a round hand: “Bergen — 3 peregrine chicks — 60 000 — paid 18.7.”', 'Bir kutu halkanın altında, yuvarlak bir el yazısıyla katlanmış bir not: “Bergen — 3 gökdoğan yavrusu — 60 000 — ödendi 18.7.”', 'Unter einer Schachtel Ringe ein gefalteter Zettel in runder Handschrift: „Bergen — 3 Wanderfalken-Junge — 60 000 — bezahlt 18.7.“'), x: 0.7, y: 0.63, facts: ['f-sv-buyer'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-sv-hut', art: 'skarvoy/hut',
    zones: [
      {
        id: 'z-sv-register', label: L('Ring register', 'Halka defteri', 'Beringungsbuch'), shape: { kind: 'rect', x: 0.06, y: 0.1, w: 0.36, h: 0.2 }, hotspotId: 'h-sv-register',
        closeUp: {
          art: 'skarvoy/register',
          text: L('The register open on the long table: columns of dates, species, ring numbers, wing, weight and initials.', 'Uzun masada açık duran halka defteri: tarih, tür, halka numarası, kanat, ağırlık ve baş harf sütunları.', 'Das Buch liegt aufgeschlagen auf dem langen Tisch: Spalten mit Datum, Art, Ringnummer, Flügel, Gewicht und Kürzel.'),
        },
        details: [
          { id: 'dt-sv-hands', label: L('Two hands', 'İki el yazısı', 'Zwei Handschriften'), text: L('Two hands fill the columns: a small upright one signed R.H., and a rounder one signed J.V. The rounder hand puts a bar through every seven.', 'Sütunları iki el yazısı dolduruyor: R.H. imzalı küçük, dik bir yazı ve J.V. imzalı daha yuvarlak bir yazı. Yuvarlak olanı her yedinin ortasına bir çizgi çekiyor.', 'Zwei Hände füllen die Spalten: eine kleine, aufrechte, gezeichnet R.H., und eine rundere, gezeichnet J.V. Die rundere zieht durch jede Sieben einen Querstrich.'), x: 0.5, y: 0.3, facts: ['f-sv-hand-jv'] },
        ],
      },
      {
        id: 'z-sv-strings', label: L('Ring strings', 'Halka dizileri', 'Ringschnüre'), shape: { kind: 'rect', x: 0.46, y: 0.1, w: 0.16, h: 0.12 },
        closeUp: {
          art: 'skarvoy/strings',
          text: L('A board of hooks, each with a wire of rings by size, the smallest on the left, the falcon size on the right.', 'Çivilerle dolu bir tahta; her çivide boylarına göre dizilmiş bir tel halka, en küçükler solda, doğan boyu sağda.', 'Eine Tafel mit Haken, an jedem ein Draht mit Ringen einer Größe, die kleinsten links, die Falkengröße rechts.'),
        },
        details: [
          { id: 'dt-sv-string', label: L('Size 4A', '4A boyu', 'Größe 4A'), text: L('The falcon wire, size 4A. The first ring on it is 4A1136.', 'Doğan teli, 4A boyu. Üstündeki ilk halka 4A1136.', 'Der Falkendraht, Größe 4A. Der erste Ring daran ist 4A1136.'), x: 0.66, y: 0.49, facts: ['f-sv-string-gap'] },
        ],
      },
      {
        id: 'z-sv-poster', label: L('Count rules', 'Sayım kuralları', 'Zählregeln'), shape: { kind: 'rect', x: 0.66, y: 0.1, w: 0.28, h: 0.1 },
        closeUp: {
          art: 'skarvoy/poster',
          text: L('A laminated sheet pinned by the door, curling at the corners: NIGHT COUNT — RULES.', 'Kapının yanına iğnelenmiş, köşeleri kıvrılmış plastik kaplı bir kâğıt: GECE SAYIMI — KURALLAR.', 'Ein laminiertes Blatt neben der Tür, an den Ecken eingerollt: NACHTZÄHLUNG — REGELN.'),
        },
        details: [
          { id: 'dt-sv-rules', label: L('Rule 4', 'Kural 4', 'Regel 4'), text: L('“4. In rain or a headwind the thrushes do not pass. Write RAIN and a nought. Never guess.”', '“4. Yağmurda ya da karşı rüzgârda ardıç kuşları geçmez. YAĞMUR yaz, yanına sıfır koy. Asla tahmin yürütme.”', '„4. Bei Regen oder Gegenwind ziehen keine Drosseln. REGEN und eine Null eintragen. Niemals schätzen.“'), x: 0.5, y: 0.27, facts: ['f-sv-rain-rule'] },
        ],
      },
      {
        id: 'z-sv-binder', label: L('Count binder', 'Sayım klasörü', 'Zählordner'), shape: { kind: 'rect', x: 0.06, y: 0.4, w: 0.22, h: 0.14 },
        closeUp: {
          art: 'skarvoy/binder',
          text: L('A ring binder of night-count sheets, one for every night since the first of September.', 'Eylülün birinden beri her gecenin sayım kâğıdını tutan bir klasör.', 'Ein Ringordner mit Bögen der Nachtzählung, einer für jede Nacht seit dem ersten September.'),
        },
        details: [
          { id: 'dt-sv-tuesday', label: L('Tuesday', 'Salı', 'Dienstag'), text: L('Tuesday’s sheet, R.H.: counts every ten minutes until 23:00; then “23:10 RAIN · 0” on every line to the end.', 'Salı kâğıdı, R.H.: 23:00’e kadar her on dakikada bir sayı; sonra sonuna kadar her satırda “23:10 YAĞMUR · 0”.', 'Der Bogen vom Dienstag, R.H.: Zählungen alle zehn Minuten bis 23:00; danach „23:10 REGEN · 0“ in jeder Zeile bis zum Schluss.'), x: 0.4, y: 0.4, facts: ['f-sv-tue-rain'] },
          { id: 'dt-sv-rhsevens', label: L('Her sevens', 'Yedileri', 'Ihre Siebenen'), text: L('Leaf back through September: R.H.’s sevens, every one of them, a plain hook without a bar.', 'Sayfaları eylül başına kadar geri çevir: R.H.’nin yedileri, istisnasız hepsi, çizgisiz düz birer kanca.', 'Zurückblättern durch den September: R.H.s Siebenen, jede einzelne, ein schlichter Haken ohne Querstrich.'), x: 0.54, y: 0.52, facts: ['f-sv-hand-rh'] },
        ],
      },
      {
        id: 'z-sv-nests', label: L('Nest cards', 'Yuva kartları', 'Nestkarten'), shape: { kind: 'rect', x: 0.32, y: 0.4, w: 0.22, h: 0.14 },
        closeUp: {
          art: 'skarvoy/nests',
          text: L('A shoebox card index of nests, divided by species with coloured tabs; a typed list pinned inside the lid.', 'Türlere göre renkli sekmelerle ayrılmış, ayakkabı kutusunda bir yuva kartı dizini; kapağın içine iğnelenmiş daktiloyla yazılmış bir liste.', 'Ein Schuhkarton mit einer Kartei der Nester, nach Arten geteilt, mit bunten Reitern; innen im Deckel eine getippte Liste.'),
        },
        details: [
          { id: 'dt-sv-eyrie', label: L('Peregrine', 'Gökdoğan', 'Wanderfalke'), text: L('North cliff, 2025. “12 June: 3 chicks ringed, R.H./J.V.” Below, in the rounder hand: “2 July: nest empty. Eagle owl suspected. J.V.”', 'Kuzey yar, 2025. “12 Haziran: 3 yavru halkalandı, R.H./J.V.” Altında, yuvarlak el yazısıyla: “2 Temmuz: yuva boş. Puhudan şüpheleniliyor. J.V.”', 'Nordklippe, 2025. „12. Juni: 3 Junge beringt, R.H./J.V.“ Darunter, in der runderen Hand: „2. Juli: Nest leer. Vermutlich Uhu. J.V.“'), x: 0.3, y: 0.5, facts: ['f-sv-nest-jv'] },
          { id: 'dt-sv-list', label: L('Inside the lid', 'Kapağın içi', 'Innen im Deckel'), text: L('The island list, typed: “… Eagle owl — last recorded 2011 …”', 'Ada listesi, daktiloyla: “… Puhu — en son kayıt 2011 …”', 'Die Inselliste, getippt: „… Uhu — zuletzt nachgewiesen 2011 …“'), x: 0.66, y: 0.38, facts: ['f-sv-no-owl'] },
        ],
      },
      {
        id: 'z-sv-sink', label: L('Sink', 'Lavabo', 'Spüle'), shape: { kind: 'rect', x: 0.66, y: 0.5, w: 0.26, h: 0.16 },
        closeUp: {
          art: 'skarvoy/sink',
          text: L('A steel sink, a tap that drips, a wooden drying rack over the draining board.', 'Çelik bir lavabo, damlayan bir musluk, süzgecin üstünde tahta bir kurutmalık.', 'Ein Stahlbecken, ein tropfender Hahn, ein hölzernes Abtropfgestell über der Ablage.'),
        },
        details: [
          { id: 'dt-sv-thermos', label: L('The rack', 'Kurutmalık', 'Das Gestell'), text: L('The station thermos, the one that goes up the tower, washed and upside down. A dry ring on the board under it.', 'İstasyonun kuleye çıkan termosu, yıkanmış ve ters çevrilmiş. Altındaki tahtada kurumuş bir halka.', 'Die Thermoskanne der Station, die mit auf den Turm geht, gespült und kopfüber. Darunter ein trockener Ring auf der Ablage.'), x: 0.5, y: 0.4, facts: ['f-sv-thermos'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-sv-jetty', art: 'skarvoy/jetty',
    zones: [
      {
        id: 'z-sv-boat', label: L('The boat', 'Tekne', 'Das Boot'), shape: { kind: 'rect', x: 0.5, y: 0.36, w: 0.3, h: 0.2 }, hotspotId: 'h-sv-plotter',
        closeUp: {
          art: 'skarvoy/boat',
          text: L('The station’s open boat, a big outboard on the stern, a small plotter screen on the console under a spray hood.', 'İstasyonun açık teknesi: kıçta büyük bir dıştan takma motor, serpinti tentesinin altında, konsolda küçük bir rota cihazı ekranı.', 'Das offene Boot der Station, ein großer Außenborder am Heck, ein kleiner Plotterbildschirm an der Konsole unter einer Spritzhaube.'),
        },
        details: [
          { id: 'dt-sv-meter', label: L('Engine hours', 'Motor saati', 'Betriebsstunden'), text: L('The hour meter on the console: 1 414.0.', 'Konsoldaki saat sayacı: 1 414,0.', 'Der Stundenzähler an der Konsole: 1 414,0.'), x: 0.6, y: 0.4, facts: ['f-sv-hours'] },
          { id: 'dt-sv-salt', label: L('The windscreen', 'Ön cam', 'Die Windschutzscheibe'), text: L('A fresh crust of salt across the windscreen; spray dried white on the seats.', 'Ön camda boydan boya taze bir tuz kabuğu; koltuklarda bembeyaz kurumuş serpinti.', 'Frische Salzkruste quer über der Scheibe; auf den Sitzen weiß getrocknete Gischt.'), x: 0.3, y: 0.3, facts: ['f-sv-salt'] },
        ],
      },
      {
        id: 'z-sv-mooring', label: L('The lines', 'Halatlar', 'Die Leinen'), shape: { kind: 'rect', x: 0.5, y: 0.6, w: 0.3, h: 0.08 },
        closeUp: {
          art: 'skarvoy/mooring',
          text: L('The boat’s lines on two bollards; along the jetty, the other lines, old and neat.', 'Teknenin halatları iki babaya bağlı; iskele boyunca öbür halatlar, eski ve düzgün.', 'Die Leinen des Boots an zwei Pollern; am Anleger entlang die übrigen Leinen, alt und ordentlich.'),
        },
        details: [
          { id: 'dt-sv-knots', label: L('The knots', 'Düğümler', 'Die Knoten'), text: L('The boat’s lines are thrown round the bollards in hasty half hitches. Every other line on the jetty ends in a bowline.', 'Teknenin halatları babalara aceleyle yarım bağla dolanmış. İskeledeki öbür bütün halatlar izbarço bağıyla bitiyor.', 'Die Leinen des Boots sind mit hastigen halben Schlägen um die Poller geworfen. Jede andere Leine am Anleger endet in einem Palstek.'), x: 0.5, y: 0.5, facts: ['f-sv-knot'] },
        ],
      },
      {
        id: 'z-sv-boatlog', label: L('Boat log', 'Tekne defteri', 'Bootsbuch'), shape: { kind: 'rect', x: 0.08, y: 0.1, w: 0.2, h: 0.14 }, hotspotId: 'h-sv-boatlog',
        closeUp: {
          art: 'skarvoy/boatlog',
          text: L('A tide-stained ledger on a shelf in the boathouse, a pencil pushed into its spine.', 'Kayıkhanede bir rafta, gelgit lekeleri olan bir defter; sırtına bir kurşun kalem sokulmuş.', 'Ein vom Seewasser fleckiges Buch auf einem Regal im Bootshaus, ein Bleistift im Rücken.'),
        },
        details: [],
      },
      {
        id: 'z-sv-cabin', label: L('Arne’s cabin', 'Arne’nin kulübesi', 'Arnes Hütte'), shape: { kind: 'rect', x: 0.08, y: 0.56, w: 0.3, h: 0.3 },
        closeUp: {
          art: 'skarvoy/cabin',
          text: L('A one-room cabin: a bunk, a stove, a kettle, a photograph on the wall, an oilskin on a hook.', 'Tek odalı bir kulübe: bir ranza, bir soba, bir çaydanlık, duvarda bir fotoğraf, bir askıda bir muşamba.', 'Eine Hütte mit einem Raum: eine Koje, ein Ofen, ein Wasserkessel, ein Foto an der Wand, Ölzeug an einem Haken.'),
        },
        details: [
          { id: 'dt-sv-card', label: L('By the phone', 'Telefonun yanında', 'Beim Telefon'), text: L('A card propped against the phone: “Long-stay ward, Hallstedt hospital — ring any time, day or night.”', 'Telefona dayanmış bir kart: “Uzun süreli bakım servisi, Hallstedt hastanesi — gece gündüz arayabilirsiniz.”', 'Eine Karte, ans Telefon gelehnt: „Langzeitstation, Krankenhaus Hallstedt — rufen Sie jederzeit an, Tag und Nacht.“'), x: 0.3, y: 0.4, facts: ['f-sv-ward-card'] },
          { id: 'dt-sv-oilskin', label: L('The oilskin', 'Muşamba', 'Das Ölzeug'), text: L('Still damp to the touch, the sleeves stiff with dried salt.', 'Elle dokununca hâlâ nemli; kolları kurumuş tuzdan kaskatı.', 'Noch feucht, die Ärmel steif von getrocknetem Salz.'), x: 0.54, y: 0.38, facts: ['f-sv-oilskin'] },
        ],
      },
      {
        id: 'z-sv-signal', label: L('End of the jetty', 'İskelenin ucu', 'Ende des Anlegers'), shape: { kind: 'rect', x: 0.84, y: 0.1, w: 0.1, h: 0.14 },
        closeUp: {
          art: 'skarvoy/signal',
          text: L('The end of the jetty: a bollard, a lifebuoy in a frame, a tin sign screwed to a post.', 'İskelenin ucu: bir baba, çerçevesinde bir can simidi, bir direğe vidalanmış teneke bir tabela.', 'Das Ende des Anlegers: ein Poller, ein Rettungsring im Gestell, ein Blechschild an einem Pfosten.'),
        },
        details: [
          { id: 'dt-sv-sign', label: L('The sign', 'Tabela', 'Das Schild'), text: L('Hand-painted: “Mobile signal: here, and nowhere else on the island.”', 'Elle boyanmış: “Telefon çeker: burada, adanın başka hiçbir yerinde değil.”', 'Von Hand gemalt: „Handyempfang: hier, und sonst nirgends auf der Insel.“'), x: 0.5, y: 0.4, facts: ['f-sv-signal'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-sv-heath', art: 'skarvoy/heath',
    zones: [
      {
        id: 'z-sv-recorder', label: L('The recorder', 'Kayıt cihazı', 'Das Aufnahmegerät'), shape: { kind: 'rect', x: 0.12, y: 0.6, w: 0.14, h: 0.14 }, hotspotId: 'h-sv-recorder',
        closeUp: {
          art: 'skarvoy/recorder',
          text: L('In the heather, a grey box the size of a paperback on a wooden stake, a furry windshield over its microphone, beaded with rain.', 'Fundalıkta, tahta bir kazığa takılmış cep kitabı büyüklüğünde gri bir kutu; mikrofonunun üstünde yağmur damlalarıyla kaplı tüylü bir rüzgârlık.', 'Im Heidekraut ein grauer Kasten, so groß wie ein Taschenbuch, auf einem Holzpfahl, ein Fellwindschutz über dem Mikrofon, voller Regentropfen.'),
        },
        details: [
          { id: 'dt-sv-label', label: L('The label', 'Etiket', 'Das Etikett'), text: L('A strip of tape on the back, in felt pen: “L. Sandberg — night calls”.', 'Arkasında keçeli kalemle yazılmış bir bant: “L. Sandberg — gece ötüşleri”.', 'Ein Klebestreifen auf der Rückseite, mit Filzstift: „L. Sandberg — Nachtrufe“.'), x: 0.6, y: 0.58, facts: ['f-sv-recorder-ls'] },
          { id: 'dt-sv-view', label: L('The view', 'Manzara', 'Die Sicht'), text: L('From the stake the tower is a white stub across the heather. The police measure it: four hundred metres.', 'Kazığın yanından kule, fundalığın öbür ucunda beyaz bir kütük gibi görünüyor. Polis ölçüyor: dört yüz metre.', 'Vom Pfahl aus ist der Turm ein weißer Stummel jenseits der Heide. Die Polizei misst nach: vierhundert Meter.'), x: 0.34, y: 0.32, facts: ['f-sv-heath-400'] },
        ],
      },
      {
        id: 'z-sv-nets', label: L('Net lanes', 'Ağ koridorları', 'Netzschneisen'), shape: { kind: 'rect', x: 0.36, y: 0.4, w: 0.3, h: 0.12 },
        closeUp: {
          art: 'skarvoy/nets',
          text: L('Mist nets furled on their poles in long lanes through the juniper; a board on a post at the end of the first lane.', 'Ardıçların arasından açılmış uzun koridorlarda direklerine sarılmış sis ağları; ilk koridorun sonunda bir direğe çakılmış bir pano.', 'Eingerollte Japannetze an ihren Stangen, in langen Schneisen durch den Wacholder; am Ende der ersten Schneise eine Tafel an einem Pfosten.'),
        },
        details: [
          { id: 'dt-sv-netboard', label: L('The board', 'Pano', 'Die Tafel'), text: L('Chalk: “WED last round 17:30. THU first round 06:10.”', 'Tebeşirle: “ÇAR son tur 17:30. PER ilk tur 06:10.”', 'Kreide: „MI letzte Runde 17:30. DO erste Runde 06:10.“'), x: 0.5, y: 0.5, facts: ['f-sv-net-board'] },
        ],
      },
      {
        id: 'z-sv-cliff', label: L('North cliff', 'Kuzey yar', 'Nordklippe'), shape: { kind: 'rect', x: 0.7, y: 0.08, w: 0.24, h: 0.2 },
        closeUp: {
          art: 'skarvoy/cliff',
          text: L('A sheer drop to the sea; two-thirds of the way down, a ledge streaked white with old droppings.', 'Denize dik bir iniş; üçte ikisinde eski kuş pisliğinden çizgi çizgi beyazlamış bir çıkıntı.', 'Ein senkrechter Absturz zum Meer; zwei Drittel weiter unten ein Sims, weiß gestreift von altem Kot.'),
        },
        details: [
          { id: 'dt-sv-anchors', label: L('Above the ledge', 'Çıkıntının üstü', 'Über dem Sims'), text: L('Two climbing anchors drilled into the rock, bright steel, with a plastic tag: “R.H. / J.V. 2025”.', 'Kayaya delinip çakılmış, parlak çelikten iki tırmanış ankrajı ve plastik bir etiket: “R.H. / J.V. 2025”.', 'Zwei in den Fels gebohrte Kletteranker, blanker Stahl, mit einem Plastikanhänger: „R.H. / J.V. 2025“.'), x: 0.5, y: 0.3, facts: ['f-sv-anchors'] },
        ],
      },
      {
        id: 'z-sv-path', label: L('The boardwalk', 'Tahta yol', 'Der Bohlenweg'), shape: { kind: 'rect', x: 0.74, y: 0.6, w: 0.2, h: 0.3 },
        closeUp: {
          art: 'skarvoy/path',
          text: L('Ninety metres of boardwalk over the wet ground from the ringing hut to the tower door, a lamp on a post at each end.', 'Halkalama kulübesinden kule kapısına, ıslak toprağın üstünden uzanan doksan metrelik tahta yol; iki ucunda direğe takılı birer lamba.', 'Neunzig Meter Bohlenweg über nassem Boden von der Beringungshütte zur Turmtür, an jedem Ende eine Lampe auf einem Pfosten.'),
        },
        details: [],
      },
    ],
  },
  {
    locationId: 'loc-sv-ward', art: 'skarvoy/ward',
    zones: [
      {
        id: 'z-sv-wardlog', label: L('Nurses’ station', 'Hemşire masası', 'Schwesternzimmer'), shape: { kind: 'rect', x: 0.06, y: 0.1, w: 0.3, h: 0.2 }, hotspotId: 'h-sv-wardlog',
        closeUp: {
          art: 'skarvoy/wardlog',
          text: L('A nurses’ station: a lamp, a phone, the night log open at Wednesday in small exact writing.', 'Bir hemşire masası: bir lamba, bir telefon ve küçük, titiz bir el yazısıyla çarşamba sayfasında açık duran gece defteri.', 'Ein Schwesternzimmer: eine Lampe, ein Telefon, das Nachtprotokoll beim Mittwoch aufgeschlagen, in kleiner, genauer Schrift.'),
        },
        details: [],
      },
      {
        id: 'z-sv-ward-room', label: L('Room 6', '6 numara', 'Zimmer 6'), shape: { kind: 'rect', x: 0.5, y: 0.4, w: 0.4, h: 0.4 },
        closeUp: {
          art: 'skarvoy/room6',
          text: L('A bed by the window, a woman asleep under a knitted blanket, the harbour lights below.', 'Pencerenin yanında bir yatak; örgü bir battaniyenin altında uyuyan bir kadın; aşağıda limanın ışıkları.', 'Ein Bett am Fenster, eine Frau schläft unter einer gestrickten Decke, unten die Lichter des Hafens.'),
        },
        details: [
          { id: 'dt-sv-chair', label: L('The chair', 'Sandalye', 'Der Stuhl'), text: L('A plastic chair pulled right up to the bed. On the floor under it, a ring of salt dried white.', 'Yatağın dibine kadar çekilmiş plastik bir sandalye. Altında, yerde bembeyaz kurumuş bir tuz halkası.', 'Ein Plastikstuhl, ganz ans Bett gerückt. Darunter auf dem Boden ein weiß getrockneter Salzrand.'), x: 0.45, y: 0.63, facts: ['f-sv-chair'] },
        ],
      },
      {
        id: 'z-sv-ward-board', label: L('Ward board', 'Servis panosu', 'Stationstafel'), shape: { kind: 'rect', x: 0.06, y: 0.5, w: 0.3, h: 0.14 },
        closeUp: {
          art: 'skarvoy/wardboard',
          text: L('A whiteboard of rooms and names behind the desk, a few postcards pinned round its frame.', 'Masanın arkasında oda ve isimlerin yazılı olduğu bir beyaz tahta; çerçevesine birkaç kartpostal iğnelenmiş.', 'Ein Whiteboard mit Zimmern und Namen hinter dem Schreibtisch, ein paar Postkarten am Rahmen.'),
        },
        details: [
          { id: 'dt-sv-patient', label: L('Room 6', '6 numara', 'Zimmer 6'), text: L('“6 — Eva Rønning, 59. Admitted March. Husband: Arne, Skarvøy (boat).”', '“6 — Eva Rønning, 59. Yatış: mart. Eşi: Arne, Skarvøy (tekne).”', '„6 — Eva Rønning, 59. Aufgenommen im März. Ehemann: Arne, Skarvøy (Boot).“'), x: 0.51, y: 0.41, facts: ['f-sv-eva'] },
        ],
      },
    ],
  },
];
