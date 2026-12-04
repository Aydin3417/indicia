// SERVER-ONLY. The Voicemail — the four people in the interview room (v1 tiers + v2 claim cards).
//   Maren:  the elder sister. Kind, organised, keeps everyone's timetable; every lie is a schedule. Says "my sister"
//           when guarded and "Elli" when it slips. Tic: checks her wristwatch against the clock on the wall.
//   Aksel:  Elin's partner. Lies only to keep his skipper's ticket (he drove drunk). Cracks his knuckles one by one.
//   Ida:    Elin's oldest friend, a radio sound engineer. Hides a loan and the fact that the message was hers.
//           Rubs the dent the headphones leave above her ear.
//   Henrik: the old man's captain. Hides that he slept through the storm drunk. Turns his cap round by the peak.
// Private words (VOICE_GUIDE §6), unique across the game:
//   Maren  crossing, timetable, look after / sefer, tarife, kollamak
//   Aksel  look, the slip, timber / bakın, kızak, kereste
//   Ida    take, levels, on air / kayıt, ses, yayın
//   Henrik the old man, aboard, the route / rahmetli, gemide, hat
import type { SuspectDef } from '../../engine/types.ts';
import { L } from '../text.ts';

export const maren: SuspectDef = {
  id: 'maren',
  name: 'Maren Sundby',
  age: 34,
  occupation: L('Managing director, Sundby Line', 'Sundby Hattı genel müdürü'),
  relationship: L('Elin’s elder sister', 'Elin’in ablası'),
  initials: 'MS',
  portraitTone: '#3f4246',
  background: 'Elder daughter. Gave up a place at the Copenhagen Conservatory at nineteen when her father died; has run the Sundby Line office for fifteen years and the company for six. Their father left Elin 60 % and Maren 20 %.',
  personality: 'Organised, warm in a managing way; the one who does everyone’s phones and timetables. Under it, fifteen years of being needed and never thanked.',
  speakingStyle: 'Precise and scheduled; talks in crossings and departures. "My sister" when guarded, "Elli" (the childhood name) when it slips.',
  vulnerabilities: 'Her mother; being seen as the one who keeps everyone safe.',
  publicProfile: L('Managing director of Sundby Line since her father died. Elin’s elder sister.', 'Babaları öldüğünden beri Sundby Hattı’nın başında. Elin’in ablası.'),
  claimedAlibi: L('At the Sundby Line office from 22:10 until two in the morning.', '22:10’dan gece ikiye kadar Sundby Hattı ofisinde.'),
  actualWhereabouts: 'Left the dinner 22:05; on the point 22:29–23:18 (the fall at 22:50, the forward at 23:14); harbour gate 23:52; on the quay 23:55.',
  motive: 'Elin was selling the line to Nordvik (which keeps the boats, not Maren) and leaving for Lisbon: the end of the life Maren gave hers up for. Not planned; the cover-up was.',
  secrets: ['Was at the cottage 22:29–23:18', 'Took Elin by the arm at the top of the stairs', 'Forwarded the 16 October voice note to their mother at 23:14', 'Set the code of Elin’s phone herself'],
  knows: ['Everything', 'The causeway closes at 23:20 on a surge night', 'The voice note existed: she held the phone for it'],
  doesNotKnow: ['That the 23:00 ferry is in the recording', 'That the watch logs her pulse', 'That the port officer wrote down the time she came in'],
  baseline: { trust: 60, stress: 25 },
  shutdownStress: 85,
  opening: L('Detective. My mother is in the car outside; I have twenty minutes. Ask me anything.', 'Komiser. Annem dışarıda, arabada bekliyor; yirmi dakikam var. Ne isterseniz sorun.'),
  deflections: [
    L('Ask it plainly. I haven’t slept.', 'Açık açık sorun. Uyumadım.'),
    L('I can tell you anything about the crossings. Anything at all.', 'Seferlerle ilgili ne isterseniz anlatırım. Ne isterseniz.'),
  ],
  dismissals: [
    L('That isn’t on any timetable I keep.', 'Benim tuttuğum hiçbir tarifede böyle bir şey yok.'),
    L('(She checks her watch.) Is this going somewhere, Detective?', '(Kol saatine bakar.) Bu bir yere varacak mı, Komiser?'),
    L('Every crossing has a delay. That is a delay.', 'Her seferin bir rötarı olur. Bu da bir rötar.'),
    L('My mother is waiting in the car.', 'Annem arabada bekliyor.'),
    L('I sign forty papers a day. That is one more.', 'Günde kırk evrak imzalarım. Bu da onlardan biri.'),
    L('You’re reading the wrong page of it.', 'Yanlış sayfayı okuyorsunuz.'),
  ],
  resists: [
    L('(Her watch, then the clock on the wall.) You’re early, Detective. Come back when it’s due.', '(Kol saati, sonra duvardaki saat.) Erken geldiniz, Komiser. Vakti gelince gelin.'),
    L('Half a timetable is no timetable.', 'Yarım tarife, tarife değildir.'),
  ],
  pushback: [L('Lower your voice. My mother is outside.', 'Sesinizi alçaltın. Annem dışarıda.')],
  shutdownLines: [L('That’s enough. I have a funeral to arrange.', 'Yeter. Kaldırmam gereken bir cenaze var.')],
  guarded: [],
  topics: [
    {
      id: 't-night', label: L('Her night', 'Onun gecesi'),
      keywords: [['night', 'friday', 'office', 'where', 'left', 'harbour', 'gece', 'cuma', 'ofis', 'nerede', 'çıktı', 'liman']],
      description: 'Where Maren was on Friday night after the dinner.',
      tiers: [
        {
          stance: 'lie', emotion: 'calm', statements: ['s-vm-maren-office'],
          line: L(
            'I left Mother’s at five past ten and drove to the office. The late crossing was cancelled, the Skarven parted a line, the phones never stopped. I was there until two.',
            'Annemden onu beş geçe çıkıp ofise gittim. Gece seferi iptal olmuştu, Skarven’in halatı koptu, telefonlar hiç susmadı. İkiye kadar oradaydım.',
          ),
          facts: ['Claims she was at the Sundby Line office from 22:10 until two'],
          claims: [{
            id: 'c-vm-maren-office', text: L('I was at the office from ten past ten until two.', 'Onu on geçeden ikiye kadar ofisteydim.'),
            anchor: L('I was there until two.', 'İkiye kadar oradaydım.'),
            press: {
              line: L('The Skarven’s stern line went at twenty-five to eleven. (She checks her watch against the clock on the wall.)', 'Skarven’in kıç palamarı on bire yirmi beş kala koptu. (Duvardaki saate bakıp kol saatini kontrol eder.)'),
              facts: ['f-vm-maren-knew-2235'],
            },
            breaks: [{ by: ['f-vm-sl1-2352', 'f-vm-wet-2355', 'f-vm-office-dark', 'ev-vm-nightbook', 'd-vm-car', 'd-vm-night'] }],
          }],
        },
        {
          stance: 'lie', emotion: 'anxious', statements: ['s-vm-maren-visit'], stress: 15,
          line: L(
            '(She checks her watch.) Very well. I drove out to the point first. Elli— Elin made tea; we talked about Mother. She was fine when I left at a quarter past eleven. She sent Mother that message, didn’t she?',
            '(Kol saatine bakar.) Peki. Önce buruna gittim. Elli— Elin çay yaptı, annemi konuştuk. On biri çeyrek geçe çıktığımda iyiydi. Anneme o mesajı attı ya, değil mi?',
          ),
          facts: ['Now says she visited Elin first and left her alive at 23:15'],
          claims: [{
            id: 'c-vm-maren-alive', text: L('She was alive and well when I left at a quarter past eleven.', 'On biri çeyrek geçe çıktığımda sapasağlamdı.'),
            anchor: L('She was fine when I left at a quarter past eleven.', 'On biri çeyrek geçe çıktığımda iyiydi.'),
            press: { line: L('Peppermint tea. She always made it too strong.', 'Nane çayı. Hep fazla demli yapardı.') },
            breaks: [{ by: ['f-vm-watch-2250', 'd-vm-time', 'ev-vm-watchlog', 'f-vm-forwarded', 'd-vm-voice', 'f-vm-unlock-2313', 'ev-vm-extract'] }],
          }],
        },
        {
          // her last story, kept for the confrontation: the bruises and the banister answer it there
          stance: 'evasive', emotion: 'distressed', statements: ['s-vm-maren-found'], stress: 15,
          line: L(
            '(A long silence.) I was in the bathroom. I heard her fall. When I came out she was at the bottom of the stairs. I panicked. I should have rung someone, and I drove away.',
            '(Uzun bir sessizlik.) Banyodaydım. Düştüğünü duydum. Çıktığımda merdivenin dibindeydi. Paniğe kapıldım. Birini aramam gerekirdi; arabaya binip gittim.',
          ),
          facts: ['Admits she was at the cottage; says Elin fell while she was in the bathroom'],
          claims: [{
            id: 'c-vm-maren-found', text: L('She fell while I was in the bathroom; I panicked and drove away.', 'Ben banyodayken düştü; paniğe kapılıp gittim.'),
            anchor: L('When I came out she was at the bottom of the stairs.', 'Çıktığımda merdivenin dibindeydi.'),
            facts: ['f-vm-maren-there'],
            refutedBy: ['f-vm-grip', 'f-vm-balusters', 'f-vm-rug', 'f-vm-palm', 'd-vm-fall'],
            caught: L(
              '(She checks her watch, then the wall clock, then her watch.) Bruises. Banisters. Say it to the prosecutor, Detective, with my mother out of the room.',
              '(Kol saatine, sonra duvardaki saate, sonra yine kol saatine bakar.) Morluklar. Tırabzanlar. Bunu savcının önünde söyleyin, Komiser; annem odada yokken.',
            ),
          }],
        },
      ],
    },
    {
      id: 't-message', label: L('The message', 'Mesaj'),
      keywords: [['message', 'voicemail', 'voice', 'phone', '23:14', 'mesaj', 'sesli', 'ses']],
      description: 'What Maren says about the 23:14 voice message.',
      tiers: [
        {
          stance: 'lie', emotion: 'grieving', statements: ['s-vm-maren-lastword'],
          line: L(
            'Mother played it to me at seven this morning. “I’m safe, I’m home.” The last thing my sister ever said, and she said it to Mother. I’m glad of that.',
            'Annem bu sabah yedide dinletti. “Eve vardım, iyiyim.” Kardeşimin son sözü buydu, onu da anneme söyledi. Buna seviniyorum.',
          ),
          facts: ['Calls the 23:14 message Elin’s last words'],
          claims: [{
            id: 'c-vm-maren-last', text: L('Her message at a quarter past eleven was the last thing she ever said.', 'On biri çeyrek geçe bıraktığı mesaj söylediği son sözdü.'),
            anchor: L('The last thing my sister ever said, and she said it to Mother.', 'Kardeşimin son sözü buydu, onu da anneme söyledi.'),
            press: { line: L('She sounded happy. (She checks her watch.) She hadn’t, for months.', 'Sesi mutlu geliyordu. (Kol saatine bakar.) Aylardır öyle değildi.') },
            breaks: [{ by: ['d-vm-voice', 'f-vm-forwarded', 'ev-vm-extract', 'f-vm-original-ida', 'd-vm-time', 'f-vm-watch-2250', 'd-vm-recorded', 'f-vm-maren-recorded', 'f-vm-board-drove'] }],
          }],
        },
        {
          stance: 'evasive', emotion: 'guarded', stress: 10,
          line: L(
            '(She checks her watch.) Then someone has been cruel with her phone. Ask Ida. Ida had her messages, and Ida cuts voices together for a living.',
            '(Kol saatine bakar.) Demek biri onun telefonuyla zalimlik yapmış. Ida’ya sorun. Mesajları Ida’daydı; sesleri kesip biçmek de Ida’nın işi.',
          ),
          facts: ['Points at Ida, the sound engineer'],
          claims: [{
            id: 'c-vm-maren-ida', text: L('If anyone could fake her voice, it’s Ida.', 'Onun sesini taklit edebilecek biri varsa o da Ida’dır.'),
            anchor: L('Ida had her messages, and Ida cuts voices together for a living.', 'Mesajları Ida’daydı; sesleri kesip biçmek de Ida’nın işi.'),
            press: { line: L('Ask her what she does all night with other people’s voices.', 'Ona sorun, bütün gece başkalarının sesiyle ne yapıyor.') },
            refutedBy: ['d-vm-ida', 'f-vm-onair', 'ev-vm-onair'],
            caught: L('On air all night, was she. Then someone else had Elin’s phone. Find them, Detective.', 'Bütün gece yayındaymış, öyle mi. O hâlde Elin’in telefonu başka birindeydi. Onu bulun, Komiser.'),
          }],
        },
      ],
    },
    {
      id: 't-phone', label: L('Elin’s phone', 'Elin’in telefonu'),
      keywords: [['phone', 'code', 'pin', 'unlock', 'telefon', 'şifre', 'kilit']],
      description: 'Whether Maren knows the code of Elin’s phone.',
      tiers: [
        {
          stance: 'lie', emotion: 'calm', statements: ['s-vm-maren-nophone'],
          line: L(
            'I haven’t touched Elin’s phone in years. I couldn’t tell you her code if you paid me. Phones were her business; mine are timetables.',
            'Yıllardır Elin’in telefonuna elimi sürmedim. Para verseniz şifresini söyleyemem. Telefon onun işiydi; benimki tarifeler.',
          ),
          facts: ['Says she does not know Elin’s code and has not touched her phone in years'],
          claims: [{
            id: 'c-vm-maren-nophone', text: L('I don’t know her code and haven’t touched her phone in years.', 'Şifresini bilmem; yıllardır telefonuna dokunmadım.'),
            anchor: L('I haven’t touched Elin’s phone in years.', 'Yıllardır Elin’in telefonuna elimi sürmedim.'),
            press: { line: L('(She turns her watch round on her wrist.) Years.', '(Kol saatini bileğinde çevirir.) Yıllardır.') },
            breaks: [{ by: ['f-vm-maren-pin', 'f-vm-print-maren', 'd-vm-print', 'ev-vm-printreport', 'ev-vm-sigrid2'] }],
          }],
        },
        {
          stance: 'partial', emotion: 'guarded', stress: 15,
          line: L(
            '(Quietly.) I set it up for her. I set up everyone’s. Father’s birthday; she never changed it. In this family I’m the one who looks after the phones.',
            '(Sessizce.) Ben kurdum. Herkesinkini ben kurarım. Babamın doğum günü; hiç değiştirmedi. Bu ailede telefonları ben kollarım.',
          ),
          facts: ['Admits she set up Elin’s phone and its code'],
          claims: [{ id: 'c-vm-maren-setup', text: L('I set up her phone; her code is our father’s birthday.', 'Telefonunu ben kurdum; şifresi babamızın doğum günü.'), facts: ['f-vm-maren-pin'] }],
        },
      ],
    },
    {
      id: 't-sale', label: L('Nordvik', 'Nordvik'),
      keywords: [['nordvik', 'sale', 'sell', 'shares', 'lisbon', 'monday', 'satış', 'hisse', 'lizbon', 'pazartesi']],
      description: 'What Maren knew of Elin’s sale to Nordvik.',
      tiers: [
        {
          stance: 'lie', emotion: 'calm', statements: ['s-vm-maren-agreed'],
          line: L(
            'The Nordvik sale? Elin and I agreed on everything that touched the company. I’d have signed beside her on Monday.',
            'Nordvik satışı mı? Şirkete dair her konuda Elin’le aynı fikirdeydik. Pazartesi ben de yanında imza atacaktım.',
          ),
          facts: ['Claims she agreed with the sale'],
          claims: [{
            id: 'c-vm-maren-agreed', text: L('Elin and I agreed about the sale; I’d have signed beside her.', 'Satış konusunda Elin’le aynı fikirdeydik; ben de yanında imza atacaktım.'),
            press: { line: L('Monday at ten, Nordvik’s lawyers, our boardroom. (She checks her watch as if it were Monday.)', 'Pazartesi saat onda, Nordvik’in avukatları, bizim toplantı odası. (Pazartesiymiş gibi kol saatine bakar.)') },
            breaks: [{ by: ['f-vm-md-out', 'ev-vm-letter', 'd-vm-motive'] }],
          }],
        },
        {
          stance: 'partial', emotion: 'distressed', stress: 15,
          line: L(
            '(Her watch, the wall clock, her watch.) No. Nordvik keeps the boats, not the people who run them. Fifteen years I ran those crossings so she could live out on that point. She sold them in a paragraph.',
            '(Kol saati, duvardaki saat, yine kol saati.) Hayır. Nordvik gemileri tutuyor, onları yönetenleri değil. On beş yıl o seferleri ben yürüttüm ki o burnun ucunda yaşayabilsin. Bir paragrafla sattı.',
          ),
          facts: ['Admits the sale would have put her out; fifteen years running the line'],
          claims: [{ id: 'c-vm-maren-fifteen', text: L('Fifteen years I ran the crossings; she sold them in a paragraph.', 'On beş yıl seferleri ben yürüttüm; o bir paragrafla sattı.'), facts: ['f-vm-maren-fifteen'] }],
        },
      ],
      v2: { chips: ['f-vm-nordvik', 'ev-vm-letter', 'f-vm-md-out'] },
    },
    {
      id: 't-elin', label: L('Her sister', 'Kardeşi'),
      keywords: [['elin', 'sister', 'father', 'family', 'kardeş', 'baba', 'aile']],
      description: 'Maren on her younger sister and their father.',
      tiers: [{
        stance: 'truth', emotion: 'grieving',
        line: L(
          'She was the baby. When Father died I was nineteen and she was sixteen. I ran the office, I ran Mother’s pills, I ran her. Somebody had to keep the timetable.',
          'Evin küçüğüydü. Babam öldüğünde ben on dokuz, o on altı yaşındaydı. Ofisi ben çevirdim, annemin ilaçlarını ben, onu ben. Birinin tarifeyi tutması gerekiyordu.',
        ),
        facts: ['Ran the office, her mother and her sister after their father died'],
        claims: [{
          id: 'c-vm-maren-baby', text: L('When our father died I kept everything running: the office, Mother, Elin.', 'Babamız ölünce her şeyi ben döndürdüm: ofisi, annemi, Elin’i.'),
          anchor: L('I ran the office, I ran Mother’s pills, I ran her.', 'Ofisi ben çevirdim, annemin ilaçlarını ben, onu ben.'),
          facts: ['f-vm-maren-fifteen'],
          press: {
            line: L('Father left her sixty per cent and me twenty. “Maren will have the company anyway,” he said. (She checks her watch.) Forgive me. Habit.', 'Babam ona yüzde altmış, bana yüzde yirmi bıraktı. “Şirket nasılsa Maren’de kalacak,” dedi. (Kol saatine bakar.) Kusura bakmayın. Alışkanlık.'),
            facts: ['f-vm-father-split'],
          },
        }],
      }],
    },
  ],
  v2: { patience: 3 },
};

