// SERVER-ONLY. Nothing Was Stolen — v2 scenes: zones on the 0..1 canvas (they match the plans in places.ts),
// close-up cards and their details. One hidden trace, found with the powder: the palm on the outside of the store door.
// Art keys: scenes "meteorite/<room>", close-ups by zone id (docs/art/meteorite.md).
// Close-up and detail texts describe; they never conclude (gameplay review §1b).
import type { SceneDef } from '../../engine/types.ts';
import { L } from '../text.ts';

export const scenes: SceneDef[] = [
  {
    locationId: 'loc-mt-gallery', art: 'meteorite/gallery',
    zones: [
      {
        id: 'z-mt-cases', label: L('Cases 1–14', 'Vitrin 1–14', 'Vitrinen 1–14'), shape: { kind: 'rect', x: 0.3, y: 0.3, w: 0.4, h: 0.3 },
        closeUp: {
          art: 'meteorite/cases',
          text: L(
            'Fourteen glass cases on iron legs, lids shut again, each with its small lamp lit. Grey fingerprint powder round every lock.',
            'Demir ayaklar üstünde on dört cam vitrin; kapakları yeniden kapatılmış, her birinin küçük lambası yanıyor. Her kilidin çevresinde gri parmak izi tozu.',
            'Vierzehn Glasvitrinen auf eisernen Beinen, die Deckel wieder zu, jede mit brennender kleiner Lampe. Graues Fingerabdruckpulver um jedes Schloss.',
          ),
        },
        details: [
          { id: 'd-mt-locks', label: L('The locks', 'Kilitler', 'Die Schlösser'), text: L('Small brass locks. Every one turned by a key: no scratch on a single plate.', 'Küçük pirinç kilitler. Hepsi anahtarla çevrilmiş: tek bir plakada bile çizik yok.', 'Kleine Messingschlösser. Jedes mit einem Schlüssel gedreht: kein Kratzer auf einem einzigen Schild.'), x: 0.5, y: 0.62, facts: ['f-mt-keyed'] },
        ],
      },
      {
        id: 'z-mt-case14', label: L('Case 14', 'Vitrin 14', 'Vitrine 14'), shape: { kind: 'rect', x: 0.72, y: 0.4, w: 0.1, h: 0.14 },
        closeUp: {
          art: 'meteorite/case14',
          text: L('The last case on the round, next to the fire door: a lid of old glass, a tag where the key was found, and the irons on their stands.', 'Turun son vitrini, yangın kapısının yanında: eski camdan bir kapak, anahtarın bulunduğu yeri gösteren bir etiket ve kaidelerinin üstündeki demirler.', 'Die letzte Vitrine der Runde, neben der Brandschutztür: ein Deckel aus altem Glas, ein Schildchen, wo der Schlüssel gefunden wurde, und die Eisen auf ihren Ständern.'),
        },
        details: [
          { id: 'd-mt-dust', label: L('Inside the case', 'Vitrinin içi', 'In der Vitrine'), text: L('A thin grey dust on the velvet, and around every iron an unbroken ring of it.', 'Kadifenin üstünde ince gri bir toz; her demirin çevresinde bozulmamış bir toz halkası.', 'Feiner grauer Staub auf dem Samt, und um jedes Eisen ein unberührter Ring davon.'), x: 0.5, y: 0.56, facts: ['f-mt-dust-rings'] },
        ],
      },
      {
        id: 'z-mt-firedoor', label: L('Fire door', 'Yangın kapısı', 'Brandschutztür'), shape: { kind: 'rect', x: 0.86, y: 0.4, w: 0.08, h: 0.16 },
        closeUp: {
          art: 'meteorite/firedoor',
          text: L('A steel fire door onto the quay, police tape across it. The push bar hangs crooked.', 'Rıhtıma açılan çelik bir yangın kapısı; üstünde polis şeridi. İtme kolu yamuk duruyor.', 'Eine stählerne Brandschutztür zum Kai, quer darüber Polizeiband. Die Druckstange hängt schief.'),
        },
        details: [
          { id: 'd-mt-bar', label: L('Bar and frame', 'Kol ve kasa', 'Stange und Zarge'), text: L('The bar is bent outwards. The splinters of the frame lie outside, on the quay stones.', 'Kol dışarı doğru eğilmiş. Kasanın kıymıkları dışarıda, rıhtım taşlarının üstünde.', 'Die Stange ist nach außen verbogen. Die Splitter der Zarge liegen draußen, auf den Steinen des Kais.'), x: 0.59, y: 0.5, facts: ['f-mt-pried-inside'] },
        ],
      },
      {
        id: 'z-mt-sensor', label: L('Alarm panel', 'Alarm paneli', 'Alarmpult'), shape: { kind: 'rect', x: 0.06, y: 0.08, w: 0.08, h: 0.08 }, hotspotId: 'h-mt-sensor',
        closeUp: {
          art: 'meteorite/sensor',
          text: L('A motion sensor in the corner of the ceiling and, below it, the alarm panel with a printout torn off for the police.', 'Tavanın köşesinde bir hareket sensörü, altında da alarm paneli; polis için bir çıktı koparılmış.', 'Ein Bewegungsmelder in der Deckenecke und darunter das Alarmpult, von dem ein Ausdruck für die Polizei abgerissen wurde.'),
        },
        details: [],
      },
      {
        id: 'z-mt-brunnsvik', label: L('The new case', 'Yeni vitrin', 'Die neue Vitrine'), shape: { kind: 'rect', x: 0.4, y: 0.7, w: 0.2, h: 0.14 }, hotspotId: 'h-mt-brunnsvik',
        closeUp: {
          art: 'meteorite/brunnsvik',
          text: L(
            'A case on its own by the entrance, lit from above. A palm-sized slice of iron etched with a fine silver lattice sits in a brass mount that hides its edge. A printed card: FOUND.',
            'Girişin yanında tek başına duran, üstten aydınlatılmış bir vitrin. İnce, gümüş bir kafes deseniyle dağlanmış avuç içi büyüklüğünde bir demir dilimi; kenarını saklayan pirinç bir tutucunun içinde. Basılı bir kart: BULUNDU.',
            'Eine Vitrine für sich allein am Eingang, von oben beleuchtet. Eine handtellergroße Eisenscheibe mit feinem silbernem Gittermuster sitzt in einer Messinghalterung, die ihren Rand verdeckt. Eine gedruckte Karte: GEFUNDEN.',
          ),
        },
        details: [
          { id: 'd-mt-newlabel', label: L('The card', 'Kart', 'Die Karte'), text: L('“M-0412 · Brunnsvik, 1879. The first meteorite ever seen to fall on the Hallstedt coast. Lost 1974. Found 26 November.”', '“M-0412 · Brunnsvik, 1879. Hallstedt kıyısında düştüğü görülen ilk göktaşı. 1974’te kayboldu. 26 Kasım’da bulundu.”', '„M-0412 · Brunnsvik, 1879. Der erste Meteorit, dessen Fall man je an der Küste von Hallstedt beobachtet hat. Verloren 1974. Gefunden am 26. November.“'), x: 0.5, y: 0.5, facts: ['f-mt-firstfall'] },
        ],
      },
      {
        id: 'z-mt-notice', label: L('Entrance', 'Giriş', 'Eingang'), shape: { kind: 'rect', x: 0.06, y: 0.74, w: 0.18, h: 0.14 },
        closeUp: {
          art: 'meteorite/notice',
          text: L('The gallery entrance: a printed notice on an easel and a small brass plaque on the door frame.', 'Salonun girişi: bir şövalenin üstünde basılı bir duyuru ve kapı kasasında küçük, pirinç bir levha.', 'Der Eingang zum Saal: ein gedruckter Aushang auf einer Staffelei und ein kleines Messingschild am Türrahmen.'),
        },
        details: [
          { id: 'd-mt-poster', label: L('The notice', 'Duyuru', 'Der Aushang'), text: L('“This gallery may close. The culture committee decides on Thursday 3 December. Tell them what it means to you.”', '“Bu salon kapanabilir. Kültür komisyonu 3 Aralık Perşembe günü karar veriyor. Sizin için ne ifade ettiğini onlara söyleyin.”', '„Dieser Saal könnte schließen. Der Kulturausschuss entscheidet am Donnerstag, dem 3. Dezember. Sagen Sie ihm, was er Ihnen bedeutet.“'), x: 0.34, y: 0.4, facts: ['f-mt-vote'] },
          { id: 'd-mt-plaque', label: L('The plaque', 'Levha', 'Das Schild'), text: L('“Meteorite gallery, opened 2009. Designed and built by Simon Ekdahl.”', '“Göktaşı salonu, açılış 2009. Tasarlayan ve kuran: Simon Ekdahl.”', '„Meteoritensaal, eröffnet 2009. Entworfen und aufgebaut von Simon Ekdahl.“'), x: 0.57, y: 0.38, facts: ['f-mt-simon-built'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-mt-store', art: 'meteorite/store',
    zones: [
      {
        id: 'z-mt-panel', label: L('Purge panel', 'Azot paneli', 'Spülpult'), shape: { kind: 'rect', x: 0.44, y: 0.42, w: 0.08, h: 0.08 }, hotspotId: 'h-mt-panel',
        closeUp: {
          art: 'meteorite/panel',
          text: L(
            'A grey panel on the corridor wall beside the store door: a small screen, a big green button marked PURGE, a red one marked STOP, a timer dial. A log printer hums underneath.',
            'Koridor duvarında, deponun kapısının yanında gri bir panel: küçük bir ekran, üstünde AZOT yazan büyük yeşil bir düğme, DUR yazan kırmızı bir düğme, bir zamanlayıcı kadranı. Altında bir kayıt yazıcısı vızıldıyor.',
            'Ein graues Pult an der Gangwand neben der Lagertür: ein kleiner Bildschirm, ein großer grüner Knopf mit der Aufschrift SPÜLEN, ein roter mit STOPP, eine Schaltuhr. Darunter summt ein Protokolldrucker.',
          ),
        },
        details: [
          { id: 'd-mt-display', label: L('The screen', 'Ekran', 'Der Bildschirm'), text: L('“LAST CYCLE: MANUAL START 21:47 · OUTSIDE PANEL”.', '“SON DÖNGÜ: MANUEL BAŞLATMA 21:47 · DIŞ PANEL”.', '„LETZTER DURCHGANG: HANDSTART 21:47 · AUSSENPULT“.'), x: 0.3, y: 0.28, facts: ['f-mt-manual'] },
          { id: 'd-mt-timer', label: L('The timer dial', 'Zamanlayıcı', 'Die Schaltuhr'), text: L('Set to 23:00, every night.', 'Her gece için 23:00’e ayarlı.', 'Eingestellt auf 23:00, jede Nacht.'), x: 0.76, y: 0.3, facts: ['f-mt-timer'] },
          { id: 'd-mt-button', label: L('PURGE button (powder)', 'AZOT düğmesi (toz)', 'SPÜLEN-Knopf (Pulver)'), tool: 'dust', text: L('The powder finds nothing on the green button. Not a smudge, not even an old one. The rest of the panel is greasy with prints.', 'Toz yeşil düğmede hiçbir şey bulmuyor. Ne bir leke var ne eski bir iz. Panelin geri kalanı ise parmak izinden yağ içinde.', 'Das Pulver findet nichts auf dem grünen Knopf. Kein Wischer, nicht einmal ein alter. Der Rest des Pults ist fettig von Abdrücken.'), x: 0.42, y: 0.62, r: 0.09, facts: ['f-mt-panel-wiped'] },
        ],
      },
      {
        id: 'z-mt-storedoor', label: L('Store door', 'Deponun kapısı', 'Lagertür'), shape: { kind: 'rect', x: 0.3, y: 0.36, w: 0.12, h: 0.1 },
        closeUp: {
          art: 'meteorite/storedoor',
          text: L('A heavy insulated door, open now, a push bar on the inside. A typed notice taped at eye level.', 'Ağır, yalıtımlı bir kapı; şimdi açık, iç yüzünde bir itme kolu. Göz hizasına bantla yapıştırılmış, daktiloyla yazılmış bir not.', 'Eine schwere, gedämmte Tür, jetzt offen, innen eine Druckstange. In Augenhöhe ein getippter Zettel, mit Klebeband befestigt.'),
        },
        details: [
          { id: 'd-mt-sign', label: L('The notice', 'Not', 'Der Zettel'), text: L('“OXYGEN ALARM OUT OF ORDER — engineer booked. Do not enter during a purge. S.E., 23/11”.', '“OKSİJEN ALARMI ARIZALI — teknisyen çağrıldı. Azot basılırken girmeyin. S.E., 23/11”.', '„SAUERSTOFFALARM AUSSER BETRIEB — Techniker bestellt. Während der Spülung nicht betreten. S.E., 23/11“.'), x: 0.5, y: 0.34, facts: ['f-mt-alarm-off'] },
          { id: 'd-mt-pushbar', label: L('Inside the door', 'Kapının iç yüzü', 'Die Innenseite der Tür'), text: L('Beside the push bar, at shoulder height: fresh scuffs in the paint and a smear, as from the side of a fist.', 'İtme kolunun yanında, omuz hizasında: boyada taze sürtünmeler ve bir yumruğun yan tarafından kalmış gibi bir leke.', 'Neben der Druckstange, in Schulterhöhe: frische Schrammen im Lack und ein Wischer, wie von der Seite einer Faust.'), x: 0.3, y: 0.6, facts: ['f-mt-scuffs'] },
        ],
      },
      {
        // the hidden trace: the outside face of the door, found with the powder
        id: 'z-mt-held', label: L('Outside of the store door', 'Kapının dış yüzü', 'Außenseite der Lagertür'), reveal: 'dust', shape: { kind: 'circle', x: 0.36, y: 0.49, r: 0.035 },
        facts: ['f-mt-palm-out'],
        closeUp: {
          art: 'meteorite/held',
          text: L(
            'Powder on the corridor face of the store door brings up one palm print at shoulder height, fingers pointing up, the heel of the hand pressed hard.',
            'Deponun kapısının koridora bakan yüzüne serpilen toz, omuz hizasında tek bir avuç izi çıkarıyor: parmaklar yukarıyı gösteriyor, avucun topuğu sertçe bastırılmış.',
            'Pulver auf der Gangseite der Lagertür bringt einen einzigen Handflächenabdruck in Schulterhöhe zum Vorschein, die Finger nach oben, der Handballen fest angedrückt.',
          ),
        },
        details: [],
      },
      {
        id: 'z-mt-drawer6', label: L('Drawer 6', '6 numaralı çekmece', 'Schublade 6'), shape: { kind: 'rect', x: 0.1, y: 0.1, w: 0.14, h: 0.12 },
        closeUp: {
          art: 'meteorite/drawer6',
          text: L('A steel drawer pulled out: grey foam trays, a slice of iron in each, a small card in each. One tray in the middle row is empty.', 'Dışarı çekilmiş çelik bir çekmece: gri sünger tablalar, her birinde bir demir dilimi ve küçük bir kart. Ortadaki sırada bir tabla boş.', 'Eine herausgezogene Stahlschublade: graue Schaumstofftabletts, in jedem eine Eisenscheibe und ein Kärtchen. Ein Tablett in der mittleren Reihe ist leer.'),
        },
        details: [
          { id: 'd-mt-tray6', label: L('The empty tray', 'Boş tabla', 'Das leere Tablett'), text: L('Card: “M-0390 · Muonionalusta, Sweden · slice”. In the foam, a dent the shape of a slice. Nothing in it.', 'Kart: “M-0390 · Muonionalusta, İsveç · dilim”. Süngerde bir dilim biçiminde çukur. İçi boş.', 'Karte: „M-0390 · Muonionalusta, Schweden · Scheibe“. Im Schaumstoff eine Mulde in Form einer Scheibe. Nichts darin.'), x: 0.5, y: 0.5, facts: ['f-mt-slot-empty'] },
        ],
      },
      {
        id: 'z-mt-drawer9', label: L('Drawer 9', '9 numaralı çekmece', 'Schublade 9'), shape: { kind: 'rect', x: 0.3, y: 0.1, w: 0.14, h: 0.12 }, hotspotId: 'h-mt-drawer9',
        closeUp: {
          art: 'meteorite/drawer9',
          text: L('The drawer where the Brunnsvik was found. Its tray is empty now: the slice is upstairs in the gallery. The old card was left behind.', 'Brunnsvik’in bulunduğu çekmece. Tablası artık boş: dilim yukarıda, salonda. Eski kart burada kalmış.', 'Die Schublade, in der die Brunnsvik gefunden wurde. Ihr Tablett ist jetzt leer: Die Scheibe liegt oben im Saal. Die alte Karte ist hiergeblieben.'),
        },
        details: [
          { id: 'd-mt-card9', label: L('The old card', 'Eski kart', 'Die alte Karte'), text: L('“No. 412. Brunnsvik. Fell 1879.” Brown ink, a copperplate hand. The corners are clean and sharp.', '“No. 412. Brunnsvik. Düşüş 1879.” Kahverengi mürekkep, eğik ve süslü bir el yazısı. Köşeleri temiz ve keskin.', '„Nr. 412. Brunnsvik. Gefallen 1879.“ Braune Tinte, eine geschwungene Schönschrift. Die Ecken sind sauber und scharf.'), x: 0.46, y: 0.44, facts: ['f-mt-drawer9-card'] },
        ],
      },
      {
        id: 'z-mt-cabinets', label: L('The other drawers', 'Öbür çekmeceler', 'Die anderen Schubladen'), shape: { kind: 'rect', x: 0.1, y: 0.26, w: 0.34, h: 0.1 },
        closeUp: {
          art: 'meteorite/cabinets',
          text: L('Twelve steel drawers in two banks, each with its own lock and a label holder. A small notice is screwed to the end of the bank.', 'İki sıra hâlinde on iki çelik çekmece; her birinin kendi kilidi ve etiketliği var. Sıranın ucuna küçük bir levha vidalanmış.', 'Zwölf Stahlschubladen in zwei Reihen, jede mit eigenem Schloss und Etikettenhalter. Am Ende der Reihe ist ein kleines Schild angeschraubt.'),
        },
        details: [
          { id: 'd-mt-drawerkeys', label: L('The notice', 'Levha', 'Das Schild'), text: L('“Drawer keys: Keeper and Deputy Keeper only. Ask, don’t borrow.”', '“Çekmece anahtarları: yalnızca küratör ve küratör yardımcısı. Ödünç almayın, isteyin.”', '„Schubladenschlüssel: nur Kustodin und Stellvertreter. Fragen, nicht ausleihen.“'), x: 0.55, y: 0.4, facts: ['f-mt-drawer-keys'] },
        ],
      },
      {
        id: 'z-mt-floor', label: L('Store floor', 'Deponun zemini', 'Boden des Lagers'), shape: { kind: 'rect', x: 0.48, y: 0.16, w: 0.14, h: 0.18 },
        closeUp: {
          art: 'meteorite/floor',
          text: L('Tape on the concrete between the cabinets, where she lay. A clipboard face up, a pencil rolled against a cabinet foot.', 'Dolapların arasında, beton zeminde, yattığı yerde şerit. Yüzü yukarı bakan klipsli bir altlık ve bir dolap ayağına kadar yuvarlanmış bir kurşun kalem.', 'Band auf dem Beton zwischen den Schränken, wo sie lag. Ein Klemmbrett, Vorderseite nach oben, ein Bleistift an einen Schrankfuß gerollt.'),
        },
        details: [
          { id: 'd-mt-clip', label: L('The clipboard', 'Altlık', 'Das Klemmbrett'), text: L('A list in her hand: “Drawer 6. Drawer 9.” Under it, “390?” ringed twice.', 'Onun el yazısıyla bir liste: “Çekmece 6. Çekmece 9.” Altında iki kez daire içine alınmış “390?”.', 'Eine Liste in ihrer Handschrift: „Schublade 6. Schublade 9.“ Darunter, zweimal eingekreist: „390?“.'), x: 0.4, y: 0.4, facts: ['f-mt-clipboard'] },
        ],
      },
      {
        id: 'z-mt-fusebox', label: L('Fuse board', 'Sigorta panosu', 'Sicherungskasten'), shape: { kind: 'rect', x: 0.7, y: 0.1, w: 0.1, h: 0.12 },
        closeUp: {
          art: 'meteorite/fusebox',
          text: L('A grey fuse board in the plant room. One slot is empty, with a cardboard tag tied through it.', 'Makine dairesinde gri bir sigorta panosu. Yuvalardan biri boş; içinden bir karton etiket bağlanmış.', 'Ein grauer Sicherungskasten im Technikraum. Ein Platz ist leer, ein Pappanhänger ist hindurchgebunden.'),
        },
        details: [
          { id: 'd-mt-fuse', label: L('The tag', 'Etiket', 'Der Anhänger'), text: L('“O2 ALARM — fuse out 23/11, false alarms. Engineer Mon 30/11. All staff told by email. S.E.”', '“O2 ALARMI — 23/11 sigorta çıkarıldı, yanlış alarm. Teknisyen Pzt 30/11. Tüm personele e-postayla bildirildi. S.E.”', '„O2-ALARM — Sicherung raus 23/11, Fehlalarme. Techniker Mo 30/11. Alle per E-Mail informiert. S.E.“'), x: 0.5, y: 0.56, facts: ['f-mt-all-knew'] },
        ],
      },
      {
        id: 'z-mt-bay', label: L('Loading bay', 'Yükleme kapısı', 'Laderampe'), shape: { kind: 'rect', x: 0.82, y: 0.44, w: 0.12, h: 0.18 },
        closeUp: {
          art: 'meteorite/bay',
          text: L('A double door onto the quay with an old mortice lock. A trolley, a stack of crates, a mat. The corridor floor is grey linoleum.', 'Rıhtıma açılan, eski gömme kilitli çift kanatlı bir kapı. Bir el arabası, üst üste sandıklar, bir paspas. Koridorun zemini gri linolyum.', 'Eine Doppeltür zum Kai mit einem alten Einsteckschloss. Ein Rollwagen, ein Stapel Kisten, eine Fußmatte. Der Boden im Gang ist graues Linoleum.'),
        },
        details: [
          { id: 'd-mt-drips', label: L('The floor', 'Zemin', 'Der Boden'), text: L('Round dried drips, a pace apart, from the mat to the store door; then to the stairs; then back to the mat.', 'Birer adım arayla yuvarlak, kurumuş damlalar: paspastan deponun kapısına, sonra merdivene, sonra yine paspasa.', 'Runde, eingetrocknete Tropfen, einen Schritt voneinander entfernt, von der Matte zur Lagertür; dann zur Treppe; dann zurück zur Matte.'), x: 0.54, y: 0.6, facts: ['f-mt-drips'] },
          { id: 'd-mt-lock', label: L('The lock', 'Kilit', 'Das Schloss'), text: L('A mortice lock, key only. No card reader on this door.', 'Gömme kilit, yalnızca anahtarla açılıyor. Bu kapıda kart okuyucu yok.', 'Ein Einsteckschloss, nur mit Schlüssel. An dieser Tür gibt es kein Kartenlesegerät.'), x: 0.74, y: 0.36, facts: ['f-mt-bay-key'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-mt-office', art: 'meteorite/office',
    zones: [
      {
        id: 'z-mt-veradesk', label: L('Vera’s desk', 'Vera’nın masası', 'Veras Schreibtisch'), shape: { kind: 'rect', x: 0.06, y: 0.08, w: 0.24, h: 0.16 },
        closeUp: {
          art: 'meteorite/veradesk',
          text: L('A tidy oak desk: a green-shaded lamp, a notebook open, a certificate on heavy paper, a hand lens on a green cord lying on the blotter.', 'Derli toplu meşe bir masa: yeşil abajurlu bir lamba, açık bir defter, kalın kâğıda basılmış bir belge, sümenin üstünde yeşil bir ipe bağlı el büyüteci.', 'Ein aufgeräumter Eichentisch: eine Lampe mit grünem Schirm, ein aufgeschlagenes Notizbuch, ein Zertifikat auf schwerem Papier, eine Lupe an grüner Schnur auf der Schreibunterlage.'),
        },
        details: [
          { id: 'd-mt-notebook', label: L('The notebook', 'Defter', 'Das Notizbuch'), text: L('Friday’s page, in her small upright hand: “214 of 214. Too good. 390 — twice?”', 'Cuma sayfası, küçük ve dik el yazısıyla: “214’te 214. Fazla iyi. 390 — iki kez mi?”', 'Die Seite vom Freitag, in ihrer kleinen, aufrechten Schrift: „214 von 214. Zu schön. 390 – zweimal?“'), x: 0.3, y: 0.36, facts: ['f-mt-too-good'] },
          { id: 'd-mt-cert', label: L('The certificate', 'Belge', 'Das Zertifikat'), text: L('“I certify the identity of M-0412, Brunnsvik…” The signature line is empty. In pencil beside it: “Not yet. V.L.”', '“M-0412 Brunnsvik’in kimliğini tasdik ederim…” İmza satırı boş. Yanında kurşun kalemle: “Henüz değil. V.L.”', '„Ich bestätige die Identität von M-0412, Brunnsvik …“ Die Unterschriftszeile ist leer. Daneben mit Bleistift: „Noch nicht. V.L.“'), x: 0.54, y: 0.36, facts: ['f-mt-unsigned'] },
          { id: 'd-mt-lens', label: L('The hand lens', 'El büyüteci', 'Die Lupe'), text: L('Her lens lies face down on the blotter. Nothing under it, nothing beside it.', 'Büyüteci sümenin üstünde yüzüstü duruyor. Altında da yanında da bir şey yok.', 'Ihre Lupe liegt mit dem Glas nach unten auf der Schreibunterlage. Nichts darunter, nichts daneben.'), x: 0.42, y: 0.29, facts: ['f-mt-no-prints'] },
        ],
      },
      {
        id: 'z-mt-pc', label: L('Her screen', 'Ekranı', 'Ihr Bildschirm'), shape: { kind: 'rect', x: 0.32, y: 0.08, w: 0.14, h: 0.12 }, hotspotId: 'h-mt-pc',
        closeUp: {
          art: 'meteorite/pc',
          text: L('Her computer, still logged in: the recount folder open, two hundred thumbnails of iron slices on grey foam, and the catalogue database behind them.', 'Bilgisayarı hâlâ açık: yeniden sayım klasörü, gri sünger üstünde demir dilimlerinin iki yüz küçük resmi ve arkada katalog veritabanı.', 'Ihr Computer, noch angemeldet: der Ordner der Nachzählung offen, zweihundert Vorschaubilder von Eisenscheiben auf grauem Schaumstoff, dahinter die Katalogdatenbank.'),
        },
        details: [],
      },
      {
        id: 'z-mt-phone', label: L('Desk phone', 'Masa telefonu', 'Tischtelefon'), shape: { kind: 'rect', x: 0.06, y: 0.28, w: 0.12, h: 0.1 }, hotspotId: 'h-mt-phone',
        closeUp: {
          art: 'meteorite/phone',
          text: L('An old office phone on a side table, its small screen showing the list of outgoing calls.', 'Yan sehpada eski bir ofis telefonu; küçük ekranında giden aramaların listesi.', 'Ein altes Bürotelefon auf einem Beistelltisch; das kleine Display zeigt die Liste der ausgehenden Anrufe.'),
        },
        details: [],
      },
      {
        id: 'z-mt-printer', label: L('Printer', 'Yazıcı', 'Drucker'), shape: { kind: 'rect', x: 0.32, y: 0.3, w: 0.12, h: 0.12 }, hotspotId: 'h-mt-printer',
        closeUp: {
          art: 'meteorite/printer',
          text: L('A photo printer on a filing cabinet. The output tray is empty. Its job log scrolls on a tiny screen.', 'Bir dosya dolabının üstünde fotoğraf yazıcısı. Çıkış tablası boş. Küçük ekranında iş kaydı akıyor.', 'Ein Fotodrucker auf einem Aktenschrank. Das Ausgabefach ist leer. Auf einem winzigen Bildschirm läuft das Auftragsprotokoll durch.'),
        },
        details: [],
      },
      {
        id: 'z-mt-staffwall', label: L('Staff board', 'Personel panosu', 'Schwarzes Brett'), shape: { kind: 'rect', x: 0.5, y: 0.48, w: 0.2, h: 0.06 }, hotspotId: 'h-mt-staffwall',
        closeUp: {
          art: 'meteorite/staffwall',
          text: L('A cork board in the corridor: the staff phone list, a rota, a key register on a string.', 'Koridorda bir mantar pano: personel telefon listesi, bir nöbet çizelgesi, ipe asılı bir anahtar defteri.', 'Eine Pinnwand im Gang: die Telefonliste des Personals, ein Dienstplan, ein Schlüsselbuch an einer Schnur.'),
        },
        details: [
          { id: 'd-mt-list', label: L('Phone list', 'Telefon listesi', 'Telefonliste'), text: L('“Ekdahl, Simon — collections — mobile 0417 22 39.”', '“Ekdahl, Simon — koleksiyon — cep 0417 22 39.”', '„Ekdahl, Simon — Sammlung — mobil 0417 22 39.“'), x: 0.3, y: 0.36, facts: ['f-mt-simon-number'] },
        ],
      },
      {
        id: 'z-mt-director', label: L('Director’s office', 'Müdürün odası', 'Büro des Direktors'), shape: { kind: 'rect', x: 0.56, y: 0.08, w: 0.36, h: 0.3 }, hotspotId: 'h-mt-director',
        closeUp: {
          art: 'meteorite/director',
          text: L('A cluttered room: a committee report flagged with yellow notes, a press release pinned to the cork board, a bottle of champagne with a ribbon still on it.', 'Dağınık bir oda: sarı notlarla işaretlenmiş bir komisyon raporu, mantar panoya iğnelenmiş bir basın bülteni, kurdelesi hâlâ üstünde bir şişe şampanya.', 'Ein vollgestellter Raum: ein Ausschussbericht voller gelber Zettel, eine Pressemitteilung an der Pinnwand, eine Flasche Sekt, noch mit Schleife.'),
        },
        details: [],
      },
      {
        id: 'z-mt-window', label: L('Keeper’s window', 'Küratörün penceresi', 'Fenster der Kustodin'), shape: { kind: 'rect', x: 0.2, y: 0.4, w: 0.16, h: 0.05 },
        closeUp: {
          art: 'meteorite/window',
          text: L('A tall window over the quay, the sill crowded with small labelled stones.', 'Rıhtıma bakan uzun bir pencere; pervazı etiketli küçük taşlarla dolu.', 'Ein hohes Fenster zum Kai, das Fensterbrett voller kleiner beschrifteter Steine.'),
        },
        details: [
          { id: 'd-mt-view', label: L('The view', 'Manzara', 'Der Blick'), text: L('Straight below, the loading bay and its ramp. Across the quay, the lit door of the Maritime Museum and the guard’s desk.', 'Tam aşağıda yükleme kapısı ve rampası. Rıhtımın karşısında Denizcilik Müzesi’nin ışıklı kapısı ve bekçi masası.', 'Direkt unten die Laderampe mit ihrer Auffahrt. Gegenüber am Kai die erleuchtete Tür des Schifffahrtsmuseums und der Wächtertisch.'), x: 0.5, y: 0.5, facts: ['f-mt-window-bay'] },
        ],
      },
      {
        id: 'z-mt-simondesk', label: L('Collections office', 'Koleksiyon ofisi', 'Sammlungsbüro'), shape: { kind: 'rect', x: 0.1, y: 0.62, w: 0.3, h: 0.22 },
        closeUp: {
          art: 'meteorite/simondesk',
          text: L('The recount desk: trays, gloves, a scale, a camera stand. At the far end, a desk with a name plate, an umbrella stand and a shallow drawer.', 'Sayım masası: tablalar, eldivenler, bir terazi, bir fotoğraf sehpası. Uçta isimlikli bir masa, bir şemsiyelik ve sığ bir çekmece.', 'Der Tisch der Nachzählung: Tabletts, Handschuhe, eine Waage, ein Kamerastativ. Ganz hinten ein Schreibtisch mit Namensschild, ein Schirmständer und eine flache Schublade.'),
        },
        details: [
          { id: 'd-mt-stand', label: L('Umbrella stand', 'Şemsiyelik', 'Schirmständer'), text: L('One umbrella, furled, dry: green and white stripes. The name plate on the desk says S. EKDAHL.', 'Tek bir şemsiye; katlanmış, kuru: yeşil beyaz çizgili. Masadaki isimlik S. EKDAHL diyor.', 'Ein Schirm, zusammengerollt, trocken: grün-weiß gestreift. Auf dem Namensschild am Tisch steht S. EKDAHL.'), x: 0.57, y: 0.44, facts: ['f-mt-umbrella'] },
          { id: 'd-mt-sdrawer', label: L('The drawer', 'Çekmece', 'Die Schublade'), text: L('Blank catalogue cards, foxed and yellow, of the kind the museum printed in the 1880s; a dip pen; a small bottle of iron-gall ink.', 'Lekelenip sararmış boş katalog kartları, müzenin 1880’lerde bastıklarından; bir divit; küçük bir şişe demir-mazı mürekkebi.', 'Leere Karteikarten, stockfleckig und vergilbt, von der Sorte, die das Museum in den 1880ern drucken ließ; ein Federhalter; ein Fläschchen Eisengallustinte.'), x: 0.56, y: 0.7, facts: ['f-mt-ink'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-mt-quay', art: 'meteorite/quay',
    zones: [
      {
        id: 'z-mt-guarddesk', label: L('The guard’s desk', 'Bekçi masası', 'Der Wächtertisch'), shape: { kind: 'rect', x: 0.06, y: 0.1, w: 0.24, h: 0.2 }, hotspotId: 'h-mt-guarddesk',
        closeUp: {
          art: 'meteorite/guarddesk',
          text: L('Just inside the Maritime Museum’s door: a thermos, a radio, a terminal for both museums’ staff doors, and a logbook turned round to face whoever stands at the desk.', 'Denizcilik Müzesi’nin kapısının hemen içi: bir termos, bir telsiz, iki müzenin personel kapıları için bir terminal ve masanın önünde duranın okuyabileceği şekilde çevrilmiş bir defter.', 'Gleich hinter der Tür des Schifffahrtsmuseums: eine Thermoskanne, ein Funkgerät, ein Terminal für die Personaltüren beider Museen und ein Dienstbuch, so gedreht, dass es lesen kann, wer vor dem Tisch steht.'),
        },
        details: [],
      },
      {
        id: 'z-mt-shop', label: L('Shop window', 'Dükkân vitrini', 'Schaufenster'), shape: { kind: 'rect', x: 0.36, y: 0.1, w: 0.2, h: 0.14 },
        closeUp: {
          art: 'meteorite/shop',
          text: L('The Natural History Museum’s shop window: plush trilobites, postcards, a pyramid of rolled umbrellas.', 'Doğa Tarihi Müzesi’nin dükkân vitrini: peluş trilobitler, kartpostallar, piramit gibi dizilmiş katlı şemsiyeler.', 'Das Schaufenster des Naturkundemuseums: Plüschtrilobiten, Postkarten, eine Pyramide aus zusammengerollten Schirmen.'),
        },
        details: [
          { id: 'd-mt-umbrellas', label: L('Umbrellas', 'Şemsiyeler', 'Schirme'), text: L('Green-and-white striped umbrellas, €24. A hand-written card: “Staff — take one, it’s Hallstedt.”', 'Yeşil beyaz çizgili şemsiyeler, 24 avro. Elle yazılmış bir kart: “Personel — bir tane alın, burası Hallstedt.”', 'Grün-weiß gestreifte Schirme, 24 €. Eine handgeschriebene Karte: „Personal – nehmt euch einen, das hier ist Hallstedt.“'), x: 0.6, y: 0.5, facts: ['f-mt-shop-umbrella'] },
        ],
      },
      {
        id: 'z-mt-baydoor', label: L('The bay from outside', 'Yükleme kapısının dışı', 'Die Rampe von außen'), shape: { kind: 'rect', x: 0.66, y: 0.4, w: 0.26, h: 0.2 },
        closeUp: {
          art: 'meteorite/baydoor',
          text: L('The double door of the loading bay seen from the quay, a ramp of wet grit in front of it and a drain gutter along the wall.', 'Rıhtımdan bakınca yükleme kapısının çift kanadı; önünde ıslak kumlu bir rampa, duvar boyunca bir yağmur oluğu.', 'Die Doppeltür der Laderampe vom Kai aus gesehen, davor eine Auffahrt aus nassem Splitt, an der Wand entlang eine Abflussrinne.'),
        },
        details: [
          { id: 'd-mt-gutter', label: L('The gutter', 'Oluk', 'Die Rinne'), text: L('Four cigarillo ends in the gutter, one barely smoked.', 'Olukta dört puro izmariti; biri neredeyse hiç içilmemiş.', 'Vier Zigarillostummel in der Rinne, einer kaum geraucht.'), x: 0.44, y: 0.54, facts: ['f-mt-cigarillos'] },
          { id: 'd-mt-grit', label: L('The grit', 'Kum', 'Der Splitt'), text: L('Wide tyre marks where something heavy stood with its nose to the door.', 'Ağır bir şeyin burnu kapıya dönük durduğu yerde geniş lastik izleri.', 'Breite Reifenspuren, wo etwas Schweres mit der Schnauze zur Tür gestanden hat.'), x: 0.66, y: 0.6, facts: ['f-mt-tyres'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-mt-workshop', art: 'meteorite/workshop',
    zones: [
      {
        id: 'z-mt-saw', label: L('Saw bench', 'Testere tezgâhı', 'Sägetisch'), shape: { kind: 'rect', x: 0.08, y: 0.1, w: 0.3, h: 0.24 },
        closeUp: {
          art: 'meteorite/saw',
          text: L('A diamond saw under a hood, its tray full of grey slurry. Envelopes of offcuts on a shelf, each with a date in pencil.', 'Kapağın altında bir elmas testere; teknesi gri çamurla dolu. Rafta, her birinin üstünde kurşun kalemle tarih yazılı kırpıntı zarfları.', 'Eine Diamantsäge unter einer Haube, die Wanne voll grauem Schlamm. Auf einem Regal Umschläge mit Abschnitten, jeder mit Datum in Bleistift.'),
        },
        details: [
          { id: 'd-mt-offcuts', label: L('The envelopes', 'Zarflar', 'Die Umschläge'), text: L('One envelope, “14/10”: thin crescents of iron, freshly cut, with the coarse lattice of a Muonionalusta.', 'Bir zarf, “14/10”: taze kesilmiş, Muonionalusta’nın iri kafes desenini taşıyan ince hilal biçimli demir parçaları.', 'Ein Umschlag, „14/10“: dünne Eisensicheln, frisch geschnitten, mit dem groben Gitter einer Muonionalusta.'), x: 0.54, y: 0.3, facts: ['f-mt-offcut'] },
        ],
      },
      {
        id: 'z-mt-etch', label: L('Etching bench', 'Dağlama tezgâhı', 'Ätztisch'), shape: { kind: 'rect', x: 0.08, y: 0.42, w: 0.3, h: 0.12 },
        closeUp: {
          art: 'meteorite/etch',
          text: L('A sink, a plastic tray, brown bottles, a fan in the window. Pinned to the wall, a card of small test squares etched to different depths.', 'Bir lavabo, plastik bir tepsi, kahverengi şişeler, pencerede bir aspiratör. Duvara iğnelenmiş, farklı derinliklerde dağlanmış küçük deneme karelerinin dizildiği bir kart.', 'Ein Becken, eine Plastikwanne, braune Flaschen, ein Lüfter im Fenster. An der Wand eine Karte mit kleinen Probequadraten, unterschiedlich tief geätzt.'),
        },
        details: [
          { id: 'd-mt-testcard', label: L('The test card', 'Deneme kartı', 'Die Probekarte'), text: L('Ferric chloride, trade strength. One square on the card is pencilled “old style, coarse”.', 'Piyasa yoğunluğunda demir klorür. Karttaki karelerden birinin altına kurşun kalemle “eski usul, kaba” yazılmış.', 'Eisenchlorid in Handelsstärke. Unter einem Quadrat auf der Karte steht mit Bleistift „auf alt, grob“.'), x: 0.54, y: 0.42, facts: ['f-mt-etch-bench'] },
        ],
      },
      {
        id: 'z-mt-jobbook', label: L('Desk', 'Masa', 'Schreibtisch'), shape: { kind: 'rect', x: 0.5, y: 0.1, w: 0.2, h: 0.16 }, hotspotId: 'h-mt-jobbook',
        closeUp: {
          art: 'meteorite/jobbook',
          text: L('An untidy desk under a lamp: invoices on a spike, a cigarillo tin, and a hard-backed job book with a pencil in its spine.', 'Bir lambanın altında dağınık bir masa: şişe geçirilmiş faturalar, bir puro kutusu ve sırtına kurşun kalem sıkıştırılmış ciltli bir iş defteri.', 'Ein unordentlicher Schreibtisch unter einer Lampe: Rechnungen auf einem Dorn, eine Zigarillodose und ein Auftragsbuch mit festem Einband mit einem Bleistift im Rücken.'),
        },
        details: [],
      },
      {
        id: 'z-mt-van', label: L('The van', 'Minibüs', 'Der Lieferwagen'), shape: { kind: 'rect', x: 0.5, y: 0.56, w: 0.42, h: 0.3 }, hotspotId: 'h-mt-van',
        closeUp: {
          art: 'meteorite/van',
          text: L('A white van with WIIK METEORITES on the side. A dashcam is stuck to the windscreen behind the mirror; its memory card is still in it.', 'Yanında WIIK GÖKTAŞLARI yazan beyaz bir minibüs. Ön camda, aynanın arkasında bir araç kamerası; hafıza kartı hâlâ içinde.', 'Ein weißer Lieferwagen mit WIIK METEORITES auf der Seite. Hinter dem Spiegel klebt eine Dashcam an der Windschutzscheibe; die Speicherkarte steckt noch drin.'),
        },
        details: [],
      },
    ],
  },
];
