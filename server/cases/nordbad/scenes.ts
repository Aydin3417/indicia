// SERVER-ONLY. First Snow — v2 scenes: zones on the 0..1 canvas (they match the plans in places.ts), close-up cards
// and their details. Art keys: scenes "nordbad/<room>", close-ups by zone id (docs/art/nordbad.md).
// Close-up and detail texts describe; they never conclude (gameplay review §1b).
import type { SceneDef } from '../../engine/types.ts';
import { L } from '../text.ts';

export const scenes: SceneDef[] = [
  {
    locationId: 'loc-nb-deck', art: 'nordbad/deck',
    zones: [
      {
        id: 'z-nb-ladder', label: L('Ladder and gate', 'Merdiven ve kapı'), shape: { kind: 'rect', x: 0.82, y: 0.44, w: 0.1, h: 0.16 }, hotspotId: 'h-nb-gate',
        closeUp: {
          art: 'nordbad/ladder',
          text: L(
            'A steel ladder going down into black water. At the top, a waist-high gate with a keypad on the deck side, a plain handle on the sea side and a small grey box that prints.',
            'Kara suya inen çelik bir merdiven. Başında bel hizasında bir kapı: güverte tarafında bir tuş takımı, deniz tarafında sade bir kol ve her açılışı kâğıda basan küçük gri bir kutu.',
          ),
        },
        details: [
          { id: 'dt-nb-rungs', label: L('The rungs', 'Basamaklar'), text: L('The top three rungs wear a skin of ice. Below them the steel is wet, black and clean.', 'Üstteki üç basamak ince bir buz tabakasıyla kaplı. Altında çelik ıslak, kara ve temiz.'), x: 0.5, y: 0.66, facts: ['f-nb-iced'] },
        ],
      },
      {
        id: 'z-nb-bench', label: L('Bench by the ladder', 'Merdivenin yanındaki bank'), shape: { kind: 'rect', x: 0.62, y: 0.2, w: 0.14, h: 0.08 },
        closeUp: {
          art: 'nordbad/bench',
          text: L(
            'A slatted bench against the wall. Under a smooth crust of snow, the shape of something folded and a pair of something beside it.',
            'Duvara dayalı çıtalı bir bank. Pürüzsüz bir kar kabuğunun altında katlanmış bir şeyin biçimi ve yanında bir çift şey daha.',
          ),
        },
        details: [
          { id: 'dt-nb-towel', label: L('Under the snow', 'Karın altında'), text: L('Lift the crust: a blue club towel, folded, dry underneath, and rubber slippers, dry inside. Until you touched it the snow on them was whole.', 'Kabuğu kaldır: katlanmış mavi bir kulüp havlusu, altı kuru; içi kuru lastik terlikler. Sen dokunana kadar üstlerindeki kar bütündü.'), x: 0.5, y: 0.5, facts: ['f-nb-towel-under'] },
        ],
      },
      {
        id: 'z-nb-hooks', label: L('Pegs by the gate', 'Kapının yanındaki çiviler'), shape: { kind: 'rect', x: 0.62, y: 0.64, w: 0.14, h: 0.08 }, hotspotId: 'h-nb-hooks',
        closeUp: {
          art: 'nordbad/hooks',
          text: L(
            'Two iron pegs on the wall, each with a painted word above it: LIFEBUOY and HOOK. A long wooden boat hook hangs on one, an orange lifebuoy on the other.',
            'Duvarda iki demir çivi, her birinin üstünde boyayla yazılmış bir kelime: CAN SİMİDİ ve KANCA. Birinde uzun, tahta saplı bir kanca, ötekinde turuncu bir can simidi asılı.',
          ),
        },
        details: [
          { id: 'dt-nb-pegs', label: L('The words', 'Yazılar'), text: L('The hook hangs under LIFEBUOY. The lifebuoy hangs under HOOK.', 'Kanca CAN SİMİDİ yazısının altında asılı. Can simidi de KANCA yazısının altında.'), x: 0.3, y: 0.3, facts: ['f-nb-hook-peg'] },
          { id: 'dt-nb-hookhead', label: L('The hook', 'Kanca'), text: L('The shaft is grey with dried salt from end to end. The iron head is bright, with a smear of lint caught on its point.', 'Sapı baştan sona kurumuş tuzdan grileşmiş. Demir başı ise parlıyor; ucuna bir tutam pamuk tiftiği takılmış.'), x: 0.7, y: 0.58, facts: ['f-nb-hook-wiped'] },
        ],
      },
      {
        id: 'z-nb-stove', label: L('The sauna', 'Sauna'), shape: { kind: 'rect', x: 0.1, y: 0.14, w: 0.22, h: 0.24 },
        closeUp: {
          art: 'nordbad/stove',
          text: L(
            'A small cedar sauna, its benches still warm to the hand. A black iron wood stove with a glass door, a basket of birch logs beside it, a brass plate riveted to the side.',
            'Sedir kaplı küçük bir sauna; bankları hâlâ elini ısıtıyor. Cam kapaklı siyah dökme demir bir odun sobası, yanında bir sepet huş odunu, yan tarafına perçinlenmiş pirinç bir levha.',
          ),
        },
        details: [
          { id: 'dt-nb-plate', label: L('The brass plate', 'Pirinç levha'), text: L('“Nordovn 9 kW. From cold to 80 °C in about 60 minutes.”', '“Nordovn 9 kW. Soğuktan 80 °C’ye yaklaşık 60 dakikada.”'), x: 0.74, y: 0.42, facts: ['f-nb-hour-to-heat'] },
          { id: 'dt-nb-ash', label: L('The ash pan', 'Kül tablası'), text: L('Pulled out, the ash pan is heaped to the lip with grey ash and a few red crumbs of ember.', 'Dışarı çekilince kül tablasının ağzına kadar gri külle ve birkaç kırmızı kor parçasıyla dolu olduğu görülüyor.'), x: 0.4, y: 0.82, facts: ['f-nb-ash-full'] },
        ],
      },
      {
        id: 'z-nb-thermo', label: L('Thermometer', 'Termometre'), shape: { kind: 'rect', x: 0.34, y: 0.14, w: 0.06, h: 0.08 }, hotspotId: 'h-nb-thermo',
        closeUp: {
          art: 'nordbad/thermo',
          text: L('A small white box on the sauna wall with a probe through the cedar and a green light that blinks.', 'Sauna duvarında, sediri delip geçen bir sondası ve yanıp sönen yeşil bir ışığı olan küçük beyaz bir kutu.'),
        },
        details: [
          { id: 'dt-nb-sticker', label: L('The sticker', 'Etiket'), text: L('“Is it warm? A reading every 10 minutes, in the Nordbad app. Login: the treasurer.”', '“Sıcak mı? Her 10 dakikada bir ölçüm, Nordbad uygulamasında. Şifre: saymanda.”'), x: 0.5, y: 0.72, facts: ['f-nb-thermo-logs'] },
        ],
      },
      {
        id: 'z-nb-rail', label: L('Deck rail', 'Güverte korkuluğu'), shape: { kind: 'rect', x: 0.6, y: 0.82, w: 0.3, h: 0.06 },
        closeUp: {
          art: 'nordbad/rail',
          text: L('The sea rail of the deck, trodden snow below it, a strip of police tape tied to a post.', 'Güvertenin denize bakan korkuluğu; altında çiğnenmiş kar, bir direğe bağlanmış bir şerit polis bandı.'),
        },
        details: [
          { id: 'dt-nb-bottle', label: L('The bottle', 'Şişe'), text: L('A half bottle of aquavit on the flat of the rail. Nearly full. The cap screwed on tight.', 'Korkuluğun düz yerinde yarımlık bir akvavit şişesi. Neredeyse dolu. Kapağı sıkıca kapatılmış.'), x: 0.62, y: 0.4, facts: ['f-nb-aquavit'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-nb-club', art: 'nordbad/club',
    zones: [
      {
        id: 'z-nb-book', label: L('Members’ book', 'Üye defteri'), shape: { kind: 'rect', x: 0.06, y: 0.7, w: 0.2, h: 0.14 }, hotspotId: 'h-nb-book',
        closeUp: {
          art: 'nordbad/book',
          text: L('A long ledger on a shelf by the door, a pencil on a string, a page for every swim.', 'Kapının yanındaki rafta uzun bir defter, ipe bağlı bir kurşun kalem, her yüzüş için bir sayfa.'),
        },
        details: [],
      },
      {
        id: 'z-nb-desk', label: L('Tor’s desk', 'Tor’un masası'), shape: { kind: 'rect', x: 0.06, y: 0.08, w: 0.3, h: 0.2 },
        closeUp: {
          art: 'nordbad/desk',
          text: L('A pilot’s desk: tide tables under glass, a brass barometer, a diary open at the week, an envelope propped against the lamp.', 'Bir kılavuz kaptanın masası: camın altında gelgit çizelgeleri, pirinç bir barometre, bu haftada açık bir ajanda, lambaya dayanmış bir zarf.'),
        },
        details: [
          { id: 'dt-nb-diary', label: L('The diary', 'Ajanda'), text: L('Sunday’s square, in square capitals: “MEMORIAL 11:00. Tell H. all of it. Speak to him first.”', 'Pazar gününün kutusunda, köşeli büyük harflerle: “ANMA 11:00. H.’ye her şeyi anlat. Önce onunla konuş.”'), x: 0.3, y: 0.4, facts: ['f-nb-tell-h'] },
          { id: 'dt-nb-envelope', label: L('The envelope', 'Zarf'), text: L('“Henny”, in ink, in the same hand. The flap is open. There is nothing inside.', 'Aynı el yazısıyla, mürekkeple “Henny”. Kapağı açık. İçinde hiçbir şey yok.'), x: 0.74, y: 0.36, facts: ['f-nb-envelope-empty'] },
        ],
      },
      {
        id: 'z-nb-notice', label: L('Noticeboard', 'İlan panosu'), shape: { kind: 'rect', x: 0.4, y: 0.5, w: 0.2, h: 0.06 },
        closeUp: {
          art: 'nordbad/notice',
          text: L('A cork board in the corridor: a printed notice with a black border, a yellowed newspaper cutting, a typed club notice and the sauna rota.', 'Koridorda bir mantar pano: siyah çerçeveli basılı bir duyuru, sararmış bir gazete kupürü, daktiloyla yazılmış bir kulüp duyurusu ve sauna nöbet çizelgesi.'),
        },
        details: [
          { id: 'dt-nb-memorial', label: L('The black border', 'Siyah çerçeve'), text: L('“MEMORIAL SWIM · Sunday 13 December, 11:00, at the ladder · Elias Sørli, 1994–2009 · All members welcome.”', '“ANMA YÜZÜŞÜ · 13 Aralık Pazar, 11:00, merdivende · Elias Sørli, 1994–2009 · Bütün üyeler davetlidir.”'), x: 0.2, y: 0.34, facts: ['f-nb-memorial'] },
          { id: 'dt-nb-cutting', label: L('The cutting', 'Kupür'), text: L('Hallstedt Posten, December 2009: “Boy, 15, drowns at Nordbad. Chairman: ‘I was on the ladder. I stepped away for ten minutes.’”', 'Hallstedt Posten, Aralık 2009: “Nordbad’da 15 yaşında bir çocuk boğuldu. Kulüp başkanı: ‘Merdivende bendim. On dakikalığına ayrıldım.’”'), x: 0.5, y: 0.6, facts: ['f-nb-elias-2009'] },
          { id: 'dt-nb-ban', label: L('The club notice', 'Kulüp duyurusu'), text: L('“Solo night swimming is banned. M. Ek is suspended from night swims until further notice. — T.B., November.”', '“Gece tek başına yüzmek yasaktır. M. Ek ikinci bir duyuruya kadar gece yüzüşlerinden men edilmiştir. — T.B., kasım.”'), x: 0.8, y: 0.3, facts: ['f-nb-marit-banned'] },
          { id: 'dt-nb-rota', label: L('Sauna rota', 'Sauna çizelgesi'), text: L('December. Thursday evening: V.S. Friday morning, 06:00: V.S.', 'Aralık. Perşembe akşamı: V.S. Cuma sabahı, 06:00: V.S.'), x: 0.82, y: 0.76, facts: ['f-nb-rota-thufri'] },
        ],
      },
      {
        // opens once the player knows what Sunday is for
        id: 'z-nb-archive', label: L('The cupboard', 'Dolap'), shape: { kind: 'rect', x: 0.4, y: 0.08, w: 0.16, h: 0.2 }, requires: { deductions: ['d-nb-elias'] },
        closeUp: {
          art: 'nordbad/archive',
          text: L('A cupboard of ring binders, one for every year since 1995. The spine of 2009 is the only one that has been taken out often.', 'İçinde 1995’ten beri her yıl için bir klasör olan bir dolap. Sık sık çıkarıldığı belli olan tek sırt 2009’unki.'),
        },
        details: [
          { id: 'dt-nb-rota2009', label: L('December 2009', 'Aralık 2009'), text: L('The ladder rota. Monday 14th, night swim: “Ladder: V. Strand.” In the margin, in another ink and much later, a small cross.', 'Merdiven nöbet çizelgesi. 14 Aralık Pazartesi, gece yüzüşü: “Merdiven: V. Strand.” Kenarda, başka bir mürekkeple ve çok sonra konmuş küçük bir çarpı.'), x: 0.5, y: 0.5, facts: ['f-nb-rota-2009'] },
        ],
      },
      {
        id: 'z-nb-lockers', label: L('Changing room', 'Soyunma odası'), shape: { kind: 'rect', x: 0.66, y: 0.3, w: 0.28, h: 0.4 },
        closeUp: {
          art: 'nordbad/lockers',
          text: L('Numbered pegs over a long bench. Under peg 1, a pile of folded clothes. On peg 7, a grey work jacket.', 'Uzun bir bankın üstünde numaralı askılar. 1 numaranın altında katlanmış bir yığın giysi. 7 numarada gri bir iş ceketi.'),
        },
        details: [
          { id: 'dt-nb-clothes', label: L('Peg 1', '1 numara'), text: L('Trousers, a jersey, a pilot’s cap, folded square. Keys and a phone pushed into one shoe.', 'Pantolon, bir kazak, bir kaptan kasketi; köşeli katlanmış. Anahtarlar ve bir telefon bir ayakkabının içine sıkıştırılmış.'), x: 0.24, y: 0.62, facts: ['f-nb-clothes'] },
          { id: 'dt-nb-jacket', label: L('Peg 7', '7 numara'), text: L('STRAND RØR on the back. In the breast pocket, a bronze coin: “17 years”.', 'Sırtında STRAND RØR. Göğüs cebinde bronz bir jeton: “17 yıl”.'), x: 0.72, y: 0.3, facts: ['f-nb-sober'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-nb-shore', art: 'nordbad/shore',
    zones: [
      {
        id: 'z-nb-keypad', label: L('Pier gate', 'İskele kapısı'), shape: { kind: 'rect', x: 0.7, y: 0.1, w: 0.12, h: 0.12 }, hotspotId: 'h-nb-keypad',
        closeUp: {
          art: 'nordbad/keypad',
          text: L('A tall steel gate at the root of the pier, a push bar on the pier side and a keypad on the shore side, its buttons worn pale.', 'İskelenin dibinde uzun çelik bir kapı; iskele tarafında bir itme kolu, kara tarafında tuşları ağarmış bir tuş takımı.'),
        },
        details: [
          { id: 'dt-nb-sticker2', label: L('The sticker', 'Etiket'), text: L('“Nordlås. 22:00–07:00 members’ code only. Every code is logged. To go out, push the bar.”', '“Nordlås. 22:00–07:00 arası yalnızca üye şifresi. Her şifre kaydedilir. Çıkmak için kolu itin.”'), x: 0.5, y: 0.7, facts: ['f-nb-gate-codes'] },
        ],
      },
      {
        id: 'z-nb-pier', label: L('The pier', 'İskele'), shape: { kind: 'rect', x: 0.84, y: 0.24, w: 0.1, h: 0.66 },
        closeUp: {
          art: 'nordbad/pier',
          text: L('A hundred and twenty metres of planks to the bathhouse, the snow along the middle trodden to grey slush by the morning’s boots.', 'Sauna evine uzanan yüz yirmi metre tahta; ortadaki kar sabahki botlarla gri bir kar çamuruna dönmüş.'),
        },
        details: [
          { id: 'dt-nb-slush', label: L('The planks', 'Tahtalar'), text: L('Stretcher wheels, police boots, the doctor’s bag set down twice. Nothing left that one person made.', 'Sedye tekerlekleri, polis botları, iki kez yere konmuş doktor çantası. Tek bir kişinin bıraktığı hiçbir şey kalmamış.'), x: 0.5, y: 0.5, facts: ['f-nb-trampled'] },
        ],
      },
      {
        id: 'z-nb-barrier', label: L('Car park barrier', 'Otopark bariyeri'), shape: { kind: 'rect', x: 0.06, y: 0.1, w: 0.16, h: 0.12 }, hotspotId: 'h-nb-barrier',
        closeUp: {
          art: 'nordbad/barrier',
          text: L('A red-and-white barrier arm, a ticket machine and a small camera on a pole that reads number plates.', 'Kırmızı beyaz bir bariyer kolu, bir bilet makinesi ve bir direğin üstünde plaka okuyan küçük bir kamera.'),
        },
        details: [],
      },
      {
        id: 'z-nb-saab', label: L('The old Saab', 'Eski Saab'), shape: { kind: 'rect', x: 0.3, y: 0.4, w: 0.14, h: 0.12 },
        closeUp: {
          art: 'nordbad/saab',
          text: L('An old green Saab under a smooth white quilt of snow, a harbour pilot’s sticker in the back window.', 'Pürüzsüz, beyaz bir kar yorganının altında eski, yeşil bir Saab; arka camında bir liman kılavuzluğu çıkartması.'),
        },
        details: [
          { id: 'dt-nb-roof', label: L('The roof', 'Tavan'), text: L('Four centimetres of snow on the roof, the bonnet and the ground around the tyres. Not a mark in any of it.', 'Tavanda, kaputta ve tekerleklerin çevresinde dört santim kar. Hiçbirinde tek bir iz yok.'), x: 0.5, y: 0.3, facts: ['f-nb-saab-snow'] },
        ],
      },
      {
        id: 'z-nb-slipway', label: L('The slipway', 'Kızak'), shape: { kind: 'rect', x: 0.06, y: 0.72, w: 0.24, h: 0.2 },
        closeUp: {
          art: 'nordbad/slipway',
          text: L('A concrete slipway into the sea three hundred metres along the shore, a lamp on a pole and a bench facing the water.', 'Kıyı boyunca üç yüz metre ötede denize inen beton bir kızak; bir direğin üstünde lamba ve suya bakan bir bank.'),
        },
        details: [
          { id: 'dt-nb-strap', label: L('Under the bench', 'Bankın altında'), text: L('A short length of red elastic with a plastic buckle, snapped, half buried in snow.', 'Plastik tokalı, kopmuş kısa bir parça kırmızı lastik; yarısı karın içinde.'), x: 0.5, y: 0.78, facts: ['f-nb-red-strap'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-nb-harbour', art: 'nordbad/harbour',
    zones: [
      {
        id: 'z-nb-camera', label: L('Camera screens', 'Kamera ekranları'), shape: { kind: 'rect', x: 0.1, y: 0.1, w: 0.3, h: 0.24 }, hotspotId: 'h-nb-camera',
        closeUp: {
          art: 'nordbad/camera',
          text: L('Six small screens. Camera 3 looks along the shore at the slipway lamp; the north pier is just out of its frame.', 'Altı küçük ekran. 3 numaralı kamera kıyı boyunca kızağın lambasına bakıyor; kuzey iskelesi kadrajın hemen dışında kalıyor.'),
        },
        details: [],
      },
      {
        id: 'z-nb-hmlog', label: L('Logbook', 'Seyir defteri'), shape: { kind: 'rect', x: 0.5, y: 0.1, w: 0.3, h: 0.2 },
        closeUp: {
          art: 'nordbad/hmlog',
          text: L('The harbourmaster’s logbook open on the desk, and on the wall above it a framed photograph of a pilot boat in heavy sea.', 'Masada açık duran liman başkanının seyir defteri; üstündeki duvarda dalgalı bir denizde bir kılavuz teknesinin çerçeveli fotoğrafı.'),
        },
        details: [
          { id: 'dt-nb-hmentry', label: L('Thursday', 'Perşembe'), text: L('“22:30 Nordbad lights on as usual. 23:30 snowing hard, north pier out of sight.”', '“22:30 Nordbad’ın ışıkları her zamanki gibi yanıyor. 23:30 kar çok yoğun, kuzey iskelesi görünmüyor.”'), x: 0.3, y: 0.5, facts: ['f-nb-hm-lights'] },
        ],
      },
      {
        id: 'z-nb-station', label: L('Weather station', 'Meteoroloji istasyonu'), shape: { kind: 'rect', x: 0.1, y: 0.5, w: 0.3, h: 0.3 },
        closeUp: {
          art: 'nordbad/station',
          text: L('A printer feeding a long paper strip: the snow gauge’s line for the night, drawn in red.', 'Uzun bir kâğıt şerit basan bir yazıcı: kar ölçerin gece boyunca kırmızıyla çizdiği çizgi.'),
        },
        details: [
          { id: 'dt-nb-trace', label: L('The red line', 'Kırmızı çizgi'), text: L('Flat until 23:20. A steep climb. Flat again from 00:50, at four centimetres, all the way to noon.', '23:20’ye kadar düz. Sonra dik bir yükseliş. 00:50’den itibaren dört santimde yeniden düz; öğlene kadar öyle.'), x: 0.5, y: 0.5, facts: ['f-nb-snow-start', 'f-nb-snow-stop'] },
        ],
      },
    ],
  },
  {
    locationId: 'loc-nb-van', art: 'nordbad/van',
    zones: [
      {
        id: 'z-nb-glove', label: L('Glovebox', 'Torpido'), shape: { kind: 'rect', x: 0.5, y: 0.2, w: 0.16, h: 0.14 }, hotspotId: 'h-nb-glove',
        closeUp: {
          art: 'nordbad/glove',
          text: L('The glovebox: a van logbook, a torch, fuel receipts and, under the logbook, a sheet of paper folded twice.', 'Torpido: bir araç defteri, bir el feneri, yakıt fişleri ve defterin altında iki kez katlanmış bir kâğıt.'),
        },
        details: [
          { id: 'dt-nb-sheet', label: L('The folded sheet', 'Katlanmış kâğıt'), text: L('Blue ink, square capitals, the same hand as the envelope on Tor’s desk. It begins “Henny —”.', 'Mavi mürekkep, köşeli büyük harfler; Tor’un masasındaki zarfla aynı el yazısı. “Henny —” diye başlıyor.'), x: 0.5, y: 0.7, facts: ['f-nb-letter-found'] },
        ],
      },
      {
        id: 'z-nb-cab', label: L('The cab', 'Kabin'), shape: { kind: 'rect', x: 0.1, y: 0.2, w: 0.3, h: 0.3 },
        closeUp: {
          art: 'nordbad/cab',
          text: L('Two seats and a bench, a thermos in the door, a folded towel on the passenger seat with a pair of gloves on top.', 'İki koltuk ve arkada bir oturak, kapı cebinde bir termos, yolcu koltuğunda üstünde bir çift eldiven olan katlanmış bir havlu.'),
        },
        details: [
          { id: 'dt-nb-gloves', label: L('Towel and gloves', 'Havlu ve eldivenler'), text: L('A blue Nordbad towel that smells of birch smoke. Leather work gloves, the fingers black with soot.', 'Huş dumanı kokan mavi bir Nordbad havlusu. Parmakları isten kararmış deri iş eldivenleri.'), x: 0.6, y: 0.5, facts: ['f-nb-soot-gloves'] },
        ],
      },
      {
        id: 'z-nb-tools', label: L('The back', 'Arka bölme'), shape: { kind: 'rect', x: 0.1, y: 0.6, w: 0.8, h: 0.3 },
        closeUp: {
          art: 'nordbad/tools',
          text: L('Racks of fittings, a pipe bender, a box of copper elbows and a plastic folder tucked behind the seat.', 'Bağlantı parçası rafları, bir boru bükme aleti, bir kutu bakır dirsek ve koltuğun arkasına sıkıştırılmış plastik bir dosya.'),
        },
        details: [
          { id: 'dt-nb-folder', label: L('The folder', 'Dosya'), text: L('“The Elias Course: water safety for children, winter term. Instructor: V. Strand.” Twelve names, ages seven to ten.', '“Elias Kursu: çocuklar için su güvenliği, kış dönemi. Eğitmen: V. Strand.” On iki isim, yedi ile on yaş arası.'), x: 0.5, y: 0.5, facts: ['f-nb-viggo-school'] },
        ],
      },
    ],
  },
];