export const aksel: SuspectDef = {
  id: 'aksel',
  name: 'Aksel Rindal',
  age: 36,
  occupation: L('Boatbuilder; relief skipper for Sundby Line', 'Tekne ustası; Sundby Hattı’nda yedek kaptan'),
  relationship: L('Elin’s partner for two years; found her body', 'İki yıldır Elin’in sevgilisi; cesedi o buldu'),
  initials: 'AR',
  portraitTone: '#40463e',
  background: 'Builds wooden boats at the old slip below the town; holds a skipper’s ticket and takes the island run when a master is sick. Elin’s partner for two years. Drinks when he is hurt.',
  personality: 'Big, plain, ashamed of his temper, tender about Elin. Lies badly, and only to keep his licence.',
  speakingStyle: 'Short and blunt; boat-yard words; says "look" when he wants to be believed. Cracks his knuckles one at a time.',
  vulnerabilities: 'His skipper’s ticket; having shouted at her on her last night.',
  publicProfile: L('Boatbuilder and relief skipper. Elin’s partner; found her on Saturday morning.', 'Tekne ustası ve yedek kaptan. Elin’in sevgilisi; cumartesi sabahı onu o buldu.'),
  claimedAlibi: L('Went home after the dinner and slept.', 'Yemekten sonra eve gidip uyudu.'),
  actualWhereabouts: 'The Skipper bar 22:20–22:50 (paid 22:48); drove drunk to the causeway, stuck at the lowered barrier 23:31–23:38; home; back at 07:36.',
  motive: 'None for a murder. A row at dinner about Lisbon.',
  secrets: ['Drove drunk to the causeway at 23:31', 'Rang Elin twice from the bar'],
  knows: ['Elin was selling to Nordvik and leaving for Lisbon', 'Maren set up Elin’s phone'],
  doesNotKnow: ['Who was on the point'],
  baseline: { trust: 50, stress: 40 },
  shutdownStress: 90,
  opening: L('Look. I found her. I’ve told it four times. Tell me what you want and I’ll tell it a fifth.', 'Bakın. Onu ben buldum. Dört kere anlattım. Ne istediğinizi söyleyin, beşinci kez anlatayım.'),
  deflections: [
    L('Say it plain. I build boats, I don’t do riddles.', 'Düz söyleyin. Ben tekne yaparım, bilmece çözmem.'),
    L('Ask me about the slip, the boats. Those I know.', 'Bana kızağı, tekneleri sorun. Onları bilirim.'),
  ],
  dismissals: [
    L('That’s driftwood. It means nothing.', 'Bu dalganın getirdiği çer çöp. Bir anlamı yok.'),
    L('(He cracks a knuckle.) And?', '(Bir parmağını çıtlatır.) Ee?'),
    L('Look, I don’t know what that is.', 'Bakın, o ne, bilmiyorum.'),
    L('You’re planing the wrong plank.', 'Yanlış tahtayı rendeliyorsunuz.'),
    L('She’d have laughed at that. She laughed at everything I didn’t understand.', 'Elin buna gülerdi. Anlamadığım her şeye gülerdi.'),
    L('Next one.', 'Sıradaki.'),
  ],
  resists: [
    L('(He stops cracking his knuckles.) That’s not the whole hull, Detective.', '(Parmaklarını çıtlatmayı bırakır.) Bu teknenin tamamı değil, Komiser.'),
    L('Half a frame won’t float.', 'Yarım iskelet yüzmez.'),
  ],
  pushback: [L('Don’t. I’ve had a night.', 'Yapmayın. Zaten berbat bir gece geçirdim.')],
  shutdownLines: [L('I need to get outside. Now.', 'Dışarı çıkmam lazım. Hemen.')],
  guarded: [],
  topics: [
    {
      id: 't-night', label: L('His night', 'Onun gecesi'),
      keywords: [['night', 'home', 'slept', 'drove', 'barrier', 'gece', 'ev', 'uyu', 'araba', 'bariyer']],
      description: 'Where Aksel was on Friday night after the dinner.',
      tiers: [
        {
          stance: 'lie', emotion: 'guarded', statements: ['s-vm-aksel-home'],
          line: L(
            'After dinner I went home to the slip and slept it off. At half seven I drove out to say sorry. She was at the bottom of the stairs.',
            'Yemekten sonra kızağa, eve gittim, sızıp kaldım. Yedi buçukta özür dilemeye gittim. Merdivenin dibindeydi.',
          ),
          facts: ['Claims he went home after the dinner and slept until morning'],
          claims: [{
            id: 'c-vm-aksel-home', text: L('After dinner I went home and slept until morning.', 'Yemekten sonra eve gidip sabaha kadar uyudum.'),
            anchor: L('After dinner I went home to the slip and slept it off.', 'Yemekten sonra kızağa, eve gittim, sızıp kaldım.'),
            press: { line: L('Slept like a stone. (He cracks a knuckle, then another.)', 'Taş gibi uyudum. (Bir parmağını çıtlatır, sonra bir tane daha.)') },
            breaks: [{ by: ['f-vm-pickup-2331', 'f-vm-barrier-2331', 'ev-vm-barrierlog', 'ev-vm-stills', 'f-vm-ruts', 'f-vm-missed-aksel', 'f-vm-aksel-skipper', 'd-vm-aksel'] }],
          }],
        },
        {
          stance: 'partial', emotion: 'anxious', statements: ['s-vm-aksel-sober'], stress: 10,
          line: L(
            'All right. About half eleven I drove out to make it up with her. The barrier was down. I sat there ten minutes and turned round. I’d had one beer, that’s all.',
            'Peki. On bir buçuk gibi barışmak için yola çıktım. Bariyer inikti. On dakika orada oturdum, geri döndüm. Bir bira içmiştim, o kadar.',
          ),
          facts: ['Now says he drove to the barrier at 23:30 after one beer and turned back'],
          claims: [
            {
              id: 'c-vm-aksel-barrier', text: L('At half past eleven the barrier was down; I turned back.', 'On bir buçukta bariyer inikti; geri döndüm.'),
              anchor: L('The barrier was down. I sat there ten minutes and turned round.', 'Bariyer inikti. On dakika orada oturdum, geri döndüm.'),
              press: { line: L('Ten minutes with the wipers going. Look: if it had been up, I’d have been there.', 'Silecekler çalışırken on dakika. Bakın: bariyer kalksaydı orada olurdum.') },
            },
            {
              id: 'c-vm-aksel-sober', text: L('I’d had one beer, that’s all.', 'Bir bira içmiştim, o kadar.'),
              press: { line: L('One. (He looks at the ceiling.) Maybe one and a bit.', 'Bir. (Tavana bakar.) Belki bir buçuk.') },
              breaks: [{ by: ['f-vm-cans', 'f-vm-aksel-skipper', 'ev-vm-nightbook'] }],
            },
          ],
        },
        {
          stance: 'truth', emotion: 'resigned', statements: ['s-vm-aksel-skipper'], revealsEvidence: ['ev-vm-receipt'], stress: 15,
          line: L(
            '(He cracks every knuckle on one hand.) Four beers and two aquavits at the Skipper. I rang her twice from the bar, paid at quarter to eleven and drove. If the board hears, I lose my ticket. Here. The receipt’s still in my jacket.',
            '(Bir elinin bütün parmaklarını tek tek çıtlatır.) Skipper’da dört bira, iki akvavit. Bardan onu iki kez aradım, on bire çeyrek kala hesabı ödeyip arabaya bindim. Kurul duyarsa belgem gider. Buyurun. Fiş hâlâ ceketimde.',
          ),
          facts: ['Drank at the Skipper until 22:48 and drove drunk; gives the receipt'],
          claims: [{
            id: 'c-vm-aksel-skipper', text: L('I was drinking at the Skipper until quarter to eleven, then drove.', 'On bire çeyrek kalaya kadar Skipper’da içtim, sonra arabaya bindim.'),
            anchor: L('Four beers and two aquavits at the Skipper.', 'Skipper’da dört bira, iki akvavit.'),
            facts: ['f-vm-bar-2248', 'f-vm-missed-aksel'],
          }],
        },
      ],
    },
    {
      id: 't-row', label: L('The row at dinner', 'Yemekteki tartışma'),
      keywords: [['row', 'argue', 'argument', 'dinner', 'shout', 'tartış', 'kavga', 'yemek', 'bağır']],
      description: 'What Aksel and Elin argued about at the dinner.',
      tiers: [
        {
          stance: 'lie', emotion: 'guarded', statements: ['s-vm-aksel-norow'],
          line: L('We didn’t row. She was tired, I was tired. I left early, that’s all.', 'Tartışmadık. O yorgundu, ben yorgundum. Erken çıktım, o kadar.'),
          facts: ['Denies quarrelling with Elin at dinner'],
          claims: [{
            id: 'c-vm-aksel-norow', text: L('We didn’t row at dinner; I just left early.', 'Yemekte tartışmadık; sadece erken çıktım.'),
            press: { line: L('Tired. Look, we were both tired.', 'Yorgunduk. Bakın, ikimiz de yorgunduk.') },
            breaks: [{ by: ['f-vm-row', 'ev-vm-sigrid'] }],
          }],
        },
        {
          stance: 'truth', emotion: 'distressed', statements: ['s-vm-aksel-plan'], stress: 10,
          line: L(
            '(He looks at the floor.) She told me at the table. Nordvik on Monday, Lisbon on the fourteenth. Alone. She’d tell her family before Monday, she said. I shouted. Her mother heard every word.',
            '(Yere bakar.) Masada söyledi. Pazartesi Nordvik, ayın on dördünde Lizbon. Tek başına. Ailesine pazartesiden önce söyleyecekmiş. Bağırdım. Annesi her kelimeyi duydu.',
          ),
          facts: ['Elin told him at dinner: Nordvik on Monday, Lisbon on the 14th, alone'],
          claims: [{ id: 'c-vm-aksel-lisbon', text: L('She was selling to Nordvik on Monday and leaving for Lisbon, alone.', 'Pazartesi Nordvik’e satıp tek başına Lizbon’a gidecekti.'), facts: ['f-vm-lisbon'] }],
        },
      ],
      v2: { chips: ['f-vm-row', 'ev-vm-sigrid'] },
    },
    {
      id: 't-phone', label: L('Her phone', 'Telefonu'),
      keywords: [['phone', 'code', 'pin', 'call', 'telefon', 'şifre', 'ara']],
      description: 'Who set up Elin’s phone.',
      tiers: [{
        stance: 'truth', emotion: 'grieving',
        line: L(
          'Her phone? Maren set it up for her, like everything else. Father’s birthday for a code. Elin never changed a thing Maren set; she said it was cheaper than arguing.',
          'Telefonu mu? Maren kurdu, her şey gibi. Şifre babalarının doğum günü. Elin, Maren’in ayarladığı hiçbir şeyi değiştirmezdi; tartışmaktan ucuz, derdi.',
        ),
        facts: ['Maren set up Elin’s phone and its code'],
        claims: [{
          id: 'c-vm-aksel-code', text: L('Maren set up Elin’s phone; the code is their father’s birthday.', 'Elin’in telefonunu Maren kurdu; şifre babalarının doğum günü.'),
          anchor: L('Maren set it up for her, like everything else.', 'Maren kurdu, her şey gibi.'),
          facts: ['f-vm-maren-pin'],
        }],
      }],
    },
    {
      id: 't-plan', label: L('What she said at the door', 'Kapıda söyledikleri'),
      keywords: [['door', 'said', 'maren', 'office', 'life', 'kapı', 'söyle', 'hayat']],
      description: 'The last thing Elin said to Aksel at the dinner.',
      tiers: [{
        stance: 'truth', emotion: 'resigned',
        line: L(
          'One more thing, at the door. Nordvik keeps the boats, not the office, she said. “Maren can finally have a life.” Like it was a present.',
          'Bir şey daha; kapıda söyledi. Nordvik gemileri tutacakmış, ofisi değil. “Maren de nihayet kendine bir hayat kurar,” dedi. Hediye veriyormuş gibi.',
        ),
        facts: ['Elin said Nordvik would keep the boats but not the office'],
        claims: [{
          id: 'c-vm-aksel-present', text: L('Elin said Nordvik would keep the boats, not the office: “Maren can finally have a life.”', 'Elin, Nordvik’in gemileri tutup ofisi tutmayacağını söyledi: “Maren de nihayet kendine bir hayat kurar.”'),
          anchor: L('Nordvik keeps the boats, not the office, she said.', 'Nordvik gemileri tutacakmış, ofisi değil.'),
          facts: ['f-vm-md-out'],
        }],
      }],
      v2: { locked: true },
    },
  ],
  v2: { patience: 4 },
};

