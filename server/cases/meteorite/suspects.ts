// SERVER-ONLY. Nothing Was Stolen — the four people in the interview room (v1 tiers + v2 claim cards).
//   Simon:  the deputy keeper. Gentle, teacherly, exact; volunteers weights nobody asked for. Lies for a structural
//           reason (the fake and the vote). Tic: turns the hand lens that hangs on a cord round his neck.
//   Nora:   the recount photographer on a six-month contract. Lies about a private job in the studio and about a key
//           she lost. Tic: turns her lens cap over and over.
//   Astrid: Vera's daughter. Lies that she had not seen her mother, because their last words were a quarrel.
//           Tic: presses a thumbnail into her palm.
//   Konrad: the meteorite dealer. Lies about Oslo and about why Vera rang him; he etched the fake and sat outside in
//           his van. Tic: rolls an unlit cigarillo between his fingers.
// Private words (VOICE_GUIDE §6), unique across the game:
//   Simon   specimen, provenance, the room / numune, köken, salon
//   Nora    frame, flash, exposure / kare, flaş, poz
//   Astrid  the boy, January, Toronto / ufaklık, ocak, Toronto
//   Konrad  per gram, the trade, a fall / gramı, piyasa, düşüş
import type { SuspectDef } from '../../engine/types.ts';
import { L } from '../text.ts';

