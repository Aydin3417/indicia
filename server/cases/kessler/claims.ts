// SERVER-ONLY. Kessler Workshop — interview duel: every tier answer split into claim cards.
// press → a detail (sometimes a fact) or the suspect moves on; breaks → the authored contradictions.
// Breakable claims carry a small "tell" in their press line, so an attentive player knows where to push.
// The four "Thomas" relationship topics stay one card each (pure character, nothing to break).
import type { V2Overlay } from '../overlay.ts';
import { L } from '../text.ts';

export const suspectsV2: NonNullable<V2Overlay['suspects']> = {
  // ─────────────────────────── CLARA
  clara: {
    v2: { patience: 4 },
    topics: {
      't-evening': {
        claims: {
          0: [{
            id: 'c-clara-home', text: L('I was at home in Vesterlund all evening.', 'Bütün akşam Vesterlund’daki evimdeydim.'),
            press: { line: L('Groceries at the shop on Strandvej, then home. In bed before eleven. (She answers before you finish the question.)', 'Strandvej’deki marketten alışveriş, sonra ev. On birden önce yataktaydım. (Sen sorunu bitirmeden cevaplar.)') },
            breaks: [{ by: ['f-clara-2304', 'f-volvo-in', 'ev-accesslog', 'ev-cctv'] }],
          }],
          1: [
            {
              // wave 10: the staged 23:23 exit backs her up; only the dark courtyard lamp breaks it
              id: 'c-clara-left', text: L('I left at twenty past eleven. He was alive.', 'On biri yirmi geçe çıktım. Yaşıyordu.'),
              press: { line: L('Your own log has the door opening. I sat in the car after that; I couldn’t drive. (Her eyes go to the door.)', 'Kapının açıldığı sizin kaydınızda da var. Sonra arabada oturdum; direksiyona geçecek hâlim yoktu. (Gözleri kapıya kayar.)') },
              // merge fix: the log and cameras look like they back her (the staged 23:23 exit) — caught, kept for the lamp
              caught: L('(She does not look at the printout.) The door opened at twenty-three minutes past. Your own machine says so. I was outside.', '(Çıktıya bakmaz.) Kapı yirmi üç geçe açılmış. Kendi makineniz söylüyor. Ben dışarıdaydım.'),
              breaks: [
                { by: ['f-light-2339', 'f-light-dark'] },
                // the car and the last exit are not enough on their own: she says she sat in the car (no cost)
                {
                  by: ['f-volvo-out', 'f-exit-2338'], requires: { facts: ['f-exit-2323'] },
                  resist: L('I sat in the car. I told you. Twenty minutes, perhaps. Is that a crime now?', 'Arabada oturdum, söyledim ya. Yirmi dakika belki. Bu da mı suç artık?'),
                },
                {
                  by: ['f-tod', 'f-thump-2320'], requires: { deductions: ['d-timeline'] },
                  resist: L('Your own pathologist says he could have died as late as a quarter to twelve. I was outside by twenty past eleven.', 'Kendi adli tabibiniz ölüm için on ikiye çeyrek kalaya kadar diyor. Ben on biri yirmi geçe dışarıdaydım.'),
                },
              ],
            },
            {
              id: 'c-clara-money', text: L('He called me upset about the business and money.', 'Beni işler ve para yüzünden sinirli sinirli aradı.'),
              // wave 10: the 22:55 text says otherwise — caught (free); the call itself is broken under "The calls"
              refutedBy: ['f-sms', 'ev-calllog'],
              caught: L('(Her eyes drop to the text and stay there.) He was upset. That is what upset looks like, with my father. Ask me about the call if you want the call.', '(Gözü mesaja düşer ve orada kalır.) Sinirliydi. Babamda sinir böyle görünür. Aramayı soracaksanız aramayı sorun.'),
            },
            {
              id: 'c-clara-after', text: L('Somebody came in after I left. Look at your log.', 'Ben çıktıktan sonra biri geldi. Kaydınıza bakın.'),
              press: { line: L('Everyone keeps a spare in the office. Jonas never locks anything properly.', 'Herkesin yedek kartı ofiste durur. Jonas hiçbir şeyi usulüne uygun kilitlemez.') },
              caught: L('Then your log has two people on it. I am only one of them. Ask the other one.', 'O zaman kaydınızda iki kişi var. Ben bunlardan yalnızca biriyim. Ötekine sorun.'),
            },
          ],
          2: [{
            id: 'c-clara-noclock', text: L('I don’t remember when I left.', 'Ne zaman çıktığımı hatırlamıyorum.'), anchor: L('I don’t remember. I don’t remember.', 'Hatırlamıyorum. Hatırlamıyorum.'),
            // wave 10: the door log and the cameras remember for her — caught (free), kept for the confrontation
            refutedBy: ['f-exit-2338', 'f-volvo-out', 'f-light-2339', 'ev-accesslog', 'ev-cctv'],
            caught: L('(She reads the time twice.) Twenty-three thirty-eight. If you say so. I still don’t remember it.', '(Saati iki kez okur.) Yirmi üç otuz sekiz. Öyle diyorsanız. Ben yine de hatırlamıyorum.'),
            press: { line: L('I sat in the car. Or I didn’t. (Her hand goes to her left ear, then away.)', 'Arabada oturdum. Ya da oturmadım. (Eli sol kulağına gider, sonra çekilir.)') },
          }],
        },
      },
      't-call': {
        // the phone itself is held from the start: only its extraction (call log, the text) opens this topic
        v2: { chips: ['ev-calllog', 'f-call-clara', 'f-sms'] },
        claims: {
          0: [{
            id: 'c-clara-dinner', text: L('He rang about Saturday’s family dinner.', 'Cumartesi günkü aile yemeği için aradı.'),
            press: { line: L('My aunt’s seventieth. He wanted the corner table at Vinkel. Two minutes, if that. (No pause before the number.)', 'Halamın yetmişinci yaşı. Vinkel’de köşedeki masayı istiyordu. İki dakika ya sürdü ya sürmedi. (Rakamı söylerken hiç duraksamaz.)') },
            breaks: [{ by: ['f-sms', 'ev-calllog', 'f-clara-threat'] }],
          }],
          1: [{
            id: 'c-clara-instrument', text: L('He thought something was wrong with an instrument. It could wait till morning.', 'Çalgılardan birinde sorun olduğunu düşünüyordu. Sabaha kadar bekleyebilirdi.'),
            press: { line: L('He gets — he got — obsessive about varnish. It was nothing.', 'Verniğe takar — takardı. Önemli bir şey değildi.') },
            breaks: [{ by: ['f-jonas-told', 'f-note-jf', 'f-copy-jf', 'f-workbook-ck', 'f-jonas-ck', 'ev-workbook', 'ev-copyreport'] }],
          }],
          2: [{ id: 'c-clara-went', text: L('Jonas told him I commissioned the copy. He threatened the police, so I went.', 'Kopyayı benim ısmarladığımı Jonas ona söylemiş. Polisi aramakla tehdit etti, ben de gittim.'), facts: ['f-clara-threat'] }],
        },
      },
      't-guadagnini': {
        claims: {
          0: [{
            id: 'c-clara-safe', text: L('The Guadagnini is in the vault, insured, on consignment.', 'Guadagnini kasada, sigortalı, konsinyede.'),
            press: { line: L('Fourteen months, to be correct, not a year. My father handled the sale; I handled the insurance.', 'Doğrusu bir yıl değil, on dört ay. Satışla babam ilgilenirdi, sigortayla ben.') },
            breaks: [
              { by: ['f-is-copy', 'f-copy-jf', 'f-note-jf', 'f-varnish-even', 'ev-copyreport'] },
              // wave 4 shortcut: the Geneva catalogue skips "ask Jonas" — she goes straight to the sale
              { by: ['f-halberd-listed'], toTier: 2 },
            ],
          }],
          1: [{
            id: 'c-clara-nocopy', text: L('If there is a copy, ask Jonas. He has had a key for nineteen years.', 'Kopya varsa Jonas’a sorun. On dokuz yıldır anahtarı var.'),
            press: { line: L('Jonas copies everything he admires. Ask him who he admires.', 'Jonas beğendiği her şeyin kopyasını yapar. Kimi beğendiğini ona sorun.') },
            breaks: [
              { by: ['f-halberd-paid', 'f-halberd-bought', 'ev-geneva', 'f-halberd-listed', 'f-geneva-trip', 'd-motive', 'f-clara-sold'] },
              {
                by: ['f-workbook-ck', 'f-jonas-ck', 'ev-workbook'], requires: { evidence: ['ev-geneva'] },
                resist: L('A line in Jonas’s notebook. Jonas can write whatever he likes.', 'Jonas’ın defterinde bir satır. Jonas istediğini yazar.'),
              },
            ],
          }],
          2: [{ id: 'c-clara-sold', text: L('I sold it to Halberd to save the business. I meant to buy it back.', 'Şirketi kurtarmak için Halberd’e sattım. Geri alacaktım.'), facts: ['f-clara-sold'], anchor: L('Halberd paid one point one million, it cleared the bank, and nobody had to know.', 'Halberd bir milyon yüz bin ödedi, para bankadan geçti, kimsenin bilmesine gerek kalmadı.') }],
        },
      },
      't-business': {
        v2: { chips: ['ev-accounts', 'f-loan'] },
        claims: {
          0: [{
            id: 'c-clara-managing', text: L('The business had better years, but we were managing. And yes, I inherit.', 'Şirket daha iyi yıllar gördü ama idare ediyorduk. Ve evet, mirasçı benim.'),
            press: { line: L('Every workshop in Hallstedt had two bad years.', 'Hallstedt’teki bütün atölyeler iki kötü yıl geçirdi.') },
            breaks: [{ by: ['f-loan', 'f-loan-repaid', 'ev-accounts', 'f-bank-papers'] }],
          }],
          1: [{
            id: 'c-clara-loan', text: L('There was a €900,000 loan. My father signed what I put in front of him.', '900.000 €’luk bir kredi vardı. Babam önüne ne koyduysam imzaladı.'), facts: ['f-clara-loan'],
            press: { line: L('Repaid in September. Ahead of schedule. You can check.', 'Eylül’de kapandı. Vadesinden önce. Kontrol edebilirsiniz.') },
          }],
        },
      },
      't-death': {
        claims: {
          0: [{
            id: 'c-clara-ladder', text: L('He fell from the ladder. He never held the rail.', 'Merdivenden düştü. Tırabzanı hiç tutmazdı.'),
            press: { line: L('Ten times a day, up and down. I told him a hundred times. (The same words she gave the officers, in the same order.)', 'Günde on kere inip çıkardı. Yüz kere söyledim. (Devriyeye söylediği kelimelerin aynısı, aynı sırayla.)') },
            breaks: [{ by: ['f-no-fall', 'f-rungs-clean', 'ev-autopsy', 'd-not-fall'] }],
          }],
          1: [{
            id: 'c-clara-tools', text: L('I know nothing about mallets. I do the accounts.', 'Tokmaklardan anlamam. Ben hesaplara bakarım.'),
            // wave 10: the slip is the weight — nobody has told her the weapon was the heaviest mallet
            press: { line: L('I couldn’t even tell you which one is the heaviest. They all look the same to me.', 'Hangisinin en ağır olduğunu bile bilmem. Bana hepsi aynı görünür.'), facts: ['f-clara-six'] },
          }],
        },
      },
      't-earring': {
        // only once she is placed at the scene: an "earring back" topic on Clara alone would name the owner
        v2: { chips: ['ev-earring'], requires: { deductions: ['d-entry'] } },
        claims: {
          0: [{
            id: 'c-clara-earrings', text: L('I lose earring backs all the time. I’ve worked in that room for nine years.', 'Küpe arkalığını sürekli kaybederim. Dokuz yıldır o odada çalışıyorum.'),
            press: { line: L('Pearls, gold backs. Half the women in Hallstedt wear them. (She keeps her hands in her lap.)', 'İnci, altın arkalık. Hallstedt’teki kadınların yarısı takar. (Ellerini kucağından kaldırmaz.)') },
            breaks: [{ by: ['f-pearl-back'] }],
          }],
          1: [{
            id: 'c-clara-mine', text: L('It’s mine. It came off while we were shouting.', 'Benim. Bağırışırken düşmüş.'), facts: ['f-clara-earring'],
            anchor: L('It must have come off while we were shouting at each other.', 'Birbirimize bağırırken düşmüş olmalı.'),
          }],
        },
      },
      't-others': {
        claims: {
          0: [
            { id: 'c-clara-miriam', text: L('Miriam Achterberg was threatening to pull her consignment.', 'Miriam Achterberg emanetini çekmekle tehdit ediyordu.'), press: { line: L('She shouted at my father on the phone last week. I heard it through two doors.', 'Geçen hafta telefonda babama bağırdı. İki kapının ardından duydum.') } },
            { id: 'c-clara-leo', text: L('Leo has been stealing — a bow went missing this week.', 'Leo hırsızlık yapıyordu — bu hafta bir yay kayboldu.'), press: { line: L('I told my father on Monday. He said he would deal with it himself.', 'Pazartesi babama söyledim. Kendim hallederim dedi.') } },
          ],
        },
      },
      't-confession': {
        claims: {
          0: [{ id: 'c-clara-deny', text: L('No. I loved my father.', 'Hayır. Babamı severdim.') }],
          1: [{ id: 'c-clara-struck', text: L('He turned his back on me. He was reaching for the phone.', 'Bana sırtını döndü. Telefona uzanıyordu.') }],
        },
      },
    },
  },

  // ─────────────────────────── JONAS
  jonas: {
    v2: { patience: 4 },
    topics: {
      't-discovery': {
        claims: {
          0: [{
            id: 'c-jonas-found', text: L('I came in the back just before eight. The lights were on. He was by the bench.', 'Sekize doğru arkadan girdim. Işıklar yanıyordu. Tezgâhın yanındaydı.'),
            press: { line: L('Thomas never left the lights on. Never. That is how I knew, before I saw him.', 'Thomas ışıkları asla açık bırakmazdı. Asla. O yüzden daha onu görmeden anladım.') },
          }],
        },
      },
      't-call': {
        // the 22:43 call is unknown until the phone is read
        v2: { chips: ['ev-calllog', 'f-call-jonas'] },
        claims: {
          0: [{
            id: 'c-jonas-missed', text: L('The 22:43 call was missed. I was in the pub.', '22:43’teki arama cevapsız kaldı. Birahanedeydim.'),
            press: { line: L('It was loud. I didn’t hear it. (His thumb rubs the old burn on his palm.)', 'Gürültülüydü. Duymadım. (Başparmağıyla avucundaki eski yanık izini ovar.)') },
            breaks: [{ by: ['f-call-jonas', 'f-ruben-call', 'ev-calllog'] }],
          }],
          1: [{
            id: 'c-jonas-told', text: L('Thomas asked about the copy. I told him it was for Clara.', 'Thomas kopyayı sordu. Clara için olduğunu söyledim.'), facts: ['f-jonas-told'],
            press: { line: L('“Thank you, Jonas.” That was all. Then the line went quiet.', '“Sağ ol Jonas.” O kadar. Sonra hat sustu.') },
          }],
        },
      },
      't-copy': {
        // the label names the copy: it stays hidden until the player has found out about it
        v2: { chips: ['ev-copyreport', 'f-copy-jf', 'f-is-copy', 'ev-workbook'] },
        claims: {
          0: [{
            id: 'c-jonas-studies', text: L('I make study copies. A copy isn’t a crime.', 'Çalışma kopyaları yaparım. Kopya suç değil.'),
            press: { line: L('You learn the wood by copying it. Every maker does. (He looks at the window, not at you.)', 'Ahşabı kopyalayarak öğrenirsin. Her usta yapar. (Sana değil, pencereye bakar.)') },
            breaks: [{ by: ['f-copy-jf', 'f-note-jf', 'f-call-jonas', 'f-leo-copy', 'ev-copyreport', 'ev-calllog'] }],
          }],
          1: [{
            id: 'c-jonas-forclara', text: L('Clara commissioned the copy: €8,000 cash, delivered 12 July.', 'Kopyayı Clara ısmarladı: 8.000 € nakit, 12 Temmuz’da teslim.'), facts: ['f-jonas-ck'],
            press: { line: L('For an insurance exhibition, she said. I never heard of any exhibition afterwards. I didn’t look for one.', 'Bir sigorta sergisi için dedi. Sonradan öyle bir sergi duymadım. Aramadım da.'), facts: ['f-no-exhibition'] },
          }],
        },
      },
      't-evening': {
        claims: {
          0: [{
            id: 'c-jonas-anchor', text: L('I was at The Anchor from half ten until closing. Ask Ruben.', 'On buçuktan kapanışa kadar The Anchor’daydım. Ruben’e sorun.'),
            press: { line: L('I paid by card. Twice, I think. Ruben puts the chairs up at half twelve.', 'Kartla ödedim. İki kere galiba. Ruben yarımda sandalyeleri kaldırır.') },
          }],
        },
      },
      't-spare': {
        // wave 10: opens once the door log shows his spare at 23:27 — the false trail through Jonas
        v2: { chips: ['f-spare-2327'] },
        claims: {
          0: [{
            id: 'c-jonas-spare', text: L('My spare hangs in the key box in the office. I haven’t touched it in years.', 'Yedek kartım ofisteki anahtar dolabında asılı. Yıllardır elimi sürmedim.'), facts: ['f-spare-kept'],
            press: { line: L('Thomas made all of us leave one there. Nineteen years, I never once needed it. (His thumb finds the burn on his palm.)', 'Thomas hepimize orada bir tane bıraktırdı. On dokuz yılda bir kez bile lazım olmadı. (Başparmağı avucundaki yanığı bulur.)') },
          }],
        },
      },
      't-clara': {
        v2: { locked: true },
        claims: {
          0: [{
            id: 'c-jonas-capable', text: L('Clara is capable — more than Thomas gave her credit for.', 'Clara becerikli — Thomas’ın sandığından da becerikli.'),
            press: { line: L('She kept the books. She kept the bank happy. Somebody had to. (A long pause before “happy”.)', 'Defterleri o tutardı. Bankayı o idare ederdi. Birinin etmesi gerekiyordu. (“İdare”den önce uzun bir duraksama.)') },
            breaks: [{ by: ['f-halberd-paid', 'f-volvo-in', 'f-clara-2304', 'f-diary-bank', 'ev-geneva', 'ev-cctv', 'ev-accesslog'] }],
          }],
          1: [{ id: 'c-jonas-pressure', text: L('She was under pressure she hid from Thomas. The bank rang her, not him.', 'Thomas’tan sakladığı bir baskı altındaydı. Banka Thomas’ı değil, onu arardı.'), facts: ['f-bank-calls'] }],
        },
      },
      't-others': {
        claims: {
          0: [
            { id: 'c-jonas-miriam', text: L('Mrs Achterberg wanted her violin back for another buyer.', 'Achterberg Hanım kemanını başka bir alıcı için geri istiyordu.'), press: { line: L('She rang every week. Thomas held the phone away from his ear.', 'Her hafta arardı. Thomas telefonu kulağından uzak tutardı.') } },
            { id: 'c-jonas-leo', text: L('Things went missing — the Sartory bow last. I told Thomas I thought it was Leo.', 'Bir şeyler kayboluyordu — en son Sartory yay. Thomas’a Leo olduğunu düşündüğümü söyledim.') },
          ],
        },
      },
      't-tools': {
        v2: { chips: ['ev-mallet'], locked: true },
        claims: {
          0: [{
            id: 'c-jonas-mallet', text: L('The lignum vitae mallet is the heaviest. Only Thomas used it.', 'Gayak ağacı tokmak en ağırıdır. Onu sadece Thomas kullanırdı.'),
            press: { line: L('Over a kilo. A face like a coin, four centimetres. Nobody else liked the weight.', 'Bir kilodan ağır. Yüzü madeni para gibi, dört santim. Ağırlığını kimse sevmezdi.') },
            breaks: [{ by: ['f-mallet-wiped', 'f-peg-wiped', 'f-rag-damp', 'f-rag-blood', 'ev-serology', 'ev-rag'] }],
          }],
          1: [{ id: 'c-jonas-naphtha', text: L('Anyone who works here knows where the naphtha is.', 'Burada çalışan herkes neftin yerini bilir.') }],
        },
      },
      't-confession': {
        claims: { 0: [{ id: 'c-jonas-deny', text: L('No. I was across the river. Check my card.', 'Hayır. Nehrin karşısındaydım. Kartıma bakın.') }] },
      },
    },
  },

  // ─────────────────────────── MIRIAM
  miriam: {
    v2: { patience: 3 },
    topics: {
      't-evening': {
        claims: {
          0: [{
            id: 'c-miriam-home', text: L('I was at home all evening. We spoke by phone at half past seven.', 'Bütün akşam evdeydim. Yedi buçukta telefonda konuştuk.'),
            // wave 10: a real slip instead of an explained tell — "to confirm" means an appointment
            press: { line: L('One minute, perhaps. To confirm — to discuss Thursday.', 'Bir dakika ya var ya yok. Teyit için — perşembeyi konuşmak için.') },
            breaks: [
              { by: ['f-jaguar-in', 'f-diary-miriam', 'f-miriam-sms', 'ev-cctv', 'ev-diary'] },
              // the right idea without the proof: she holds, but it costs no patience
              { by: ['f-shout-2200'], requires: { facts: ['f-jaguar-in'] }, resist: L('A woman shouted. Hallstedt is full of women, Detective. Put me in that street first.', 'Bir kadın bağırmış. Hallstedt kadın dolu, Komiser. Önce beni o sokağa koyun.') },
            ],
          }],
          1: [{
            id: 'c-miriam-visit', text: L('I visited from a quarter to ten to a quarter past. He was alive.', 'Ona çeyrek kala geldim, onu çeyrek geçe çıktım. Yaşıyordu.'), facts: ['f-miriam-visit'],
            press: { line: L('He brought my violin out of the vault to prove it was safe, and held it like a hostage.', 'Güvende olduğunu kanıtlamak için kemanımı kasadan çıkardı; rehine gibi elinde tuttu.') },
          }],
        },
      },
      't-violin': {
        claims: {
          0: [{
            id: 'c-miriam-impatient', text: L('He failed to sell my violin in fourteen months.', 'On dört ayda kemanımı satamadı.'),
            press: { line: L('Do you know what two million euros earns in fourteen months, Detective? (She does not wait for an answer.)', 'İki milyon avro on dört ayda ne getirir, biliyor musunuz Komiser? (Cevap beklemez.)') },
            breaks: [{ by: ['f-notice', 'f-diary-miriam', 'f-jaguar-in', 'ev-consignment', 'ev-diary', 'ev-cctv'] }],
          }],
          1: [{
            id: 'c-miriam-vienna', text: L('I have a buyer in Vienna at 2.6 million. Thomas would not release it before April.', 'Viyana’da iki milyon altı yüz bine alıcım var. Thomas Nisan’dan önce vermeyecekti.'), facts: ['f-miriam-buyer'],
            press: { line: L('I gave notice on the fourth of March. Thirty days, he said. As if I were his tenant.', 'Dört Mart’ta ihtarımı çektim. Otuz gün dedi. Kiracısıymışım gibi.'), facts: ['f-miriam-notice'] },
            breaks: [{ by: ['f-is-copy', 'f-copy-jf', 'f-halberd-bought', 'ev-copyreport', 'ev-geneva', 'f-halberd-listed'] }],
          }],
          2: [{ id: 'c-miriam-where', text: L('Then where is my violin?', 'O hâlde kemanım nerede?'), facts: ['f-miriam-shock'] }],
        },
      },
      't-late-call': {
        v2: { locked: true },
        claims: {
          0: [{
            id: 'c-miriam-vague', text: L('I may have telephoned. I telephone many people.', 'Aramış olabilirim. Ben çok kişiyi ararım.'),
            press: { line: L('Late, perhaps. I do not keep a diary of my own calls, Detective.', 'Geç bir saatte, belki. Kendi aramalarımın defterini tutmam, Komiser.') },
            breaks: [{ by: ['f-miriam-2324', 'ev-calllog'] }],
          }],
          1: [{ id: 'c-miriam-apology', text: L('I rang at about twenty past eleven to apologise. No answer.', 'On biri yirmi geçe gibi özür dilemek için aradım. Açmadı.') }],
        },
      },
      't-argument': {
        claims: {
          0: [{
            id: 'c-miriam-noidea', text: L('I have no idea what the neighbours heard.', 'Komşuların ne duyduğundan haberim yok.'),
            press: { line: L('Very well. Yes. It was me.', 'Pekâlâ. Evet. Bendim.'), toTier: 1, requires: { statements: ['s-miriam-visit'] } },
          }],
          1: [{ id: 'c-miriam-raised', text: L('I raised my voice. He raised his. Then I left.', 'Sesimi yükselttim. O da yükseltti. Sonra çıktım.') }],
        },
      },
      't-saw': {
        claims: {
          0: [{
            id: 'c-miriam-nobody', text: L('I saw no one.', 'Kimseyi görmedim.'),
            press: { line: L('Now that you mention it…', 'Şimdi siz söyleyince…'), toTier: 1, requires: { statements: ['s-miriam-visit'] } },
          }],
          1: [{ id: 'c-miriam-sawleo', text: L('A young man with a bicycle helmet came in the back during the argument.', 'Tartışma sırasında arkadan bisiklet kasklı genç bir adam girdi.'), facts: ['f-miriam-saw-leo'] }],
        },
      },
      't-clause': {
        // wave 4 — the second false trail: costs a precious morning with her, pays in the road to Geneva
        claims: {
          0: [{
            id: 'c-miriam-clause', text: L('Clause nine is standard. I never gave it a thought.', 'Dokuzuncu madde standarttır. Hiç aklıma gelmedi.'),
            anchor: L('My lawyers put it in. I never read the thing twice.', 'Onu avukatlarım koydu. Ben o metni ikinci kez okumadım bile.'),
            press: { line: L('Contracts are for lawyers, Detective. I read catalogues. (Her eyes go to the date on the letter.)', 'Sözleşmeler avukatlar içindir, Komiser. Ben katalog okurum. (Gözü mektubun tarihine kayar.)') },
            breaks: [{
              by: ['f-brandl'], requires: { facts: ['f-notice'] },
              resist: L('My buyer has a deadline. Every buyer has a deadline, Detective. Show me why mine should interest you.', 'Alıcımın bir son tarihi var. Her alıcının vardır, Komiser. Benimkinin sizi neden ilgilendirdiğini gösterin.'),
            }],
          }],
          1: [{
            id: 'c-miriam-arithmetic', text: L('With him gone I’d have had my violin back in a week. That is arithmetic, not murder.', 'O olmasa kemanım bir haftada elime geçerdi. Bu aritmetik, cinayet değil.'),
            anchor: L('That is arithmetic, Detective, not murder.', 'Bu aritmetik, Komiser, cinayet değil.'),
            press: { line: L('Brandl wanted a fresh certificate before he would pay. Dealers. They smell money and ask for paperwork.', 'Brandl ödemeden önce yeni bir sertifika istedi. Satıcılar işte. Paranın kokusunu alınca evrak isterler.') },
          }],
        },
      },
      't-clara': {
        v2: { locked: true },
        claims: {
          0: [{
            id: 'c-miriam-bookkeeper', text: L('Clara is a competent bookkeeper.', 'Clara becerikli bir muhasebeci.'),
            press: { line: L('Her father’s temper and none of his ear. She was charming to me at Christmas.', 'Babasının huyunu almış, kulağını almamış. Noel’de bana karşı pek nazikti.') },
            breaks: [{ by: ['f-halberd-paid', 'f-clara-sold', 'ev-geneva'] }],
          }],
          1: [{ id: 'c-miriam-ruin', text: L('She sold my violin. I will ruin her in court.', 'Kemanımı satmış. Onu mahkemede mahvedeceğim.') }],
        },
      },
      't-confession': {
        claims: { 0: [{ id: 'c-miriam-deny', text: L('Dead, he was no use to me. Alive, he owed me a violin.', 'Ölüsü işime yaramaz. Dirisi bana bir keman borçluydu.') }] },
      },
    },
  },

  // ─────────────────────────── LEO
  leo: {
    v2: { patience: 5 },
    topics: {
      't-evening': {
        claims: {
          0: [{
            id: 'c-leo-home', text: L('I went home at 18:25 and stayed there.', '18:25’te eve gittim, orada kaldım.'),
            press: { line: L('Like, home home. Gaming. My flatmate can — no, he was out. Anyway. Sorry.', 'Yani ev ev. Oyun oynadım. Ev arkadaşım da — yok, o dışarıdaydı. Neyse. Pardon.') },
            breaks: [{ by: ['f-leo-2158', 'f-cyclist-in', 'f-bike-tracks', 'f-miriam-saw-leo', 'f-leo-sms', 'ev-accesslog', 'ev-cctv', 'ev-tracks'] }],
          }],
          1: [
            {
              id: 'c-leo-charger', text: L('I went back around ten for my charger. Thomas was fine.', 'Saat on gibi şarj aletim için döndüm. Thomas iyiydi.'),
              press: { line: L('It was in my locker. Or the drawer. One of those. Literally doesn’t matter.', 'Dolabımdaydı. Ya da çekmecede. Biri işte. Resmen hiç önemi yok.') },
            },
            { id: 'c-leo-woman', text: L('Thomas was arguing with an older, well-spoken woman.', 'Thomas yaşlıca, kibar konuşan bir kadınla tartışıyordu.'), facts: ['f-leo-woman'] },
          ],
        },
      },
      't-bow': {
        v2: { chips: ['ev-bowcabinet', 'f-bow-missing'] },
        claims: {
          0: [{
            id: 'c-leo-nobow', text: L('No idea about the bow. Maybe Thomas sold it.', 'Yaydan haberim yok. Belki Thomas satmıştır.'),
            press: { line: L('He moved stock around, like, all the time. I don’t touch the cabinet. Much. (He pulls his sleeves down over his hands.)', 'Malların yerini hep değiştirirdi. Ben vitrine dokunmam. Pek. (Kazağının kollarını ellerinin üstüne çeker.)') },
            breaks: [{ by: ['f-pawn-leo', 'ev-pawn'] }],
          }],
          1: [{ id: 'c-leo-took', text: L('I took the bow and pawned it. That is why I went back.', 'Yayı ben aldım, rehinciye bıraktım. O yüzden döndüm.'), facts: ['f-leo-bow'] }],
        },
      },
      't-violin': {
        claims: {
          0: [{
            id: 'c-leo-never', text: L('I never get to touch the Guadagnini.', 'Guadagnini’ye elimi sürdürmezler.'),
            press: { line: L('Well — that night, actually…', 'Yani — o gece aslında…'), toTier: 1, requires: { statements: ['s-leo-return'] } },
          }],
          1: [{ id: 'c-leo-uv', text: L('Thomas had the violin under the UV lamp, saying “That’s not right.”', 'Thomas kemanı UV lambasının altına koymuş, “Bu o değil” diyordu.'), facts: ['f-leo-uv'] }],
        },
      },
      't-copy': {
        v2: { locked: true },
        claims: { 0: [{ id: 'c-leo-jonascopy', text: L('Jonas made a study copy of the Guadagnini last summer.', 'Jonas geçen yaz Guadagnini’nin çalışma kopyasını yaptı.'), facts: ['f-leo-copy'], press: { line: L('Then one day it was gone. “To a client,” he said.', 'Sonra bir gün yok oldu. “Bir müşteriye gitti” dedi.') } }] },
      },
      't-clara': {
        claims: { 0: [{ id: 'c-leo-bank', text: L('Clara’s always on the phone with the bank, door closed.', 'Clara hep bankayla telefonda, kapı kapalı.'), facts: ['f-bank-calls'], press: { line: L('Thomas never noticed. He only notices wood.', 'Thomas hiç fark etmezdi. O sadece ahşabı fark eder.') } }] },
      },
      't-confession': {
        claims: { 0: [{ id: 'c-leo-deny', text: L('No! He was alive when I left.', 'Hayır! Ben çıkarken yaşıyordu.') }] },
      },
    },
  },
};