export const ida: SuspectDef = {
  id: 'ida',
  name: 'Ida Moen',
  age: 31,
  occupation: L('Sound engineer and night presenter, Hallstedt Radio', 'Ses teknisyeni ve gece programcısı, Hallstedt Radyosu'),
  relationship: L('Elin’s oldest friend', 'Elin’in en eski arkadaşı'),
  initials: 'IM',
  portraitTone: '#43404a',
  background: 'Elin’s friend since primary school. Sound engineer and night presenter at Hallstedt Radio. Borrowed €18,000 from Elin in May for a studio of her own that never opened.',
  personality: 'Quick and funny; frightened under the jokes; hates being looked at.',
  speakingStyle: 'Fast; talks in takes, levels and cuts. Rubs the dent the headphones leave above her ear.',
  vulnerabilities: 'The loan; the message being hers; her trade.',
  publicProfile: L('Sound engineer and night presenter at Hallstedt Radio. Elin’s oldest friend.', 'Hallstedt Radyosu’nda ses teknisyeni ve gece programcısı. Elin’in en eski arkadaşı.'),
  claimedAlibi: L('On air from 22:00 until 02:00.', '22:00’den 02:00’ye kadar yayında.'),
  actualWhereabouts: 'Studio 2, live, 22:00–02:00; the 06:30 ferry to her parents on Ølund; back on Sunday’s 09:30 crossing.',
  motive: 'A debt of €18,000 due on 1 December. Not a motive she acted on.',
  secrets: ['Owes Elin €18,000', 'Has the original voice note on her phone'],
  knows: ['On 16 October Maren held the phone and made Elin record the note twice'],
  doesNotKnow: ['Anything about Friday night on the point'],
  baseline: { trust: 45, stress: 45 },
  shutdownStress: 85,
  opening: L('I got off the island ferry ten minutes ago and I haven’t cried yet. Go on. Quickly, before I do.', 'On dakika önce adadan gelen feribottan indim, daha ağlamadım. Buyurun. Çabuk olun, ağlamaya başlamadan.'),
  deflections: [
    L('You’re off-mic. Say it again.', 'Mikrofonun dışında kaldınız. Bir daha söyleyin.'),
    L('Ask me about the radio. I’m good on the radio.', 'Bana radyoyu sorun. Radyoda iyiyimdir.'),
  ],
  dismissals: [
    L('That’s noise. There’s no signal in it.', 'Bu parazit. İçinde sinyal yok.'),
    L('(She rubs the dent above her ear.) Next take.', '(Kulağının üstündeki çukuru ovar.) Sonraki kayıt.'),
    L('I’ve cut better than that out of a phone-in about lost cats.', 'Kayıp kediler programındaki dinleyici telefonlarından bundan iyisini kesip attım.'),
    L('You’re riding the levels too hot, Detective.', 'Sesi fazla açtınız, Komiser.'),
    L('Elin would’ve called that a bad edit.', 'Elin buna kötü bir montaj derdi.'),
    L('Dead air. Move on.', 'Yayında boşluk. Geçelim.'),
  ],
  resists: [
    L('(She stops rubbing her ear.) Half a take. You need the other half.', '(Kulağını ovmayı bırakır.) Yarım kayıt bu. Öbür yarısı lazım.'),
    L('You’ve got the level, not the words.', 'Sesi yakalamışsınız, sözleri değil.'),
  ],
  pushback: [L('Don’t shout. I listen to people for a living; I can hear you fine.', 'Bağırmayın. İşim insanları dinlemek; sizi gayet iyi duyuyorum.')],
  shutdownLines: [L('I’m done. I need to sit in a dark room.', 'Bu kadar. Karanlık bir odada oturmam lazım.')],
  guarded: [],
  topics: [
    {
      id: 't-elin', label: L('Elin', 'Elin'),
      keywords: [['elin', 'friend', 'talk', 'money', 'loan', 'arkadaş', 'konuş', 'para', 'borç']],
      description: 'Ida on her friendship with Elin, and the loan.',
      tiers: [
        {
          stance: 'lie', emotion: 'guarded', statements: ['s-vm-ida-weeks'],
          line: L('We hadn’t really talked for weeks. Busy, both of us. You know how it goes.', 'Haftalardır doğru dürüst konuşmamıştık. İkimiz de meşguldük. Bilirsiniz işte.'),
          facts: ['Says she and Elin had not talked for weeks'],
          claims: [{
            id: 'c-vm-ida-weeks', text: L('We hadn’t talked for weeks.', 'Haftalardır konuşmamıştık.'),
            press: { line: L('(She rubs the dent above her ear.) Weeks. Maybe a month.', '(Kulağının üstündeki çukuru ovar.) Haftalar. Belki bir ay.') },
            breaks: [{ by: ['f-vm-loan', 'ev-vm-loan', 'f-vm-original-ida', 'ev-vm-extract'] }],
          }],
        },
        {
          stance: 'partial', emotion: 'anxious', statements: ['s-vm-ida-loan'], stress: 15,
          line: L(
            'We talked. Mostly about money. I owe her eighteen thousand, due on the first of December. I didn’t want that to be the first thing you knew about me.',
            'Konuşuyorduk. Çoğunlukla para üstüne. Ona on sekiz bin borcum var, aralığın birinde ödeyecektim. Hakkımda ilk duyduğunuz şey bu olsun istemedim.',
          ),
          facts: ['Admits she owes Elin €18,000, due on 1 December'],
          claims: [{
            id: 'c-vm-ida-owe', text: L('I owe Elin eighteen thousand, due on the first of December.', 'Elin’e on sekiz bin borcum var; aralığın birinde ödenecekti.'),
            facts: ['f-vm-loan'],
            press: { line: L('A studio of my own. It never opened. She drew a little ferry under her name, as if it were a joke.', 'Kendi stüdyom olacaktı. Hiç açılmadı. Adının altına küçük bir feribot çizdi; şakaymış gibi.') },
          }],
        },
      ],
    },
    {
      id: 't-night', label: L('Her night', 'Onun gecesi'),
      keywords: [['night', 'radio', 'air', 'studio', 'where', 'gece', 'radyo', 'yayın', 'stüdyo', 'nerede']],
      description: 'Where Ida was on Friday night.',
      tiers: [{
        stance: 'truth', emotion: 'calm', statements: ['s-vm-ida-onair'],
        line: L(
          'I was on air from ten till two. Storm bulletins every half hour, live, then the night line. Then the half-six ferry to my parents on Ølund.',
          'Ondan ikiye kadar yayındaydım. Yarım saatte bir canlı fırtına bülteni, sonra gece hattı. Sonra altı buçuk feribotuyla Ølund’a, annemlere.',
        ),
        facts: ['On air, live, from 22:00 until 02:00'],
        claims: [{
          id: 'c-vm-ida-onair', text: L('I was on air, live, from ten until two.', 'Ondan ikiye kadar canlı yayındaydım.'),
          anchor: L('I was on air from ten till two.', 'Ondan ikiye kadar yayındaydım.'),
          press: {
            line: L('Ask the producer for the log. Every bulletin has my name and a time on it.', 'Yapımcıdan kaydı isteyin. Her bültenin üstünde adım ve saati yazar.'),
            facts: ['f-vm-onair'], evidence: ['ev-vm-onair'],
          },
        }],
      }],
    },
    {
      id: 't-message', label: L('The message', 'Mesaj'),
      keywords: [['message', 'voice', 'note', 'october', 'mesaj', 'ses', 'not', 'ekim']],
      description: 'Whether Ida ever had the voice note.',
      tiers: [
        {
          stance: 'lie', emotion: 'guarded', statements: ['s-vm-ida-nomsg'],
          line: L('That message? I never got anything like that from her.', 'O mesaj mı? Ondan öyle bir şey almadım hiç.'),
          facts: ['Says Elin never sent her such a message'],
          claims: [{
            id: 'c-vm-ida-nomsg', text: L('I never got a message like that from her.', 'Ondan öyle bir mesaj hiç almadım.'),
            press: { line: L('(She rubs the dent above her ear, hard.) Never.', '(Kulağının üstündeki çukuru sertçe ovar.) Hiç.') },
            breaks: [{ by: ['f-vm-original-ida', 'ev-vm-extract'] }],
          }],
        },
        {
          stance: 'truth', emotion: 'distressed', stress: 15,
          line: L(
            '(She takes out her phone and plays it. The same nine seconds.) Sixteenth of October, two minutes past eleven. I lied because it was sent to me, and I cut voices for a living. You’d have stopped looking at anyone else.',
            '(Telefonunu çıkarıp mesajı çalar. Aynı dokuz saniye.) On altı Ekim, on biri iki geçe. Yalan söyledim, çünkü bana gönderilmişti ve benim işim sesleri kesip biçmek. Başka kimseye bakmazdınız.',
          ),
          facts: ['Admits she has the original note, sent to her on 16 October'],
          claims: [{
            id: 'c-vm-ida-mine', text: L('The message was sent to me on 16 October; I still have it.', 'Mesaj 16 Ekim’de bana gönderilmişti; hâlâ bende.'),
            anchor: L('Sixteenth of October, two minutes past eleven.', 'On altı Ekim, on biri iki geçe.'),
            press: {
              line: L('Listen to the end. (She turns it up.) That horn is the Ølund leaving harbour; I’d know her blast anywhere. Elin called it her goodnight hoot.', 'Sonuna kadar dinleyin. (Sesi açar.) O düdük limandan çıkan Ølund’un; onun düdüğünü nerede olsa tanırım. Elin ona iyi geceler düdüğüm derdi.'),
              facts: ['f-vm-horn-olund'],
            },
          }],
        },
      ],
      v2: { chips: ['f-vm-original-ida'] },
    },
    {
      id: 't-october', label: L('16 October', '16 Ekim'),
      keywords: [['october', 'board', 'recorded', 'twice', 'maren', 'ekim', 'kurul', 'kaydet', 'iki kez']],
      description: 'Who was with Elin when she recorded the note.',
      tiers: [{
        stance: 'truth', emotion: 'grieving', statements: ['s-vm-ida-october'],
        line: L(
          'That was the night of the board. Maren drove her home. Elin rang me from the doorstep, laughing: Maren had held the phone and made her do it twice. “Sound happy, Ida frets.” The ferry hooted on the second take.',
          'O gece yönetim kurulu vardı. Eve Maren bıraktı. Elin kapının önünden aradı beni, gülüyordu: telefonu Maren tutmuş, iki kez söyletmiş. “Mutlu gibi konuş, Ida meraklanır.” İkinci kayıtta vapur düdüğü çalmış.',
        ),
        facts: ['On 16 October Maren held the phone and had Elin record the note twice'],
        claims: [{
          id: 'c-vm-ida-takes', text: L('Maren held the phone that night and made Elin record it twice.', 'O gece telefonu Maren tuttu, Elin’e mesajı iki kez kaydettirdi.'),
          anchor: L('Maren had held the phone and made her do it twice.', 'telefonu Maren tutmuş, iki kez söyletmiş.'),
          facts: ['f-vm-maren-recorded'],
        }],
      }],
      v2: { locked: true },
    },
  ],
  v2: { patience: 4 },
};