export const simon: SuspectDef = {
  id: 'simon',
  name: 'Simon Ekdahl',
  age: 46,
  occupation: L('Deputy keeper and collections manager, Natural History Museum', 'Küratör yardımcısı ve koleksiyon sorumlusu, Doğa Tarihi Müzesi'),
  relationship: L('Vera Lindahl’s deputy for twenty-seven years; ran the recount', 'Yirmi yedi yıldır Vera Lindahl’ın yardımcısı; sayımı o yürüttü'),
  initials: 'SE',
  portraitTone: '#3d4447',
  background: 'Came to the museum at nineteen as a weekend volunteer; Vera taught him to read an etched iron. Designed and built the meteorite gallery in 2009. Lives alone on Ostkai, five minutes from the bay. Ran the recount after the break-in.',
  personality: 'Gentle, teacherly, exact. The gallery is the one thing he made. Under the precision, panic about Thursday.',
  speakingStyle: 'Quiet, precise, museum words; volunteers exact weights and numbers nobody asked for. Turns the hand lens that hangs on a cord round his neck.',
  vulnerabilities: 'The gallery; Vera; being found out by the one person who taught him.',
  publicProfile: L('Deputy keeper of the meteorite collection. Built the gallery. Led the recount.', 'Göktaşı koleksiyonunun küratör yardımcısı. Salonu o kurdu. Sayımı o yürüttü.'),
  claimedAlibi: L('At home from 18:15 on Friday.', 'Cuma 18:15’ten beri evde.'),
  actualWhereabouts: 'Carded out 18:05; home. Called by Vera 21:24. On the quay 21:31 (Wi-Fi), in at the bay 21:33, in the dry store 21:38–21:46, started the purge 21:47, took the prints from her desk, out by the bay 22:04.',
  motive: 'The fake Brunnsvik was to save the gallery at Thursday’s vote; Vera had found it and would ring the committee in the morning.',
  secrets: ['Staged the break-in with key G-3', 'Had M-0390 trimmed and etched at Wiik’s and counted it twice', 'Shut Vera in the dry store and started the purge', 'Took the two prints'],
  knows: ['Everything', 'The oxygen alarm was off'],
  doesNotKnow: ['That the network logged his phone', 'That Nora’s flash read the number under the lacquer', 'That the van had a dashcam'],
  baseline: { trust: 60, stress: 25 },
  shutdownStress: 85,
  opening: L(
    'Detective. I’ve been here since twenty past six; I’ve made coffee for your people twice. Ask me anything. I know where everything is.',
    'Komiser. Altıyı yirmi geçeden beri buradayım; ekibinize iki kez kahve yaptım. Ne isterseniz sorun. Her şeyin yerini bilirim.',
  ),
  deflections: [
    L('Could you put that more exactly?', 'Biraz daha net sorabilir misiniz?'),
    L('Ask me about the collection. I know every drawer.', 'Bana koleksiyonu sorun. Her çekmeceyi bilirim.'),
  ],
  dismissals: [
    L('That isn’t a specimen, Detective. That’s gravel.', 'Bu numune değil, Komiser. Bu çakıl.'),
    L('(He turns the lens on its cord.) No provenance. Next.', '(Büyüteci ipinde çevirir.) Kökeni yok. Sıradaki.'),
    L('That wouldn’t earn a number in my register.', 'Bu benim envanterimde numara almaz.'),
    L('You’re holding it upside down, if I may.', 'Affedersiniz ama tersinden tutuyorsunuz.'),
    L('Vera would have put that back in its drawer without a word.', 'Vera bunu tek kelime etmeden çekmecesine geri koyardı.'),
    L('Interesting. Wrong drawer.', 'İlginç. Ama yanlış çekmece.'),
  ],
  resists: [
    L('(The lens stops.) A provenance needs more than one paper, Detective.', '(Büyüteç durur.) Bir köken için tek kâğıt yetmez, Komiser.'),
    L('A card without its specimen proves nothing.', 'Numunesi olmayan bir kart hiçbir şey kanıtlamaz.'),
  ],
  pushback: [L('There’s no need for that tone in Vera’s building.', 'Vera’nın binasında bu tona gerek yok.')],
  shutdownLines: [L('Forgive me. I need a minute alone in the gallery.', 'Kusura bakmayın. Salonda bir dakika yalnız kalmam lazım.')],
  guarded: [],
  topics: [
    {
      id: 't-night', label: L('His Friday night', 'Cuma gecesi'),
      keywords: [['night', 'friday', 'home', 'where', 'call', 'rang', 'gece', 'cuma', 'ev', 'nerede', 'aradı', 'telefon']],
      description: 'Where Simon was on Friday night, and Vera’s call.',
      tiers: [
        {
          stance: 'lie', emotion: 'calm', statements: ['s-mt-simon-home'],
          line: L(
            'I left at five past six; the door will tell you. Home by a quarter past: soup, the match, bed at eleven. Vera rang at twenty past nine about Monday, who sits where at the press conference.',
            'Altıyı beş geçe çıktım; kapı size söyler. Çeyrek geçe evdeydim: çorba, maç, on birde yatak. Vera dokuzu yirmi geçe pazartesi için aradı; basın toplantısında kim nerede oturacak diye.',
          ),
          facts: ['Claims he was at home from 18:15', 'Says Vera rang about the press conference'],
          claims: [
            {
              id: 'c-mt-simon-home', text: L('I was at home from a quarter past six.', 'Altıyı çeyrek geçeden beri evdeydim.'),
              anchor: L('Home by a quarter past: soup, the match, bed at eleven.', 'Çeyrek geçe evdeydim: çorba, maç, on birde yatak.'),
              press: { line: L('(He turns the lens on its cord.) Two–one. A dull match.', '(Büyüteci ipinde çevirir.) İki bir. Sıkıcı bir maçtı.') },
              breaks: [{ by: ['f-mt-wifi-2131', 'ev-mt-wifi', 'd-mt-inside'] }],
            },
            {
              id: 'c-mt-simon-call', text: L('Vera rang about the seating at the press conference.', 'Vera basın toplantısındaki oturma düzeni için aradı.'),
              anchor: L('Vera rang at twenty past nine about Monday', 'Vera dokuzu yirmi geçe pazartesi için aradı'),
              press: { line: L('Left or right of the director. She wanted the Brunnsvik in the middle of the table.', 'Müdürün sağı mı solu mu. Brunnsvik’i masanın ortasında istiyordu.') },
            },
          ],
        },
        {
          // his last story, kept for the confrontation: the store and the door answer it there
          stance: 'lie', emotion: 'anxious', statements: ['s-mt-simon-bay'], stress: 15,
          line: L(
            '(The lens stops.) Very well. She asked me to come in, so I came: the bay, about half past nine. Her office was empty. I rang her mobile and it rang on her desk. I thought she’d gone home. I never went down to the store.',
            '(Büyüteç durur.) Peki. Gel dedi, geldim; dokuz buçuk gibi, yükleme kapısından. Odası boştu. Cep telefonunu aradım, masasında çaldı. Eve gitti sandım. Depoya hiç inmedim.',
          ),
          facts: ['Now admits he came to the bay at about 21:30; says he never went down to the store'],
          claims: [{
            id: 'c-mt-simon-bay', text: L('I came to the bay, found nobody and went home. I never went down to the store.', 'Yükleme kapısına geldim, kimseyi bulamadım, eve döndüm. Depoya hiç inmedim.'),
            anchor: L('I never went down to the store.', 'Depoya hiç inmedim.'),
            refutedBy: ['f-mt-drips', 'f-mt-palm-out', 'f-mt-scuffs', 'f-mt-manual', 'f-mt-knuckles', 'd-mt-purge', 'd-mt-time'],
            caught: L(
              '(He lifts the lens and looks through it at nothing.) Drips on a floor. A mark on a door. Say it to the prosecutor, Detective, not to me.',
              '(Büyüteci kaldırır, içinden boşluğa bakar.) Yerde damlalar. Kapıda bir iz. Bunu bana değil, savcıya söyleyin, Komiser.',
            ),
          }],
        },
      ],
    },
    {
      id: 't-recount', label: L('The recount', 'Yeniden sayım'),
      keywords: [['recount', 'count', 'drawer', 'brunnsvik', 'found', 'sayım', 'çekmece', 'bulundu', 'buldu']],
      description: 'How Simon says the Brunnsvik was found.',
      tiers: [
        {
          stance: 'lie', emotion: 'calm', statements: ['s-mt-simon-found'],
          line: L(
            'Thursday, a quarter to eight, drawer nine. A card in brown ink and a slice under fifty years of dust. Two hundred and twelve grams, exactly what the 1881 register says. I sat down on the floor, Detective.',
            'Perşembe, sekize çeyrek kala, dokuz numaralı çekmece. Kahverengi mürekkepli bir kart ve elli yıllık tozun altında bir dilim. İki yüz on iki gram; 1881 envanterinde ne yazıyorsa o. Yere oturdum, Komiser.',
          ),
          facts: ['Says he found the Brunnsvik in drawer 9 on Thursday, misfiled since the flood'],
          claims: [{
            id: 'c-mt-simon-found', text: L('The Brunnsvik had lain in drawer nine since the flood.', 'Brunnsvik selden beri dokuz numaralı çekmecede duruyormuş.'),
            anchor: L('A card in brown ink and a slice under fifty years of dust.', 'Kahverengi mürekkepli bir kart ve elli yıllık tozun altında bir dilim.'),
            press: { line: L('(He turns the lens.) Two hundred and twelve grams. I weighed it twice.', '(Büyüteci çevirir.) İki yüz on iki gram. İki kez tarttım.') },
            breaks: [{ by: ['d-mt-twice', 'f-mt-edge-thu', 'ev-mt-photolog', 'f-mt-muonio', 'ev-mt-slicereport', 'f-mt-ink-fresh', 'd-mt-card'] }],
          }],
        },
        {
          // kept for the confrontation: the photo log and the job book answer it there
          stance: 'lie', emotion: 'guarded', statements: ['s-mt-simon-nora'], stress: 15,
          line: L(
            '(He sets the lens down on the table.) Three-nine-oh. Then someone has been careless with my trays. Nora laid them out, Nora lit them. Ask her whose hands were in drawer six.',
            '(Büyüteci masaya bırakır.) Üç-dokuz-sıfır. Demek biri tablalarımda dikkatsizlik etmiş. Onları Nora dizdi, ışığını Nora kurdu. Ona sorun, altı numaralı çekmecede kimin eli vardı.',
          ),
          facts: ['Now blames Nora for the trays'],
          claims: [{
            id: 'c-mt-simon-nora', text: L('Nora laid out the trays; ask her.', 'Tablaları Nora dizdi; ona sorun.'),
            anchor: L('Nora laid them out, Nora lit them.', 'Onları Nora dizdi, ışığını Nora kurdu.'),
            refutedBy: ['f-mt-tray9-se', 'f-mt-job-simon', 'ev-mt-jobbook', 'f-mt-ink', 'f-mt-offcut', 'd-mt-forger'],
            caught: L(
              '(He picks the lens up again and does not look through it.) Papers, Detective. In this building anyone can write anything on a card.',
              '(Büyüteci yeniden alır ama içinden bakmaz.) Kâğıtlar, Komiser. Bu binada herkes bir karta istediğini yazabilir.',
            ),
          }],
        },
      ],
    },
    {
      id: 't-wiik', label: L('Konrad Wiik', 'Konrad Wiik'),
      keywords: [['wiik', 'konrad', 'dealer', 'workshop', 'etch', 'satıcı', 'atölye', 'dağla']],
      description: 'Whether Simon has dealt with the dealer.',
      tiers: [
        {
          stance: 'lie', emotion: 'calm', statements: ['s-mt-simon-nowiik'],
          line: L(
            'Konrad Wiik has tried to buy this collection for ten years. I keep him out of the stores. I’ve never done business with him, Detective. He sells meteorites by the gram; we keep them.',
            'Konrad Wiik on yıldır bu koleksiyonu satın almaya çalışıyor. Onu depolardan uzak tutarım. Onunla hiç iş yapmadım, Komiser. O göktaşını gramla satar; biz saklarız.',
          ),
          facts: ['Says he has never done business with Wiik'],
          claims: [{
            id: 'c-mt-simon-nowiik', text: L('I’ve never done business with Konrad Wiik.', 'Konrad Wiik’le hiç iş yapmadım.'),
            anchor: L('I’ve never done business with him, Detective.', 'Onunla hiç iş yapmadım, Komiser.'),
            press: { line: L('Ask him where his Gibeons come from. Ask him for a provenance.', 'Gibeon’larını nereden bulduğunu sorun. Kökenini sorun.') },
            breaks: [{ by: ['f-mt-job-simon', 'ev-mt-jobbook'] }],
          }],
        },
        {
          stance: 'partial', emotion: 'guarded', stress: 10,
          line: L(
            '(A long breath through the nose.) October. A slice that needed re-polishing; since the cuts we have no saw of our own. Museum work, Detective. I paid him out of my own pocket because the budget is gone.',
            '(Burnundan uzun bir nefes alır.) Ekimde. Yeniden parlatılması gereken bir dilim vardı; kesintilerden beri kendi testeremiz yok. Müze işi, Komiser. Bütçe kalmadığı için parasını kendi cebimden verdim.',
          ),
          facts: ['Admits he took a slice to Wiik in October “to be re-polished”'],
          claims: [{
            id: 'c-mt-simon-polish', text: L('I took him a slice to be re-polished: museum work.', 'Ona parlatılsın diye bir dilim götürdüm: müze işi.'),
            anchor: L('Museum work, Detective.', 'Müze işi, Komiser.'),
            facts: ['f-mt-simon-polish'],
          }],
        },
      ],
      v2: { chips: ['f-mt-call-wiik', 'f-mt-van-2135', 'ev-mt-calls', 'konrad'] },
    },
    {
      id: 't-vera', label: L('Vera', 'Vera'),
      keywords: [['vera', 'keeper', 'lindahl', 'teacher', 'küratör', 'hoca']],
      description: 'Simon on the woman who trained him.',
      tiers: [{
        stance: 'truth', emotion: 'grieving',
        line: L(
          'She put a hand lens in my hand when I was nineteen and said, “Read it, don’t admire it.” Twenty-seven years. Without her I’d be teaching geography in Vesterlund.',
          'On dokuz yaşımdayken elime bir büyüteç verdi ve “Oku onu, hayran olma,” dedi. Yirmi yedi yıl. O olmasa Vesterlund’da coğrafya öğretiyor olurdum.',
        ),
        facts: ['Has worked under Vera for twenty-seven years'],
        claims: [{
          id: 'c-mt-simon-vera', text: L('I’ve worked under Vera for twenty-seven years, since I was nineteen.', 'On dokuz yaşımdan beri, yirmi yedi yıldır Vera’nın yanında çalışıyorum.'),
          anchor: L('Twenty-seven years.', 'Yirmi yedi yıl.'),
          facts: ['f-mt-simon-27y'],
          press: { line: L('She could tell an iron from its etch at arm’s length. (The lens turns.) I never could.', 'Bir demiri dağlamasından, kol mesafesinden tanırdı. (Büyüteç döner.) Ben hiç beceremedim.') },
        }],
      }],
    },
    {
      id: 't-gallery', label: L('The vote', 'Oylama'),
      keywords: [['vote', 'committee', 'gallery', 'close', 'thursday', 'oylama', 'komisyon', 'salon', 'kapan', 'perşembe']],
      description: 'Whether the gallery was in danger.',
      tiers: [
        {
          stance: 'lie', emotion: 'calm', statements: ['s-mt-simon-fine'],
          line: L(
            'The vote? A formality. The committee makes the same noise every autumn. The gallery was never really in danger.',
            'Oylama mı? Formalite. Komisyon her sonbahar aynı gürültüyü yapar. Salon hiçbir zaman gerçekten tehlikede değildi.',
          ),
          facts: ['Says the gallery was never in danger'],
          claims: [{
            id: 'c-mt-simon-fine', text: L('The gallery was never really in danger.', 'Salon hiçbir zaman gerçekten tehlikede değildi.'),
            anchor: L('The gallery was never really in danger.', 'Salon hiçbir zaman gerçekten tehlikede değildi.'),
            press: { line: L('Eleven visitors a day. The swimming baths get fewer in November.', 'Günde on bir ziyaretçi. Kasımda yüzme havuzuna daha azı gidiyor.') },
            breaks: [{ by: ['f-mt-nosignificance', 'f-mt-vote', 'ev-mt-committee', 'd-mt-motive'] }],
          }],
        },
        {
          stance: 'partial', emotion: 'distressed', stress: 15,
          line: L(
            '(The lens stops between his fingers.) “No object of national significance.” They’d close the room on Thursday and sell the irons by the kilo to the man in the van. I built that room in 2009, Detective. Every case. Every lamp.',
            '(Büyüteç parmaklarının arasında durur.) “Ulusal önemi olan tek bir parça bile yok.” Perşembe salonu kapatıp demirleri kiloyla minibüsteki adama satacaklardı. O salonu 2009’da ben kurdum, Komiser. Her vitrini. Her lambayı.',
          ),
          facts: ['Admits the vote would close the gallery he built'],
          claims: [{
            id: 'c-mt-simon-room', text: L('I built that gallery in 2009.', 'O salonu 2009’da ben kurdum.'),
            anchor: L('I built that room in 2009, Detective.', 'O salonu 2009’da ben kurdum, Komiser.'),
            facts: ['f-mt-simon-built'],
          }],
        },
      ],
      v2: { chips: ['f-mt-vote', 'f-mt-nosignificance', 'ev-mt-committee'] },
    },
  ],
  v2: { patience: 3 },
};

