// SERVER-ONLY. The Voicemail — v2 scenes: zones on the 0..1 canvas (they match the plans in places.ts), close-up
// cards and their details. One hidden trace, found with the powder: the palm on the top newel post.
// Art keys: scenes "voicemail/<room>", close-ups by zone id (docs/art/voicemail.md).
// Close-up and detail texts describe; they never conclude (gameplay review §1b).
import type { SceneDef } from '../../engine/types.ts';
import { L } from '../text.ts';

export const scenes: SceneDef[] = [
  {
    locationId: 'loc-vm-cottage', art: 'voicemail/cottage',
    zones: [
      {
        id: 'z-vm-stairtop', label: L('Top of the stairs', 'Merdivenin başı', 'Oben an der Treppe'), shape: { kind: 'rect', x: 0.38, y: 0.1, w: 0.12, h: 0.14 },
        closeUp: {
          art: 'voicemail/stairtop',
          text: L(
            'A narrow landing at the top of a stair steep as a ship’s ladder. A striped runner, the bedroom door ajar, a row of painted balusters.',
            'Gemi merdiveni kadar dik basamakların başında dar bir sahanlık. Çizgili bir yolluk, aralık duran yatak odası kapısı, bir sıra boyalı tırabzan dikmesi.',
            'Ein schmaler Treppenabsatz über einer Treppe, steil wie ein Niedergang an Bord. Ein gestreifter Läufer, die Schlafzimmertür angelehnt, eine Reihe gestrichener Geländerstäbe.',
          ),
        },
        details: [
          { id: 'd-vm-rug', label: L('The runner', 'Yolluk', 'Der Läufer'), text: L('The runner is folded back on itself in a neat ridge at the edge of the top step. Underneath, its rubber underlay is still stuck flat to the boards.', 'Yolluk en üst basamağın kenarında kendi üstüne düzgün bir sırt hâlinde katlanmış. Altındaki kaydırmaz altlık hâlâ tahtaya dümdüz yapışık.', 'Der Läufer ist an der Kante der obersten Stufe zu einem ordentlichen Wulst umgeschlagen. Darunter klebt seine Gummiunterlage noch glatt auf den Dielen.'), x: 0.42, y: 0.72, facts: ['f-vm-rug'] },
          { id: 'd-vm-balusters', label: L('Balusters', 'Tırabzan dikmeleri', 'Geländerstäbe'), text: L('Two balusters are cracked outwards at hip height, pale splinters showing through the paint.', 'İki tırabzan dikmesi kalça hizasında dışarı doğru çatlamış; boyanın altından açık renk kıymıklar görünüyor.', 'Zwei Geländerstäbe sind in Hüfthöhe nach außen gebrochen, helle Splitter schauen durch die Farbe.'), x: 0.82, y: 0.46, facts: ['f-vm-balusters'] },
          { id: 'd-vm-post', label: L('Newel post (powder)', 'Tırabzan babası (toz)', 'Pfosten (Pulver)'), tool: 'dust', text: L('Powder brings up a palm print on the top of the post, fresh over older smudges, the fingers pointing down the stairs.', 'Toz, babanın tepesinde eski lekelerin üstünde taze bir avuç izi çıkarıyor; parmaklar merdivenden aşağıyı gösteriyor.', 'Das Pulver bringt oben auf dem Pfosten einen Handabdruck zum Vorschein, frisch über älteren Schlieren, die Finger zeigen die Treppe hinunter.'), x: 0.7, y: 0.28, r: 0.09, facts: ['f-vm-palm'] },
        ],
      },
      {
        id: 'z-vm-stairfoot', label: L('Foot of the stairs', 'Merdivenin dibi', 'Fuß der Treppe'), shape: { kind: 'rect', x: 0.36, y: 0.56, w: 0.16, h: 0.18 },
        closeUp: {
          art: 'voicemail/stairfoot',
          text: L(
            'Tape on the flagstones where she lay. A chalk ring on the third step from the bottom. A slipper on its side.',
            'Yattığı yerde taşların üstünde şerit. Alttan üçüncü basamakta tebeşirle çizilmiş bir daire. Yan yatmış bir terlik.',
            'Absperrband auf den Steinplatten, wo sie lag. Ein Kreidekreis auf der dritten Stufe von unten. Ein umgekippter Hausschuh.',
          ),
        },
        details: [
          { id: 'd-vm-ring', label: L('Third step', 'Üçüncü basamak', 'Dritte Stufe'), text: L('The chalk ring marks where her phone lay: face down, dry and clean.', 'Tebeşir daire, telefonunun durduğu yeri gösteriyor: yüzüstü, kuru ve tertemiz.', 'Der Kreidekreis markiert, wo ihr Handy lag: Display nach unten, trocken und sauber.'), x: 0.82, y: 0.22, facts: ['f-vm-phone-step'] },
          { id: 'd-vm-slipper', label: L('Slipper', 'Terlik', 'Hausschuh'), text: L('One felt slipper on the flagstones. Its pair is still up on the landing.', 'Taşların üstünde tek bir keçe terlik. Eşi hâlâ yukarıda, sahanlıkta.', 'Ein Filzhausschuh auf den Steinplatten. Der andere liegt noch oben auf dem Treppenabsatz.'), x: 0.26, y: 0.76, facts: ['f-vm-slipper'] },
        ],
      },
      {
        id: 'z-vm-window', label: L('Sea window', 'Deniz penceresi', 'Seefenster'), shape: { kind: 'rect', x: 0.58, y: 0.06, w: 0.24, h: 0.08 },
        closeUp: {
          art: 'voicemail/window',
          text: L(
            'Black glass over the water; a kilometre out, the ferry lane to Ølund. A Sundby Line timetable is pinned to the frame.',
            'Suyun üstünde kapkara bir cam; bir kilometre açıkta Ølund feribot yolu. Pencerenin kasasına bir Sundby Hattı tarifesi iğnelenmiş.',
            'Schwarzes Glas über dem Wasser; einen Kilometer draußen das Fahrwasser der Fähre nach Ølund. Am Fensterrahmen steckt ein Fahrplan der Reederei Sundby.',
          ),
        },
        details: [
          { id: 'd-vm-timetable', label: L('Timetable', 'Tarife', 'Fahrplan'), text: L('Last sailing to Ølund: 23:00, every night. Beside it, in Elin’s hand: “my goodnight hoot”.', 'Ølund’a son sefer: her gece 23:00. Yanında Elin’in el yazısıyla: “iyi geceler düdüğüm”.', 'Letzte Fähre nach Ølund: 23:00, jeden Abend. Daneben in Elins Schrift: „mein Gutenacht-Tuten“.'), x: 0.62, y: 0.4, facts: ['f-vm-timetable'] },
        ],
      },
      {
        id: 'z-vm-desk', label: L('Elin’s desk', 'Elin’in masası', 'Elins Schreibtisch'), hotspotId: 'h-vm-desk', shape: { kind: 'rect', x: 0.07, y: 0.1, w: 0.22, h: 0.14 },
        closeUp: {
          art: 'voicemail/desk',
          text: L(
            'A sea-chest of a desk under the stair: a laptop, company post, an open envelope from Nordvik Shipping, a printed booking.',
            'Merdivenin altında sandık gibi bir masa: bir dizüstü bilgisayar, şirket postası, Nordvik Denizcilik’ten açık bir zarf, basılı bir rezervasyon.',
            'Eine Seekiste von Schreibtisch unter der Treppe: ein Laptop, Firmenpost, ein offener Umschlag von Nordvik Shipping, eine ausgedruckte Buchung.',
          ),
        },
        details: [
          { id: 'd-vm-letter', label: L('Nordvik envelope', 'Nordvik zarfı', 'Umschlag von Nordvik'), text: L('A letter of intent, signed by Elin on 3 November.', 'Elin’in 3 Kasım’da imzaladığı bir niyet mektubu.', 'Eine Absichtserklärung, von Elin am 3. November unterschrieben.'), x: 0.34, y: 0.42, facts: ['f-vm-nordvik'] },
          { id: 'd-vm-ticket', label: L('Booking', 'Rezervasyon', 'Buchung'), text: L('An airline booking: Hallstedt–Lisbon, 14 November, one way, one passenger.', 'Bir uçak rezervasyonu: Hallstedt–Lizbon, 14 Kasım, tek yön, tek yolcu.', 'Eine Flugbuchung: Hallstedt–Lissabon, 14. November, einfach, ein Passagier.'), x: 0.7, y: 0.3, facts: ['f-vm-lisbon'] },
          { id: 'd-vm-loan', label: L('A folded paper', 'Katlanmış bir kâğıt', 'Ein gefaltetes Blatt'), text: L('A loan note in two hands: €18,000 from Elin to Ida Moen, due back on 1 December.', 'İki ayrı el yazısıyla bir borç senedi: Elin’den Ida Moen’e 18.000 avro, 1 Aralık’ta geri ödenecek.', 'Ein Schuldschein in zwei Handschriften: 18.000 € von Elin an Ida Moen, zurückzuzahlen am 1. Dezember.'), x: 0.18, y: 0.74, facts: ['f-vm-loan'] },
        ],
      },
      {
        id: 'z-vm-kitchen', label: L('Kitchen table', 'Mutfak masası', 'Küchentisch'), shape: { kind: 'rect', x: 0.58, y: 0.42, w: 0.24, h: 0.18 },
        closeUp: {
          art: 'voicemail/kitchen',
          text: L('A scrubbed pine table, two chairs pulled out, a teapot gone cold.', 'Ovulmuş çam bir masa, çekilmiş iki sandalye, soğumuş bir demlik.', 'Ein geschrubbter Kieferntisch, zwei abgerückte Stühle, eine kalt gewordene Teekanne.'),
        },
        details: [
          { id: 'd-vm-rings', label: L('Tabletop', 'Masanın üstü', 'Tischplatte'), text: L('Two dried tea rings a hand apart. One mug, half full of cold tea.', 'Aralarında bir karış olan iki kurumuş çay halkası. Yarısı soğuk çayla dolu tek bir kupa.', 'Zwei eingetrocknete Teeränder, eine Handbreit auseinander. Ein Becher, halb voll mit kaltem Tee.'), x: 0.46, y: 0.5, facts: ['f-vm-rings'] },
        ],
      },
      {
        id: 'z-vm-sink', label: L('Sink and drainer', 'Eviye ve süzgeç', 'Spüle und Abtropfgestell'), shape: { kind: 'rect', x: 0.84, y: 0.14, w: 0.1, h: 0.22 },
        closeUp: {
          art: 'voicemail/sink',
          text: L('A stone sink, a dish rack, a window too small to see the sea from.', 'Taş bir eviye, bir bulaşıklık, denizi göremeyecek kadar küçük bir pencere.', 'Ein steinernes Spülbecken, ein Geschirrständer, ein Fenster, zu klein, um das Meer zu sehen.'),
        },
        details: [
          { id: 'd-vm-rack', label: L('Dish rack', 'Bulaşıklık', 'Geschirrständer'), text: L('A second mug, washed and turned upside down. Beside it a tea towel, folded in three.', 'İkinci bir kupa: yıkanmış, ters çevrilmiş. Yanında üçe katlanmış bir kurulama bezi.', 'Ein zweiter Becher, gespült und umgedreht. Daneben ein Geschirrtuch, dreifach gefaltet.'), x: 0.66, y: 0.27, facts: ['f-vm-mug-washed'] },
        ],
      },
      {
        id: 'z-vm-hall', label: L('Hall and coat hooks', 'Antre ve askılar', 'Flur und Garderobe'), shape: { kind: 'rect', x: 0.06, y: 0.66, w: 0.26, h: 0.24 },
        closeUp: {
          art: 'voicemail/hall',
          text: L('Four iron hooks, boots on a mat, the front door with its old latch.', 'Dört demir askı, paspasın üstünde çizmeler, eski mandallı ön kapı.', 'Vier eiserne Haken, Stiefel auf einer Matte, die Haustür mit ihrem alten Schnappschloss.'),
        },
        details: [
          { id: 'd-vm-drip', label: L('Under the hooks', 'Askıların altı', 'Unter den Haken'), text: L('Under the second hook, a dried tide-line on the boards. Elin’s coat hangs on the first hook, dry.', 'İkinci askının altında tahtada kurumuş bir su izi. Elin’in paltosu birinci askıda; kuru.', 'Unter dem zweiten Haken ein eingetrockneter Wasserrand auf den Dielen. Elins Mantel hängt am ersten Haken, trocken.'), x: 0.58, y: 0.7, facts: ['f-vm-drip'] },
          { id: 'd-vm-latch', label: L('Front door', 'Ön kapı', 'Haustür'), text: L('The door was on the latch. Not a scratch on the lock.', 'Kapı mandaldaymış. Kilitte tek çizik yok.', 'Die Tür war nur zugezogen. Kein Kratzer am Schloss.'), x: 0.84, y: 0.43, facts: ['f-vm-door'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-vm-causeway', art: 'voicemail/causeway',
    zones: [
      {
        id: 'z-vm-hut', label: L('The barrier hut', 'Bariyer kulübesi', 'Das Schrankenhäuschen'), hotspotId: 'h-vm-hut', shape: { kind: 'rect', x: 0.08, y: 0.56, w: 0.16, h: 0.16 },
        closeUp: {
          art: 'voicemail/hut',
          text: L('A plywood hut, a heater, a printer. The barrier log and the camera stills lie in a folder marked for the police.', 'Kontrplak bir kulübe, bir soba, bir yazıcı. Bariyer kaydı ve kamera kareleri, üstüne “polis için” yazılmış bir dosyada.', 'Ein Sperrholzhäuschen, ein Heizlüfter, ein Drucker. Schrankenprotokoll und Kamerabilder liegen in einer Mappe mit der Aufschrift „Für die Polizei“.'),
        },
        details: [],
      },
      {
        id: 'z-vm-layby', label: L('Lay-by at the barrier', 'Bariyerin önündeki cep', 'Haltebucht an der Schranke'), shape: { kind: 'rect', x: 0.08, y: 0.78, w: 0.24, h: 0.12 },
        closeUp: {
          art: 'voicemail/layby',
          text: L('A gravel lay-by on the town side of the barrier, puddled, the verge churned up.', 'Bariyerin şehir tarafında, su birikintileriyle dolu çakıllı bir cep; otluk çiğnenmiş.', 'Eine Schotterbucht auf der Stadtseite der Schranke, voller Pfützen, der Grünstreifen aufgewühlt.'),
        },
        details: [
          { id: 'd-vm-cans', label: L('By the post', 'Direğin dibi', 'Am Pfosten'), text: L('Two empty beer cans and an aquavit miniature in the grass, still beaded with rain.', 'Otların arasında iki boş bira kutusu ve küçük bir akvavit şişesi; üstlerinde hâlâ yağmur damlaları.', 'Zwei leere Bierdosen und ein Aquavit-Fläschchen im Gras, noch voller Regentropfen.'), x: 0.64, y: 0.56, facts: ['f-vm-cans'] },
          { id: 'd-vm-ruts', label: L('The verge', 'Otluk', 'Der Grünstreifen'), text: L('Deep ruts where something heavy turned in three goes, back and forth.', 'Ağır bir şeyin ileri geri üç manevrada döndüğü derin tekerlek izleri.', 'Tiefe Spurrillen, wo etwas Schweres in drei Zügen gewendet hat, vor und zurück.'), x: 0.3, y: 0.62, facts: ['f-vm-ruts'] },
        ],
      },
      {
        id: 'z-vm-mast', label: L('Camera mast', 'Kamera direği', 'Kameramast'), shape: { kind: 'circle', x: 0.28, y: 0.5, r: 0.035 },
        closeUp: {
          art: 'voicemail/mast',
          text: L('A grey camera on a mast over the barrier, looking down the causeway. Rain has dried on the lens in streaks.', 'Bariyerin üstünde bir direğe takılı, geçide bakan gri bir kamera. Yağmur merceğin üstünde çizgi çizgi kurumuş.', 'Eine graue Kamera auf einem Mast über der Schranke, den Damm entlang gerichtet. Der Regen ist in Streifen auf der Linse getrocknet.'),
        },
        details: [
          { id: 'd-vm-lens', label: L('Lens', 'Mercek', 'Linse'), text: L('Wide enough for a car and its shape. Not for a face, and not for a plate in the rain.', 'Bir arabayı ve şeklini alacak kadar geniş. Bir yüzü almaya yetmez; yağmurda bir plakayı da.', 'Weit genug für ein Auto und seine Form. Nicht für ein Gesicht, und bei Regen nicht für ein Kennzeichen.'), x: 0.5, y: 0.42, facts: ['f-vm-lens'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-vm-harbour', art: 'voicemail/harbour',
    zones: [
      {
        id: 'z-vm-board', label: L('Harbour board', 'Liman panosu', 'Hafentafel'), hotspotId: 'h-vm-board', shape: { kind: 'rect', x: 0.06, y: 0.1, w: 0.16, h: 0.12 },
        closeUp: {
          art: 'voicemail/board',
          text: L('The harbour master’s board under salt-blurred glass: last night’s departures, chalked, and the wind at the pier head.', 'Tuzdan buğulanmış camın altında liman başkanının panosu: dün geceki kalkışlar tebeşirle yazılmış, mendirek başındaki rüzgâr da.', 'Die Tafel des Hafenmeisters hinter salzblindem Glas: die Abfahrten der letzten Nacht in Kreide und der Wind am Molenkopf.'),
        },
        details: [],
      },
      {
        id: 'z-vm-office', label: L('Sundby Line office', 'Sundby Hattı ofisi', 'Büro der Reederei Sundby'), shape: { kind: 'rect', x: 0.06, y: 0.4, w: 0.24, h: 0.16 },
        closeUp: {
          art: 'voicemail/office',
          text: L('Two desks, a key board, a printer, a framed photograph of the first Ølund. The kettle is cold.', 'İki masa, bir anahtar panosu, bir yazıcı, ilk Ølund’un çerçeveli fotoğrafı. Su ısıtıcısı soğuk.', 'Zwei Schreibtische, ein Schlüsselbrett, ein Drucker, ein gerahmtes Foto der ersten Ølund. Der Wasserkocher ist kalt.'),
        },
        details: [
          { id: 'd-vm-keys', label: L('Key board', 'Anahtar panosu', 'Schlüsselbrett'), text: L('Two empty hooks under two labels: SL-1 · M. SUNDBY and SL-2 · H. AAS. A photo above them of two grey estates with the white ship on their doors.', 'İki etiketin altında iki boş kanca: SL-1 · M. SUNDBY ve SL-2 · H. AAS. Üstlerinde, kapılarında beyaz gemi olan iki gri steyşın arabanın fotoğrafı.', 'Zwei leere Haken unter zwei Schildern: SL-1 · M. SUNDBY und SL-2 · H. AAS. Darüber ein Foto zweier grauer Kombis mit dem weißen Schiff auf den Türen.'), x: 0.26, y: 0.32, facts: ['f-vm-two-estates'] },
          { id: 'd-vm-printer', label: L('Printer tray', 'Yazıcı tablası', 'Druckerablage'), text: L('Last night’s notice, printed at 21:40: “23:00 to Ølund cancelled — storm. M. Sundby, Managing Director.”', 'Dün geceki duyuru, 21:40’ta basılmış: “23:00 Ølund seferi iptal — fırtına. M. Sundby, Genel Müdür.”', 'Die Bekanntmachung von gestern Abend, gedruckt um 21:40: „Fähre 23:00 nach Ølund entfällt – Sturm. M. Sundby, Geschäftsführerin.“'), x: 0.74, y: 0.6, facts: ['f-vm-notice-maren', 'f-vm-ferry-cancelled'] },
        ],
      },
      {
        // opens once the phone names 16 October: the night the message was made
        id: 'z-vm-minutes', label: L('Board files', 'Yönetim kurulu dosyaları', 'Vorstandsakten'), hotspotId: 'h-vm-minutes', requires: { evidence: ['ev-vm-extract'] },
        shape: { kind: 'rect', x: 0.06, y: 0.56, w: 0.24, h: 0.08 },
        closeUp: {
          art: 'voicemail/minutes',
          text: L('A shelf of box files, one per month. October’s is the thinnest.', 'Her ay için bir dosya kutusu dizili bir raf. En incesi Ekim’inki.', 'Ein Regal mit Aktenordnern, einer pro Monat. Der vom Oktober ist der dünnste.'),
        },
        details: [],
      },
      {
        id: 'z-vm-ferry', label: L('MS Ølund', 'MS Ølund', 'MS Ølund'), shape: { kind: 'rect', x: 0.42, y: 0.12, w: 0.5, h: 0.2 },
        closeUp: {
          art: 'voicemail/ferry',
          text: L('The island ferry at her berth, doubled lines creaking. A brass plate by the whistle cord; the mess door below it is open.', 'Ada feribotu rıhtımında; çiftlenmiş halatlar gıcırdıyor. Düdük ipinin yanında pirinç bir levha; altındaki mürettebat salonunun kapısı açık.', 'Die Inselfähre an ihrem Liegeplatz, die doppelten Leinen knarren. Eine Messingtafel an der Hornleine; die Tür zur Messe darunter steht offen.'),
        },
        details: [
          { id: 'd-vm-plate', label: L('Brass plate', 'Pirinç levha', 'Messingtafel'), text: L('“One long blast on leaving Hallstedt. Sundby Line, 1962.”', '“Hallstedt’ten çıkarken tek uzun düdük. Sundby Hattı, 1962.”', '„Ein langer Ton beim Auslaufen aus Hallstedt. Reederei Sundby, 1962.“'), x: 0.38, y: 0.3, facts: ['f-vm-blast-rule'] },
          { id: 'd-vm-mess', label: L('The mess', 'Mürettebat salonu', 'Die Messe'), text: L('A blanket balled up on the bench, an empty aquavit bottle, a captain’s cap with H. A. inside the band.', 'Sedirin üstünde buruşmuş bir battaniye, boş bir akvavit şişesi, bandında H. A. yazan bir kaptan kasketi.', 'Eine zusammengeknüllte Decke auf der Bank, eine leere Aquavitflasche, eine Kapitänsmütze mit H. A. im Innenband.'), x: 0.66, y: 0.7, facts: ['f-vm-mess'] },
        ],
      },
      {
        id: 'z-vm-gate', label: L('Harbour gate', 'Liman kapısı', 'Hafentor'), shape: { kind: 'rect', x: 0.06, y: 0.78, w: 0.2, h: 0.1 },
        closeUp: {
          art: 'voicemail/gate',
          text: L('A barrier arm and a glass booth, empty by day. A painted sign on the booth.', 'Bir bariyer kolu ve gündüzleri boş duran camlı bir kulübe. Kulübenin üstünde boyalı bir tabela.', 'Ein Schlagbaum und ein Glashäuschen, tagsüber leer. Am Häuschen ein gemaltes Schild.'),
        },
        details: [
          { id: 'd-vm-sign', label: L('The sign', 'Tabela', 'Das Schild'), text: L('“All vehicles logged by the port office. Night officer on duty 18:00–06:00.”', '“Bütün araçlar liman ofisince kayda geçirilir. Gece memuru 18:00–06:00 görevde.”', '„Alle Fahrzeuge werden vom Hafenamt erfasst. Nachtaufsicht 18:00–06:00.“'), x: 0.5, y: 0.52, facts: ['f-vm-gate-logged'] },
        ],
      },
      {
        id: 'z-vm-skarven', label: L('MS Skarven', 'MS Skarven', 'MS Skarven'), shape: { kind: 'rect', x: 0.42, y: 0.62, w: 0.4, h: 0.16 },
        closeUp: {
          art: 'voicemail/skarven',
          text: L('The small cargo ferry, made fast with fresh rope at the stern. On the quay, an old line lies coiled where it was dropped.', 'Küçük yük feribotu; kıçtan yeni bir halatla bağlanmış. Rıhtımda eski bir halat, bırakıldığı yerde kangal kangal duruyor.', 'Die kleine Frachtfähre, achtern mit neuem Tauwerk festgemacht. Auf dem Kai liegt eine alte Leine aufgeschossen, wo man sie fallen ließ.'),
        },
        details: [
          { id: 'd-vm-line', label: L('Old line', 'Eski halat', 'Alte Leine'), text: L('The old stern line, parted and frayed in the night.', 'Eski kıç palamarı; gece kopup lime lime olmuş.', 'Die alte Achterleine, in der Nacht gebrochen und ausgefranst.'), x: 0.4, y: 0.66, facts: ['f-vm-mooring'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-vm-house', art: 'voicemail/house',
    zones: [
      {
        id: 'z-vm-dining', label: L('Dining table', 'Yemek masası', 'Esstisch'), shape: { kind: 'rect', x: 0.08, y: 0.1, w: 0.5, h: 0.4 },
        closeUp: {
          art: 'voicemail/dining',
          text: L('Seventy candles burnt down to stubs on what is left of a cake. Place cards in a neat hand. One chair pushed far back.', 'Bir pastadan geriye kalanların üstünde dibine kadar yanmış yetmiş mum. Düzgün bir el yazısıyla yer kartları. Bir sandalye çok geriye itilmiş.', 'Siebzig Kerzen, bis auf Stummel heruntergebrannt, auf dem Rest einer Torte. Tischkarten in ordentlicher Schrift. Ein Stuhl weit zurückgeschoben.'),
        },
        details: [
          { id: 'd-vm-card', label: L('Elin’s place card', 'Elin’in yer kartı', 'Elins Tischkarte'), text: L('On the back, in Elin’s quick hand: “Tonight. Tell them.”', 'Arkasında Elin’in aceleci el yazısıyla: “Bu gece. Söyle onlara.”', 'Auf der Rückseite, in Elins schneller Schrift: „Heute Abend. Sag es ihnen.“'), x: 0.36, y: 0.62, facts: ['f-vm-tell-tonight'] },
        ],
      },
      {
        id: 'z-vm-sideboard', label: L('Sigrid’s phone', 'Sigrid Hanım’ın telefonu', 'Sigrids Handy'), shape: { kind: 'rect', x: 0.62, y: 0.1, w: 0.3, h: 0.1 },
        closeUp: {
          art: 'voicemail/sideboard',
          text: L('An old woman’s phone on the sideboard, the font set very large. The last message is still open.', 'Büfenin üstünde yaşlı bir kadının telefonu, yazı tipi kocaman ayarlanmış. Son mesaj hâlâ açık.', 'Das Handy einer alten Frau auf der Anrichte, die Schrift sehr groß eingestellt. Die letzte Nachricht ist noch geöffnet.'),
        },
        details: [
          { id: 'd-vm-label', label: L('Under the message', 'Mesajın altı', 'Unter der Nachricht'), text: L('Under the play button, in small grey letters: “Forwarded”.', 'Oynat düğmesinin altında, küçük gri harflerle: “İletildi”.', 'Unter der Wiedergabetaste, in kleinen grauen Buchstaben: „Weitergeleitet“.'), x: 0.42, y: 0.5, facts: ['f-vm-forwarded'] },
        ],
      },
      {
        id: 'z-vm-photos', label: L('Family photographs', 'Aile fotoğrafları', 'Familienfotos'), hotspotId: 'h-vm-photos', shape: { kind: 'rect', x: 0.8, y: 0.33, w: 0.16, h: 0.44 },
        closeUp: {
          art: 'voicemail/photos',
          text: L('Forty years of Sundbys: ship launches, christenings, a girl at a grand piano, a funeral in the rain.', 'Kırk yıllık Sundby ailesi: gemi denize indirme törenleri, vaftizler, kuyruklu piyanonun başında bir kız, yağmurda bir cenaze.', 'Vierzig Jahre Sundbys: Stapelläufe, Taufen, ein Mädchen an einem Flügel, eine Beerdigung im Regen.'),
        },
        details: [
          { id: 'd-vm-piano', label: L('The piano', 'Piyano', 'Das Klavier'), text: L('Maren at nineteen at a grand piano. Tucked in the frame, a letter from the Copenhagen Conservatory: a place for autumn 2011.', 'On dokuz yaşında Maren, kuyruklu bir piyanonun başında. Çerçevenin kenarına sıkıştırılmış, Kopenhag Konservatuvarı’ndan bir mektup: 2011 sonbaharı için bir yer.', 'Maren mit neunzehn an einem Flügel. Im Rahmen steckt ein Brief des Konservatoriums in Kopenhagen: ein Studienplatz für den Herbst 2011.'), x: 0.3, y: 0.4, facts: ['f-vm-conservatory'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-vm-radio', art: 'voicemail/radio',
    zones: [
      {
        id: 'z-vm-studio', label: L('Studio 2', '2 numaralı stüdyo', 'Studio 2'), hotspotId: 'h-vm-studio', shape: { kind: 'rect', x: 0.4, y: 0.1, w: 0.5, h: 0.4 },
        closeUp: {
          art: 'voicemail/studio',
          text: L('Faders, two microphones on arms, a red ON AIR lamp gone dark. The producer’s log is clipped to the glass.', 'Kaydırıcılar, kollara takılı iki mikrofon, sönmüş kırmızı bir YAYINDA lambası. Yapımcının kaydı cama mandalla tutturulmuş.', 'Regler, zwei Mikrofone an Schwenkarmen, eine erloschene rote Lampe „Auf Sendung“. Das Protokoll der Redaktion klemmt an der Scheibe.'),
        },
        details: [],
      },
      {
        id: 'z-vm-idadesk', label: L('Ida’s desk', 'Ida’nın masası', 'Idas Schreibtisch'), shape: { kind: 'rect', x: 0.08, y: 0.56, w: 0.3, h: 0.2 },
        closeUp: {
          art: 'voicemail/idadesk',
          text: L('Headphones on a hook, a cold coffee, an editing screen left awake.', 'Askıda bir kulaklık, soğumuş bir kahve, uyanık bırakılmış bir kurgu ekranı.', 'Kopfhörer an einem Haken, ein kalter Kaffee, ein Schnittplatz, dessen Bildschirm noch an ist.'),
        },
        details: [
          { id: 'd-vm-screen', label: L('The screen', 'Ekran', 'Der Bildschirm'), text: L('A sound file called ELIN_ferries_interview, cut into pieces, last edited on Thursday.', 'Parçalara bölünmüş ELIN_feribot_roportaj adında bir ses dosyası; en son perşembe günü düzenlenmiş.', 'Eine Audiodatei namens ELIN_faehren_interview, in Stücke geschnitten, zuletzt am Donnerstag bearbeitet.'), x: 0.5, y: 0.36, facts: ['f-vm-ida-file'] },
        ],
      },
    ],
  },
];