export const henrik: SuspectDef = {
  id: 'henrik',
  name: 'Henrik Aas',
  age: 59,
  occupation: L('Senior master and operations manager, Sundby Line', 'Kıdemli kaptan ve operasyon müdürü, Sundby Hattı'),
  relationship: L('Thirty-one years with the company; the old man’s captain', 'Otuz bir yıldır şirkette; rahmetli patronun kaptanı'),
  initials: 'HA',
  portraitTone: '#3b4448',
  background: 'Joined Sundby Line at twenty-eight under the girls’ father; master of the Ølund, operations manager since 2011. A widower. Took to drink after his wife died and has hidden it well.',
  personality: 'Slow, formal, loyal to the dead father and the island route; ashamed.',
  speakingStyle: 'Nautical and formal; "Miss Elin", "the old man". Turns his cap round by the peak.',
  vulnerabilities: 'His command; the route; the bottle.',
  publicProfile: L('Senior master and operations manager, Sundby Line. Thirty-one years with the company.', 'Sundby Hattı’nın kıdemli kaptanı ve operasyon müdürü. Otuz bir yıldır şirkette.'),
  claimedAlibi: L('On the quay all night, seeing the boats through the storm.', 'Bütün gece rıhtımda, fırtınada gemilerin başında.'),
  actualWhereabouts: 'Harbour from 17:48 (SL-2 never left); asleep drunk in MS Ølund’s mess from about 21:30 to 06:40.',
  motive: 'The sale closes the Ølund route and twenty-two of his crew. Strong, but he never left the harbour.',
  secrets: ['Slept through the storm drunk; the Skarven parted a line on his watch'],
  knows: ['After the board on 16 October Maren drove Elin home', 'Two company estates: SL-1 Maren’s, SL-2 his'],
  doesNotKnow: ['Anything on the point'],
  baseline: { trust: 55, stress: 30 },
  shutdownStress: 85,
  opening: L('Detective. I carried Miss Elin round the Ølund’s bridge on my shoulders when she was four. Ask what you need.', 'Komiser. Elin Hanım dört yaşındayken onu omzuma alıp Ølund’un köprüüstünde gezdirirdim. Ne lazımsa sorun.'),
  deflections: [
    L('I’m a ship’s master, Detective. Ask me straight.', 'Ben gemi kaptanıyım, Komiser. Dosdoğru sorun.'),
    L('Ask me about the boats. That I can answer.', 'Bana gemileri sorun. Onun cevabını veririm.'),
  ],
  dismissals: [
    L('That’s weather, not a course.', 'O hava durumu; rota değil.'),
    L('(He turns his cap round by the peak.) And what of it?', '(Kasketini siperinden tutup çevirir.) Ne olmuş yani?'),
    L('The old man would have thrown that overboard.', 'Rahmetli olsa onu denize atardı.'),
    L('I’ve logged worse in a flat calm.', 'Ben sütliman havada bundan beterini deftere yazdım.'),
    L('That’s not my watch, Detective.', 'O benim vardiyam değil, Komiser.'),
    L('Thirty-one years. Not one of them is on that piece of paper.', 'Otuz bir yıl. Hiçbiri o kâğıtta yazmıyor.'),
  ],
  resists: [
    L('(He stops turning the cap.) Half a bearing won’t bring you in.', '(Kasketi çevirmeyi bırakır.) Yarım kerterizle limana girilmez.'),
    L('Not yet, Detective. The tide’s not with you.', 'Henüz değil, Komiser. Akıntı sizden yana değil.'),
  ],
  pushback: [L('No need to shout. This is a harbour, not a gale.', 'Bağırmaya gerek yok. Burası liman, fırtına değil.')],
  shutdownLines: [L('I’ve a boat to see to.', 'Bakmam gereken bir gemi var.')],
  guarded: [],
  topics: [
    {
      id: 't-night', label: L('His night', 'Onun gecesi'),
      keywords: [['night', 'quay', 'storm', 'harbour', 'skarven', 'gece', 'rıhtım', 'fırtına', 'liman']],
      description: 'Where Henrik was on Friday night.',
      tiers: [
        {
          stance: 'lie', emotion: 'calm', statements: ['s-vm-henrik-quay'],
          line: L('On the quay all night, seeing the boats through the storm. I never left the harbour. Ask anyone.', 'Bütün gece rıhtımdaydım, fırtınada gemilerin başındaydım. Limandan hiç ayrılmadım. Kime sorsanız söyler.'),
          facts: ['Claims he was on the quay all night'],
          claims: [{
            id: 'c-vm-henrik-quay', text: L('I was on the quay all night, seeing the boats through.', 'Bütün gece rıhtımda, gemilerin başındaydım.'),
            anchor: L('On the quay all night, seeing the boats through the storm.', 'Bütün gece rıhtımdaydım, fırtınada gemilerin başındaydım.'),
            press: { line: L('Twelve lines doubled on the Ølund, eight on the Skarven. (He turns his cap round by the peak.)', 'Ølund’da on iki halat çiftlendi, Skarven’de sekiz. (Kasketini siperinden tutup çevirir.)') },
            breaks: [{ by: ['f-vm-noanswer', 'ev-vm-nightbook', 'f-vm-mess', 'f-vm-henrik-mess'] }],
          }],
        },
        {
          stance: 'truth', emotion: 'resigned', statements: ['s-vm-henrik-asleep'], stress: 15,
          line: L(
            '(He holds the cap still.) I was asleep in the Ølund’s mess with a bottle. First time in thirty-one years. The port office rang me about the Skarven three times and I never heard. My car never moved; ask the gate.',
            '(Kasketi kıpırdatmadan tutar.) Ølund’un mürettebat salonunda bir şişeyle uyuyakalmışım. Otuz bir yılda ilk kez. Liman ofisi Skarven için beni üç kez aramış, duymadım. Arabam yerinden kıpırdamadı; kapıya sorun.',
          ),
          facts: ['Admits he slept drunk in the mess; says his car never left the harbour'],
          claims: [{
            id: 'c-vm-henrik-asleep', text: L('I slept through it drunk in the Ølund’s mess; my car never moved.', 'Ølund’un salonunda sarhoş uyudum; arabam kıpırdamadı.'),
            anchor: L('I was asleep in the Ølund’s mess with a bottle.', 'Ølund’un mürettebat salonunda bir şişeyle uyuyakalmışım.'),
            facts: ['f-vm-henrik-asleep'],
            press: {
              line: L('I came up at twenty to seven with the old man’s cap in my hand and the Skarven already made fast. Maren had done it.', 'Yediye yirmi kala, elimde rahmetlinin kasketiyle yukarı çıktım; Skarven çoktan bağlanmıştı. Maren bağlamış.'),
              facts: ['f-vm-henrik-mess'],
            },
          }],
        },
      ],
    },
    {
      id: 't-sale', label: L('Nordvik', 'Nordvik'),
      keywords: [['nordvik', 'sale', 'route', 'island', 'crew', 'satış', 'hat', 'ada', 'tayfa']],
      description: 'What the sale meant for the Ølund route.',
      tiers: [{
        stance: 'truth', emotion: 'irritated',
        line: L(
          'Nordvik keeps the Kiel run and sinks Ølund. Three hundred islanders, twenty-two of my crew. I said so at the board. Miss Elin said, “They’re only boats, Henrik.”',
          'Nordvik Kiel hattını tutup Ølund’u batıracak. Üç yüz adalı, yirmi iki tayfam. Yönetim kurulunda söyledim. Elin Hanım, “Bunlar sadece gemi, Henrik,” dedi.',
        ),
        facts: ['The sale closes the Ølund route'],
        claims: [{
          id: 'c-vm-henrik-route', text: L('Under Nordvik the Ølund route closes.', 'Nordvik’in elinde Ølund hattı kapanıyor.'),
          anchor: L('Nordvik keeps the Kiel run and sinks Ølund.', 'Nordvik Kiel hattını tutup Ølund’u batıracak.'),
          facts: ['f-vm-route-closes'],
          press: { line: L('I’d have stood on that quay till Monday to stop it. I’d not have laid a hand on her.', 'Durdurmak için pazartesiye kadar o rıhtımda dikilirdim. Ona el kaldırmazdım.') },
        }],
      }],
    },
    {
      id: 't-cars', label: L('Company cars', 'Şirket arabaları'),
      keywords: [['car', 'estate', 'emblem', 'ship', 'sl-1', 'sl-2', 'araba', 'steyşın', 'amblem', 'gemi']],
      description: 'Who drives Sundby Line’s estates.',
      tiers: [{
        stance: 'truth', emotion: 'calm',
        line: L(
          'Two estates, same grey, the white ship on the door. SL-1 is Maren’s, SL-2 is mine. Mine sat on the quay all night; I sleep closer to it than to my own bed.',
          'İki steyşın, aynı gri, kapıda beyaz gemi. SL-1 Maren’in, SL-2 benim. Benimki bütün gece rıhtımda durdu; ben ona kendi yatağımdan daha yakın uyurum.',
        ),
        facts: ['SL-1 is Maren’s, SL-2 is Henrik’s'],
        claims: [{
          id: 'c-vm-henrik-cars', text: L('Sundby Line has two grey estates: SL-1 is Maren’s, SL-2 is mine.', 'Sundby Hattı’nın iki gri steyşını var: SL-1 Maren’in, SL-2 benim.'),
          anchor: L('SL-1 is Maren’s, SL-2 is mine.', 'SL-1 Maren’in, SL-2 benim.'),
          facts: ['f-vm-two-estates'],
        }],
      }],
      v2: { chips: ['f-vm-emblem', 'ev-vm-stills', 'f-vm-two-estates'] },
    },
    {
      id: 't-october', label: L('16 October', '16 Ekim'),
      keywords: [['october', 'board', 'minutes', 'drove', 'ekim', 'kurul', 'tutanak', 'götür']],
      description: 'What Henrik remembers of the board on 16 October.',
      tiers: [{
        stance: 'truth', emotion: 'resigned', statements: ['s-vm-henrik-october'],
        line: L(
          'The sixteenth. The board. I took the minutes, the old man’s way. At half ten Maren drove Miss Elin home and I locked up. A fair night; the eleven o’clock went out on time.',
          'On altısı. Yönetim kurulu. Tutanağı rahmetlinin usulüyle ben tuttum. On buçukta Elin Hanım’ı eve Maren götürdü, kapıyı ben kilitledim. Açık bir geceydi; saat on bir seferi vaktinde çıktı.',
        ),
        facts: ['After the board on 16 October Maren drove Elin home'],
        claims: [{
          id: 'c-vm-henrik-drove', text: L('After the board on the sixteenth, Maren drove Miss Elin home.', 'On altısındaki kuruldan sonra Elin Hanım’ı eve Maren götürdü.'),
          anchor: L('At half ten Maren drove Miss Elin home and I locked up.', 'On buçukta Elin Hanım’ı eve Maren götürdü, kapıyı ben kilitledim.'),
          facts: ['f-vm-board-drove', 'f-vm-sailed-1610'],
        }],
      }],
      v2: { locked: true },
    },
  ],
  v2: { patience: 4 },
};

export const suspects: SuspectDef[] = [maren, aksel, ida, henrik];