export const nora: SuspectDef = {
  id: 'nora',
  name: 'Nora Falk',
  age: 26,
  occupation: L('Collections assistant and photographer, Natural History Museum', 'Koleksiyon asistanı ve fotoğrafçı, Doğa Tarihi Müzesi'),
  relationship: L('Photographed the recount; six-month contract', 'Sayımın fotoğraflarını çekti; altı aylık sözleşmeli'),
  initials: 'NF',
  portraitTone: '#44404a',
  background: 'A trained photographer on a six-month contract, renewed twice. Shoots weddings and catalogues on the side. Lost case key G-3 in July and never reported it.',
  personality: 'Quick, wry, scared of losing the job; honest about everything except what could cost her the contract.',
  speakingStyle: 'Short, wry, camera words. Turns her lens cap over and over in her fingers.',
  vulnerabilities: 'Her contract; the key; being the junior in the room.',
  publicProfile: L('Collections assistant and photographer. Shot every tray of the recount.', 'Koleksiyon asistanı ve fotoğrafçı. Sayımda her tablayı o çekti.'),
  claimedAlibi: L('At home on Friday evening.', 'Cuma akşamı evde.'),
  actualWhereabouts: 'Studio 20:28–21:22 (a private catalogue job); Storgata jeweller 21:40; home.',
  motive: 'None for a murder. The lost key, the moonlighting.',
  secrets: ['Used the studio for private work on Friday', 'Lost key G-3 in July'],
  knows: ['Simon laid out drawer 9 on Thursday before she came in', 'Vera asked her about it at 21:15'],
  doesNotKnow: ['What happened after 21:22'],
  baseline: { trust: 50, stress: 45 },
  shutdownStress: 85,
  opening: L(
    'I photographed every tray in that store on Wednesday and Thursday. Two hundred and fourteen frames. Is this about them?',
    'Çarşamba ve perşembe o depodaki her tablayı ben çektim. İki yüz on dört kare. Onlarla mı ilgili?',
  ),
  deflections: [
    L('Sorry, could you say that again?', 'Pardon, bir daha söyler misiniz?'),
    L('Ask me about the photographs. That I can do.', 'Bana fotoğrafları sorun. O konuda yardımcı olurum.'),
  ],
  dismissals: [
    L('That’s out of focus, Detective.', 'Bu flu, Komiser.'),
    L('(She turns the lens cap over.) Wrong frame.', '(Objektif kapağını çevirir.) Yanlış kare.'),
    L('Overexposed. There’s nothing in it.', 'Fazla ışık almış. İçinde bir şey yok.'),
    L('I’d crop that out.', 'Ben onu kadrajdan çıkarırdım.'),
    L('That’s not mine. Nothing in this building is mine.', 'O benim değil. Bu binada hiçbir şey benim değil.'),
    L('Next shot.', 'Sonraki kare.'),
  ],
  resists: [
    L('(The cap stops.) That’s one exposure, Detective. I’d want the whole bracket.', '(Kapak durur.) Bu tek poz, Komiser. Ben serinin tamamını isterdim.'),
    L('You need a second angle.', 'İkinci bir açı lazım.'),
  ],
  pushback: [L('Please don’t shout. I’m on a six-month contract; I’m frightened enough.', 'Lütfen bağırmayın. Altı aylık sözleşmeyle çalışıyorum; zaten yeterince korkuyorum.')],
  shutdownLines: [L('I need some air. Five minutes.', 'Biraz hava almam lazım. Beş dakika.')],
  guarded: [],
  topics: [
    {
      id: 't-night', label: L('Her Friday night', 'Cuma gecesi'),
      keywords: [['night', 'friday', 'home', 'studio', 'where', 'gece', 'cuma', 'ev', 'stüdyo', 'nerede']],
      description: 'Where Nora was on Friday evening.',
      tiers: [
        {
          stance: 'lie', emotion: 'guarded', statements: ['s-mt-nora-home'],
          line: L(
            'Friday? Home. Pizza, a wedding to edit, bed by midnight. (She turns her lens cap over.) Why?',
            'Cuma mı? Evdeydim. Pizza, rötuşlanacak düğün fotoğrafları, gece yarısı yatak. (Objektif kapağını çevirir.) Neden?',
          ),
          facts: ['Says she was at home on Friday evening'],
          claims: [{
            id: 'c-mt-nora-home', text: L('I was at home all Friday evening.', 'Cuma akşamı boyunca evdeydim.'),
            anchor: L('Pizza, a wedding to edit, bed by midnight.', 'Pizza, rötuşlanacak düğün fotoğrafları, gece yarısı yatak.'),
            press: { line: L('Forty-one frames of a cake. Thrilling.', 'Bir pastadan kırk bir kare. Ne heyecan.') },
            breaks: [{ by: ['f-mt-nora-in', 'f-mt-nora-out', 'ev-mt-cardlog'] }],
          }],
        },
        {
          stance: 'truth', emotion: 'anxious', statements: ['s-mt-nora-studio'], revealsEvidence: ['ev-mt-jeweller'], stress: 15,
          line: L(
            '(The cap stops.) I came in at half eight to use the studio. A jeweller’s catalogue, cash, against my contract. I was out by twenty past nine and took the prints to Storgata. He signed for them. Here.',
            '(Kapak durur.) Stüdyoyu kullanmak için sekiz buçukta geldim. Bir kuyumcu kataloğu, nakit; sözleşmeme aykırı. Dokuzu yirmi geçe çıktım, baskıları Storgata’ya götürdüm. Teslim alırken imzaladı. Buyurun.',
          ),
          facts: ['Used the studio for a private job 20:28–21:22; hands over the jeweller’s delivery note'],
          claims: [
            {
              id: 'c-mt-nora-studio', text: L('I used the studio for a private job and was out by twenty past nine.', 'Stüdyoyu özel bir iş için kullandım; dokuzu yirmi geçe çıkmıştım.'),
              anchor: L('I came in at half eight to use the studio.', 'Stüdyoyu kullanmak için sekiz buçukta geldim.'),
              facts: ['f-mt-nora-studio'],
            },
            {
              id: 'c-mt-nora-vera', text: L('On my way out Dr Lindahl was at her desk with two prints and her lens.', 'Çıkarken Dr. Lindahl masasındaydı; önünde iki baskı, elinde büyüteci.'),
              facts: ['f-mt-vera-2115'],
              press: {
                line: L('She asked who laid out drawer nine on Thursday. I said Simon, before I came in. She said, “Thank you, Nora,” very quietly.', 'Perşembe dokuz numaralı çekmeceyi kimin dizdiğini sordu. Simon, ben gelmeden, dedim. “Teşekkür ederim, Nora,” dedi, çok sessizce.'),
                facts: ['f-mt-tray9-se'],
              },
            },
          ],
        },
      ],
    },
    {
      id: 't-key', label: L('Key G-3', 'G-3 anahtarı'),
      keywords: [['key', 'g-3', 'g3', 'case', 'lock', 'anahtar', 'vitrin', 'kilit']],
      description: 'Whether Nora ever had a gallery key.',
      tiers: [
        {
          stance: 'lie', emotion: 'guarded', statements: ['s-mt-nora-nokey'],
          line: L(
            'A gallery key? Assistants don’t get keys. When I need a case open I borrow Simon’s.',
            'Salon anahtarı mı? Asistanlara anahtar verilmez. Bir vitrin açmam gerekince Simon’ınkini ödünç alırım.',
          ),
          facts: ['Says she never had a gallery key'],
          claims: [{
            id: 'c-mt-nora-nokey', text: L('I’ve never had a gallery key.', 'Hiç salon anahtarım olmadı.'),
            anchor: L('Assistants don’t get keys.', 'Asistanlara anahtar verilmez.'),
            press: { line: L('(She turns the lens cap over and over.) Never.', '(Objektif kapağını durmadan çevirir.) Hiç.') },
            breaks: [{ by: ['f-mt-g3-nora', 'ev-mt-keyreg'] }],
          }],
        },
        {
          stance: 'truth', emotion: 'distressed', statements: ['s-mt-nora-lost'], stress: 15,
          line: L(
            'G-3. I lost it at the harbour festival in July, with my purse. My contract was up for renewal, so I didn’t report it. Then on Tuesday it turns up in a case lock. I haven’t slept since.',
            'G-3. Temmuzda liman şenliğinde cüzdanımla birlikte kaybettim. Sözleşmem yenilenecekti, bildirmedim. Sonra salı günü bir vitrinin kilidinde takılı çıkıyor. O günden beri uyumadım.',
          ),
          facts: ['Admits she lost key G-3 in July and never reported it'],
          claims: [{
            id: 'c-mt-nora-lost', text: L('I lost G-3 in July and never reported it.', 'G-3’ü temmuzda kaybettim, hiç bildirmedim.'),
            anchor: L('I lost it at the harbour festival in July, with my purse.', 'Temmuzda liman şenliğinde cüzdanımla birlikte kaybettim.'),
            facts: ['f-mt-g3-lost'],
            press: {
              line: L('I told Simon in August. He said, “Keys always turn up, Nora. Leave it with me.”', 'Ağustosta Simon’a söyledim. “Anahtarlar hep bir yerden çıkar, Nora. Sen bana bırak,” dedi.'),
              facts: ['f-mt-keys-turn-up'],
            },
          }],
        },
      ],
      v2: { chips: ['f-mt-key-g3', 'ev-mt-key', 'f-mt-g3-nora'] },
    },
    {
      id: 't-photos', label: L('The flash', 'Flaş'),
      keywords: [['flash', 'photo', 'light', 'number', 'paint', 'flaş', 'fotoğraf', 'ışık', 'numara', 'boya']],
      description: 'How Nora lit the recount trays.',
      tiers: [{
        stance: 'truth', emotion: 'calm',
        line: L(
          'Raking flash, low and from the left. It finds every brush mark. Paint over a number and the flash still reads it; that’s why Vera wanted it that way.',
          'Yandan flaş; alçaktan, soldan. Her fırça izini bulur. Bir numarayı boyayla kapatın, flaş yine okur; Vera bu yüzden böyle istiyordu.',
        ),
        facts: ['Her raking flash shows numbers painted over'],
        claims: [{
          id: 'c-mt-nora-flash', text: L('My raking flash shows a number even under paint.', 'Yandan flaşım boyanın altındaki numarayı bile gösterir.'),
          anchor: L('Paint over a number and the flash still reads it', 'Bir numarayı boyayla kapatın, flaş yine okur'),
          facts: ['f-mt-flash'],
        }],
      }],
      v2: { locked: true },
    },
  ],
  v2: { patience: 4 },
};

