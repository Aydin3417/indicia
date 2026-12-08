// SERVER-ONLY. The Last Request — v2 scenes: zones on the 0..1 canvas (they match the plans in places.ts), close-up cards
// and their details. Art keys: scenes "kaigata/<room>", close-ups by zone id.
// Close-up and detail texts describe; they never conclude (gameplay review §1b).
import type { SceneDef } from '../../engine/types.ts';
import { L } from '../text.ts';

export const scenes: SceneDef[] = [
  {
    locationId: 'loc-lr-studio', art: 'kaigata/studio',
    zones: [
      {
        id: 'z-lr-flask', label: L('Side table', 'Yan sehpa', 'Beistelltisch'), shape: { kind: 'rect', x: 0.58, y: 0.32, w: 0.12, h: 0.1 }, hotspotId: 'h-lr-flask',
        closeUp: {
          art: 'kaigata/flask',
          text: L(
            'A little table at the presenter’s right hand, ringed with old cup marks: a red tartan flask, a cup, a lemon squeezed flat, and a box of throat sweets nobody has opened.',
            'Sunucunun sağ elinin hizasında, eski fincan izleriyle halka halka olmuş küçük bir sehpa: kırmızı ekoseli bir termos, bir fincan, sıkılıp yassılmış bir limon ve kimsenin açmadığı bir kutu boğaz pastili.',
            'Ein Tischchen rechts vom Moderator, voller alter Tassenränder: eine rot karierte Thermoskanne, eine Tasse, eine flach ausgedrückte Zitrone und eine Schachtel Halspastillen, die niemand geöffnet hat.',
          ),
        },
        details: [
          { id: 'dt-lr-flask', label: L('The flask', 'Termos', 'Die Thermoskanne'), text: L('L.A. in white paint on the lid, chipped. Unscrewed, a finger of honey tea is left, and at the bottom a thick, cloudy sediment that does not move when you tilt it.', 'Kapağında beyaz boyayla, yer yer dökülmüş L.A. harfleri. Açınca dibinde bir parmak ballı çay kalmış; en altta, eğince kıpırdamayan kalın, bulanık bir tortu.', 'L.A. in weißer Farbe auf dem Deckel, abgeplatzt. Aufgeschraubt: ein Fingerbreit Honigtee übrig, und am Boden ein dicker, trüber Satz, der sich nicht rührt, wenn man die Kanne kippt.'), x: 0.34, y: 0.42, facts: ['f-lr-flask-lise'] },
          { id: 'dt-lr-cup', label: L('The cup', 'Fincan', 'Die Tasse'), text: L('Inside the cup, three dried brown rings, one inside the other, where it was filled and drunk down three times.', 'Fincanın içinde iç içe üç kurumuş kahverengi halka; üç kez doldurulup içilmiş.', 'In der Tasse drei eingetrocknete braune Ringe, einer im anderen: dreimal gefüllt und ausgetrunken.'), x: 0.72, y: 0.6, facts: ['f-lr-cup'] },
        ],
      },
      {
        id: 'z-lr-desk', label: L('Presenter’s desk', 'Sunucu masası', 'Moderationspult'), shape: { kind: 'rect', x: 0.2, y: 0.3, w: 0.34, h: 0.18 },
        closeUp: {
          art: 'kaigata/desk',
          text: L(
            'A curved desk under a microphone on a sprung arm. Two turntables, a cartridge machine, a pile of listeners’ request cards held with a bulldog clip. The red ON AIR lamp over the door is dark now.',
            'Yaylı bir kola takılı mikrofonun altında kavisli bir masa. İki pikap, bir kartuş makinesi, mandalla tutturulmuş bir deste dinleyici istek kartı. Kapının üstündeki kırmızı YAYINDA lambası artık sönük.',
            'Ein geschwungenes Pult unter einem Mikrofon am Federarm. Zwei Plattenspieler, ein Cartridge-Gerät, ein Stapel Wunschkarten der Hörer mit einer Klammer. Die rote ON-AIR-Lampe über der Tür ist jetzt dunkel.',
          ),
        },
        details: [
          { id: 'dt-lr-runout', label: L('Left turntable', 'Sol pikap', 'Linker Plattenteller'), text: L('Still turning. The needle sits in the run-out groove at the label, ticking once a revolution.', 'Hâlâ dönüyor. İğne etiketin dibindeki son olukta duruyor; her turda bir kez tıkırdıyor.', 'Dreht sich noch. Die Nadel steckt in der Auslaufrille am Etikett und tickt einmal pro Umdrehung.'), x: 0.26, y: 0.4, facts: ['f-lr-runout'] },
          { id: 'dt-lr-sleeve', label: L('A record sleeve', 'Bir plak kılıfı', 'Eine Plattenhülle'), text: L('Ravel, Boléro, 15’50. In Peder’s pencil on the back: “23:44 → news.”', 'Ravel, Boléro, 15’50. Arkasında Peder’in kurşunkalemiyle: “23:44 → haberler.”', 'Ravel, Boléro, 15’50. Hinten mit Peders Bleistift: „23:44 → Nachrichten.“'), x: 0.7, y: 0.32, facts: ['f-lr-bolero'] },
        ],
      },
      {
        id: 'z-lr-chair', label: L('The chair', 'Koltuk', 'Der Stuhl'), shape: { kind: 'rect', x: 0.3, y: 0.54, w: 0.14, h: 0.14 }, hotspotId: 'h-lr-chair',
        closeUp: {
          art: 'kaigata/chair',
          text: L(
            'A swivel chair pushed back from the desk, turned to the door. A grey jacket hangs over its back, the pockets heavy.',
            'Masadan geri itilmiş, kapıya dönük döner bir koltuk. Arkalığında cepleri ağır, gri bir ceket asılı.',
            'Ein Drehstuhl, vom Pult zurückgeschoben, zur Tür gedreht. Über der Lehne hängt ein graues Jackett, die Taschen schwer.',
          ),
        },
        details: [
          { id: 'dt-lr-pillbox', label: L('Inside pocket', 'İç cep', 'Innentasche'), text: L('A plastic pill box with the days of the week. TUE is open and empty. WED still holds one small yellow tablet.', 'Üstünde haftanın günleri yazan plastik bir ilaç kutusu. SAL gözü açık ve boş. ÇAR gözünde hâlâ küçük, sarı bir hap duruyor.', 'Eine Tablettendose aus Plastik mit den Wochentagen. DI ist offen und leer. Im MI liegt noch eine kleine gelbe Tablette.'), x: 0.3, y: 0.36, facts: ['f-lr-pillbox'] },
          { id: 'dt-lr-leaflet', label: L('Folded paper', 'Katlanmış kâğıt', 'Gefaltetes Papier'), text: L('The leaflet from the box, worn soft at the folds. One paragraph is underlined in biro: “Signs of too much: feeling sick, a very slow pulse, seeing things yellow.”', 'Kutudan çıkan prospektüs; katlarından yumuşamış. Bir paragrafın altı tükenmez kalemle çizilmiş: “Fazlasının belirtileri: bulantı, çok yavaş nabız, her şeyi sarı görmek.”', 'Der Beipackzettel aus der Schachtel, an den Falzen weich gegriffen. Ein Absatz ist mit Kuli unterstrichen: „Anzeichen einer Überdosierung: Übelkeit, sehr langsamer Puls, Gelbsehen.“'), x: 0.62, y: 0.3, facts: ['f-lr-leaflet'] },
          { id: 'dt-lr-wallet', label: L('The wallet', 'Cüzdan', 'Die Brieftasche'), text: L('Behind the bank card, a slip in Peder’s small capitals: “K.B. — 30 000 — by 1 November.”', 'Banka kartının arkasında, Peder’in küçük büyük harfleriyle bir kâğıt: “K.B. — 30 000 — 1 Kasım’a kadar.”', 'Hinter der Bankkarte ein Zettel in Peders kleinen Druckbuchstaben: „K.B. – 30 000 – bis 1. November.“'), x: 0.5, y: 0.58, facts: ['f-lr-iou'] },
        ],
      },
      {
        id: 'z-lr-basket', label: L('Wastepaper basket', 'Çöp sepeti', 'Papierkorb'), shape: { kind: 'rect', x: 0.1, y: 0.58, w: 0.1, h: 0.1 },
        closeUp: {
          art: 'kaigata/basket',
          text: L(
            'A metal basket by the desk leg, pulled close to the chair. Crumpled request cards on top, and under them a sour smell.',
            'Masa ayağının yanında, koltuğa doğru çekilmiş metal bir sepet. Üstte buruşturulmuş istek kartları, altlarında ekşi bir koku.',
            'Ein Metallkorb am Pultbein, dicht an den Stuhl gezogen. Oben zerknüllte Wunschkarten, darunter ein saurer Geruch.',
          ),
        },
        details: [
          { id: 'dt-lr-sick', label: L('Underneath', 'Altında', 'Darunter'), text: L('He has been sick into it, more than once. A wad of tissues. A paper cup crushed in one hand.', 'İçine kusmuş, birden fazla kez. Bir tomar mendil. Tek elle ezilmiş bir karton bardak.', 'Er hat sich hineinerbrochen, mehr als einmal. Ein Knäuel Taschentücher. Ein Pappbecher, mit einer Hand zerdrückt.'), x: 0.5, y: 0.6, facts: ['f-lr-sick'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-lr-control', art: 'kaigata/control',
    zones: [
      {
        id: 'z-lr-console', label: L('Mixing desk', 'Miks masası', 'Mischpult'), shape: { kind: 'rect', x: 0.1, y: 0.3, w: 0.5, h: 0.18 },
        closeUp: {
          art: 'kaigata/console',
          text: L(
            'A long desk of faders, the studio channel still pushed up. Ashtray, empty; a lighter; a paper cup. One key at the end has a strip of tape across it.',
            'Uzun bir sürgü masası; stüdyo kanalı hâlâ yukarıda. Kül tablası boş; bir çakmak; bir karton bardak. Uçtaki bir düğmenin üstünden bir şerit bant geçirilmiş.',
            'Ein langes Pult voller Regler, der Studiokanal noch hochgezogen. Ein Aschenbecher, leer; ein Feuerzeug; ein Pappbecher. Über einer Taste am Ende klebt ein Streifen Klebeband.',
          ),
        },
        details: [
          { id: 'dt-lr-talkback', label: L('The taped key', 'Bantlı düğme', 'Die beklebte Taste'), text: L('TALKBACK, held down with yellow tape. On the tape in felt-tip: “O.L. — back in 2”.', 'KONUŞMA düğmesi, sarı bir bantla bastırılmış. Bandın üstünde keçeli kalemle: “O.L. — 2 dk’ya dönerim”.', 'SPRECHTASTE, mit gelbem Klebeband festgeklebt. Auf dem Band in Filzstift: „O.L. – in 2 Min. zurück“.'), x: 0.66, y: 0.44, facts: ['f-lr-talkback'] },
        ],
      },
      {
        id: 'z-lr-log', label: L('The clipboard', 'Pano', 'Das Klemmbrett'), shape: { kind: 'rect', x: 0.64, y: 0.32, w: 0.12, h: 0.14 },
        closeUp: {
          art: 'kaigata/log',
          text: L(
            'The programme log for Tuesday night on a clipboard, a line for every record and every word spoken, in two different pens.',
            'Salı gecesinin yayın akışı, bir panoya kıstırılmış; her plak ve konuşulan her söz için bir satır, iki farklı kalemle.',
            'Das Sendeprotokoll der Dienstagnacht auf einem Klemmbrett, eine Zeile für jede Platte und jedes gesprochene Wort, mit zwei verschiedenen Stiften.',
          ),
        },
        evidence: ['ev-lr-proglog'],
        details: [],
      },
      {
        id: 'z-lr-tape', label: L('Logging recorder', 'Kayıt cihazı', 'Mitschnittgerät'), shape: { kind: 'rect', x: 0.78, y: 0.12, w: 0.14, h: 0.22 }, hotspotId: 'h-lr-recorder',
        closeUp: {
          art: 'kaigata/recorder',
          text: L(
            'A grey reel-to-reel machine in the corner, turning at its slowest speed. A label on the lid: “Off-air log. Keep 30 days. Do not stop.”',
            'Köşede, en yavaş hızında dönen gri, makaralı bir makine. Kapağında bir etiket: “Yayın kaydı. 30 gün sakla. Durdurma.”',
            'Ein graues Tonbandgerät in der Ecke, auf langsamster Geschwindigkeit. Ein Aufkleber auf dem Deckel: „Sendemitschnitt. 30 Tage aufbewahren. Nicht anhalten.“',
          ),
        },
        details: [],
      },
      {
        id: 'z-lr-glass', label: L('The window', 'Cam', 'Die Scheibe'), shape: { kind: 'rect', x: 0.1, y: 0.08, w: 0.6, h: 0.06 },
        closeUp: {
          art: 'kaigata/glass',
          text: L(
            'Double glass between the control room and Studio 2. From the technician’s chair you look straight at the presenter’s microphone.',
            'Reji odasıyla 2 numaralı stüdyo arasında çift cam. Teknisyen koltuğundan bakınca sunucunun mikrofonu tam karşında.',
            'Doppelglas zwischen Regieraum und Studio 2. Vom Stuhl der Technikerin blickt man direkt auf das Mikrofon des Moderators.',
          ),
        },
        details: [
          { id: 'dt-lr-view', label: L('From the back door', 'Arka kapıdan', 'Von der Hintertür'), text: L('You stand at the door to the back corridor and the fire stairs. From here the glass shows only the ceiling of the studio.', 'Arka koridora ve yangın merdivenine açılan kapının önünde duruyorsun. Buradan cam yalnızca stüdyonun tavanını gösteriyor.', 'Sie stehen an der Tür zum hinteren Flur und zur Feuertreppe. Von hier zeigt die Scheibe nur die Decke des Studios.'), x: 0.77, y: 0.16, facts: ['f-lr-desk-view'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-lr-lodge', art: 'kaigata/lodge',
    zones: [
      {
        id: 'z-lr-lodgedesk', label: L('Porter’s desk', 'Kapıcı masası', 'Pförtnertisch'), shape: { kind: 'rect', x: 0.08, y: 0.12, w: 0.3, h: 0.18 }, hotspotId: 'h-lr-pad',
        closeUp: {
          art: 'kaigata/lodgedesk',
          text: L(
            'Behind the hatch: the signing-in book, a mug of pencils, a radio turned low, and a lined pad with the top sheet still on it.',
            'Gişe penceresinin arkasında: giriş defteri, kalemlerle dolu bir kupa, sesi kısılmış bir radyo ve en üst yaprağı hâlâ üstünde duran çizgili bir bloknot.',
            'Hinter dem Schalter: das Anmeldebuch, ein Becher mit Bleistiften, ein leise gestelltes Radio und ein linierter Block, das oberste Blatt noch dran.',
          ),
        },
        details: [
          { id: 'dt-lr-pad', label: L('The pad', 'Bloknot', 'Der Block'), text: L('A note in a woman’s quick hand, the pen pressed hard.', 'Bir kadının hızlı el yazısıyla, kalemi sertçe bastırarak yazılmış bir not.', 'Eine Notiz in schneller Frauenschrift, der Stift fest aufgedrückt.'), x: 0.54, y: 0.36, facts: ['f-lr-pad-note'] },
        ],
      },
      {
        id: 'z-lr-switch', label: L('Switchboard', 'Santral', 'Vermittlung'), shape: { kind: 'rect', x: 0.42, y: 0.12, w: 0.2, h: 0.16 },
        closeUp: {
          art: 'kaigata/switch',
          text: L(
            'An old cord switchboard, kept because the porter refuses to learn the new one. Beside it, a call sheet in his square figures.',
            'Kapıcı yenisini öğrenmeyi reddettiği için tutulan eski, fişli bir santral. Yanında, onun köşeli rakamlarıyla bir arama çizelgesi.',
            'Eine alte Stöpselvermittlung, behalten, weil der Pförtner sich weigert, die neue zu lernen. Daneben ein Anrufzettel in seinen eckigen Ziffern.',
          ),
        },
        evidence: ['ev-lr-switchlog'],
        details: [],
      },
      {
        id: 'z-lr-rota', label: L('Duty board', 'Nöbet panosu', 'Dienstplan'), shape: { kind: 'rect', x: 0.7, y: 0.12, w: 0.22, h: 0.14 },
        closeUp: {
          art: 'kaigata/rota',
          text: L(
            'A whiteboard on the corridor wall: tonight’s names against each programme, in marker.',
            'Koridor duvarında bir beyaz tahta: bu gecenin isimleri, her programın karşısına keçeli kalemle yazılmış.',
            'Eine weiße Tafel an der Flurwand: die Namen der heutigen Nacht neben jeder Sendung, mit Marker.',
          ),
        },
        details: [
          { id: 'dt-lr-rota', label: L('Night Requests', 'Gece İstekleri', 'Nachtwünsche'), text: L('“23:05 NIGHT REQUESTS — L. AAMODT”. The name is struck through, and beside it in pencil: “P. SOLUM”.', '“23:05 GECE İSTEKLERİ — L. AAMODT”. İsmin üstü çizilmiş, yanına kurşunkalemle: “P. SOLUM”.', '„23:05 NACHTWÜNSCHE – L. AAMODT“. Der Name ist durchgestrichen, daneben mit Bleistift: „P. SOLUM“.'), x: 0.5, y: 0.5, facts: ['f-lr-rota-pencil'] },
        ],
      },
      {
        id: 'z-lr-backroom', label: L('Back room', 'Arka oda', 'Hinterzimmer'), shape: { kind: 'rect', x: 0.08, y: 0.5, w: 0.3, h: 0.22 },
        closeUp: {
          art: 'kaigata/backroom',
          text: L(
            'A bench, a gas ring, a kettle, a calendar from a ship chandler’s. Someone sat here a long while.',
            'Bir bank, bir ocak, bir çaydanlık, bir gemi malzemecisinin takvimi. Biri burada uzun süre oturmuş.',
            'Eine Bank, ein Gaskocher, ein Wasserkessel, ein Kalender von einem Schiffsausrüster. Hier hat jemand lange gesessen.',
          ),
        },
        details: [
          { id: 'dt-lr-tissues', label: L('On the bench', 'Bankın üstünde', 'Auf der Bank'), text: L('A cup of tea with lemon, cold, a heap of tissues and a lipstick mark. The porter’s pencil note on the calendar: “L. in here 22:20, poor thing.”', 'Limonlu, soğumuş bir fincan çay, bir yığın mendil ve bir ruj izi. Kapıcının takvime kurşunkalemle düştüğü not: “L. 22:20’den beri burada, zavallı.”', 'Eine Tasse Tee mit Zitrone, kalt, ein Haufen Taschentücher und ein Lippenstiftabdruck. Die Bleistiftnotiz des Pförtners auf dem Kalender: „L. hier drin 22:20, die Arme.“'), x: 0.5, y: 0.5, facts: ['f-lr-tissues'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-lr-news', art: 'kaigata/news',
    zones: [
      {
        id: 'z-lr-krisdesk', label: L('News desks', 'Haber masaları', 'Nachrichtentische'), shape: { kind: 'rect', x: 0.08, y: 0.12, w: 0.34, h: 0.2 },
        closeUp: {
          art: 'kaigata/krisdesk',
          text: L(
            'Two typewriters back to back, wire copy on a spike, the wall clock above. The younger desk has a drawer that does not quite shut.',
            'Sırt sırta iki daktilo, bir çiviye geçirilmiş ajans haberleri, üstte duvar saati. Gencin masasının tam kapanmayan bir çekmecesi var.',
            'Zwei Schreibmaschinen Rücken an Rücken, Agenturmeldungen auf einem Dorn, darüber die Wanduhr. Am jüngeren Tisch eine Schublade, die nicht ganz schließt.',
          ),
        },
        details: [
          { id: 'dt-lr-betting', label: L('The drawer', 'Çekmece', 'Die Schublade'), text: L('A month of trotting-track slips held with a rubber band, every one a loser.', 'Lastikle tutturulmuş bir aylık koşu pisti kuponu; hepsi kaybetmiş.', 'Die Wettscheine eines Monats von der Trabrennbahn, mit einem Gummiband zusammengehalten, jeder einzelne ein Verlust.'), x: 0.53, y: 0.34, facts: ['f-lr-betting'] },
        ],
      },
      {
        id: 'z-lr-pigeons', label: L('Pigeonholes', 'Personel gözleri', 'Postfächer'), shape: { kind: 'rect', x: 0.5, y: 0.1, w: 0.2, h: 0.16 }, hotspotId: 'h-lr-pigeons',
        closeUp: {
          art: 'kaigata/pigeons',
          text: L(
            'A wooden rack of pigeonholes, a name on brass under each. AAMODT, BYE, LIEN, SOLUM.',
            'Ahşap bir göz rafı, her birinin altında pirinç levhada bir isim. AAMODT, BYE, LIEN, SOLUM.',
            'Ein Holzregal mit Postfächern, unter jedem ein Name auf Messing. AAMODT, BYE, LIEN, SOLUM.',
          ),
        },
        details: [
          { id: 'dt-lr-lisebox', label: L('AAMODT', 'AAMODT', 'AAMODT'), text: L('A typed sheet from the station manager, folded once. In the corner, in blue biro: “seen — L.A. 14/10”.', 'İstasyon müdüründen gelmiş, bir kez katlanmış, daktiloyla yazılmış bir kâğıt. Köşesinde mavi tükenmez kalemle: “görüldü — L.A. 14/10”.', 'Ein getipptes Blatt vom Senderchef, einmal gefaltet. In der Ecke mit blauem Kuli: „gesehen – L.A. 14.10.“'), x: 0.24, y: 0.4, facts: ['f-lr-memo-seen'] },
          { id: 'dt-lr-odabox', label: L('LIEN', 'LIEN', 'LIEN'), text: L('A letter on headed paper in an envelope already opened: a final warning, dated 12 October, after a complaint by P. Solum.', 'Önceden açılmış bir zarfın içinde antetli kâğıda yazılmış bir mektup: P. Solum’un şikâyeti üzerine, 12 Ekim tarihli bir son uyarı.', 'Ein Brief auf Briefpapier des Senders, der Umschlag schon offen: eine letzte Abmahnung vom 12. Oktober, nach einer Beschwerde von P. Solum.'), x: 0.7, y: 0.4, facts: ['f-lr-warning'] },
        ],
      },
      {
        id: 'z-lr-studio1', label: L('Studio 1', '1 numaralı stüdyo', 'Studio 1'), shape: { kind: 'rect', x: 0.74, y: 0.12, w: 0.2, h: 0.3 },
        closeUp: {
          art: 'kaigata/studio1',
          text: L(
            'The news booth: one microphone, one chair, a log book chained to the desk.',
            'Haber kabini: bir mikrofon, bir sandalye, masaya zincirlenmiş bir kayıt defteri.',
            'Die Nachrichtenkabine: ein Mikrofon, ein Stuhl, ein Protokollbuch, ans Pult gekettet.',
          ),
        },
        details: [
          { id: 'dt-lr-newslog', label: L('The log book', 'Kayıt defteri', 'Das Protokollbuch'), text: L('“00:00–00:05 NEWS · read: K. Bye”, initialled.', '“00:00–00:05 HABERLER · okuyan: K. Bye”, parafla.', '„00:00–00:05 NACHRICHTEN · gelesen: K. Bye“, abgezeichnet.'), x: 0.5, y: 0.6, facts: ['f-lr-news-log'] },
        ],
      },
      {
        id: 'z-lr-stairs', label: L('Fire stairs', 'Yangın merdiveni', 'Feuertreppe'), shape: { kind: 'rect', x: 0.08, y: 0.66, w: 0.2, h: 0.26 },
        closeUp: {
          art: 'kaigata/stairs',
          text: L(
            'An iron landing outside a heavy door propped open with a fire bucket. Rain on the rail; below, the black water of the harbour.',
            'Bir yangın kovasıyla açık tutulan ağır bir kapının dışında demir bir sahanlık. Korkulukta yağmur; aşağıda limanın kara suyu.',
            'Ein eiserner Absatz vor einer schweren Tür, mit einem Löscheimer offen gehalten. Regen auf dem Geländer; unten das schwarze Hafenwasser.',
          ),
        },
        details: [
          { id: 'dt-lr-butts', label: L('The landing', 'Sahanlık', 'Der Absatz'), text: L('Two cigarette ends, fresh, one hand-rolled and one with a gold band. Two paper cups side by side on the step, one with a lipstick mark.', 'İki taze izmarit: biri sarma, biri altın yaldızlı. Basamakta yan yana iki karton bardak, birinde ruj izi.', 'Zwei Kippen, frisch, eine selbstgedreht, eine mit Goldrand. Zwei Pappbecher nebeneinander auf der Stufe, einer mit Lippenstift.'), x: 0.5, y: 0.6, facts: ['f-lr-stairs-butts'] },
        ],
      },
      {
        id: 'z-lr-canteen', label: L('Canteen board', 'Kantin panosu', 'Schwarzes Brett'), shape: { kind: 'rect', x: 0.5, y: 0.6, w: 0.2, h: 0.14 },
        closeUp: {
          art: 'kaigata/canteen',
          text: L(
            'A corkboard by the canteen hatch: a darts league, a lost umbrella, and the new schedule pinned dead centre.',
            'Kantin penceresinin yanında bir mantar pano: bir dart ligi, kayıp bir şemsiye ve tam ortaya iğnelenmiş yeni yayın akışı.',
            'Eine Korkwand an der Kantinendurchreiche: eine Dartliga, ein verlorener Schirm und genau in der Mitte der neue Sendeplan.',
          ),
        },
        details: [
          { id: 'dt-lr-schedule', label: L('The new schedule', 'Yeni yayın akışı', 'Der neue Sendeplan'), text: L('“FROM 1 NOVEMBER: Night Requests — P. Solum. Weekend mornings — L. Aamodt.” Someone has drawn a small cross by Peder’s name.', '“1 KASIM’DAN İTİBAREN: Gece İstekleri — P. Solum. Hafta sonu sabahları — L. Aamodt.” Biri Peder’in isminin yanına küçük bir çarpı çizmiş.', '„AB 1. NOVEMBER: Nachtwünsche – P. Solum. Wochenendmorgen – L. Aamodt.“ Jemand hat ein kleines Kreuz neben Peders Namen gemalt.'), x: 0.5, y: 0.5, facts: ['f-lr-memo'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-lr-flat', art: 'kaigata/flat',
    zones: [
      {
        id: 'z-lr-cabinet', label: L('Bathroom cabinet', 'Banyo dolabı', 'Badezimmerschrank'), shape: { kind: 'rect', x: 0.7, y: 0.1, w: 0.18, h: 0.16 },
        closeUp: {
          art: 'kaigata/cabinet',
          text: L(
            'A mirrored cabinet over the basin: razor, aspirin, a brown bottle of tablets with a chemist’s label.',
            'Lavabonun üstünde aynalı bir dolap: tıraş bıçağı, aspirin, eczane etiketli kahverengi bir hap şişesi.',
            'Ein Spiegelschrank über dem Waschbecken: Rasierer, Aspirin, eine braune Tablettenflasche mit Apothekenetikett.',
          ),
        },
        evidence: ['ev-lr-pills'],
        details: [],
      },
      {
        id: 'z-lr-bureau', label: L('Bureau', 'Yazı masası', 'Sekretär'), shape: { kind: 'rect', x: 0.08, y: 0.6, w: 0.3, h: 0.18 },
        closeUp: {
          art: 'kaigata/bureau',
          text: L(
            'A bureau under the window, the lid down: bills in a toast rack, a fountain pen, a desk diary open at this week.',
            'Pencerenin altında kapağı açık bir yazı masası: ekmek kızartma askısına dizilmiş faturalar, bir dolmakalem, bu haftada açık duran bir masa ajandası.',
            'Ein Sekretär unter dem Fenster, die Klappe unten: Rechnungen in einem Toastständer, ein Füller, ein Tischkalender, aufgeschlagen bei dieser Woche.',
          ),
        },
        evidence: ['ev-lr-diary'],
        details: [],
      },
      {
        id: 'z-lr-radiogram', label: L('Radiogram', 'Radyolu pikap', 'Musiktruhe'), shape: { kind: 'rect', x: 0.5, y: 0.62, w: 0.22, h: 0.16 },
        closeUp: {
          art: 'kaigata/radiogram',
          text: L(
            'A walnut radiogram, polished. On top, a row of photographs in frames.',
            'Cilalı, ceviz bir radyolu pikap. Üstünde bir sıra çerçeveli fotoğraf.',
            'Eine Musiktruhe aus Nussbaum, poliert. Obendrauf eine Reihe gerahmter Fotos.',
          ),
        },
        details: [
          { id: 'dt-lr-photo', label: L('A photograph', 'Bir fotoğraf', 'Ein Foto'), text: L('Two young people in front of a microphone, laughing. On the back: “Lise & me, first week, 2001.”', 'Bir mikrofonun önünde gülen iki genç. Arkasında: “Lise ve ben, ilk hafta, 2001.”', 'Zwei junge Leute vor einem Mikrofon, lachend. Auf der Rückseite: „Lise & ich, erste Woche, 2001.“'), x: 0.5, y: 0.4, facts: ['f-lr-photo'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-lr-house', art: 'kaigata/house',
    zones: [
      {
        id: 'z-lr-shelf', label: L('The shelf', 'Raf', 'Das Regal'), shape: { kind: 'rect', x: 0.08, y: 0.1, w: 0.26, h: 0.12 }, hotspotId: 'h-lr-shelf',
        closeUp: {
          art: 'kaigata/shelf',
          text: L(
            'A pine shelf over the worktop: oats, coffee, a tin of tea, and in the middle a jar of dark honey with a label tied round its neck.',
            'Tezgâhın üstünde çam bir raf: yulaf, kahve, bir teneke çay ve ortada, boynuna bir etiket bağlanmış koyu renkli bir kavanoz bal.',
            'Ein Kiefernregal über der Arbeitsplatte: Haferflocken, Kaffee, eine Teedose und in der Mitte ein Glas dunkler Honig mit einem Anhänger um den Hals.',
          ),
        },
        details: [
          { id: 'dt-lr-jar', label: L('The jar', 'Kavanoz', 'Das Glas'), text: L('Heather honey, Torget Helsekost, the price sticker still on. A third has gone, two spoonfuls at a time.', 'Funda balı, Torget Helsekost; fiyat etiketi hâlâ üstünde. Üçte biri bitmiş, ikişer kaşık.', 'Heidehonig, Torget Helsekost, das Preisschild klebt noch. Ein Drittel ist weg, immer zwei Löffel auf einmal.'), x: 0.42, y: 0.31, facts: ['f-lr-jar-new'] },
          { id: 'dt-lr-tag', label: L('The label', 'Etiket', 'Der Anhänger'), text: L('A brown luggage label on string, a man’s heavy capitals: “For the voice. — T.”', 'İpe bağlı kahverengi bir bagaj etiketi; bir erkeğin kalın büyük harfleri: “Ses için. — T.”', 'Ein brauner Kofferanhänger an einer Schnur, schwere Großbuchstaben einer Männerhand: „Für die Stimme. – T.“'), x: 0.56, y: 0.3, facts: ['f-lr-tag'] },
        ],
      },
      {
        id: 'z-lr-ktable', label: L('Kitchen table', 'Mutfak masası', 'Küchentisch'), shape: { kind: 'rect', x: 0.4, y: 0.3, w: 0.26, h: 0.18 },
        closeUp: {
          art: 'kaigata/ktable',
          text: L(
            'A scrubbed table, two chairs pulled out, two mugs. A transistor radio stands at the far end.',
            'Ovulmuş bir masa, dışarı çekilmiş iki sandalye, iki kupa. Masanın bir ucunda bir transistorlu radyo.',
            'Ein gescheuerter Tisch, zwei Stühle abgerückt, zwei Becher. Am anderen Ende steht ein Transistorradio.',
          ),
        },
        details: [
          { id: 'dt-lr-radio', label: L('The radio', 'Radyo', 'Das Radio'), text: L('Tuned to Radio Hallstedt. The volume wheel is turned as far as it will go.', 'Radio Hallstedt’e ayarlı. Ses düğmesi gidebildiği yere kadar çevrilmiş.', 'Auf Radio Hallstedt eingestellt. Das Lautstärkerad ist bis zum Anschlag aufgedreht.'), x: 0.66, y: 0.4, facts: ['f-lr-radio-tuned'] },
        ],
      },
      {
        id: 'z-lr-pegs', label: L('Pegs in the hall', 'Holdeki askılar', 'Haken im Flur'), shape: { kind: 'rect', x: 0.76, y: 0.12, w: 0.16, h: 0.2 }, hotspotId: 'h-lr-pegs',
        closeUp: {
          art: 'kaigata/pegs',
          text: L(
            'A row of pegs by the door: a woman’s raincoat, a man’s blue work jacket with a boatyard’s name on the back, a reel of electrical tape in its pocket.',
            'Kapının yanında bir sıra askı: bir kadın yağmurluğu, sırtında bir tersane adı yazan mavi bir erkek iş ceketi; cebinde bir makara elektrik bandı.',
            'Eine Reihe Haken an der Tür: ein Damenregenmantel, eine blaue Arbeitsjacke mit dem Namen einer Bootswerft auf dem Rücken, eine Rolle Isolierband in der Tasche.',
          ),
        },
        details: [
          { id: 'dt-lr-pocket', label: L('Jacket pocket', 'Ceket cebi', 'Jackentasche'), text: L('Under the tape, a till receipt folded in four: Torget Helsekost, Tuesday 13:40, heather honey, paid by card, T. AAMODT.', 'Bandın altında dörde katlanmış bir kasa fişi: Torget Helsekost, salı 13:40, funda balı, kartla ödenmiş, T. AAMODT.', 'Unter dem Isolierband ein Kassenbon, zweimal gefaltet: Torget Helsekost, Dienstag 13:40, Heidehonig, mit Karte bezahlt, T. AAMODT.'), x: 0.5, y: 0.6, facts: ['f-lr-receipt'] },
        ],
      },
      {
        id: 'z-lr-lbureau', label: L('Lise’s bureau', 'Lise’nin yazı masası', 'Lises Sekretär'), shape: { kind: 'rect', x: 0.76, y: 0.5, w: 0.16, h: 0.18 },
        closeUp: {
          art: 'kaigata/lbureau',
          text: L(
            'A small bureau with a key in the lock: scripts, request cards tied in years, a lawyer’s letter, a folder marked HOUSE.',
            'Kilidinde anahtar duran küçük bir yazı masası: metinler, yıllara göre bağlanmış istek kartları, bir avukat mektubu, üstünde EV yazan bir dosya.',
            'Ein kleiner Sekretär, der Schlüssel steckt: Manuskripte, Wunschkarten nach Jahren gebündelt, ein Anwaltsschreiben, eine Mappe mit der Aufschrift HAUS.',
          ),
        },
        details: [
          { id: 'dt-lr-deeds', label: L('The folder', 'Dosya', 'Die Mappe'), text: L('The deeds to Bakkevei 7, in the name of Lise Aamodt alone, passed to her from her parents in 2009.', 'Bakkevei 7’nin tapusu, yalnızca Lise Aamodt adına; 2009’da annesiyle babasından kendisine kalmış.', 'Die Grundbuchpapiere für Bakkevei 7, allein auf Lise Aamodt eingetragen, 2009 von ihren Eltern übergegangen.'), x: 0.5, y: 0.5, facts: ['f-lr-house-hers'] },
        ],
      },
      {
        id: 'z-lr-bin', label: L('Wheelie bin', 'Çöp kovası', 'Mülltonne'), shape: { kind: 'rect', x: 0.08, y: 0.78, w: 0.12, h: 0.12 }, hotspotId: 'h-lr-bin',
        closeUp: {
          art: 'kaigata/bin',
          text: L(
            'A green wheelie bin by the gate, the lid held down with a brick against the wind. Collection day is Thursday.',
            'Bahçe kapısının yanında yeşil, tekerlekli bir çöp kovası; kapağı rüzgâra karşı bir tuğlayla bastırılmış. Çöp günü perşembe.',
            'Eine grüne Mülltonne am Tor, der Deckel gegen den Wind mit einem Ziegel beschwert. Abholung ist donnerstags.',
          ),
        },
        details: [
          { id: 'dt-lr-oldjar', label: L('Near the top', 'Üste yakın', 'Fast oben'), text: L('A honey jar in a bread bag, the lid screwed on. The same shop’s label, and a third of the honey still in it.', 'Bir ekmek poşetinin içinde, kapağı vidalı bir bal kavanozu. Aynı dükkânın etiketi; balın üçte biri hâlâ içinde.', 'Ein Honigglas in einer Brottüte, der Deckel zugeschraubt. Dasselbe Ladenetikett, und noch ein Drittel Honig drin.'), x: 0.5, y: 0.4, facts: ['f-lr-old-jar'] },
        ],
      },
      {
        // opens with the search warrant
        id: 'z-lr-garage', label: L('The garage', 'Garaj', 'Die Garage'), shape: { kind: 'rect', x: 0.4, y: 0.66, w: 0.3, h: 0.26 }, hotspotId: 'h-lr-garage', locked: true,
        closeUp: {
          art: 'kaigata/garage',
          text: L(
            'A workbench, a vice, coils of cable, a boat engine under a sheet. On a shelf, cardboard boxes marked in marker: MOR — CLOTHES, MOR — KITCHEN, MOR — BATHROOM.',
            'Bir tezgâh, bir mengene, kangal kangal kablo, örtü altında bir tekne motoru. Bir rafta keçeli kalemle yazılmış karton kutular: ANNEM — GİYSİ, ANNEM — MUTFAK, ANNEM — BANYO.',
            'Eine Werkbank, ein Schraubstock, Kabelrollen, ein Bootsmotor unter einer Plane. Auf einem Brett Kartons, mit Marker beschriftet: MOR – KLEIDER, MOR – KÜCHE, MOR – BAD.',
          ),
        },
        details: [
          { id: 'dt-lr-box', label: L('MOR — BATHROOM', 'ANNEM — BANYO', 'MOR – BAD'), text: L('Hairbrush, a hot-water bottle, and a chemist’s bottle with a typed label, the lid off: G. Aamodt, digoxin, blue. Empty.', 'Saç fırçası, bir sıcak su torbası ve daktiloyla yazılmış etiketi olan, kapağı açık bir eczane şişesi: G. Aamodt, digoksin, mavi. Boş.', 'Haarbürste, eine Wärmflasche und eine Apothekenflasche mit getipptem Etikett, der Deckel ab: G. Aamodt, Digoxin, blau. Leer.'), x: 0.5, y: 0.5, facts: ['f-lr-gerd-bottle'] },
        ],
      },
    ],
  },
];
