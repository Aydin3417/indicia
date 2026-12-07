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
        id: 'z-lr-flask', label: L('Side table', 'Yan sehpa'), shape: { kind: 'rect', x: 0.58, y: 0.32, w: 0.12, h: 0.1 }, hotspotId: 'h-lr-flask',
        closeUp: {
          art: 'kaigata/flask',
          text: L(
            'A little table at the presenter’s right hand, ringed with old cup marks: a red tartan flask, a cup, a lemon squeezed flat, and a box of throat sweets nobody has opened.',
            'Sunucunun sağ elinin hizasında, eski fincan izleriyle halka halka olmuş küçük bir sehpa: kırmızı ekoseli bir termos, bir fincan, sıkılıp yassılmış bir limon ve kimsenin açmadığı bir kutu boğaz pastili.',
          ),
        },
        details: [
          { id: 'dt-lr-flask', label: L('The flask', 'Termos'), text: L('L.A. in white paint on the lid, chipped. Unscrewed, a finger of honey tea is left, and at the bottom a thick, cloudy sediment that does not move when you tilt it.', 'Kapağında beyaz boyayla, yer yer dökülmüş L.A. harfleri. Açınca dibinde bir parmak ballı çay kalmış; en altta, eğince kıpırdamayan kalın, bulanık bir tortu.'), x: 0.34, y: 0.42, facts: ['f-lr-flask-lise'] },
          { id: 'dt-lr-cup', label: L('The cup', 'Fincan'), text: L('Inside the cup, three dried brown rings, one inside the other, where it was filled and drunk down three times.', 'Fincanın içinde iç içe üç kurumuş kahverengi halka; üç kez doldurulup içilmiş.'), x: 0.72, y: 0.6, facts: ['f-lr-cup'] },
        ],
      },
      {
        id: 'z-lr-desk', label: L('Presenter’s desk', 'Sunucu masası'), shape: { kind: 'rect', x: 0.2, y: 0.3, w: 0.34, h: 0.18 },
        closeUp: {
          art: 'kaigata/desk',
          text: L(
            'A curved desk under a microphone on a sprung arm. Two turntables, a cartridge machine, a pile of listeners’ request cards held with a bulldog clip. The red ON AIR lamp over the door is dark now.',
            'Yaylı bir kola takılı mikrofonun altında kavisli bir masa. İki pikap, bir kartuş makinesi, mandalla tutturulmuş bir deste dinleyici istek kartı. Kapının üstündeki kırmızı YAYINDA lambası artık sönük.',
          ),
        },
        details: [
          { id: 'dt-lr-runout', label: L('Left turntable', 'Sol pikap'), text: L('Still turning. The needle sits in the run-out groove at the label, ticking once a revolution.', 'Hâlâ dönüyor. İğne etiketin dibindeki son olukta duruyor; her turda bir kez tıkırdıyor.'), x: 0.26, y: 0.4, facts: ['f-lr-runout'] },
          { id: 'dt-lr-sleeve', label: L('A record sleeve', 'Bir plak kılıfı'), text: L('Ravel, Boléro, 15’50. In Peder’s pencil on the back: “23:44 → news.”', 'Ravel, Boléro, 15’50. Arkasında Peder’in kurşunkalemiyle: “23:44 → haberler.”'), x: 0.7, y: 0.32, facts: ['f-lr-bolero'] },
        ],
      },
      {
        id: 'z-lr-chair', label: L('The chair', 'Koltuk'), shape: { kind: 'rect', x: 0.3, y: 0.54, w: 0.14, h: 0.14 }, hotspotId: 'h-lr-chair',
        closeUp: {
          art: 'kaigata/chair',
          text: L(
            'A swivel chair pushed back from the desk, turned to the door. A grey jacket hangs over its back, the pockets heavy.',
            'Masadan geri itilmiş, kapıya dönük döner bir koltuk. Arkalığında cepleri ağır, gri bir ceket asılı.',
          ),
        },
        details: [
          { id: 'dt-lr-pillbox', label: L('Inside pocket', 'İç cep'), text: L('A plastic pill box with the days of the week. TUE is open and empty. WED still holds one small yellow tablet.', 'Üstünde haftanın günleri yazan plastik bir ilaç kutusu. SAL gözü açık ve boş. ÇAR gözünde hâlâ küçük, sarı bir hap duruyor.'), x: 0.3, y: 0.36, facts: ['f-lr-pillbox'] },
          { id: 'dt-lr-leaflet', label: L('Folded paper', 'Katlanmış kâğıt'), text: L('The leaflet from the box, worn soft at the folds. One paragraph is underlined in biro: “Signs of too much: feeling sick, a very slow pulse, seeing things yellow.”', 'Kutudan çıkan prospektüs; katlarından yumuşamış. Bir paragrafın altı tükenmez kalemle çizilmiş: “Fazlasının belirtileri: bulantı, çok yavaş nabız, her şeyi sarı görmek.”'), x: 0.62, y: 0.3, facts: ['f-lr-leaflet'] },
          { id: 'dt-lr-wallet', label: L('The wallet', 'Cüzdan'), text: L('Behind the bank card, a slip in Peder’s small capitals: “K.B. — 30 000 — by 1 November.”', 'Banka kartının arkasında, Peder’in küçük büyük harfleriyle bir kâğıt: “K.B. — 30 000 — 1 Kasım’a kadar.”'), x: 0.5, y: 0.74, facts: ['f-lr-iou'] },
        ],
      },
      {
        id: 'z-lr-basket', label: L('Wastepaper basket', 'Çöp sepeti'), shape: { kind: 'rect', x: 0.1, y: 0.58, w: 0.1, h: 0.1 },
        closeUp: {
          art: 'kaigata/basket',
          text: L(
            'A metal basket by the desk leg, pulled close to the chair. Crumpled request cards on top, and under them a sour smell.',
            'Masa ayağının yanında, koltuğa doğru çekilmiş metal bir sepet. Üstte buruşturulmuş istek kartları, altlarında ekşi bir koku.',
          ),
        },
        details: [
          { id: 'dt-lr-sick', label: L('Underneath', 'Altında'), text: L('He has been sick into it, more than once. A wad of tissues. A paper cup crushed in one hand.', 'İçine kusmuş, birden fazla kez. Bir tomar mendil. Tek elle ezilmiş bir karton bardak.'), x: 0.5, y: 0.6, facts: ['f-lr-sick'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-lr-control', art: 'kaigata/control',
    zones: [
      {
        id: 'z-lr-console', label: L('Mixing desk', 'Miks masası'), shape: { kind: 'rect', x: 0.1, y: 0.3, w: 0.5, h: 0.18 },
        closeUp: {
          art: 'kaigata/console',
          text: L(
            'A long desk of faders, the studio channel still pushed up. Ashtray, empty; a lighter; a paper cup. One key at the end has a strip of tape across it.',
            'Uzun bir sürgü masası; stüdyo kanalı hâlâ yukarıda. Kül tablası boş; bir çakmak; bir karton bardak. Uçtaki bir düğmenin üstünden bir şerit bant geçirilmiş.',
          ),
        },
        details: [
          { id: 'dt-lr-talkback', label: L('The taped key', 'Bantlı düğme'), text: L('TALKBACK, held down with yellow tape. On the tape in felt-tip: “O.L. — back in 2”.', 'KONUŞMA düğmesi, sarı bir bantla bastırılmış. Bandın üstünde keçeli kalemle: “O.L. — 2 dk’ya dönerim”.'), x: 0.8, y: 0.44, facts: ['f-lr-talkback'] },
        ],
      },
      {
        id: 'z-lr-log', label: L('The clipboard', 'Pano'), shape: { kind: 'rect', x: 0.64, y: 0.32, w: 0.12, h: 0.14 },
        closeUp: {
          art: 'kaigata/log',
          text: L(
            'The programme log for Tuesday night on a clipboard, a line for every record and every word spoken, in two different pens.',
            'Salı gecesinin yayın akışı, bir panoya kıstırılmış; her plak ve konuşulan her söz için bir satır, iki farklı kalemle.',
          ),
        },
        evidence: ['ev-lr-proglog'],
        details: [],
      },
      {
        id: 'z-lr-tape', label: L('Logging recorder', 'Kayıt cihazı'), shape: { kind: 'rect', x: 0.78, y: 0.12, w: 0.14, h: 0.22 }, hotspotId: 'h-lr-recorder',
        closeUp: {
          art: 'kaigata/recorder',
          text: L(
            'A grey reel-to-reel machine in the corner, turning at its slowest speed. A label on the lid: “Off-air log. Keep 30 days. Do not stop.”',
            'Köşede, en yavaş hızında dönen gri, makaralı bir makine. Kapağında bir etiket: “Yayın kaydı. 30 gün sakla. Durdurma.”',
          ),
        },
        details: [],
      },
      {
        id: 'z-lr-glass', label: L('The window', 'Cam'), shape: { kind: 'rect', x: 0.1, y: 0.08, w: 0.6, h: 0.06 },
        closeUp: {
          art: 'kaigata/glass',
          text: L(
            'Double glass between the control room and Studio 2. From the technician’s chair you look straight at the presenter’s microphone.',
            'Reji odasıyla 2 numaralı stüdyo arasında çift cam. Teknisyen koltuğundan bakınca sunucunun mikrofonu tam karşında.',
          ),
        },
        details: [
          { id: 'dt-lr-view', label: L('From the back door', 'Arka kapıdan'), text: L('You stand at the door to the back corridor and the fire stairs. From here the glass shows only the ceiling of the studio.', 'Arka koridora ve yangın merdivenine açılan kapının önünde duruyorsun. Buradan cam yalnızca stüdyonun tavanını gösteriyor.'), x: 0.8, y: 0.6, facts: ['f-lr-desk-view'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-lr-lodge', art: 'kaigata/lodge',
    zones: [
      {
        id: 'z-lr-lodgedesk', label: L('Porter’s desk', 'Kapıcı masası'), shape: { kind: 'rect', x: 0.08, y: 0.12, w: 0.3, h: 0.18 }, hotspotId: 'h-lr-pad',
        closeUp: {
          art: 'kaigata/lodgedesk',
          text: L(
            'Behind the hatch: the signing-in book, a mug of pencils, a radio turned low, and a lined pad with the top sheet still on it.',
            'Gişe penceresinin arkasında: giriş defteri, kalemlerle dolu bir kupa, sesi kısılmış bir radyo ve en üst yaprağı hâlâ üstünde duran çizgili bir bloknot.',
          ),
        },
        details: [
          { id: 'dt-lr-pad', label: L('The pad', 'Bloknot'), text: L('A note in a woman’s quick hand, the pen pressed hard.', 'Bir kadının hızlı el yazısıyla, kalemi sertçe bastırarak yazılmış bir not.'), x: 0.7, y: 0.6, facts: ['f-lr-pad-note'] },
        ],
      },
      {
        id: 'z-lr-switch', label: L('Switchboard', 'Santral'), shape: { kind: 'rect', x: 0.42, y: 0.12, w: 0.2, h: 0.16 },
        closeUp: {
          art: 'kaigata/switch',
          text: L(
            'An old cord switchboard, kept because the porter refuses to learn the new one. Beside it, a call sheet in his square figures.',
            'Kapıcı yenisini öğrenmeyi reddettiği için tutulan eski, fişli bir santral. Yanında, onun köşeli rakamlarıyla bir arama çizelgesi.',
          ),
        },
        evidence: ['ev-lr-switchlog'],
        details: [],
      },
      {
        id: 'z-lr-rota', label: L('Duty board', 'Nöbet panosu'), shape: { kind: 'rect', x: 0.7, y: 0.12, w: 0.22, h: 0.14 },
        closeUp: {
          art: 'kaigata/rota',
          text: L(
            'A whiteboard on the corridor wall: tonight’s names against each programme, in marker.',
            'Koridor duvarında bir beyaz tahta: bu gecenin isimleri, her programın karşısına keçeli kalemle yazılmış.',
          ),
        },
        details: [
          { id: 'dt-lr-rota', label: L('Night Requests', 'Gece İstekleri'), text: L('“23:05 NIGHT REQUESTS — L. AAMODT”. The name is struck through, and beside it in pencil: “P. SOLUM”.', '“23:05 GECE İSTEKLERİ — L. AAMODT”. İsmin üstü çizilmiş, yanına kurşunkalemle: “P. SOLUM”.'), x: 0.5, y: 0.5, facts: ['f-lr-rota-pencil'] },
        ],
      },
      {
        id: 'z-lr-backroom', label: L('Back room', 'Arka oda'), shape: { kind: 'rect', x: 0.08, y: 0.5, w: 0.3, h: 0.22 },
        closeUp: {
          art: 'kaigata/backroom',
          text: L(
            'A bench, a gas ring, a kettle, a calendar from a ship chandler’s. Someone sat here a long while.',
            'Bir bank, bir ocak, bir çaydanlık, bir gemi malzemecisinin takvimi. Biri burada uzun süre oturmuş.',
          ),
        },
        details: [
          { id: 'dt-lr-tissues', label: L('On the bench', 'Bankın üstünde'), text: L('A cup of tea with lemon, cold, a heap of tissues and a lipstick mark. The porter’s pencil note on the calendar: “L. in here 22:20, poor thing.”', 'Limonlu, soğumuş bir fincan çay, bir yığın mendil ve bir ruj izi. Kapıcının takvime kurşunkalemle düştüğü not: “L. 22:20’den beri burada, zavallı.”'), x: 0.5, y: 0.5, facts: ['f-lr-tissues'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-lr-news', art: 'kaigata/news',
    zones: [
      {
        id: 'z-lr-krisdesk', label: L('News desks', 'Haber masaları'), shape: { kind: 'rect', x: 0.08, y: 0.12, w: 0.34, h: 0.2 },
        closeUp: {
          art: 'kaigata/krisdesk',
          text: L(
            'Two typewriters back to back, wire copy on a spike, the wall clock above. The younger desk has a drawer that does not quite shut.',
            'Sırt sırta iki daktilo, bir çiviye geçirilmiş ajans haberleri, üstte duvar saati. Gencin masasının tam kapanmayan bir çekmecesi var.',
          ),
        },
        details: [
          { id: 'dt-lr-betting', label: L('The drawer', 'Çekmece'), text: L('A month of trotting-track slips held with a rubber band, every one a loser.', 'Lastikle tutturulmuş bir aylık koşu pisti kuponu; hepsi kaybetmiş.'), x: 0.7, y: 0.7, facts: ['f-lr-betting'] },
        ],
      },
      {
        id: 'z-lr-pigeons', label: L('Pigeonholes', 'Personel gözleri'), shape: { kind: 'rect', x: 0.5, y: 0.1, w: 0.2, h: 0.16 }, hotspotId: 'h-lr-pigeons',
        closeUp: {
          art: 'kaigata/pigeons',
          text: L(
            'A wooden rack of pigeonholes, a name on brass under each. AAMODT, BYE, LIEN, SOLUM.',
            'Ahşap bir göz rafı, her birinin altında pirinç levhada bir isim. AAMODT, BYE, LIEN, SOLUM.',
          ),
        },
        details: [
          { id: 'dt-lr-lisebox', label: L('AAMODT', 'AAMODT'), text: L('A typed sheet from the station manager, folded once. In the corner, in blue biro: “seen — L.A. 14/10”.', 'İstasyon müdüründen gelmiş, bir kez katlanmış, daktiloyla yazılmış bir kâğıt. Köşesinde mavi tükenmez kalemle: “görüldü — L.A. 14/10”.'), x: 0.24, y: 0.4, facts: ['f-lr-memo-seen'] },
          { id: 'dt-lr-odabox', label: L('LIEN', 'LIEN'), text: L('A letter on headed paper in an envelope already opened: a final warning, dated 12 October, after a complaint by P. Solum.', 'Önceden açılmış bir zarfın içinde antetli kâğıda yazılmış bir mektup: P. Solum’un şikâyeti üzerine, 12 Ekim tarihli bir son uyarı.'), x: 0.7, y: 0.4, facts: ['f-lr-warning'] },
        ],
      },
      {
        id: 'z-lr-studio1', label: L('Studio 1', '1 numaralı stüdyo'), shape: { kind: 'rect', x: 0.74, y: 0.12, w: 0.2, h: 0.3 },
        closeUp: {
          art: 'kaigata/studio1',
          text: L(
            'The news booth: one microphone, one chair, a log book chained to the desk.',
            'Haber kabini: bir mikrofon, bir sandalye, masaya zincirlenmiş bir kayıt defteri.',
          ),
        },
        details: [
          { id: 'dt-lr-newslog', label: L('The log book', 'Kayıt defteri'), text: L('“00:00–00:05 NEWS · read: K. Bye”, initialled.', '“00:00–00:05 HABERLER · okuyan: K. Bye”, parafla.'), x: 0.5, y: 0.6, facts: ['f-lr-news-log'] },
        ],
      },
      {
        id: 'z-lr-stairs', label: L('Fire stairs', 'Yangın merdiveni'), shape: { kind: 'rect', x: 0.08, y: 0.66, w: 0.2, h: 0.26 },
        closeUp: {
          art: 'kaigata/stairs',
          text: L(
            'An iron landing outside a heavy door propped open with a fire bucket. Rain on the rail; below, the black water of the harbour.',
            'Bir yangın kovasıyla açık tutulan ağır bir kapının dışında demir bir sahanlık. Korkulukta yağmur; aşağıda limanın kara suyu.',
          ),
        },
        details: [
          { id: 'dt-lr-butts', label: L('The landing', 'Sahanlık'), text: L('Two cigarette ends, fresh, one hand-rolled and one with a gold band. Two paper cups side by side on the step, one with a lipstick mark.', 'İki taze izmarit: biri sarma, biri altın yaldızlı. Basamakta yan yana iki karton bardak, birinde ruj izi.'), x: 0.5, y: 0.6, facts: ['f-lr-stairs-butts'] },
        ],
      },
      {
        id: 'z-lr-canteen', label: L('Canteen board', 'Kantin panosu'), shape: { kind: 'rect', x: 0.5, y: 0.6, w: 0.2, h: 0.14 },
        closeUp: {
          art: 'kaigata/canteen',
          text: L(
            'A corkboard by the canteen hatch: a darts league, a lost umbrella, and the new schedule pinned dead centre.',
            'Kantin penceresinin yanında bir mantar pano: bir dart ligi, kayıp bir şemsiye ve tam ortaya iğnelenmiş yeni yayın akışı.',
          ),
        },
        details: [
          { id: 'dt-lr-schedule', label: L('The new schedule', 'Yeni yayın akışı'), text: L('“FROM 1 NOVEMBER: Night Requests — P. Solum. Weekend mornings — L. Aamodt.” Someone has drawn a small cross by Peder’s name.', '“1 KASIM’DAN İTİBAREN: Gece İstekleri — P. Solum. Hafta sonu sabahları — L. Aamodt.” Biri Peder’in isminin yanına küçük bir çarpı çizmiş.'), x: 0.5, y: 0.5, facts: ['f-lr-memo'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-lr-flat', art: 'kaigata/flat',
    zones: [
      {
        id: 'z-lr-cabinet', label: L('Bathroom cabinet', 'Banyo dolabı'), shape: { kind: 'rect', x: 0.7, y: 0.1, w: 0.18, h: 0.16 },
        closeUp: {
          art: 'kaigata/cabinet',
          text: L(
            'A mirrored cabinet over the basin: razor, aspirin, a brown bottle of tablets with a chemist’s label.',
            'Lavabonun üstünde aynalı bir dolap: tıraş bıçağı, aspirin, eczane etiketli kahverengi bir hap şişesi.',
          ),
        },
        evidence: ['ev-lr-pills'],
        details: [],
      },
      {
        id: 'z-lr-bureau', label: L('Bureau', 'Yazı masası'), shape: { kind: 'rect', x: 0.08, y: 0.6, w: 0.3, h: 0.18 },
        closeUp: {
          art: 'kaigata/bureau',
          text: L(
            'A bureau under the window, the lid down: bills in a toast rack, a fountain pen, a desk diary open at this week.',
            'Pencerenin altında kapağı açık bir yazı masası: ekmek kızartma askısına dizilmiş faturalar, bir dolmakalem, bu haftada açık duran bir masa ajandası.',
          ),
        },
        evidence: ['ev-lr-diary'],
        details: [],
      },
      {
        id: 'z-lr-radiogram', label: L('Radiogram', 'Radyolu pikap'), shape: { kind: 'rect', x: 0.5, y: 0.62, w: 0.22, h: 0.16 },
        closeUp: {
          art: 'kaigata/radiogram',
          text: L(
            'A walnut radiogram, polished. On top, a row of photographs in frames.',
            'Cilalı, ceviz bir radyolu pikap. Üstünde bir sıra çerçeveli fotoğraf.',
          ),
        },
        details: [
          { id: 'dt-lr-photo', label: L('A photograph', 'Bir fotoğraf'), text: L('Two young people in front of a microphone, laughing. On the back: “Lise & me, first week, 2001.”', 'Bir mikrofonun önünde gülen iki genç. Arkasında: “Lise ve ben, ilk hafta, 2001.”'), x: 0.5, y: 0.4, facts: ['f-lr-photo'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-lr-house', art: 'kaigata/house',
    zones: [
      {
        id: 'z-lr-shelf', label: L('The shelf', 'Raf'), shape: { kind: 'rect', x: 0.08, y: 0.1, w: 0.26, h: 0.12 }, hotspotId: 'h-lr-shelf',
        closeUp: {
          art: 'kaigata/shelf',
          text: L(
            'A pine shelf over the worktop: oats, coffee, a tin of tea, and in the middle a jar of dark honey with a label tied round its neck.',
            'Tezgâhın üstünde çam bir raf: yulaf, kahve, bir teneke çay ve ortada, boynuna bir etiket bağlanmış koyu renkli bir kavanoz bal.',
          ),
        },
        details: [
          { id: 'dt-lr-jar', label: L('The jar', 'Kavanoz'), text: L('Heather honey, Torget Helsekost, the price sticker still on. A third has gone, two spoonfuls at a time.', 'Funda balı, Torget Helsekost; fiyat etiketi hâlâ üstünde. Üçte biri bitmiş, ikişer kaşık.'), x: 0.42, y: 0.5, facts: ['f-lr-jar-new'] },
          { id: 'dt-lr-tag', label: L('The label', 'Etiket'), text: L('A brown luggage label on string, a man’s heavy capitals: “For the voice. — T.”', 'İpe bağlı kahverengi bir bagaj etiketi; bir erkeğin kalın büyük harfleri: “Ses için. — T.”'), x: 0.7, y: 0.3, facts: ['f-lr-tag'] },
        ],
      },
      {
        id: 'z-lr-ktable', label: L('Kitchen table', 'Mutfak masası'), shape: { kind: 'rect', x: 0.4, y: 0.3, w: 0.26, h: 0.18 },
        closeUp: {
          art: 'kaigata/ktable',
          text: L(
            'A scrubbed table, two chairs pulled out, two mugs. A transistor radio stands at the far end.',
            'Ovulmuş bir masa, dışarı çekilmiş iki sandalye, iki kupa. Masanın bir ucunda bir transistorlu radyo.',
          ),
        },
        details: [
          { id: 'dt-lr-radio', label: L('The radio', 'Radyo'), text: L('Tuned to Radio Hallstedt. The volume wheel is turned as far as it will go.', 'Radio Hallstedt’e ayarlı. Ses düğmesi gidebildiği yere kadar çevrilmiş.'), x: 0.8, y: 0.4, facts: ['f-lr-radio-tuned'] },
        ],
      },
      {
        id: 'z-lr-pegs', label: L('Pegs in the hall', 'Holdeki askılar'), shape: { kind: 'rect', x: 0.76, y: 0.12, w: 0.16, h: 0.2 }, hotspotId: 'h-lr-pegs',
        closeUp: {
          art: 'kaigata/pegs',
          text: L(
            'A row of pegs by the door: a woman’s raincoat, a man’s blue work jacket with a boatyard’s name on the back, a reel of electrical tape in its pocket.',
            'Kapının yanında bir sıra askı: bir kadın yağmurluğu, sırtında bir tersane adı yazan mavi bir erkek iş ceketi; cebinde bir makara elektrik bandı.',
          ),
        },
        details: [
          { id: 'dt-lr-pocket', label: L('Jacket pocket', 'Ceket cebi'), text: L('Under the tape, a till receipt folded in four: Torget Helsekost, Tuesday 13:40, heather honey, paid by card, T. AAMODT.', 'Bandın altında dörde katlanmış bir kasa fişi: Torget Helsekost, salı 13:40, funda balı, kartla ödenmiş, T. AAMODT.'), x: 0.5, y: 0.6, facts: ['f-lr-receipt'] },
        ],
      },
      {
        id: 'z-lr-lbureau', label: L('Lise’s bureau', 'Lise’nin yazı masası'), shape: { kind: 'rect', x: 0.76, y: 0.5, w: 0.16, h: 0.18 },
        closeUp: {
          art: 'kaigata/lbureau',
          text: L(
            'A small bureau with a key in the lock: scripts, request cards tied in years, a lawyer’s letter, a folder marked HOUSE.',
            'Kilidinde anahtar duran küçük bir yazı masası: metinler, yıllara göre bağlanmış istek kartları, bir avukat mektubu, üstünde EV yazan bir dosya.',
          ),
        },
        details: [
          { id: 'dt-lr-deeds', label: L('The folder', 'Dosya'), text: L('The deeds to Bakkevei 7, in the name of Lise Aamodt alone, passed to her from her parents in 2009.', 'Bakkevei 7’nin tapusu, yalnızca Lise Aamodt adına; 2009’da annesiyle babasından kendisine kalmış.'), x: 0.5, y: 0.5, facts: ['f-lr-house-hers'] },
        ],
      },
      {
        id: 'z-lr-bin', label: L('Wheelie bin', 'Çöp kovası'), shape: { kind: 'rect', x: 0.08, y: 0.78, w: 0.12, h: 0.12 }, hotspotId: 'h-lr-bin',
        closeUp: {
          art: 'kaigata/bin',
          text: L(
            'A green wheelie bin by the gate, the lid held down with a brick against the wind. Collection day is Thursday.',
            'Bahçe kapısının yanında yeşil, tekerlekli bir çöp kovası; kapağı rüzgâra karşı bir tuğlayla bastırılmış. Çöp günü perşembe.',
          ),
        },
        details: [
          { id: 'dt-lr-oldjar', label: L('Near the top', 'Üste yakın'), text: L('A honey jar in a bread bag, the lid screwed on. The same shop’s label, and a third of the honey still in it.', 'Bir ekmek poşetinin içinde, kapağı vidalı bir bal kavanozu. Aynı dükkânın etiketi; balın üçte biri hâlâ içinde.'), x: 0.5, y: 0.4, facts: ['f-lr-old-jar'] },
        ],
      },
      {
        // opens with the search warrant
        id: 'z-lr-garage', label: L('The garage', 'Garaj'), shape: { kind: 'rect', x: 0.4, y: 0.66, w: 0.3, h: 0.26 }, hotspotId: 'h-lr-garage', locked: true,
        closeUp: {
          art: 'kaigata/garage',
          text: L(
            'A workbench, a vice, coils of cable, a boat engine under a sheet. On a shelf, cardboard boxes marked in marker: MOR — CLOTHES, MOR — KITCHEN, MOR — BATHROOM.',
            'Bir tezgâh, bir mengene, kangal kangal kablo, örtü altında bir tekne motoru. Bir rafta keçeli kalemle yazılmış karton kutular: ANNEM — GİYSİ, ANNEM — MUTFAK, ANNEM — BANYO.',
          ),
        },
        details: [
          { id: 'dt-lr-box', label: L('MOR — BATHROOM', 'ANNEM — BANYO'), text: L('Hairbrush, a hot-water bottle, and a chemist’s bottle with a typed label, the lid off: G. Aamodt, digoxin, blue. Empty.', 'Saç fırçası, bir sıcak su torbası ve daktiloyla yazılmış etiketi olan, kapağı açık bir eczane şişesi: G. Aamodt, digoksin, mavi. Boş.'), x: 0.5, y: 0.5, facts: ['f-lr-gerd-bottle'] },
        ],
      },
    ],
  },
];