export const astrid: SuspectDef = {
  id: 'astrid',
  name: 'Astrid Lindahl',
  age: 33,
  occupation: L('Primary school teacher, Vesterlund', 'İlkokul öğretmeni, Vesterlund'),
  relationship: L('Vera Lindahl’s daughter', 'Vera Lindahl’ın kızı'),
  initials: 'AL',
  portraitTone: '#463f3c',
  background: 'Vera’s only child. A primary school teacher with a four-year-old son; moving to Toronto in January with her husband. Inherits her mother’s flat.',
  personality: 'Warm, brittle, ashamed. Grew up second to a collection and said so on the last night.',
  speakingStyle: 'Plain, short, close to tears; talks about the boy. Presses a thumbnail into her palm.',
  vulnerabilities: 'Her last words to her mother.',
  publicProfile: L('Vera Lindahl’s daughter. A teacher in Vesterlund.', 'Vera Lindahl’ın kızı. Vesterlund’da öğretmen.'),
  claimedAlibi: L('Had not seen her mother for a month.', 'Annesini bir aydır görmemiş.'),
  actualWhereabouts: 'Signed in 19:05, out 19:40; taxi from Ostkai 19:42, home in Vesterlund 20:06.',
  motive: 'The flat; the quarrel. Not one she acted on.',
  secrets: ['Visited her mother on Friday and quarrelled'],
  knows: ['Vera said something was wrong with the count, and it was someone she trusted'],
  doesNotKnow: ['Who'],
  baseline: { trust: 50, stress: 40 },
  shutdownStress: 85,
  opening: L(
    'They let me see her this morning. Just her hand. Ask what you need to ask.',
    'Bu sabah onu görmeme izin verdiler. Sadece elini. Ne sormanız gerekiyorsa sorun.',
  ),
  deflections: [
    L('Sorry. My head’s somewhere else.', 'Kusura bakmayın, aklım başka yerde.'),
    L('Ask me about my mother, if you like.', 'İsterseniz annemi sorun.'),
  ],
  dismissals: [
    L('I don’t know what that is. I never understood her work.', 'O ne, bilmiyorum. Annemin işini hiç anlamadım.'),
    L('(Her thumbnail presses into her palm.) Is that all?', '(Başparmağının tırnağını avucuna bastırır.) Bu kadar mı?'),
    L('Stones. It’s always stones in that building.', 'Taşlar. O binada her şey taş.'),
    L('I have to collect the boy at four.', 'Ufaklığı dörtte almam lazım.'),
    L('That means nothing to me. Ask the museum.', 'Bu bana bir şey ifade etmiyor. Müzeye sorun.'),
    L('Please. Not that.', 'Lütfen. Bu değil.'),
  ],
  resists: [
    L('(She stops pressing her palm.) That isn’t everything, is it.', '(Avucuna bastırmayı bırakır.) Hepsi bu değil, değil mi?'),
    L('You’ve only got part of Friday.', 'Cumanın sadece bir kısmı elinizde.'),
  ],
  pushback: [L('Don’t raise your voice at me. Not this week.', 'Bana sesinizi yükseltmeyin. Bu hafta olmaz.')],
  shutdownLines: [L('I can’t. Not today.', 'Yapamam. Bugün olmaz.')],
  guarded: [],
  topics: [
    {
      id: 't-visit', label: L('Friday', 'Cuma'),
      keywords: [['friday', 'visit', 'saw', 'see', 'last', 'cuma', 'ziyaret', 'gördü', 'son']],
      description: 'When Astrid last saw her mother.',
      tiers: [
        {
          stance: 'lie', emotion: 'guarded', statements: ['s-mt-astrid-month'],
          line: L('I hadn’t seen her for a month. We talked on Sundays, on the phone. That’s how we were.', 'Bir aydır görmemiştim. Pazar günleri telefonla konuşurduk. Biz öyleydik.'),
          facts: ['Says she had not seen her mother for a month'],
          claims: [{
            id: 'c-mt-astrid-month', text: L('I hadn’t seen my mother for a month.', 'Annemi bir aydır görmemiştim.'),
            anchor: L('I hadn’t seen her for a month.', 'Bir aydır görmemiştim.'),
            press: { line: L('(She presses her thumbnail into her palm.) Sundays. At six.', '(Başparmağının tırnağını avucuna bastırır.) Pazarları. Saat altıda.') },
            breaks: [{ by: ['f-mt-astrid-in', 'f-mt-astrid-out', 'ev-mt-roundlog'] }],
          }],
        },
        {
          stance: 'truth', emotion: 'grieving', statements: ['s-mt-astrid-row'], revealsEvidence: ['ev-mt-taxi'], stress: 15,
          line: L(
            'I went at seven to tell her: Toronto, in January, with the boy. She said she’d visit when the gallery was safe. I said she loved her stones more than her grandson. That was the last thing. I took a taxi at twenty to eight.',
            'Yedide gittim, söylemeye: ocakta Toronto’ya, ufaklıkla. Salon kurtulunca gelirim, dedi. Ben de taşlarını torunundan çok seviyorsun, dedim. Son söz buydu. Sekize yirmi kala taksiye bindim.',
          ),
          facts: ['Visited on Friday 19:05–19:40 and quarrelled about Toronto; gives the taxi receipt'],
          claims: [{
            id: 'c-mt-astrid-row', text: L('I told her about Toronto and we quarrelled; I left by taxi at twenty to eight.', 'Ona Toronto’yu söyledim, tartıştık; sekize yirmi kala taksiyle çıktım.'),
            anchor: L('I said she loved her stones more than her grandson.', 'Ben de taşlarını torunundan çok seviyorsun, dedim.'),
            facts: ['f-mt-astrid-row'],
            press: { line: L('The receipt is in my coat. I keep everything now. She kept everything.', 'Fiş paltomun cebinde. Artık her şeyi saklıyorum. O da her şeyi saklardı.') },
          }],
        },
      ],
    },
    {
      id: 't-mother', label: L('What her mother said', 'Annesinin söyledikleri'),
      keywords: [['said', 'count', 'trust', 'door', 'söyledi', 'sayım', 'güven', 'kapı']],
      description: 'What Vera told her daughter at the door.',
      tiers: [{
        stance: 'truth', emotion: 'grieving',
        line: L(
          'At the door she said, “Something’s wrong with the count, Astrid. It’s someone I trust, and on Monday I’ll have to say so.” I thought she meant the committee. I didn’t ask.',
          'Kapıda, “Sayımda bir terslik var, Astrid. Güvendiğim biri, pazartesi bunu söylemem gerekecek,” dedi. Komisyondan söz ediyor sandım. Sormadım.',
        ),
        facts: ['Vera said something was wrong with the count, and it was someone she trusted'],
        claims: [{
          id: 'c-mt-astrid-trust', text: L('She said something was wrong with the count, and it was someone she trusted.', 'Sayımda bir terslik olduğunu, bunun güvendiği biri olduğunu söyledi.'),
          anchor: L('It’s someone I trust, and on Monday I’ll have to say so.', 'Güvendiğim biri, pazartesi bunu söylemem gerekecek'),
          facts: ['f-mt-someone-trust'],
        }],
      }],
      v2: { locked: true },
    },
    {
      id: 't-flat', label: L('The flat', 'Daire'),
      keywords: [['flat', 'money', 'inherit', 'will', 'daire', 'para', 'miras', 'vasiyet']],
      description: 'What Astrid inherits.',
      tiers: [{
        stance: 'truth', emotion: 'resigned',
        line: L(
          'The flat comes to me. I’d hand it back for one more Friday when I kept my mouth shut.',
          'Daire bana kalıyor. Bir cuma daha ağzımı tutabilmek için seve seve geri verirdim.',
        ),
        facts: ['Inherits her mother’s flat'],
        claims: [{
          id: 'c-mt-astrid-flat', text: L('My mother’s flat comes to me.', 'Annemin dairesi bana kalıyor.'),
          anchor: L('The flat comes to me.', 'Daire bana kalıyor.'),
          facts: ['f-mt-astrid-flat'],
        }],
      }],
    },
  ],
  v2: { patience: 4 },
};

