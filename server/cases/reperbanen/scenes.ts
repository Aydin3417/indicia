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
        id: 'z-rp-stove', label: L('The stove', 'Soba'), shape: { kind: 'rect', x: 0.08, y: 0.1, w: 0.22, h: 0.22 }, hotspotId: 'h-rp-stove',
        closeUp: {
          art: 'reperbanen/stove',
          text: L(
            'A squat black stove with a glass door, cold to the touch. Round its front, a knee-high brass rail on iron feet. Before it a red rug, and the chalk outline the officers left on the boards beside it.',
            'Cam kapaklı, bodur, siyah bir soba; dokununca buz gibi. Önünde demir ayaklar üstünde diz boyu pirinç bir korkuluk. Onun önünde kırmızı bir halı ve yanındaki tahtalarda polislerin bıraktığı tebeşir izi.',
          ),
        },
        details: [
          { id: 'dt-rp-rug', label: L('The rug', 'Halı'), text: L('The rug lies square to the hearth. Its fringe is combed straight, every tassel; no corner turned up, no ruck in it.', 'Halı ocağın önünde, tam hizasında, dümdüz duruyor. Saçakları tek tek taranmış gibi düzgün; ne bir köşesi kalkmış ne bir yeri buruşmuş.'), x: 0.3, y: 0.78, facts: ['f-rp-rug-flat'] },
          { id: 'dt-rp-knife', label: L('By the rail', 'Korkuluğun dibinde'), text: L('Half under the rail, a paper knife with a bone handle, the blade worn thin from long use.', 'Korkuluğun yarı altında, kemik saplı bir kâğıt bıçağı; ağzı uzun kullanmaktan incelmiş.'), x: 0.62, y: 0.7, facts: ['f-rp-knife-floor'] },
          { id: 'dt-rp-ash', label: L('Behind the glass', 'Camın arkası'), text: L('A single bed of white ash, burnt right through. Beside the stove, the log basket is full to the brim.', 'Tek kat beyaz kül, sonuna kadar yanmış. Sobanın yanında odun sepeti ağzına kadar dolu.'), x: 0.5, y: 0.34, facts: ['f-rp-one-fire'] },
        ],
      },
      {
        id: 'z-rp-board', label: L('Chess table', 'Satranç masası'), shape: { kind: 'rect', x: 0.6, y: 0.26, w: 0.2, h: 0.16 }, hotspotId: 'h-rp-board',
        closeUp: {
          art: 'reperbanen/board',
          text: L(
            'A small table under the window, a green-shaded lamp still burning, a board of worn boxwood pieces in the middle of a game, a wooden chess box, and a school exercise book open beside it.',
            'Pencerenin önünde küçük bir masa, hâlâ yanan yeşil abajurlu bir lamba, oyunun ortasında aşınmış şimşir taşlarla bir tahta, tahta bir satranç kutusu ve yanında açık bir okul defteri.',
          ),
        },
        details: [
          { id: 'dt-rp-pad', label: L('The exercise book', 'Okul defteri'), text: L('Green ink, the top line underlined twice. “If 30… Qd6: 31. Re1! — If 30… Nf4: 31. g3. NOT Re1??” On the inside cover, in a child’s capitals: “Q queen · R rook · N knight · B bishop”.', 'Yeşil mürekkep; üst satırın altı iki kez çizilmiş. “30… Vd6 gelirse: 31. Ke1! — 30… Af4 gelirse: 31. g3. Ke1 DEĞİL??” İç kapakta, bir çocuğun büyük harfleriyle: “V vezir · K kale · A at · F fil”.'), x: 0.78, y: 0.6, facts: ['f-rp-pad-plan'] },
        ],
      },
      {
        id: 'z-rp-chair', label: L('Armchair', 'Koltuk'), shape: { kind: 'rect', x: 0.62, y: 0.1, w: 0.16, h: 0.12 },
        closeUp: {
          art: 'reperbanen/chair',
          text: L(
            'A high-backed armchair between the window and the board, its back to the window so the light falls over his shoulder, a cushion flattened into the shape of one man.',
            'Pencereyle tahtanın arasında yüksek arkalıklı bir koltuk; ışık omzunun üstünden düşsün diye sırtı pencereye dönük, minderi tek bir adamın biçimini almış.',
          ),
        },
        details: [
          { id: 'dt-rp-cardigan', label: L('Over the back', 'Arkalığın üstünde'), text: L('A brown wool cardigan, hung by its shoulders over the top of the chair, as if somebody had just stood up out of it.', 'Kahverengi yün bir hırka, omuzlarından koltuğun tepesine asılmış; sanki biri az önce içinden kalkmış.'), x: 0.5, y: 0.24, facts: ['f-rp-cardigan'] },
        ],
      },
      {
        id: 'z-rp-desk', label: L('The desk', 'Yazı masası'), shape: { kind: 'rect', x: 0.08, y: 0.62, w: 0.34, h: 0.18 }, hotspotId: 'h-rp-desk',
        closeUp: {
          art: 'reperbanen/desk',
          text: L(
            'A rolltop desk, the top rolled up: a black game book, a pen tray, a bottle of green ink, a cardboard box of postcards, an old Olivetti, and a locked drawer underneath.',
            'Jaluzi kapağı açık bir yazı masası: siyah bir oyun defteri, bir kalem tablası, bir şişe yeşil mürekkep, karton bir kutu dolusu kartpostal, eski bir Olivetti ve altında kilitli bir çekmece.',
          ),
        },
        details: [
          { id: 'dt-rp-pentray', label: L('The pen tray', 'Kalem tablası'), text: L('A wooden tray worn into the shape of one fat pen. It is empty. The green ink bottle beside it is half full, its cap on.', 'Tek bir kalın kalemin biçimini almış ahşap bir tabla. Boş. Yanındaki yeşil mürekkep şişesi yarı dolu, kapağı kapalı.'), x: 0.24, y: 0.38, facts: ['f-rp-pen-missing'] },
          { id: 'dt-rp-cardbox', label: L('The box of postcards', 'Kartpostal kutusu'), text: L('Plain cards, each already addressed in green to J. Wolski, ul. Mariacka 12, Gdańsk, each already stamped. A gap at the front where one has been taken.', 'Sade kartlar; hepsine önceden yeşille J. Wolski, ul. Mariacka 12, Gdańsk yazılmış, hepsinin pulu yapıştırılmış. Önde, birinin alındığı yerde bir boşluk.'), x: 0.56, y: 0.42, facts: ['f-rp-cards-ready'] },
          { id: 'dt-rp-typewriter', label: L('The typewriter', 'Daktilo'), text: L('In the roller, a used sheet of carbon paper, blue and wrinkled, the ghost of a page of typing on it, too faint to read.', 'Silindirde mavi, buruşuk, kullanılmış bir karbon kâğıdı; üstünde okunamayacak kadar soluk, bir sayfalık yazının hayaleti.'), x: 0.82, y: 0.3, facts: ['f-rp-typed'] },
        ],
      },
      {
        // opens once somebody tells you where Halvor kept the key
        id: 'z-rp-drawer', label: L('The locked drawer', 'Kilitli çekmece'), shape: { kind: 'rect', x: 0.44, y: 0.66, w: 0.12, h: 0.1 }, requires: { facts: ['f-rp-king-key'] },
        closeUp: {
          art: 'reperbanen/drawer',
          text: L(
            'The little key from under the black king turns at once. Inside: a folder of carbons, a bundle of letters from Gdańsk tied with string, and on top a birthday card.',
            'Siyah şahın altından çıkan küçük anahtar hemen dönüyor. İçinde: bir dosya karbon kopya, iple bağlanmış bir deste Gdańsk mektubu ve en üstte bir doğum günü kartı.',
          ),
        },
        evidence: ['ev-rp-carbon'],
        details: [
          { id: 'dt-rp-miacard', label: L('The birthday card', 'Doğum günü kartı'), text: L('“For Mia, 8 today.” Inside, nothing but Halvor’s writing. Paper-clipped to it, in another hand: “Empty again, Halvor. — B.”', '“Mia’ya, bugün 8 yaşında.” İçinde Halvor’un yazısından başka bir şey yok. Ataşla tutturulmuş, başka bir el yazısıyla: “Yine boş geldi, Halvor. — B.”'), x: 0.5, y: 0.3, facts: ['f-rp-mia-card'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-rp-hall', art: 'reperbanen/hall',
    zones: [
      {
        id: 'z-rp-mat', label: L('The doormat', 'Paspas'), shape: { kind: 'rect', x: 0.1, y: 0.76, w: 0.18, h: 0.1 },
        closeUp: {
          art: 'reperbanen/mat',
          text: L(
            'A coir mat under the letter flap. On it Friday’s local paper, still folded, and a pale blue envelope with two Polish stamps.',
            'Mektup aralığının altında hindistancevizi lifinden bir paspas. Üstünde hâlâ katlı duran cuma günkü yerel gazete ve iki Polonya pulu yapıştırılmış açık mavi bir zarf.',
          ),
        },
        details: [
          { id: 'dt-rp-envelope', label: L('The blue envelope', 'Mavi zarf'), text: L('Addressed in an old man’s careful hand to H. Tangen, Reperbanen 14. Postmarked Gdańsk, Monday. The flap is stuck down all the way along. Nobody has opened it.', 'Yaşlı bir adamın özenli el yazısıyla H. Tangen, Reperbanen 14’e yazılmış. Gdańsk damgalı, pazartesi. Kapağı baştan sona yapışık. Kimse açmamış.'), x: 0.6, y: 0.5, facts: ['f-rp-unopened'] },
          { id: 'dt-rp-slit', label: L('Open it', 'Aç'), text: L('With the first officer watching, you slit it along the top. One sheet, folded twice, a single line of chess and a few words.', 'İlk gelen polisin gözü önünde üst kenarından kesiyorsun. İki kez katlanmış tek bir yaprak; tek satır satranç ve birkaç kelime.'), x: 0.8, y: 0.24, evidence: ['ev-rp-jletter'] },
        ],
      },
      {
        id: 'z-rp-phone', label: L('Telephone', 'Telefon'), shape: { kind: 'rect', x: 0.26, y: 0.36, w: 0.14, h: 0.12 }, hotspotId: 'h-rp-phone',
        closeUp: {
          art: 'reperbanen/phone',
          text: L(
            'A beige cordless phone on its base, a small grey screen, a list of numbers taped to the table in green capitals: INGRID, JERZY, HOME CARE, TAXI.',
            'Yuvasında bej bir telsiz telefon, küçük gri bir ekran; masaya yeşil büyük harflerle yazılıp bantlanmış bir numara listesi: INGRID, JERZY, EVDE BAKIM, TAKSİ.',
          ),
        },
        details: [
          { id: 'dt-rp-screen', label: L('The screen', 'Ekran'), text: L('“1 MISSED CALL · THU 20:02 · INGRID MOB”', '“1 CEVAPSIZ ARAMA · PER 20:02 · INGRID CEP”'), x: 0.5, y: 0.4, facts: ['f-rp-missed-2002'] },
          { id: 'dt-rp-redial', label: L('Redial', 'Son arananlar'), text: L('Pressed once, the screen shows the last number dialled: “HOME CARE”.', 'Bir kez basınca ekranda en son aranan numara çıkıyor: “EVDE BAKIM”.'), x: 0.74, y: 0.66, facts: ['f-rp-last-dialled'] },
        ],
      },
      {
        id: 'z-rp-table', label: L('Kitchen table', 'Mutfak masası'), shape: { kind: 'rect', x: 0.54, y: 0.36, w: 0.22, h: 0.16 },
        closeUp: {
          art: 'reperbanen/table',
          text: L(
            'An oilcloth table by the window: a washed porridge pot upside down on the drainer, a cup, Thursday’s paper folded to the back page, and on the fridge door a laminated sheet.',
            'Pencere kenarında muşamba örtülü bir masa: süzgeçlikte ters çevrilmiş, yıkanmış bir yulaf tenceresi, bir fincan, son sayfası açık katlanmış perşembe gazetesi ve buzdolabının kapısında lamine bir kâğıt.',
          ),
        },
        details: [
          { id: 'dt-rp-crossword', label: L('Thursday’s paper', 'Perşembe gazetesi'), text: L('The crossword, two-thirds filled in green capitals. Seven across left blank, with a small question mark in the margin.', 'Bulmacanın üçte ikisi yeşil büyük harflerle dolu. Soldan sağa yedi boş bırakılmış; kenarında küçük bir soru işareti.'), x: 0.3, y: 0.5, facts: ['f-rp-crossword'] },
          { id: 'dt-rp-careplan', label: L('The laminated sheet', 'Lamine kâğıt'), text: L('“HOME CARE PLAN · H. Tangen · Mon–Fri 09:00–09:45 · D. Kaya · Meals service 12:30, left on the back step if no answer.”', '“EVDE BAKIM PLANI · H. Tangen · Pzt–Cum 09:00–09:45 · D. Kaya · Yemek servisi 12:30, cevap yoksa arka basamağa bırakılır.”'), x: 0.8, y: 0.3, facts: ['f-rp-careplan'] },
        ],
      },
      {
        id: 'z-rp-caddy', label: L('Tea caddy', 'Çay kutusu'), shape: { kind: 'rect', x: 0.8, y: 0.12, w: 0.12, h: 0.1 }, hotspotId: 'h-rp-caddy',
        closeUp: {
          art: 'reperbanen/caddy',
          text: L('A dented tin on the shelf above the cooker, a three-masted ship on the lid, the paint worn off at the edge where a thumb lifts it.', 'Ocağın üstündeki rafta ezik bir teneke; kapağında üç direkli bir gemi; kapağı kaldıran başparmağın değdiği kenarda boya aşınmış.'),
        },
        details: [
          { id: 'dt-rp-tin', label: L('Inside', 'İçinde'), text: L('One thousand-krone note, and a slip in green ink: “Kitty 3 000 — 8.11.”', 'Bir tane bin kronluk banknot ve yeşil mürekkeple bir kâğıt: “Kasa 3 000 — 8.11.”'), x: 0.5, y: 0.5, facts: ['f-rp-caddy-short'] },
        ],
      },
      {
        id: 'z-rp-backdoor', label: L('Back door', 'Arka kapı'), shape: { kind: 'rect', x: 0.8, y: 0.66, w: 0.14, h: 0.2 },
        closeUp: {
          art: 'reperbanen/backdoor',
          text: L('A half-glazed door to the garden path, a Yale lock on the latch. On the step outside, a brown paper bag.', 'Bahçe yoluna açılan, yarısı camlı bir kapı; Yale kilidi mandalda. Dışarıda basamakta kahverengi bir kâğıt torba.'),
        },
        details: [
          { id: 'dt-rp-lunch', label: L('The bag on the step', 'Basamaktaki torba'), text: L('Knotted at the top. A printed label: “H. TANGEN · THU 12.11 · fish soup.” Inside, the box is cold and full.', 'Ağzı düğümlü. Basılı bir etiket: “H. TANGEN · PER 12.11 · balık çorbası.” İçindeki kap soğuk ve dolu.'), x: 0.5, y: 0.82, facts: ['f-rp-lunch-step'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-rp-street', art: 'reperbanen/lane',
    zones: [
      {
        id: 'z-rp-box', label: L('The post box', 'Posta kutusu'), shape: { kind: 'rect', x: 0.6, y: 0.74, w: 0.1, h: 0.1 }, hotspotId: 'h-rp-box',
        closeUp: {
          art: 'reperbanen/box',
          text: L('A red post box on an iron post at the corner, the post horn embossed on its front, a small enamel plate under the slot.', 'Köşede demir bir direğin üstünde kırmızı bir posta kutusu; önünde kabartma posta borusu, ağzının altında küçük emaye bir levha.'),
        },
        details: [
          { id: 'dt-rp-plate', label: L('The plate', 'Levha'), text: L('“R-14 · Collections Monday to Friday 07:30 and 16:00 · Saturday 10:00.”', '“R-14 · Toplama pazartesiden cumaya 07:30 ve 16:00 · cumartesi 10:00.”'), x: 0.5, y: 0.6, facts: ['f-rp-box-times'] },
          { id: 'dt-rp-lock', label: L('The lock', 'Kilit'), text: L('A brass lock at the back, stamped POSTEN. Only the post office has its key.', 'Arkada üstüne POSTEN basılmış pirinç bir kilit. Anahtarı yalnızca postanede.'), x: 0.8, y: 0.3, facts: ['f-rp-box-key'] },
        ],
      },
      {
        id: 'z-rp-busstop', label: L('Bus stop', 'Otobüs durağı'), shape: { kind: 'rect', x: 0.74, y: 0.74, w: 0.18, h: 0.12 },
        closeUp: {
          art: 'reperbanen/busstop',
          text: L('A glass shelter below the post box, a bench, a timetable in a frame gone green at the corners.', 'Posta kutusunun hemen altında camlı bir durak, bir bank, köşeleri yeşillenmiş bir çerçevede saat tablosu.'),
        },
        details: [
          { id: 'dt-rp-timetable', label: L('Timetable', 'Saat tablosu'), text: L('Line 3, Reperbanen → Torget, weekdays: …10:18, 10:48, 11:18, 11:48…', '3 numaralı hat, Reperbanen → Torget, hafta içi: …10:18, 10:48, 11:18, 11:48…'), x: 0.5, y: 0.4, facts: ['f-rp-bus-sched'] },
        ],
      },
      {
        id: 'z-rp-window9', label: L('Number 9’s window', '9 numaranın penceresi'), shape: { kind: 'rect', x: 0.6, y: 0.2, w: 0.24, h: 0.2 },
        closeUp: {
          art: 'reperbanen/window9',
          text: L('Bodil Sand lets you sit in her chair at the front window. Across the lane, number 14’s study window, the green lamp still on.', 'Bodil Sand ön penceresindeki koltuğuna oturmana izin veriyor. Sokağın karşısında 14 numaranın çalışma odası penceresi; yeşil lamba hâlâ yanıyor.'),
        },
        details: [
          { id: 'dt-rp-view', label: L('What you can see', 'Görünen'), text: L('From here: the lamp, the edge of the board, and the high back of the armchair with something brown over it. Not the floor. Not a face.', 'Buradan: lamba, tahtanın kenarı ve üstünde kahverengi bir şey asılı yüksek koltuk arkalığı. Zemin görünmüyor, bir yüz de.'), x: 0.5, y: 0.5, facts: ['f-rp-view'] },
        ],
      },
      {
        id: 'z-rp-gate14', label: L('Number 14’s gate', '14 numaranın kapısı'), shape: { kind: 'rect', x: 0.26, y: 0.42, w: 0.08, h: 0.08 },
        closeUp: {
          art: 'reperbanen/gate14',
          text: L('A low wooden gate in a picket fence, a gravel path to the front door and a narrower one down the side of the house.', 'Çıtalı bir çitte alçak, ahşap bir bahçe kapısı; ön kapıya giden çakıllı bir yol, evin yanından aşağı inen daha dar bir yol.'),
        },
        details: [
          { id: 'dt-rp-gatepost', label: L('The gatepost', 'Kapı direği'), text: L('The white paint is rubbed off the post in one patch at waist height, down to grey wood, the shape of a handlebar grip.', 'Direğin beyaz boyası bel hizasında tek bir yerde gri tahtaya kadar aşınmış; bir gidon tutamağı biçiminde.'), x: 0.4, y: 0.5, facts: ['f-rp-gatepost'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-rp-post', art: 'reperbanen/post',
    zones: [
      {
        id: 'z-rp-counter', label: L('The counter', 'Gişe'), shape: { kind: 'rect', x: 0.08, y: 0.1, w: 0.44, h: 0.14 }, hotspotId: 'h-rp-counter',
        closeUp: {
          art: 'reperbanen/counter',
          text: L('A wooden counter behind glass, a scale, a stamp rack, and a brown envelope propped against the glass: POLICE, in neat capitals.', 'Cam arkasında ahşap bir gişe, bir terazi, bir damga askılığı ve cama dayanmış kahverengi bir zarf: düzgün büyük harflerle POLİS.'),
        },
        details: [
          { id: 'dt-rp-datestamp', label: L('The date-stamp', 'Tarih damgası'), text: L('A round brass counter stamp on a hook, its little wheels set to today: the date, and the hour and minute.', 'Bir kancada yuvarlak pirinç bir gişe damgası; küçük çarkları bugüne ayarlı: tarih, saat ve dakika.'), x: 0.8, y: 0.4, facts: ['f-rp-stamp-own'] },
        ],
      },
      {
        id: 'z-rp-sorting', label: L('Sorting table', 'Ayırma masası'), shape: { kind: 'rect', x: 0.08, y: 0.42, w: 0.36, h: 0.22 }, hotspotId: 'h-rp-sorting',
        closeUp: {
          art: 'reperbanen/sorting',
          text: L('A long table under pigeonholes, grey sacks on hooks, a cradle with a handheld scanner charging in it.', 'Gözlerin altında uzun bir masa, kancalarda gri çuvallar, şarjdaki bir el terminalinin durduğu bir yuva.'),
        },
        details: [
          { id: 'dt-rp-cradle', label: L('The cradle', 'Yuva'), text: L('A sticker on the cradle: “Every scan is kept by Posten for 90 days. Do not share your login.”', 'Yuvanın üstünde bir etiket: “Her okuma Posten tarafından 90 gün saklanır. Giriş bilgilerinizi paylaşmayın.”'), x: 0.7, y: 0.6, facts: ['f-rp-scanner-kept'] },
        ],
      },
      {
        id: 'z-rp-staff', label: L('Staff board', 'Personel panosu'), shape: { kind: 'rect', x: 0.58, y: 0.1, w: 0.18, h: 0.12 },
        closeUp: {
          art: 'reperbanen/staff',
          text: L('A cork board by the back-room door: a typed rota, a round sheet for the week, a postcard of the fjord.', 'Arka odanın kapısının yanında bir mantar pano: daktiloyla yazılmış bir çizelge, haftanın dağıtım kâğıdı, bir fiyord kartpostalı.'),
        },
        details: [
          { id: 'dt-rp-rota', label: L('The rota', 'Çizelge'), text: L('“Postmaster G. Fjell 07:00 — sorting, first collection. Counter K. Lund 08:45.”', '“Müdür G. Fjell 07:00 — ayırma, ilk toplama. Gişe K. Lund 08:45.”'), x: 0.3, y: 0.4, facts: ['f-rp-rota'] },
          { id: 'dt-rp-roundsheet', label: L('The round sheet', 'Dağıtım kâğıdı'), text: L('“THURSDAY: Reperbanen round, G.F. (bike). Out 10:50 · no. 14 approx. 11:15 · back 16:40.”', '“PERŞEMBE: Reperbanen dağıtımı, G.F. (bisiklet). Çıkış 10:50 · 14 no. yakl. 11:15 · dönüş 16:40.”'), x: 0.7, y: 0.6, facts: ['f-rp-round-1115'] },
        ],
      },
      {
        id: 'z-rp-photo', label: L('Framed photograph', 'Çerçeveli fotoğraf'), shape: { kind: 'rect', x: 0.8, y: 0.1, w: 0.12, h: 0.12 },
        closeUp: {
          art: 'reperbanen/photo',
          text: L('A black-and-white class photograph in a cheap frame: thirty children on school steps, a tall teacher with a chessboard under his arm.', 'Ucuz bir çerçevede siyah beyaz bir sınıf fotoğrafı: okul merdivenlerinde otuz çocuk, koltuğunun altında satranç tahtasıyla uzun boylu bir öğretmen.'),
        },
        details: [
          { id: 'dt-rp-class', label: L('Underneath', 'Altında'), text: L('Typed on a strip of tape: “Bakke school, 1977. Mr Tangen’s class. Third from the left, front row: me. — G.F.”', 'Bir bant şeridine daktiloyla yazılmış: “Bakke okulu, 1977. Tangen Bey’in sınıfı. Ön sıra, soldan üçüncü: ben. — G.F.”'), x: 0.5, y: 0.82, facts: ['f-rp-pupil'] },
        ],
      },
      {
        id: 'z-rp-doorsign', label: L('The front door', 'Giriş kapısı'), shape: { kind: 'rect', x: 0.4, y: 0.82, w: 0.2, h: 0.1 },
        closeUp: {
          art: 'reperbanen/doorsign',
          text: L('A glass door with a bell on a spring and an opening-hours card in the corner.', 'Yaylı bir zili olan cam bir kapı; köşesinde açılış saatlerini gösteren bir kart.'),
        },
        details: [
          { id: 'dt-rp-hours', label: L('Opening hours', 'Açılış saatleri'), text: L('“Counter: Monday to Friday 09:00–17:00 · Saturday 10:00–13:00.”', '“Gişe: pazartesiden cumaya 09:00–17:00 · cumartesi 10:00–13:00.”'), x: 0.5, y: 0.5, facts: ['f-rp-hours'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-rp-club', art: 'reperbanen/club',
    zones: [
      {
        id: 'z-rp-scores', label: L('Wall of scoresheets', 'Oyun kâğıtları duvarı'), shape: { kind: 'rect', x: 0.08, y: 0.1, w: 0.4, h: 0.14 },
        closeUp: {
          art: 'reperbanen/scores',
          text: L('Framed scoresheets in two rows. Eight of them in green ink: H. Tangen – J. Wolski, by post, 1985 onwards.', 'İki sıra çerçeveli oyun kâğıdı. Sekizi yeşil mürekkeple: H. Tangen – J. Wolski, mektupla, 1985’ten bu yana.'),
        },
        details: [
          { id: 'dt-rp-game9', label: L('The card beneath', 'Altındaki kart'), text: L('A typed card: “Tangen–Wolski, 8 games, +4 −3 =1. In 41 years H.T. has never used a single day of his thinking time. Game 9 in progress.”', 'Daktiloyla bir kart: “Tangen–Wolski, 8 oyun, +4 −3 =1. H.T. 41 yılda düşünme süresinden tek bir gün bile kullanmadı. 9. oyun sürüyor.”'), x: 0.5, y: 0.8, facts: ['f-rp-never-late'] },
        ],
      },
      {
        id: 'z-rp-ladder', label: L('The ladder', 'Sıralama'), shape: { kind: 'rect', x: 0.6, y: 0.1, w: 0.3, h: 0.22 },
        closeUp: {
          art: 'reperbanen/ladder',
          text: L('Name cards on hooks, strongest at the top. The top hook is empty; its card lies face down on the shelf beneath.', 'Kancalarda isim kartları, en güçlü en üstte. En üstteki kanca boş; kartı altındaki rafta yüzüstü duruyor.'),
        },
        details: [
          { id: 'dt-rp-facedown', label: L('The card face down', 'Yüzüstü kart'), text: L('“S. TANGEN.” Pinned to the back: “Suspended from September for 8 months’ fees unpaid. — The committee.”', '“S. TANGEN.” Arkasına iğnelenmiş: “Sekiz aylık aidat ödenmediği için eylülden itibaren askıya alındı. — Yönetim.”'), x: 0.5, y: 0.7, facts: ['f-rp-suspended'] },
        ],
      },
      {
        id: 'z-rp-blitz', label: L('Thursday’s blitz', 'Perşembe yıldırımı'), shape: { kind: 'rect', x: 0.7, y: 0.6, w: 0.2, h: 0.2 },
        closeUp: {
          art: 'reperbanen/blitz',
          text: L('By the kettle, a clipboard: Thursday’s blitz evening, players and scores in biro.', 'Çaydanlığın yanında bir pano: perşembe akşamki yıldırım turnuvası, oyuncular ve skorlar tükenmez kalemle.'),
        },
        details: [
          { id: 'dt-rp-sheet', label: L('The sheet', 'Kâğıt'), text: L('Fourteen names, 19:00 to 22:50. No Tangen among them.', 'On dört isim, 19:00’dan 22:50’ye. Aralarında Tangen yok.'), x: 0.5, y: 0.5, facts: ['f-rp-blitz-thu'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-rp-back', art: 'reperbanen/back',
    zones: [
      {
        id: 'z-rp-tray', label: L('The tray', 'Tepsi'), shape: { kind: 'rect', x: 0.56, y: 0.1, w: 0.3, h: 0.14 }, hotspotId: 'h-rp-tray',
        closeUp: {
          art: 'reperbanen/tray',
          text: L('A wire tray labelled RETURN TO SENDER, a dozen envelopes in it, each squared to the others.', 'Üstünde GÖNDERİCİYE İADE yazan tel bir tepsi; içinde birbirine göre hizalanmış bir düzine zarf.'),
        },
        details: [
          { id: 'dt-rp-longwhite', label: L('The long white one', 'Uzun beyaz zarf'), text: L('Typed: Posten Norge AS, Group Security, Oslo. A stamp in the corner and no postmark over it. Sealed.', 'Daktiloyla: Posten Norge AS, Güvenlik Birimi, Oslo. Köşede bir pul, üstünde damga yok. Kapalı.'), x: 0.5, y: 0.5, facts: ['f-rp-letter-tray'] },
        ],
      },
      {
        id: 'z-rp-pmdesk', label: L('The postmaster’s desk', 'Müdürün masası'), shape: { kind: 'rect', x: 0.08, y: 0.1, w: 0.36, h: 0.2 },
        closeUp: {
          art: 'reperbanen/pmdesk',
          text: L('A plain desk, a lamp, a photograph of a woman at a window over a fjord, and one shallow drawer.', 'Sade bir masa, bir lamba, fiyorda bakan bir pencerenin önünde bir kadının fotoğrafı ve tek bir sığ çekmece.'),
        },
        details: [
          { id: 'dt-rp-pen', label: L('The drawer', 'Çekmece'), text: L('Rubber bands, a magnifier, and a fat green fountain pen with H.T. scratched into the cap.', 'Lastik bantlar, bir büyüteç ve kapağına H.T. kazınmış kalın, yeşil bir dolmakalem.'), x: 0.5, y: 0.7, facts: ['f-rp-green-pen'] },
        ],
      },
      {
        id: 'z-rp-shelf', label: L('The shelf', 'Raf'), shape: { kind: 'rect', x: 0.56, y: 0.5, w: 0.3, h: 0.14 },
        closeUp: {
          art: 'reperbanen/shelf',
          text: L('A shelf of tea tins, a small electric kettle, and a shoebox with a rubber band round it.', 'Çay tenekeleriyle dolu bir raf, küçük bir elektrikli su ısıtıcısı ve etrafına lastik geçirilmiş bir ayakkabı kutusu.'),
        },
        details: [
          { id: 'dt-rp-shoebox', label: L('The shoebox', 'Ayakkabı kutusu'), text: L('A school notebook. Six years of lines in small neat figures: a date, two initials, a sum. “3.3 · M.S. · 500.” At the back, a total, crossed out and written again larger.', 'Bir okul defteri. Altı yıllık satırlar, küçük, düzgün rakamlarla: bir tarih, iki baş harf, bir tutar. “3.3 · M.S. · 500.” En arkada bir toplam; üstü çizilmiş, daha büyük yeniden yazılmış.'), x: 0.7, y: 0.5, facts: ['f-rp-envelopes'] },
          { id: 'dt-rp-kettle', label: L('The kettle', 'Su ısıtıcısı'), text: L('A short length of red rubber tube is pushed over the spout, bent into a hook.', 'Ağzına kısa bir parça kırmızı lastik hortum geçirilmiş, kanca gibi bükülmüş.'), x: 0.24, y: 0.5, facts: ['f-rp-kettle'] },
        ],
      },
    ],
  },
];
