// SERVER-ONLY. Return to Sender — v2 scenes: zones on the 0..1 canvas (they match the plans in places.ts), close-up cards
// and their details. Art keys: scenes "reperbanen/<room>", close-ups by zone id (docs/art/reperbanen.md).
// Close-up and detail texts describe; they never conclude (gameplay review §1b).
import type { SceneDef } from '../../engine/types.ts';
import { L } from '../text.ts';

export const scenes: SceneDef[] = [
  {
    locationId: 'loc-rp-study', art: 'reperbanen/study',
    zones: [
      {
        id: 'z-rp-stove', label: L('The stove', 'Soba', 'Der Ofen'), shape: { kind: 'rect', x: 0.08, y: 0.1, w: 0.22, h: 0.22 }, hotspotId: 'h-rp-stove',
        closeUp: {
          art: 'reperbanen/stove',
          text: L(
            'A squat black stove with a glass door, cold to the touch. Round its front, a knee-high brass rail on iron feet. Before it a red rug, and the chalk outline the officers left on the boards beside it.',
            'Cam kapaklı, bodur, siyah bir soba; dokununca buz gibi. Önünde demir ayaklar üstünde diz boyu pirinç bir korkuluk. Onun önünde kırmızı bir halı ve yanındaki tahtalarda polislerin bıraktığı tebeşir izi.',
            'Ein gedrungener schwarzer Ofen mit Glastür, kalt unter der Hand. Vorn herum eine kniehohe Messingstange auf eisernen Füßen. Davor ein roter Teppich und daneben auf den Dielen der Kreideumriss, den die Beamten hinterlassen haben.',
          ),
        },
        details: [
          { id: 'dt-rp-rug', label: L('The rug', 'Halı', 'Der Teppich'), text: L('The rug lies square to the hearth. Its fringe is combed straight, every tassel; no corner turned up, no ruck in it.', 'Halı ocağın önünde, tam hizasında, dümdüz duruyor. Saçakları tek tek taranmış gibi düzgün; ne bir köşesi kalkmış ne bir yeri buruşmuş.', 'Der Teppich liegt genau im rechten Winkel zum Ofen. Die Fransen sind gerade gekämmt, jede einzelne; keine Ecke umgeschlagen, keine Falte.'), x: 0.3, y: 0.52, facts: ['f-rp-rug-flat'] },
          { id: 'dt-rp-knife', label: L('By the rail', 'Korkuluğun dibinde', 'An der Stange'), text: L('Half under the rail, a paper knife with a bone handle, the blade worn thin from long use.', 'Korkuluğun yarı altında, kemik saplı bir kâğıt bıçağı; ağzı uzun kullanmaktan incelmiş.', 'Halb unter der Stange ein Brieföffner mit Knochengriff, die Klinge vom langen Gebrauch dünn geschliffen.'), x: 0.58, y: 0.52, facts: ['f-rp-knife-floor'] },
          { id: 'dt-rp-ash', label: L('Behind the glass', 'Camın arkası', 'Hinter dem Glas'), text: L('A single bed of white ash, burnt right through. Beside the stove, the log basket is full to the brim.', 'Tek kat beyaz kül, sonuna kadar yanmış. Sobanın yanında odun sepeti ağzına kadar dolu.', 'Eine einzige Schicht weißer Asche, ganz durchgebrannt. Neben dem Ofen ist der Holzkorb randvoll.'), x: 0.5, y: 0.34, facts: ['f-rp-one-fire'] },
        ],
      },
      {
        id: 'z-rp-board', label: L('Chess table', 'Satranç masası', 'Schachtisch'), shape: { kind: 'rect', x: 0.6, y: 0.26, w: 0.2, h: 0.16 }, hotspotId: 'h-rp-board',
        closeUp: {
          art: 'reperbanen/board',
          text: L(
            'A small table under the window, a green-shaded lamp still burning, a board of worn boxwood pieces in the middle of a game, a wooden chess box, and a school exercise book open beside it.',
            'Pencerenin önünde küçük bir masa, hâlâ yanan yeşil abajurlu bir lamba, oyunun ortasında aşınmış şimşir taşlarla bir tahta, tahta bir satranç kutusu ve yanında açık bir okul defteri.',
            'Ein kleiner Tisch unter dem Fenster, eine Lampe mit grünem Schirm, die noch brennt, ein Brett mit abgegriffenen Buchsbaumfiguren mitten in einer Partie, ein hölzerner Schachkasten und daneben ein aufgeschlagenes Schulheft.',
          ),
        },
        details: [
          { id: 'dt-rp-pad', label: L('The exercise book', 'Okul defteri', 'Das Schulheft'), text: L('Green ink, the top line underlined twice. “If 30… Qd6: 31. Re1! — If 30… Nf4: 31. g3. NOT Re1??” On the inside cover, in a child’s capitals: “Q queen · R rook · N knight · B bishop”.', 'Yeşil mürekkep; üst satırın altı iki kez çizilmiş. “30… Vd6 gelirse: 31. Ke1! — 30… Af4 gelirse: 31. g3. Ke1 DEĞİL??” İç kapakta, bir çocuğun büyük harfleriyle: “V vezir · K kale · A at · F fil”.', 'Grüne Tinte, die oberste Zeile doppelt unterstrichen. „Auf 30… Dd6: 31. Te1! – Auf 30… Sf4: 31. g3. NICHT Te1??“ Innen auf dem Umschlag, in Kinderdruckschrift: „D Dame · T Turm · S Springer · L Läufer“.'), x: 0.66, y: 0.55, facts: ['f-rp-pad-plan'] },
        ],
      },
      {
        id: 'z-rp-chair', label: L('Armchair', 'Koltuk', 'Sessel'), shape: { kind: 'rect', x: 0.62, y: 0.1, w: 0.16, h: 0.12 },
        closeUp: {
          art: 'reperbanen/chair',
          text: L(
            'A high-backed armchair between the window and the board, its back to the window so the light falls over his shoulder, a cushion flattened into the shape of one man.',
            'Pencereyle tahtanın arasında yüksek arkalıklı bir koltuk; ışık omzunun üstünden düşsün diye sırtı pencereye dönük, minderi tek bir adamın biçimini almış.',
            'Ein Ohrensessel zwischen Fenster und Brett, mit dem Rücken zum Fenster, damit das Licht über die Schulter fällt; das Kissen hat die Form eines einzigen Mannes angenommen.',
          ),
        },
        details: [
          { id: 'dt-rp-cardigan', label: L('Over the back', 'Arkalığın üstünde', 'Über der Lehne'), text: L('A brown wool cardigan, hung by its shoulders over the top of the chair, as if somebody had just stood up out of it.', 'Kahverengi yün bir hırka, omuzlarından koltuğun tepesine asılmış; sanki biri az önce içinden kalkmış.', 'Eine braune Strickjacke aus Wolle, an den Schultern über die Lehne gehängt, als wäre eben jemand aus ihr aufgestanden.'), x: 0.5, y: 0.24, facts: ['f-rp-cardigan'] },
        ],
      },
      {
        id: 'z-rp-desk', label: L('The desk', 'Yazı masası', 'Der Schreibtisch'), shape: { kind: 'rect', x: 0.08, y: 0.62, w: 0.34, h: 0.18 }, hotspotId: 'h-rp-desk',
        closeUp: {
          art: 'reperbanen/desk',
          text: L(
            'A rolltop desk, the top rolled up: a black game book, a pen tray, a bottle of green ink, a cardboard box of postcards, an old Olivetti, and a locked drawer underneath.',
            'Jaluzi kapağı açık bir yazı masası: siyah bir oyun defteri, bir kalem tablası, bir şişe yeşil mürekkep, karton bir kutu dolusu kartpostal, eski bir Olivetti ve altında kilitli bir çekmece.',
            'Ein Rollschreibtisch, die Jalousie hochgeschoben: ein schwarzes Partiebuch, eine Stifteschale, ein Fässchen grüne Tinte, ein Pappkarton mit Postkarten, eine alte Olivetti und darunter eine verschlossene Schublade.',
          ),
        },
        details: [
          { id: 'dt-rp-pentray', label: L('The pen tray', 'Kalem tablası', 'Die Stifteschale'), text: L('A wooden tray worn into the shape of one fat pen. It is empty. The green ink bottle beside it is half full, its cap on.', 'Tek bir kalın kalemin biçimini almış ahşap bir tabla. Boş. Yanındaki yeşil mürekkep şişesi yarı dolu, kapağı kapalı.', 'Eine Holzschale, ausgetreten in die Form eines einzigen dicken Füllers. Sie ist leer. Das Fässchen grüne Tinte daneben ist halb voll, der Deckel drauf.'), x: 0.24, y: 0.5, facts: ['f-rp-pen-missing'] },
          { id: 'dt-rp-cardbox', label: L('The box of postcards', 'Kartpostal kutusu', 'Die Schachtel mit Postkarten'), text: L('Plain cards, each already addressed in green to J. Wolski, ul. Mariacka 12, Gdańsk, each already stamped. A gap at the front where one has been taken.', 'Sade kartlar; hepsine önceden yeşille J. Wolski, ul. Mariacka 12, Gdańsk yazılmış, hepsinin pulu yapıştırılmış. Önde, birinin alındığı yerde bir boşluk.', 'Schlichte Karten, jede schon in Grün an J. Wolski, ul. Mariacka 12, Gdańsk adressiert, jede schon frankiert. Vorn eine Lücke, wo eine herausgenommen wurde.'), x: 0.56, y: 0.42, facts: ['f-rp-cards-ready'] },
          { id: 'dt-rp-typewriter', label: L('The typewriter', 'Daktilo', 'Die Schreibmaschine'), text: L('In the roller, a used sheet of carbon paper, blue and wrinkled, the ghost of a page of typing on it, too faint to read.', 'Silindirde mavi, buruşuk, kullanılmış bir karbon kâğıdı; üstünde okunamayacak kadar soluk, bir sayfalık yazının hayaleti.', 'In der Walze ein benutztes Blatt Kohlepapier, blau und zerknittert, darauf der Schatten einer getippten Seite, zu blass zum Lesen.'), x: 0.53, y: 0.55, facts: ['f-rp-typed'] },
        ],
      },
      {
        // opens once somebody tells you where Halvor kept the key
        id: 'z-rp-drawer', label: L('The locked drawer', 'Kilitli çekmece', 'Die verschlossene Schublade'), shape: { kind: 'rect', x: 0.44, y: 0.66, w: 0.12, h: 0.1 }, requires: { facts: ['f-rp-king-key'] },
        closeUp: {
          art: 'reperbanen/drawer',
          text: L(
            'The little key from under the black king turns at once. Inside: a folder of carbons, a bundle of letters from Gdańsk tied with string, and on top a birthday card.',
            'Siyah şahın altından çıkan küçük anahtar hemen dönüyor. İçinde: bir dosya karbon kopya, iple bağlanmış bir deste Gdańsk mektubu ve en üstte bir doğum günü kartı.',
            'Der kleine Schlüssel unter dem schwarzen König dreht sich sofort. Darin: eine Mappe mit Durchschlägen, ein Bündel Briefe aus Gdańsk, mit Bindfaden verschnürt, und obenauf eine Geburtstagskarte.',
          ),
        },
        evidence: ['ev-rp-carbon'],
        details: [
          { id: 'dt-rp-miacard', label: L('The birthday card', 'Doğum günü kartı', 'Die Geburtstagskarte'), text: L('“For Mia, 8 today.” Inside, nothing but Halvor’s writing. Paper-clipped to it, in another hand: “Empty again, Halvor. — B.”', '“Mia’ya, bugün 8 yaşında.” İçinde Halvor’un yazısından başka bir şey yok. Ataşla tutturulmuş, başka bir el yazısıyla: “Yine boş geldi, Halvor. — B.”', '„Für Mia, heute 8.“ Innen nichts als Halvors Schrift. Mit einer Büroklammer angeheftet, in anderer Hand: „Wieder leer, Halvor. – B.“'), x: 0.5, y: 0.3, facts: ['f-rp-mia-card'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-rp-hall', art: 'reperbanen/hall',
    zones: [
      {
        id: 'z-rp-mat', label: L('The doormat', 'Paspas', 'Die Fußmatte'), shape: { kind: 'rect', x: 0.1, y: 0.76, w: 0.18, h: 0.1 },
        closeUp: {
          art: 'reperbanen/mat',
          text: L(
            'A coir mat under the letter flap. On it Friday’s local paper, still folded, and a pale blue envelope with two Polish stamps.',
            'Mektup aralığının altında hindistancevizi lifinden bir paspas. Üstünde hâlâ katlı duran cuma günkü yerel gazete ve iki Polonya pulu yapıştırılmış açık mavi bir zarf.',
            'Eine Kokosmatte unter dem Briefschlitz. Darauf die Lokalzeitung vom Freitag, noch gefaltet, und ein hellblauer Umschlag mit zwei polnischen Briefmarken.',
          ),
        },
        details: [
          { id: 'dt-rp-envelope', label: L('The blue envelope', 'Mavi zarf', 'Der blaue Umschlag'), text: L('Addressed in an old man’s careful hand to H. Tangen, Reperbanen 14. Postmarked Gdańsk, Monday. The flap is stuck down all the way along. Nobody has opened it.', 'Yaşlı bir adamın özenli el yazısıyla H. Tangen, Reperbanen 14’e yazılmış. Gdańsk damgalı, pazartesi. Kapağı baştan sona yapışık. Kimse açmamış.', 'In der sorgfältigen Schrift eines alten Mannes an H. Tangen, Reperbanen 14, adressiert. Poststempel Gdańsk, Montag. Die Lasche klebt auf ganzer Länge. Niemand hat ihn geöffnet.'), x: 0.6, y: 0.5, facts: ['f-rp-unopened'] },
          { id: 'dt-rp-slit', label: L('Open it', 'Aç', 'Öffnen'), text: L('With the first officer watching, you slit it along the top. One sheet, folded twice, a single line of chess and a few words.', 'İlk gelen polisin gözü önünde üst kenarından kesiyorsun. İki kez katlanmış tek bir yaprak; tek satır satranç ve birkaç kelime.', 'Unter den Augen des ersten Beamten schlitzen Sie ihn oben auf. Ein Blatt, zweimal gefaltet, eine einzige Zeile Schach und ein paar Worte.'), x: 0.48, y: 0.42, evidence: ['ev-rp-jletter'] },
        ],
      },
      {
        id: 'z-rp-phone', label: L('Telephone', 'Telefon', 'Telefon'), shape: { kind: 'rect', x: 0.26, y: 0.36, w: 0.14, h: 0.12 }, hotspotId: 'h-rp-phone',
        closeUp: {
          art: 'reperbanen/phone',
          text: L(
            'A beige cordless phone on its base, a small grey screen, a list of numbers taped to the table in green capitals: INGRID, JERZY, HOME CARE, TAXI.',
            'Yuvasında bej bir telsiz telefon, küçük gri bir ekran; masaya yeşil büyük harflerle yazılıp bantlanmış bir numara listesi: INGRID, JERZY, EVDE BAKIM, TAKSİ.',
            'Ein beiges schnurloses Telefon in seiner Station, ein kleines graues Display, auf den Tisch geklebt eine Nummernliste in grünen Großbuchstaben: INGRID, JERZY, PFLEGEDIENST, TAXI.',
          ),
        },
        details: [
          { id: 'dt-rp-screen', label: L('The screen', 'Ekran', 'Das Display'), text: L('“1 MISSED CALL · THU 20:02 · INGRID MOB”', '“1 CEVAPSIZ ARAMA · PER 20:02 · INGRID CEP”', '„1 VERPASSTER ANRUF · DO 20:02 · INGRID MOBIL“'), x: 0.5, y: 0.4, facts: ['f-rp-missed-2002'] },
          { id: 'dt-rp-redial', label: L('Redial', 'Son arananlar', 'Wahlwiederholung'), text: L('Pressed once, the screen shows the last number dialled: “HOME CARE”.', 'Bir kez basınca ekranda en son aranan numara çıkıyor: “EVDE BAKIM”.', 'Einmal gedrückt, zeigt das Display die zuletzt gewählte Nummer: „PFLEGEDIENST“.'), x: 0.66, y: 0.56, facts: ['f-rp-last-dialled'] },
        ],
      },
      {
        id: 'z-rp-table', label: L('Kitchen table', 'Mutfak masası', 'Küchentisch'), shape: { kind: 'rect', x: 0.54, y: 0.36, w: 0.22, h: 0.16 },
        closeUp: {
          art: 'reperbanen/table',
          text: L(
            'An oilcloth table by the window: a washed porridge pot upside down on the drainer, a cup, Thursday’s paper folded to the back page, and on the fridge door a laminated sheet.',
            'Pencere kenarında muşamba örtülü bir masa: süzgeçlikte ters çevrilmiş, yıkanmış bir yulaf tenceresi, bir fincan, son sayfası açık katlanmış perşembe gazetesi ve buzdolabının kapısında lamine bir kâğıt.',
            'Ein Tisch mit Wachstuch am Fenster: ein gespülter Breitopf kopfüber auf dem Abtropfgitter, eine Tasse, die Donnerstagszeitung auf der letzten Seite gefaltet und an der Kühlschranktür ein laminiertes Blatt.',
          ),
        },
        details: [
          { id: 'dt-rp-crossword', label: L('Thursday’s paper', 'Perşembe gazetesi', 'Die Donnerstagszeitung'), text: L('The crossword, two-thirds filled in green capitals. Seven across left blank, with a small question mark in the margin.', 'Bulmacanın üçte ikisi yeşil büyük harflerle dolu. Soldan sağa yedi boş bırakılmış; kenarında küçük bir soru işareti.', 'Das Kreuzworträtsel, zu zwei Dritteln in grünen Großbuchstaben ausgefüllt. Sieben waagerecht ist leer geblieben, am Rand ein kleines Fragezeichen.'), x: 0.3, y: 0.5, facts: ['f-rp-crossword'] },
          { id: 'dt-rp-careplan', label: L('The laminated sheet', 'Lamine kâğıt', 'Das laminierte Blatt'), text: L('“HOME CARE PLAN · H. Tangen · Mon–Fri 09:00–09:45 · D. Kaya · Meals service 12:30, left on the back step if no answer.”', '“EVDE BAKIM PLANI · H. Tangen · Pzt–Cum 09:00–09:45 · D. Kaya · Yemek servisi 12:30, cevap yoksa arka basamağa bırakılır.”', '„PFLEGEPLAN · H. Tangen · Mo–Fr 09:00–09:45 · D. Kaya · Essensdienst 12:30, bei keiner Antwort auf der hinteren Stufe abgestellt.“'), x: 0.66, y: 0.36, facts: ['f-rp-careplan'] },
        ],
      },
      {
        id: 'z-rp-caddy', label: L('Tea caddy', 'Çay kutusu', 'Teedose'), shape: { kind: 'rect', x: 0.8, y: 0.12, w: 0.12, h: 0.1 }, hotspotId: 'h-rp-caddy',
        closeUp: {
          art: 'reperbanen/caddy',
          text: L('A dented tin on the shelf above the cooker, a three-masted ship on the lid, the paint worn off at the edge where a thumb lifts it.', 'Ocağın üstündeki rafta ezik bir teneke; kapağında üç direkli bir gemi; kapağı kaldıran başparmağın değdiği kenarda boya aşınmış.', 'Eine verbeulte Blechdose auf dem Regal über dem Herd, ein Dreimaster auf dem Deckel, am Rand, wo ein Daumen ihn anhebt, ist die Farbe abgerieben.'),
        },
        details: [
          { id: 'dt-rp-tin', label: L('Inside', 'İçinde', 'Darin'), text: L('One thousand-krone note, and a slip in green ink: “Kitty 3 000 — 8.11.”', 'Bir tane bin kronluk banknot ve yeşil mürekkeple bir kâğıt: “Kasa 3 000 — 8.11.”', 'Ein Tausendkronenschein und ein Zettel in grüner Tinte: „Kasse 3 000 – 8.11.“'), x: 0.5, y: 0.5, facts: ['f-rp-caddy-short'] },
        ],
      },
      {
        id: 'z-rp-backdoor', label: L('Back door', 'Arka kapı', 'Hintertür'), shape: { kind: 'rect', x: 0.8, y: 0.66, w: 0.14, h: 0.2 },
        closeUp: {
          art: 'reperbanen/backdoor',
          text: L('A half-glazed door to the garden path, a Yale lock on the latch. On the step outside, a brown paper bag.', 'Bahçe yoluna açılan, yarısı camlı bir kapı; Yale kilidi mandalda. Dışarıda basamakta kahverengi bir kâğıt torba.', 'Eine halb verglaste Tür zum Gartenweg, das Schnappschloss auf Falle. Draußen auf der Stufe eine braune Papiertüte.'),
        },
        details: [
          { id: 'dt-rp-lunch', label: L('The bag on the step', 'Basamaktaki torba', 'Die Tüte auf der Stufe'), text: L('Knotted at the top. A printed label: “H. TANGEN · THU 12.11 · fish soup.” Inside, the box is cold and full.', 'Ağzı düğümlü. Basılı bir etiket: “H. TANGEN · PER 12.11 · balık çorbası.” İçindeki kap soğuk ve dolu.', 'Oben zugeknotet. Ein gedrucktes Etikett: „H. TANGEN · DO 12.11 · Fischsuppe.“ Die Schale darin ist kalt und voll.'), x: 0.54, y: 0.6, facts: ['f-rp-lunch-step'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-rp-street', art: 'reperbanen/lane',
    zones: [
      {
        id: 'z-rp-box', label: L('The post box', 'Posta kutusu', 'Der Briefkasten'), shape: { kind: 'rect', x: 0.6, y: 0.74, w: 0.1, h: 0.1 }, hotspotId: 'h-rp-box',
        closeUp: {
          art: 'reperbanen/box',
          text: L('A red post box on an iron post at the corner, the post horn embossed on its front, a small enamel plate under the slot.', 'Köşede demir bir direğin üstünde kırmızı bir posta kutusu; önünde kabartma posta borusu, ağzının altında küçük emaye bir levha.', 'Ein roter Briefkasten auf einem Eisenpfosten an der Ecke, vorn das Posthorn eingeprägt, unter dem Schlitz ein kleines Emailschild.'),
        },
        details: [
          { id: 'dt-rp-plate', label: L('The plate', 'Levha', 'Das Schild'), text: L('“R-14 · Collections Monday to Friday 07:30 and 16:00 · Saturday 10:00.”', '“R-14 · Toplama pazartesiden cumaya 07:30 ve 16:00 · cumartesi 10:00.”', '„R-14 · Leerung Montag bis Freitag 07:30 und 16:00 · Samstag 10:00.“'), x: 0.5, y: 0.6, facts: ['f-rp-box-times'] },
          { id: 'dt-rp-lock', label: L('The lock', 'Kilit', 'Das Schloss'), text: L('A brass lock at the back, stamped POSTEN. Only the post office has its key.', 'Arkada üstüne POSTEN basılmış pirinç bir kilit. Anahtarı yalnızca postanede.', 'Hinten ein Messingschloss mit dem Prägestempel POSTEN. Den Schlüssel hat nur das Postamt.'), x: 0.66, y: 0.32, facts: ['f-rp-box-key'] },
        ],
      },
      {
        id: 'z-rp-busstop', label: L('Bus stop', 'Otobüs durağı', 'Bushaltestelle'), shape: { kind: 'rect', x: 0.74, y: 0.74, w: 0.18, h: 0.12 },
        closeUp: {
          art: 'reperbanen/busstop',
          text: L('A glass shelter below the post box, a bench, a timetable in a frame gone green at the corners.', 'Posta kutusunun hemen altında camlı bir durak, bir bank, köşeleri yeşillenmiş bir çerçevede saat tablosu.', 'Ein Wartehäuschen aus Glas unterhalb des Briefkastens, eine Bank, ein Fahrplan in einem Rahmen, der an den Ecken grün angelaufen ist.'),
        },
        details: [
          { id: 'dt-rp-timetable', label: L('Timetable', 'Saat tablosu', 'Fahrplan'), text: L('Line 3, Reperbanen → Torget, weekdays: …10:18, 10:48, 11:18, 11:48…', '3 numaralı hat, Reperbanen → Torget, hafta içi: …10:18, 10:48, 11:18, 11:48…', 'Linie 3, Reperbanen → Torget, werktags: …10:18, 10:48, 11:18, 11:48…'), x: 0.5, y: 0.4, facts: ['f-rp-bus-sched'] },
        ],
      },
      {
        id: 'z-rp-window9', label: L('Number 9’s window', '9 numaranın penceresi', 'Das Fenster von Nummer 9'), shape: { kind: 'rect', x: 0.6, y: 0.2, w: 0.24, h: 0.2 },
        closeUp: {
          art: 'reperbanen/window9',
          text: L('Bodil Sand lets you sit in her chair at the front window. Across the lane, number 14’s study window, the green lamp still on.', 'Bodil Sand ön penceresindeki koltuğuna oturmana izin veriyor. Sokağın karşısında 14 numaranın çalışma odası penceresi; yeşil lamba hâlâ yanıyor.', 'Bodil Sand lässt Sie in ihrem Sessel am Vorderfenster Platz nehmen. Gegenüber das Fenster des Arbeitszimmers von Nummer 14, die grüne Lampe brennt noch.'),
        },
        details: [
          { id: 'dt-rp-view', label: L('What you can see', 'Görünen', 'Was man sieht'), text: L('From here: the lamp, the edge of the board, and the high back of the armchair with something brown over it. Not the floor. Not a face.', 'Buradan: lamba, tahtanın kenarı ve üstünde kahverengi bir şey asılı yüksek koltuk arkalığı. Zemin görünmüyor, bir yüz de.', 'Von hier aus: die Lampe, der Rand des Bretts und die hohe Lehne des Sessels, über der etwas Braunes hängt. Nicht der Boden. Kein Gesicht.'), x: 0.5, y: 0.5, facts: ['f-rp-view'] },
        ],
      },
      {
        id: 'z-rp-gate14', label: L('Number 14’s gate', '14 numaranın kapısı', 'Das Tor von Nummer 14'), shape: { kind: 'rect', x: 0.26, y: 0.42, w: 0.08, h: 0.08 },
        closeUp: {
          art: 'reperbanen/gate14',
          text: L('A low wooden gate in a picket fence, a gravel path to the front door and a narrower one down the side of the house.', 'Çıtalı bir çitte alçak, ahşap bir bahçe kapısı; ön kapıya giden çakıllı bir yol, evin yanından aşağı inen daha dar bir yol.', 'Ein niedriges Holztor in einem Lattenzaun, ein Kiesweg zur Haustür und ein schmalerer seitlich am Haus entlang.'),
        },
        details: [
          { id: 'dt-rp-gatepost', label: L('The gatepost', 'Kapı direği', 'Der Torpfosten'), text: L('The white paint is rubbed off the post in one patch at waist height, down to grey wood, the shape of a handlebar grip.', 'Direğin beyaz boyası bel hizasında tek bir yerde gri tahtaya kadar aşınmış; bir gidon tutamağı biçiminde.', 'An einer Stelle in Hüfthöhe ist die weiße Farbe vom Pfosten abgerieben, bis aufs graue Holz, in der Form eines Lenkergriffs.'), x: 0.4, y: 0.5, facts: ['f-rp-gatepost'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-rp-post', art: 'reperbanen/post',
    zones: [
      {
        id: 'z-rp-counter', label: L('The counter', 'Gişe', 'Der Schalter'), shape: { kind: 'rect', x: 0.08, y: 0.1, w: 0.44, h: 0.14 }, hotspotId: 'h-rp-counter',
        closeUp: {
          art: 'reperbanen/counter',
          text: L('A wooden counter behind glass, a scale, a stamp rack, and a brown envelope propped against the glass: POLICE, in neat capitals.', 'Cam arkasında ahşap bir gişe, bir terazi, bir damga askılığı ve cama dayanmış kahverengi bir zarf: düzgün büyük harflerle POLİS.', 'Ein hölzerner Schalter hinter Glas, eine Waage, ein Stempelständer und ein brauner Umschlag, gegen die Scheibe gelehnt: POLIZEI, in sauberen Großbuchstaben.'),
        },
        details: [
          { id: 'dt-rp-datestamp', label: L('The date-stamp', 'Tarih damgası', 'Der Tagesstempel'), text: L('A round brass counter stamp on a hook, its little wheels set to today: the date, and the hour and minute.', 'Bir kancada yuvarlak pirinç bir gişe damgası; küçük çarkları bugüne ayarlı: tarih, saat ve dakika.', 'Ein runder Schalterstempel aus Messing an einem Haken, die kleinen Rädchen auf heute gestellt: Datum, Stunde und Minute.'), x: 0.57, y: 0.24, facts: ['f-rp-stamp-own'] },
        ],
      },
      {
        id: 'z-rp-sorting', label: L('Sorting table', 'Ayırma masası', 'Sortiertisch'), shape: { kind: 'rect', x: 0.08, y: 0.42, w: 0.36, h: 0.22 }, hotspotId: 'h-rp-sorting',
        closeUp: {
          art: 'reperbanen/sorting',
          text: L('A long table under pigeonholes, grey sacks on hooks, a cradle with a handheld scanner charging in it.', 'Gözlerin altında uzun bir masa, kancalarda gri çuvallar, şarjdaki bir el terminalinin durduğu bir yuva.', 'Ein langer Tisch unter den Fächern, graue Säcke an Haken, eine Ladestation, in der ein Handscanner lädt.'),
        },
        details: [
          { id: 'dt-rp-cradle', label: L('The cradle', 'Yuva', 'Die Ladestation'), text: L('A sticker on the cradle: “Every scan is kept by Posten for 90 days. Do not share your login.”', 'Yuvanın üstünde bir etiket: “Her okuma Posten tarafından 90 gün saklanır. Giriş bilgilerinizi paylaşmayın.”', 'Ein Aufkleber auf der Station: „Jeder Scan wird von Posten 90 Tage gespeichert. Geben Sie Ihr Login nicht weiter.“'), x: 0.52, y: 0.52, facts: ['f-rp-scanner-kept'] },
        ],
      },
      {
        id: 'z-rp-staff', label: L('Staff board', 'Personel panosu', 'Dienstplantafel'), shape: { kind: 'rect', x: 0.58, y: 0.1, w: 0.18, h: 0.12 },
        closeUp: {
          art: 'reperbanen/staff',
          text: L('A cork board by the back-room door: a typed rota, a round sheet for the week, a postcard of the fjord.', 'Arka odanın kapısının yanında bir mantar pano: daktiloyla yazılmış bir çizelge, haftanın dağıtım kâğıdı, bir fiyord kartpostalı.', 'Eine Korktafel neben der Tür zum Hinterzimmer: ein getippter Dienstplan, ein Rundenblatt für die Woche, eine Postkarte vom Fjord.'),
        },
        details: [
          { id: 'dt-rp-rota', label: L('The rota', 'Çizelge', 'Der Dienstplan'), text: L('“Postmaster G. Fjell 07:00 — sorting, first collection. Counter K. Lund 08:45.”', '“Müdür G. Fjell 07:00 — ayırma, ilk toplama. Gişe K. Lund 08:45.”', '„Postmeister G. Fjell 07:00 – Sortieren, erste Leerung. Schalter K. Lund 08:45.“'), x: 0.3, y: 0.4, facts: ['f-rp-rota'] },
          { id: 'dt-rp-roundsheet', label: L('The round sheet', 'Dağıtım kâğıdı', 'Das Rundenblatt'), text: L('“THURSDAY: Reperbanen round, G.F. (bike). Out 10:50 · no. 14 approx. 11:15 · back 16:40.”', '“PERŞEMBE: Reperbanen dağıtımı, G.F. (bisiklet). Çıkış 10:50 · 14 no. yakl. 11:15 · dönüş 16:40.”', '„DONNERSTAG: Runde Reperbanen, G.F. (Fahrrad). Ab 10:50 · Nr. 14 ca. 11:15 · zurück 16:40.“'), x: 0.66, y: 0.44, facts: ['f-rp-round-1115'] },
        ],
      },
      {
        id: 'z-rp-photo', label: L('Framed photograph', 'Çerçeveli fotoğraf', 'Gerahmtes Foto'), shape: { kind: 'rect', x: 0.8, y: 0.1, w: 0.12, h: 0.12 },
        closeUp: {
          art: 'reperbanen/photo',
          text: L('A black-and-white class photograph in a cheap frame: thirty children on school steps, a tall teacher with a chessboard under his arm.', 'Ucuz bir çerçevede siyah beyaz bir sınıf fotoğrafı: okul merdivenlerinde otuz çocuk, koltuğunun altında satranç tahtasıyla uzun boylu bir öğretmen.', 'Ein Klassenfoto in Schwarzweiß in einem billigen Rahmen: dreißig Kinder auf einer Schultreppe, ein großer Lehrer mit einem Schachbrett unter dem Arm.'),
        },
        details: [
          { id: 'dt-rp-class', label: L('Underneath', 'Altında', 'Darunter'), text: L('Typed on a strip of tape: “Bakke school, 1977. Mr Tangen’s class. Third from the left, front row: me. — G.F.”', 'Bir bant şeridine daktiloyla yazılmış: “Bakke okulu, 1977. Tangen Bey’in sınıfı. Ön sıra, soldan üçüncü: ben. — G.F.”', 'Auf einen Klebestreifen getippt: „Bakke-Schule, 1977. Klasse von Herrn Tangen. Vordere Reihe, Dritter von links: ich. – G.F.“'), x: 0.5, y: 0.58, facts: ['f-rp-pupil'] },
        ],
      },
      {
        id: 'z-rp-doorsign', label: L('The front door', 'Giriş kapısı', 'Die Eingangstür'), shape: { kind: 'rect', x: 0.4, y: 0.82, w: 0.2, h: 0.1 },
        closeUp: {
          art: 'reperbanen/doorsign',
          text: L('A glass door with a bell on a spring and an opening-hours card in the corner.', 'Yaylı bir zili olan cam bir kapı; köşesinde açılış saatlerini gösteren bir kart.', 'Eine Glastür mit einer Glocke an einer Feder und einem Kärtchen mit den Öffnungszeiten in der Ecke.'),
        },
        details: [
          { id: 'dt-rp-hours', label: L('Opening hours', 'Açılış saatleri', 'Öffnungszeiten'), text: L('“Counter: Monday to Friday 09:00–17:00 · Saturday 10:00–13:00.”', '“Gişe: pazartesiden cumaya 09:00–17:00 · cumartesi 10:00–13:00.”', '„Schalter: Montag bis Freitag 09:00–17:00 · Samstag 10:00–13:00.“'), x: 0.5, y: 0.5, facts: ['f-rp-hours'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-rp-club', art: 'reperbanen/club',
    zones: [
      {
        id: 'z-rp-scores', label: L('Wall of scoresheets', 'Oyun kâğıtları duvarı', 'Wand der Partieformulare'), shape: { kind: 'rect', x: 0.08, y: 0.1, w: 0.4, h: 0.14 },
        closeUp: {
          art: 'reperbanen/scores',
          text: L('Framed scoresheets in two rows. Eight of them in green ink: H. Tangen – J. Wolski, by post, 1985 onwards.', 'İki sıra çerçeveli oyun kâğıdı. Sekizi yeşil mürekkeple: H. Tangen – J. Wolski, mektupla, 1985’ten bu yana.', 'Gerahmte Partieformulare in zwei Reihen. Acht davon in grüner Tinte: H. Tangen – J. Wolski, Fernschach, seit 1985.'),
        },
        details: [
          { id: 'dt-rp-game9', label: L('The card beneath', 'Altındaki kart', 'Die Karte darunter'), text: L('A typed card: “Tangen–Wolski, 8 games, +4 −3 =1. In 41 years H.T. has never used a single day of his thinking time. Game 9 in progress.”', 'Daktiloyla bir kart: “Tangen–Wolski, 8 oyun, +4 −3 =1. H.T. 41 yılda düşünme süresinden tek bir gün bile kullanmadı. 9. oyun sürüyor.”', 'Eine getippte Karte: „Tangen–Wolski, 8 Partien, +4 −3 =1. In 41 Jahren hat H.T. nicht einen einzigen Tag seiner Bedenkzeit gebraucht. Partie 9 läuft.“'), x: 0.5, y: 0.24, facts: ['f-rp-never-late'] },
        ],
      },
      {
        id: 'z-rp-ladder', label: L('The ladder', 'Sıralama', 'Die Rangliste'), shape: { kind: 'rect', x: 0.6, y: 0.1, w: 0.3, h: 0.22 },
        closeUp: {
          art: 'reperbanen/ladder',
          text: L('Name cards on hooks, strongest at the top. The top hook is empty; its card lies face down on the shelf beneath.', 'Kancalarda isim kartları, en güçlü en üstte. En üstteki kanca boş; kartı altındaki rafta yüzüstü duruyor.', 'Namenskarten an Haken, die Stärksten oben. Der oberste Haken ist leer; seine Karte liegt umgedreht auf dem Bord darunter.'),
        },
        details: [
          { id: 'dt-rp-facedown', label: L('The card face down', 'Yüzüstü kart', 'Die umgedrehte Karte'), text: L('“S. TANGEN.” Pinned to the back: “Suspended from September for 8 months’ fees unpaid. — The committee.”', '“S. TANGEN.” Arkasına iğnelenmiş: “Sekiz aylık aidat ödenmediği için eylülden itibaren askıya alındı. — Yönetim.”', '„S. TANGEN.“ Hinten angeheftet: „Ab September gesperrt, 8 Monatsbeiträge offen. – Der Vorstand.“'), x: 0.5, y: 0.39, facts: ['f-rp-suspended'] },
        ],
      },
      {
        id: 'z-rp-blitz', label: L('Thursday’s blitz', 'Perşembe yıldırımı', 'Blitzabend am Donnerstag'), shape: { kind: 'rect', x: 0.7, y: 0.6, w: 0.2, h: 0.2 },
        closeUp: {
          art: 'reperbanen/blitz',
          text: L('By the kettle, a clipboard: Thursday’s blitz evening, players and scores in biro.', 'Çaydanlığın yanında bir pano: perşembe akşamki yıldırım turnuvası, oyuncular ve skorlar tükenmez kalemle.', 'Neben dem Wasserkocher ein Klemmbrett: der Blitzabend vom Donnerstag, Spieler und Ergebnisse in Kuli.'),
        },
        details: [
          { id: 'dt-rp-sheet', label: L('The sheet', 'Kâğıt', 'Die Liste'), text: L('Fourteen names, 19:00 to 22:50. No Tangen among them.', 'On dört isim, 19:00’dan 22:50’ye. Aralarında Tangen yok.', 'Vierzehn Namen, 19:00 bis 22:50. Kein Tangen darunter.'), x: 0.5, y: 0.5, facts: ['f-rp-blitz-thu'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-rp-back', art: 'reperbanen/back',
    zones: [
      {
        id: 'z-rp-tray', label: L('The tray', 'Tepsi', 'Die Ablage'), shape: { kind: 'rect', x: 0.56, y: 0.1, w: 0.3, h: 0.14 }, hotspotId: 'h-rp-tray',
        closeUp: {
          art: 'reperbanen/tray',
          text: L('A wire tray labelled RETURN TO SENDER, a dozen envelopes in it, each squared to the others.', 'Üstünde GÖNDERİCİYE İADE yazan tel bir tepsi; içinde birbirine göre hizalanmış bir düzine zarf.', 'Ein Drahtkorb mit der Aufschrift ZURÜCK AN DEN ABSENDER, darin ein Dutzend Umschläge, jeder genau auf den anderen ausgerichtet.'),
        },
        details: [
          { id: 'dt-rp-longwhite', label: L('The long white one', 'Uzun beyaz zarf', 'Der lange weiße'), text: L('Typed: Posten Norge AS, Group Security, Oslo. A stamp in the corner and no postmark over it. Sealed.', 'Daktiloyla: Posten Norge AS, Güvenlik Birimi, Oslo. Köşede bir pul, üstünde damga yok. Kapalı.', 'Getippt: Posten Norge AS, Group Security, Oslo. Eine Marke in der Ecke, kein Stempel darüber. Verschlossen.'), x: 0.5, y: 0.29, facts: ['f-rp-letter-tray'] },
        ],
      },
      {
        id: 'z-rp-pmdesk', label: L('The postmaster’s desk', 'Müdürün masası', 'Der Schreibtisch des Postmeisters'), shape: { kind: 'rect', x: 0.08, y: 0.1, w: 0.36, h: 0.2 },
        closeUp: {
          art: 'reperbanen/pmdesk',
          text: L('A plain desk, a lamp, a photograph of a woman at a window over a fjord, and one shallow drawer.', 'Sade bir masa, bir lamba, fiyorda bakan bir pencerenin önünde bir kadının fotoğrafı ve tek bir sığ çekmece.', 'Ein schlichter Schreibtisch, eine Lampe, das Foto einer Frau an einem Fenster über einem Fjord und eine flache Schublade.'),
        },
        details: [
          { id: 'dt-rp-pen', label: L('The drawer', 'Çekmece', 'Die Schublade'), text: L('Rubber bands, a magnifier, and a fat green fountain pen with H.T. scratched into the cap.', 'Lastik bantlar, bir büyüteç ve kapağına H.T. kazınmış kalın, yeşil bir dolmakalem.', 'Gummibänder, eine Lupe und ein dicker grüner Füller, in dessen Kappe H.T. geritzt ist.'), x: 0.5, y: 0.3, facts: ['f-rp-green-pen'] },
        ],
      },
      {
        id: 'z-rp-shelf', label: L('The shelf', 'Raf', 'Das Regal'), shape: { kind: 'rect', x: 0.56, y: 0.5, w: 0.3, h: 0.14 },
        closeUp: {
          art: 'reperbanen/shelf',
          text: L('A shelf of tea tins, a small electric kettle, and a shoebox with a rubber band round it.', 'Çay tenekeleriyle dolu bir raf, küçük bir elektrikli su ısıtıcısı ve etrafına lastik geçirilmiş bir ayakkabı kutusu.', 'Ein Regal mit Teedosen, ein kleiner elektrischer Wasserkocher und ein Schuhkarton mit einem Gummiband darum.'),
        },
        details: [
          { id: 'dt-rp-shoebox', label: L('The shoebox', 'Ayakkabı kutusu', 'Der Schuhkarton'), text: L('A school notebook. Six years of lines in small neat figures: a date, two initials, a sum. “3.3 · M.S. · 500.” At the back, a total, crossed out and written again larger.', 'Bir okul defteri. Altı yıllık satırlar, küçük, düzgün rakamlarla: bir tarih, iki baş harf, bir tutar. “3.3 · M.S. · 500.” En arkada bir toplam; üstü çizilmiş, daha büyük yeniden yazılmış.', 'Ein Schulheft. Sechs Jahre Zeilen in kleinen, sauberen Ziffern: ein Datum, zwei Initialen, ein Betrag. „3.3 · M.S. · 500.“ Hinten eine Summe, durchgestrichen und größer neu geschrieben.'), x: 0.7, y: 0.5, facts: ['f-rp-envelopes'] },
          { id: 'dt-rp-kettle', label: L('The kettle', 'Su ısıtıcısı', 'Der Wasserkocher'), text: L('A short length of red rubber tube is pushed over the spout, bent into a hook.', 'Ağzına kısa bir parça kırmızı lastik hortum geçirilmiş, kanca gibi bükülmüş.', 'Über die Tülle ist ein kurzes Stück roter Gummischlauch geschoben, zu einem Haken gebogen.'), x: 0.37, y: 0.49, facts: ['f-rp-kettle'] },
        ],
      },
    ],
  },
];