export const konrad: SuspectDef = {
  id: 'konrad',
  name: 'Konrad Wiik',
  age: 58,
  occupation: L('Meteorite dealer, Wiik Meteorites, Gamla Torg', 'Göktaşı satıcısı, Wiik Göktaşları, Gamla Torg'),
  relationship: L('Sold the museum many of its irons; wants to buy the rest', 'Müzeye demirlerinin çoğunu sattı; geri kalanını almak istiyor'),
  initials: 'KW',
  portraitTone: '#3f3e38',
  background: 'Thirty years in the trade; cuts, etches and sells meteorites from a shop in the old town. Has offered twice to buy the whole collection if the gallery closes. In October trimmed and etched a Muonionalusta slice for Simon, cash, no questions.',
  personality: 'Genial, shrewd, unsentimental; ashamed only when cornered about the etch.',
  speakingStyle: 'Trade talk, prices, a salesman’s charm. Rolls an unlit cigarillo between his fingers.',
  vulnerabilities: 'His name in the trade: a dealer who etched a museum fake is finished.',
  publicProfile: L('Meteorite dealer. Has sold the museum many of its irons.', 'Göktaşı satıcısı. Müzeye demirlerinin çoğunu o sattı.'),
  claimedAlibi: L('In Oslo on Friday night.', 'Cuma gecesi Oslo’da.'),
  actualWhereabouts: 'Rung by Vera 20:50; in his van at the loading bay 21:19–21:58, never got out; rang Vera’s mobile 21:50; home.',
  motive: 'The collection (if the gallery closes); his name (if the etch comes out). Did not act on either.',
  secrets: ['Was at the bay on Friday night', 'Etched the fake for Simon'],
  knows: ['A man went in at the bay at 21:33', 'He etched M-0390 for Simon in October'],
  doesNotKnow: ['Who the man was'],
  baseline: { trust: 45, stress: 30 },
  shutdownStress: 85,
  opening: L(
    'Konrad Wiik, Wiik Meteorites, Gamla Torg. I sold that museum half its irons, and Vera never once paid my price. What happened to her?',
    'Konrad Wiik, Wiik Göktaşları, Gamla Torg. O müzenin demirlerinin yarısını ben sattım; Vera benim fiyatımı bir kez bile ödemedi. Ona ne oldu?',
  ),
  deflections: [
    L('Speak plainly. I’m a shopkeeper.', 'Açık konuşun. Ben esnafım.'),
    L('Ask me about meteorites. Prices, falls, fakes.', 'Bana göktaşlarını sorun. Fiyatlar, düşüşler, sahteler.'),
  ],
  dismissals: [
    L('That wouldn’t fetch a krone a gram.', 'Bunun gramı beş para etmez.'),
    L('(He rolls the cigarillo between his fingers.) You’ll have to do better.', '(Puroyu parmaklarının arasında yuvarlar.) Daha iyisini bulmanız lazım.'),
    L('Thirty years in the trade. I’ve been shown worse fakes than that.', 'Otuz yıldır bu piyasadayım. Bana bundan beter sahteler gösterildi.'),
    L('That’s a pebble, Detective. Not a fall.', 'Bu bir çakıl taşı, Komiser. Düşüş değil.'),
    L('I don’t deal in paper.', 'Ben kâğıtla iş yapmam.'),
    L('Lovely. Put it in a case and charge admission.', 'Çok güzel. Bir vitrine koyun, giriş ücreti alın.'),
  ],
  resists: [
    L('(The cigarillo stops.) You haven’t got the whole lot yet.', '(Puro durur.) Malın hepsi daha elinizde değil.'),
    L('Come back with the rest of the invoice.', 'Faturanın gerisiyle gelin.'),
  ],
  pushback: [L('Shout at your suspects, Detective. I’m a witness.', 'Şüphelilerinize bağırın, Komiser. Ben tanığım.')],
  shutdownLines: [L('I’m going out for a smoke.', 'Bir sigara içip geliyorum.')],
  guarded: [],
  topics: [
    {
      id: 't-night', label: L('His Friday night', 'Cuma gecesi'),
      keywords: [['night', 'friday', 'oslo', 'van', 'bay', 'where', 'gece', 'cuma', 'minibüs', 'kapı', 'nerede']],
      description: 'Where Konrad was on Friday night, and why Vera rang him.',
      tiers: [
        {
          stance: 'lie', emotion: 'calm', statements: ['s-mt-wiik-oslo'],
          line: L(
            'Oslo. A buyer, a dinner, too much aquavit. I drove back this morning. (He rolls an unlit cigarillo between his fingers.)',
            'Oslo. Bir alıcı, bir akşam yemeği, fazla akvavit. Bu sabah arabayla döndüm. (Yakılmamış bir puroyu parmaklarının arasında yuvarlar.)',
          ),
          facts: ['Says he was in Oslo on Friday night'],
          claims: [{
            id: 'c-mt-wiik-oslo', text: L('I was in Oslo on Friday night.', 'Cuma gecesi Oslo’daydım.'),
            anchor: L('I drove back this morning.', 'Bu sabah arabayla döndüm.'),
            press: { line: L('The buyer’s name? Discretion is the trade, Detective.', 'Alıcının adı mı? Bu piyasada ağız sıkı olur, Komiser.') },
            breaks: [{ by: ['f-mt-van-2135', 'ev-mt-roundlog', 'd-mt-van', 'f-mt-driver-stayed', 'ev-mt-dashcam'] }],
          }],
        },
        {
          stance: 'partial', emotion: 'anxious', statements: ['s-mt-wiik-van'], stress: 10,
          line: L(
            'Fine. She rang at ten to nine: be at the bay at half past, bring your loupe. She wanted to sell me a few irons before the vote. I came. I sat in the van. She never opened up. At ten to ten I rang her mobile and drove home.',
            'Peki. Dokuza on kala aradı: dokuz buçukta yükleme kapısında ol, lupunu getir. Oylamadan önce bana birkaç demir satmak istiyordu. Geldim. Minibüste oturdum. Kapıyı hiç açmadı. Ona on kala cep telefonunu aradım, sonra eve gittim.',
          ),
          facts: ['Now says he waited in his van at the bay and never got out', 'Says Vera wanted to sell him irons'],
          claims: [
            {
              id: 'c-mt-wiik-van', text: L('I never got out of the van.', 'Minibüsten hiç inmedim.'),
              anchor: L('I sat in the van.', 'Minibüste oturdum.'),
              press: {
                line: L('A man went in at the bay at twenty-five to ten, umbrella up. I thought she’d let someone in ahead of me. I didn’t see a face.', 'Ona yirmi beş kala biri yükleme kapısından girdi, şemsiyesi açıktı. Benden önce birini içeri aldı sandım. Yüzünü görmedim.'),
                facts: ['f-mt-wiik-saw'],
              },
            },
            {
              id: 'c-mt-wiik-why', text: L('She wanted to sell me a few irons before the vote.', 'Oylamadan önce bana birkaç demir satmak istiyordu.'),
              anchor: L('She wanted to sell me a few irons before the vote.', 'Oylamadan önce bana birkaç demir satmak istiyordu.'),
              press: { line: L('(He rolls the cigarillo.) A dealer can hope.', '(Puroyu yuvarlar.) Satıcı dediğin umut eder.') },
              breaks: [{ by: ['f-mt-job-simon', 'ev-mt-jobbook', 'f-mt-offcut'] }],
            },
          ],
        },
        {
          stance: 'truth', emotion: 'resigned', statements: ['s-mt-wiik-etched'], stress: 15,
          line: L(
            '(He puts the cigarillo down.) She asked if I’d trimmed and etched a slice for Simon Ekdahl in October. I had. Muonionalusta, two hundred and twelve grams, old-style etch. In my trade you don’t ask what for.',
            '(Puroyu bırakır.) Ekimde Simon Ekdahl için bir dilim kesip dağlayıp dağlamadığımı sordu. Dağlamıştım. Muonionalusta, iki yüz on iki gram, eski usul dağlama. Bizim piyasada ne için diye sorulmaz.',
          ),
          facts: ['Admits he trimmed and etched a Muonionalusta slice for Simon in October; that is why Vera rang'],
          claims: [{
            id: 'c-mt-wiik-etched', text: L('I trimmed and etched a Muonionalusta slice for Simon Ekdahl in October.', 'Ekimde Simon Ekdahl için bir Muonionalusta dilimini kesip dağladım.'),
            anchor: L('Muonionalusta, two hundred and twelve grams, old-style etch.', 'Muonionalusta, iki yüz on iki gram, eski usul dağlama.'),
            facts: ['f-mt-job-simon'],
          }],
        },
      ],
    },
    {
      id: 't-collection', label: L('The collection', 'Koleksiyon'),
      keywords: [['collection', 'buy', 'offer', 'sell', 'koleksiyon', 'satın', 'teklif', 'sat']],
      description: 'Konrad’s offer for the museum’s irons.',
      tiers: [{
        stance: 'truth', emotion: 'calm',
        line: L(
          'I’ve offered for the whole collection twice. If the room closes on Thursday, I’ll offer again. She threw me out on Wednesday for saying so.',
          'Koleksiyonun tamamı için iki kez teklif verdim. Perşembe salon kapanırsa yine veririm. Çarşamba bunu söyledim diye beni kapı dışarı etti.',
        ),
        facts: ['Has offered to buy the whole collection if the gallery closes'],
        claims: [{
          id: 'c-mt-wiik-offer', text: L('I’ve offered to buy the whole collection if the gallery closes.', 'Salon kapanırsa bütün koleksiyonu almayı teklif ettim.'),
          anchor: L('I’ve offered for the whole collection twice.', 'Koleksiyonun tamamı için iki kez teklif verdim.'),
          facts: ['f-mt-wiik-offer'],
          press: { line: L('Eleven thousand a kilo for the irons. Fair. More than fair.', 'Demirlerin kilosuna on bir bin. Adil. Fazlasıyla adil.') },
        }],
      }],
    },
    {
      id: 't-trade', label: L('A real Brunnsvik', 'Gerçek bir Brunnsvik'),
      keywords: [['brunnsvik', 'price', 'worth', 'value', 'fake', 'fiyat', 'değer', 'sahte']],
      description: 'What a Brunnsvik slice would be worth.',
      tiers: [{
        stance: 'truth', emotion: 'calm',
        line: L(
          'A real Brunnsvik with that museum’s 1881 card? Four hundred a gram. Eighty-five thousand euros, give or take. If it were real.',
          'O müzenin 1881 kartıyla gerçek bir Brunnsvik mi? Gramı dört yüz. Aşağı yukarı seksen beş bin avro. Gerçek olsaydı.',
        ),
        facts: ['A real Brunnsvik slice would be worth about €85,000'],
        claims: [{
          id: 'c-mt-wiik-value', text: L('A real Brunnsvik slice like that would be worth about €85,000.', 'Öyle gerçek bir Brunnsvik dilimi seksen beş bin avro kadar eder.'),
          anchor: L('Eighty-five thousand euros, give or take.', 'Aşağı yukarı seksen beş bin avro.'),
          facts: ['f-mt-value'],
          press: { line: L('(He rolls the cigarillo.) “If.” The most expensive word in my trade.', '(Puroyu yuvarlar.) “Olsaydı.” Bizim piyasanın en pahalı kelimesi.') },
        }],
      }],
      v2: { chips: ['f-mt-firstfall', 'f-mt-press', 'ev-mt-slice', 'f-mt-lost-1974'] },
    },
  ],
  v2: { patience: 4 },
};

export const suspects: SuspectDef[] = [simon, nora, astrid, konrad];
