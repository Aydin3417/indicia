// SERVER-ONLY. Nothing Was Stolen — the deduction notebook (13 questions) and what each confirmation opens.
// Core chain: the store (murder) → the time → the two photographs (the fake) → the break-in (staged for the count) →
// the van at the bay (the dealer, and a warrant) → the phone on the network (who came back) → who made the fake → why.
// Each of the three innocents has a question that clears them; one side question (the ink on the old card) is optional.
// Prompts are open sentences (VOICE_GUIDE §4.7): they never print the conclusion, never name the culprit and put no
// gendered pronoun next to a person blank. Turkish prompts never attach a case suffix to a blank. `conclusion` is the
// short chip label (CONTRACT_V2 §18); `confirmText` is the stamp's narration.
import type { DeductionDef } from '../../engine/types.ts';
import { L } from '../text.ts';

export const deductions: DeductionDef[] = [
  {
    id: 'd-mt-purge', kind: 'fill',
    title: L('An accident?', 'Kaza mı?', 'Ein Unfall?'),
    prompt: L(
      'The purge that filled the store {how}. What the panel says: {panel} What the inside of the door says: {door}',
      'Depoyu dolduran azot: {how}. Panelin söylediği: {panel} Kapının iç yüzünün söylediği: {door}',
      'Die Spülung, die das Lager flutete, {how}. Was das Pult sagt: {panel} Was die Innenseite der Tür sagt: {door}',
    ),
    blanks: [
      {
        id: 'how', type: 'choice', label: L('how it started', 'nasıl başladı', 'wie sie anlief'),
        options: [
          { id: 'o-hand', text: L('was set off on purpose, by someone outside', 'dışarıdaki biri tarafından bile bile salındı', 'wurde absichtlich ausgelöst, von jemandem draußen') },
          { id: 'o-timer', text: L('was the usual nightly cycle', 'her geceki olağan döngüydü', 'war der übliche nächtliche Durchlauf') },
          { id: 'o-inside', text: L('was a slip by the one trapped inside', 'içerde kalan kişinin kendi hatasıydı', 'war ein Versehen der Person, die drinnen war') },
          { id: 'o-fault', text: L('was an equipment fault', 'bir cihaz arızasıydı', 'war ein Gerätedefekt') },
        ],
        accept: ['o-hand'],
      },
      { id: 'panel', type: 'fact', label: L('the panel', 'panel', 'das Pult'), accept: ['f-mt-manual'] },
      { id: 'door', type: 'fact', label: L('the door', 'kapı', 'die Tür'), accept: ['f-mt-scuffs', 'f-mt-palm-out', 'f-mt-knuckles'] },
    ],
    requires: { facts: ['f-mt-manual'] },
    notYet: L(
      'Not yet. A panel tells you how the purge began; you still need something that tells you she could not get out.',
      'Henüz değil. Panel azotun nasıl başladığını söyler; içeriden çıkamadığını gösteren bir şey hâlâ eksik.',
      'Noch nicht. Das Pult sagt Ihnen, wie die Spülung anfing; es fehlt noch etwas, das zeigt, dass sie nicht hinauskam.',
    ),
    effects: [{ type: 'unlock', target: 'analysis:a-mt-autopsy' }],
    conclusion: L('Someone started the purge by hand while Vera was inside.', 'Vera içerideyken biri azotu elle başlattı.', 'Jemand startete die Spülung von Hand, während Vera drin war.'),
    confirmText: L(
      'Not an accident: the purge was started from outside the door, and she fought to get out.',
      'Kaza değil: azot kapının dışından başlatıldı, o da çıkmak için kapıyla boğuştu.',
      'Kein Unfall: Die Spülung wurde vor der Tür gestartet, und sie hat gekämpft, um hinauszukommen.',
    ),
  },
  {
    id: 'd-mt-time', kind: 'fill',
    title: L('When she died', 'Ne zaman öldü', 'Wann sie starb'),
    prompt: L(
      'The store door closed at {closed}. The purge began at {purge}. The air was gone by {gone}: {proof}',
      'Deponun kapısının kapandığı saat: {closed}. Azotun başladığı saat: {purge}. Havanın tükendiği saat: {gone}. Kanıtı: {proof}',
      'Die Lagertür ging um {closed} zu. Die Spülung begann um {purge}. Um {gone} war die Luft weg: {proof}',
    ),
    blanks: [
      { id: 'closed', type: 'time', label: L('door closed', 'kapı kapandı', 'Tür zu'), accept: ['21:46'] },
      { id: 'purge', type: 'time', label: L('purge', 'azot', 'Spülung'), accept: ['21:47'] },
      { id: 'gone', type: 'time', label: L('no air', 'hava yok', 'keine Luft'), accept: ['21:50'] },
      { id: 'proof', type: 'fact', label: L('proof', 'kanıt', 'Beweis'), accept: ['f-mt-o2-2150', 'f-mt-hypoxia'] },
    ],
    requires: { facts: ['f-mt-o2-2150'] },
    conclusion: L('Vera died between 21:46 and 21:50.', 'Vera 21:46 ile 21:50 arasında öldü.', 'Vera starb zwischen 21:46 und 21:50.'),
    confirmText: L(
      'The door shut at 21:46, the purge began a minute later, and by 21:50 there was nothing left to breathe.',
      'Kapı 21:46’da kapandı, azot bir dakika sonra başladı; 21:50’de solunacak bir şey kalmamıştı.',
      'Die Tür ging um 21:46 Uhr zu, die Spülung begann eine Minute später, und um 21:50 Uhr gab es nichts mehr zu atmen.',
    ),
  },
  {
    id: 'd-mt-twice', kind: 'fill',
    title: L('Counted twice', 'İki kez sayılan', 'Zweimal gezählt'),
    prompt: L(
      'Wednesday’s photograph of drawer 6, the number on the slice’s edge: {first} Thursday’s photograph of the slice in drawer 9: {second} What drawer 6 holds now: {gap} So the slice found in drawer 9 is {what}.',
      'Çarşamba günü 6 numaralı çekmecede çekilen fotoğrafta dilimin kenarındaki numara: {first} Perşembe günü 9 numaralı çekmecedeki dilimin fotoğrafı: {second} 6 numaralı çekmecede şimdi olan: {gap} Yani 9 numaralı çekmecede bulunan dilim: {what}.',
      'Das Foto von Schublade 6 am Mittwoch, die Nummer auf dem Rand der Scheibe: {first} Das Foto der Scheibe in Schublade 9 am Donnerstag: {second} Was jetzt in Schublade 6 liegt: {gap} Die Scheibe aus Schublade 9 ist also {what}.',
    ),
    blanks: [
      { id: 'first', type: 'fact', label: L('Wednesday', 'çarşamba', 'Mittwoch'), accept: ['f-mt-edge-wed'] },
      { id: 'second', type: 'fact', label: L('Thursday', 'perşembe', 'Donnerstag'), accept: ['f-mt-edge-thu'] },
      { id: 'gap', type: 'fact', label: L('drawer 6', '6 numaralı çekmece', 'Schublade 6'), accept: ['f-mt-slot-empty'] },
      {
        id: 'what', type: 'choice', label: L('the slice', 'dilim', 'die Scheibe'),
        options: [
          { id: 'o-390', text: L('M-0390, counted a second time under another number', 'M-0390; ikinci kez başka bir numarayla sayılmış', 'M-0390, ein zweites Mal unter anderer Nummer gezählt') },
          { id: 'o-real', text: L('the Brunnsvik, misfiled since the 1974 flood', 'Brunnsvik; 1974 selinden beri yanlış yere konmuş', 'die Brunnsvik, seit dem Hochwasser von 1974 falsch abgelegt') },
          { id: 'o-pair', text: L('a second piece of the Brunnsvik fall', 'Brunnsvik düşüşünden ikinci bir parça', 'ein zweites Stück vom Brunnsvik-Fall') },
          { id: 'o-gift', text: L('a gift that was never catalogued', 'hiç envantere girmemiş bir bağış', 'eine Schenkung, die nie katalogisiert wurde') },
        ],
        accept: ['o-390'],
      },
    ],
    requires: { facts: ['f-mt-edge-thu'] },
    notYet: L(
      'Not yet. One photograph shows a number; you need to know where else that number was, and what is left there now.',
      'Henüz değil. Bir fotoğraf bir numara gösteriyor; o numaranın başka nerede olduğunu ve orada şimdi ne kaldığını bilmen gerek.',
      'Noch nicht. Ein Foto zeigt eine Nummer; Sie müssen wissen, wo diese Nummer sonst noch war und was dort jetzt übrig ist.',
    ),
    effects: [
      { type: 'unlock', target: 'analysis:a-mt-slice' },
      { type: 'unlock', target: 'analysis:a-mt-card' },
    ],
    conclusion: L('The “Brunnsvik” is M-0390, counted twice under two numbers.', '“Brunnsvik” aslında M-0390; iki numarayla iki kez sayılmış.', 'Die „Brunnsvik“ ist M-0390, zweimal gezählt unter zwei Nummern.'),
    confirmText: L(
      'The register was whole because one slice was counted twice: on Wednesday as itself, on Thursday as the Brunnsvik.',
      'Envanter, bir dilim iki kez sayıldığı için eksiksizdi: çarşamba kendi adıyla, perşembe Brunnsvik diye.',
      'Das Inventar war vollständig, weil eine Scheibe zweimal gezählt wurde: am Mittwoch als sie selbst, am Donnerstag als Brunnsvik.',
    ),
  },
  {
    id: 'd-mt-staged', kind: 'fill',
    title: L('Nothing was stolen', 'Hiçbir şey çalınmadı', 'Gestohlen wurde nichts'),
    prompt: L(
      'Something moved in the gallery at {motion}; the fire door went at {door}. The fire door: {forced} The break-in came {from}. What it set in motion: {count}',
      'Salonda bir şeyin kıpırdadığı saat: {motion}. Yangın kapısının açıldığı saat: {door}. Yangın kapısı: {forced} Zorlamanın geldiği taraf: {from}. Başlattığı şey: {count}',
      'Im Saal bewegte sich um {motion} etwas; die Brandschutztür sprang um {door} auf. Die Brandschutztür: {forced} Der Einbruch kam {from}. Was er in Gang setzte: {count}',
    ),
    blanks: [
      { id: 'motion', type: 'time', label: L('movement', 'hareket', 'Bewegung'), accept: ['01:52'] },
      { id: 'door', type: 'time', label: L('fire door', 'yangın kapısı', 'Brandschutztür'), accept: ['02:10'] },
      { id: 'forced', type: 'fact', label: L('the door', 'kapı', 'die Tür'), accept: ['f-mt-pried-inside'] },
      {
        id: 'from', type: 'choice', label: L('from where', 'nereden', 'woher'),
        options: [
          { id: 'o-inside', text: L('from inside the building', 'binanın içinden', 'aus dem Gebäude selbst') },
          { id: 'o-quay', text: L('from the quay', 'rıhtımdan', 'vom Kai') },
          { id: 'o-roof', text: L('through the roof', 'çatıdan', 'durch das Dach') },
          { id: 'o-maritime', text: L('from the Maritime Museum next door', 'yandaki Denizcilik Müzesi’nden', 'aus dem Schifffahrtsmuseum nebenan') },
        ],
        accept: ['o-inside'],
      },
      { id: 'count', type: 'fact', label: L('what followed', 'ardından gelen', 'was folgte'), accept: ['f-mt-insurer-count'] },
    ],
    requires: { facts: ['f-mt-motion-0152'] },
    notYet: L(
      'Not yet. Two times tell you the order; the door itself has to tell you which side it was forced from.',
      'Henüz değil. İki saat sırayı söyler; kapının hangi taraftan zorlandığını ise kapının kendisi söylemeli.',
      'Noch nicht. Zwei Uhrzeiten sagen Ihnen die Reihenfolge; von welcher Seite die Tür aufgebrochen wurde, muss die Tür selbst sagen.',
    ),
    conclusion: L('The break-in was staged from inside to force a full count.', 'Hırsızlık girişimi, tam bir sayımı zorunlu kılmak için içeriden düzenlendi.', 'Der Einbruch wurde von innen inszeniert, um eine vollständige Zählung zu erzwingen.'),
    confirmText: L(
      'Nobody broke in. Someone already inside opened the cases, forced the door outwards, took nothing, and got the count they needed.',
      'Kimse zorla girmedi. İçerideki biri vitrinleri açtı, kapıyı dışarı doğru zorladı, hiçbir şey almadı ve ihtiyaç duyduğu sayımı elde etti.',
      'Niemand ist eingebrochen. Jemand, der schon drin war, öffnete die Vitrinen, drückte die Tür nach außen auf, nahm nichts und bekam die Zählung, die er brauchte.',
    ),
  },
  {
    id: 'd-mt-van', kind: 'fill',
    title: L('The van at the bay', 'Yükleme kapısındaki minibüs', 'Der Lieferwagen an der Rampe'),
    prompt: L(
      'At {time} a van stood at the loading bay with its engine running: {van} It belongs to {who}. Who had asked that person to come that evening: {call}',
      'Saat {time} olduğunda yükleme kapısında motoru çalışan bir minibüs vardı: {van} Sahibi: {who}. O kişiyi o akşam oraya kimin çağırdığı: {call}',
      'Um {time} stand ein Lieferwagen mit laufendem Motor an der Laderampe: {van} Er gehört {who}. Wer diese Person für den Abend herbestellt hatte: {call}',
    ),
    blanks: [
      { id: 'time', type: 'time', label: L('at the bay', 'kapıda', 'an der Rampe'), accept: ['21:35'] },
      { id: 'van', type: 'fact', label: L('the van', 'minibüs', 'der Lieferwagen'), accept: ['f-mt-van-2135'] },
      { id: 'who', type: 'person', label: L('whose', 'kimin', 'wem'), accept: ['konrad'] },
      { id: 'call', type: 'fact', label: L('the call', 'arama', 'der Anruf'), accept: ['f-mt-call-wiik'] },
    ],
    requires: { facts: ['f-mt-van-2135'] },
    notYet: L(
      'Not yet. A van at the door is a sighting; you need why it was there.',
      'Henüz değil. Kapıdaki bir minibüs yalnızca bir görüntü; orada ne aradığını bilmen gerek.',
      'Noch nicht. Ein Lieferwagen vor der Tür ist eine Beobachtung; Sie brauchen den Grund, warum er dort stand.',
    ),
    effects: [
      { type: 'grant', evidence: ['ev-mt-warrantreq'] },
      { type: 'unlock', target: 'analysis:a-mt-warrant' },
    ],
    conclusion: L('Wiik’s van was at the bay at 21:35; Vera had rung him at 20:50.', 'Wiik’in minibüsü 21:35’te kapıdaydı; Vera onu 20:50’de aramıştı.', 'Wiiks Lieferwagen stand um 21:35 an der Rampe; Vera hatte ihn um 20:50 angerufen.'),
    confirmText: L(
      'The dealer was at the bay, called there by her. The prosecutor sends the duty judge a warrant for his workshop and his van.',
      'Satıcı, onun çağrısıyla yükleme kapısındaydı. Savcı nöbetçi hâkime atölyesi ve minibüsü için arama kararı talebi gönderiyor.',
      'Der Händler stand an der Rampe, weil sie ihn gerufen hatte. Die Staatsanwaltschaft beantragt beim Bereitschaftsrichter einen Durchsuchungsbeschluss für seine Werkstatt und seinen Lieferwagen.',
    ),
  },
  {
    id: 'd-mt-astrid', kind: 'fill',
    title: L('The daughter’s visit', 'Kızın ziyareti', 'Der Besuch der Tochter'),
    prompt: L(
      'The visitor signed in at {in} and out at {out}. Where that visitor was when the store door closed: {where} The visitor: {who}.',
      'Ziyaretçinin giriş saati: {in}. Çıkış saati: {out}. Deponun kapısı kapandığında ziyaretçinin bulunduğu yer: {where} Ziyaretçi: {who}.',
      'Der Besuch trug sich um {in} ein und um {out} aus. Wo der Besuch war, als die Lagertür zuging: {where} Der Besuch: {who}.',
    ),
    blanks: [
      { id: 'in', type: 'time', label: L('in', 'giriş', 'ein'), accept: ['19:05'] },
      { id: 'out', type: 'time', label: L('out', 'çıkış', 'aus'), accept: ['19:40'] },
      { id: 'where', type: 'fact', label: L('at 21:46', '21:46’da', 'um 21:46'), accept: ['f-mt-taxi-2006'] },
      { id: 'who', type: 'person', label: L('who', 'kim', 'wer'), accept: ['astrid'] },
    ],
    requires: { facts: ['f-mt-astrid-in'] },
    notYet: L(
      'Not yet. The book says when the visitor left the building, not where the visitor went.',
      'Henüz değil. Defter ziyaretçinin binadan ne zaman çıktığını söylüyor; nereye gittiğini değil.',
      'Noch nicht. Das Buch sagt, wann der Besuch das Haus verließ, nicht, wohin der Besuch danach ging.',
    ),
    effects: [{ type: 'unlock', target: 'topic:astrid:t-mother' }],
    conclusion: L('Astrid left at 19:40 and was home in Vesterlund by 20:06.', 'Astrid 19:40’ta çıktı, 20:06’da Vesterlund’daki evindeydi.', 'Astrid ging um 19:40 und war um 20:06 zu Hause in Vesterlund.'),
    confirmText: L('Astrid quarrelled with her mother and went home by taxi, two hours before the door closed.', 'Astrid annesiyle tartıştı ve kapı kapanmadan iki saat önce taksiyle eve gitti.', 'Astrid hat sich mit ihrer Mutter gestritten und ist mit dem Taxi nach Hause gefahren, zwei Stunden, bevor die Tür zuging.'),
  },
  {
    id: 'd-mt-nora', kind: 'fill',
    title: L('The photographer’s evening', 'Fotoğrafçının akşamı', 'Der Abend der Fotografin'),
    prompt: L(
      'The card went out at {out}. Where its holder was at 21:40: {where} The holder: {who}.',
      'Kartın çıkış saati: {out}. Sahibinin 21:40’ta bulunduğu yer: {where} Kartın sahibi: {who}.',
      'Die Karte ging um {out} hinaus. Wo die Person mit dieser Karte um 21:40 war: {where} Die Person: {who}.',
    ),
    blanks: [
      { id: 'out', type: 'time', label: L('out', 'çıkış', 'aus'), accept: ['21:22'] },
      { id: 'where', type: 'fact', label: L('at 21:40', '21:40’ta', 'um 21:40'), accept: ['f-mt-jeweller-2140'] },
      { id: 'who', type: 'person', label: L('who', 'kim', 'wer'), accept: ['nora'] },
    ],
    requires: { facts: ['f-mt-nora-out'] },
    notYet: L(
      'Not yet. A card that leaves by one door says nothing about the door that has no reader.',
      'Henüz değil. Bir kapıdan çıkan kart, okuyucusu olmayan kapı hakkında hiçbir şey söylemez.',
      'Noch nicht. Eine Karte, die durch eine Tür hinausgeht, sagt nichts über die Tür ohne Lesegerät.',
    ),
    effects: [{ type: 'unlock', target: 'topic:nora:t-photos' }],
    conclusion: L('Nora was on Storgata, two kilometres away, at 21:40.', 'Nora 21:40’ta iki kilometre ötede, Storgata’daydı.', 'Nora war um 21:40 in der Storgata, zwei Kilometer entfernt.'),
    confirmText: L('Nora left at 21:22 and signed prints over to a jeweller across town at 21:40.', 'Nora 21:22’de çıktı ve 21:40’ta şehrin öbür ucunda bir kuyumcuya baskı teslim etti.', 'Nora ging um 21:22 und übergab um 21:40 am anderen Ende der Stadt einem Juwelier Abzüge gegen Unterschrift.'),
  },
  {
    id: 'd-mt-konrad', kind: 'fill',
    title: L('The driver stayed', 'Sürücü inmedi', 'Der Fahrer blieb sitzen'),
    prompt: L(
      'At {time} the van was at the bay. Who went in, and how: {proof} The van’s driver: {who}.',
      'Minibüsün kapıda görüldüğü saat: {time}. İçeri kimin, nasıl girdiği: {proof} Minibüsün sürücüsü: {who}.',
      'Um {time} stand der Lieferwagen an der Rampe. Wer hineinging, und wie: {proof} Der Fahrer des Lieferwagens: {who}.',
    ),
    blanks: [
      { id: 'time', type: 'time', label: L('at the bay', 'kapıda', 'an der Rampe'), accept: ['21:35'] },
      { id: 'proof', type: 'fact', label: L('who went in', 'kim girdi', 'wer hineinging'), accept: ['f-mt-man-2133', 'f-mt-nils-foot', 'f-mt-driver-stayed'] },
      { id: 'who', type: 'person', label: L('driver', 'sürücü', 'Fahrer'), accept: ['konrad'] },
    ],
    requires: { deductions: ['d-mt-van'] },
    notYet: L(
      'Not yet. You know the van was there; you need someone who watched the bay door.',
      'Henüz değil. Minibüsün orada olduğunu biliyorsun; yükleme kapısını izlemiş birine ihtiyacın var.',
      'Noch nicht. Sie wissen, dass der Lieferwagen dort stand; Sie brauchen jemanden, der das Rampentor beobachtet hat.',
    ),
    effects: [{ type: 'unlock', target: 'analysis:a-mt-wifi' }],
    conclusion: L('Konrad never left his van; someone on foot went in at the bay.', 'Konrad minibüsten hiç inmedi; kapıdan yürüyerek gelen biri girdi.', 'Konrad stieg nie aus; jemand ging zu Fuß an der Rampe hinein.'),
    confirmText: L(
      'The dealer sat in his van the whole time. Someone else came along the quay on foot and went in. The museum’s IT can now be asked whose phone was in the building.',
      'Satıcı bütün o süre minibüsünde oturdu. Rıhtım boyunca yürüyerek gelen başka biri içeri girdi. Artık müzenin bilgi işlem firmasına binada kimin telefonu olduğu sorulabilir.',
      'Der Händler saß die ganze Zeit in seinem Wagen. Jemand anders kam zu Fuß den Kai entlang und ging hinein. Jetzt kann man die Museums-IT fragen, wessen Telefon im Haus war.',
    ),
  },
  {
    id: 'd-mt-inside', kind: 'fill',
    title: L('The second call', 'İkinci arama', 'Der zweite Anruf'),
    prompt: L(
      'Her second call went at {call} to {who}. That person’s phone joined the staff network at {joined}: {proof}',
      'İkinci aramanın saati: {call}. Aranan: {who}. O kişinin telefonunun personel ağına bağlandığı saat: {joined}. Kanıtı: {proof}',
      'Ihr zweiter Anruf ging um {call} an {who}. Das Telefon dieser Person buchte sich um {joined} ins Personal-WLAN ein: {proof}',
    ),
    blanks: [
      { id: 'call', type: 'time', label: L('the call', 'arama', 'der Anruf'), accept: ['21:24'] },
      { id: 'who', type: 'person', label: L('who', 'kim', 'wer'), accept: ['simon'] },
      { id: 'joined', type: 'time', label: L('on the network', 'ağda', 'im WLAN'), accept: ['21:31'] },
      { id: 'proof', type: 'fact', label: L('proof', 'kanıt', 'Beweis'), accept: ['f-mt-wifi-2131'] },
    ],
    requires: { facts: ['f-mt-wifi-2131'] },
    conclusion: L('Simon was in the basement from 21:31 to 22:04.', 'Simon 21:31 ile 22:04 arasında bodrumdaydı.', 'Simon war von 21:31 bis 22:04 im Keller.'),
    confirmText: L(
      'She rang him at 21:24 and seven minutes later his phone was in the basement, by the bay. It left at 22:04.',
      'Onu 21:24’te aradı; yedi dakika sonra telefonu bodrumda, yükleme kapısının yanındaydı. 22:04’te ayrıldı.',
      'Sie rief ihn um 21:24 Uhr an, und sieben Minuten später war sein Telefon im Keller, an der Rampe. Um 22:04 Uhr verschwand es aus dem Netz.',
    ),
  },
  {
    id: 'd-mt-forger', kind: 'fill',
    title: L('Who made the Brunnsvik', 'Brunnsvik’i kim yaptı', 'Wer die Brunnsvik gemacht hat'),
    prompt: L(
      'The slice was trimmed and etched in a workshop: {job} It was ordered by {who}. Drawer 9 was laid out before the photographer came in: {tray}',
      'Dilim bir atölyede kesilip dağlandı: {job} Siparişi veren: {who}. 9 numaralı çekmece fotoğrafçı gelmeden önce hazırlanmıştı: {tray}',
      'Die Scheibe wurde in einer Werkstatt zugeschnitten und geätzt: {job} Bestellt hat sie {who}. Schublade 9 wurde ausgelegt, bevor die Fotografin kam: {tray}',
    ),
    blanks: [
      { id: 'job', type: 'fact', label: L('the workshop', 'atölye', 'die Werkstatt'), accept: ['f-mt-job-simon'] },
      { id: 'who', type: 'person', label: L('who', 'kim', 'wer'), accept: ['simon'] },
      { id: 'tray', type: 'fact', label: L('drawer 9', '9 numaralı çekmece', 'Schublade 9'), accept: ['f-mt-tray9-se'] },
    ],
    requires: { facts: ['f-mt-job-simon'] },
    notYet: L(
      'Not yet. You know who cut the slice; you still need whose hands put it in drawer 9.',
      'Henüz değil. Dilimi kimin kestiğini biliyorsun; 9 numaralı çekmeceye kimin koyduğu hâlâ eksik.',
      'Noch nicht. Sie wissen, wer die Scheibe geschnitten hat; es fehlt noch, wessen Hände sie in Schublade 9 gelegt haben.',
    ),
    conclusion: L('Simon had the fake etched and laid it out in drawer 9 himself.', 'Simon sahteyi dağlattı ve 9 numaralı çekmeceye kendi eliyle koydu.', 'Simon ließ die Fälschung ätzen und legte sie selbst in Schublade 9.'),
    confirmText: L(
      'The Brunnsvik was ordered, paid for in cash and laid out by the same hand, at 07:40 on Thursday, before anyone else came in.',
      'Brunnsvik’i aynı el sipariş etti, nakit ödedi ve perşembe sabahı 07:40’ta, kimse gelmeden çekmeceye yerleştirdi.',
      'Die Brunnsvik wurde von derselben Hand bestellt, bar bezahlt und ausgelegt, am Donnerstag um 07:40 Uhr, bevor sonst jemand kam.',
    ),
  },
  {
    id: 'd-mt-motive', kind: 'fill',
    title: L('Why', 'Neden', 'Warum'),
    prompt: L(
      'What the committee said the gallery lacked: {lack} What the Brunnsvik would have been: {star} What the one who made it had given the gallery: {given} That person: {who}.',
      'Komisyona göre salonun eksiği: {lack} Brunnsvik’in salona kazandıracağı: {star} Onu yapanın salona verdiği: {given} O kişi: {who}.',
      'Was dem Saal laut Ausschuss fehlte: {lack} Was die Brunnsvik gewesen wäre: {star} Was der Saal der Person verdankte, die sie gemacht hat: {given} Diese Person: {who}.',
    ),
    blanks: [
      { id: 'lack', type: 'fact', label: L('the report', 'rapor', 'der Bericht'), accept: ['f-mt-nosignificance', 'f-mt-vote'] },
      { id: 'star', type: 'fact', label: L('the Brunnsvik', 'Brunnsvik', 'die Brunnsvik'), accept: ['f-mt-firstfall', 'f-mt-press'] },
      { id: 'given', type: 'fact', label: L('given', 'verilen', 'gegeben'), accept: ['f-mt-simon-built', 'f-mt-simon-27y'] },
      { id: 'who', type: 'person', label: L('who', 'kim', 'wer'), accept: ['simon'] },
    ],
    requires: { facts: ['f-mt-nosignificance'] },
    notYet: L(
      'Not yet. A report says what the gallery lacked; you need what it meant to the person who would lose it.',
      'Henüz değil. Bir rapor salonda neyin eksik olduğunu söyler; onu kaybedecek kişi için ne ifade ettiğini bilmen gerek.',
      'Noch nicht. Ein Bericht sagt, was dem Saal fehlte; Sie müssen wissen, was er dem Menschen bedeutete, der ihn verlieren würde.',
    ),
    conclusion: L('Simon faked a national treasure to save the gallery he built.', 'Simon kurduğu salonu kurtarmak için ulusal bir hazine uydurdu.', 'Simon fälschte einen nationalen Schatz, um den Saal zu retten, den er gebaut hat.'),
    confirmText: L(
      'Not money: a room he had built, a vote on Thursday, and one object that would have made it impossible to close.',
      'Para değil: kendi kurduğu bir salon, perşembe günkü oylama ve salonu kapatılamaz kılacak tek bir parça.',
      'Nicht Geld: ein Saal, den er selbst gebaut hatte, eine Abstimmung am Donnerstag und ein einziges Objekt, mit dem man ihn nicht mehr hätte schließen können.',
    ),
  },
  {
    id: 'd-mt-night', kind: 'timeline',
    title: L('Friday night at the museum', 'Müzede cuma gecesi', 'Freitagabend im Museum'),
    prompt: L('Put Friday night in order. One card never happened: set it aside.', 'Cuma gecesini sıraya koy. Kartlardan biri hiç yaşanmadı: onu kenara ayır.', 'Bringen Sie den Freitagabend in die richtige Reihenfolge. Eine Karte ist nie passiert: Legen Sie sie beiseite.'),
    cards: [
      { id: 'k1', text: L('Vera’s daughter signs out at the guard’s desk', 'Vera’nın kızı bekçi masasında çıkış yapıyor', 'Veras Tochter trägt sich am Wächtertisch aus') },
      { id: 'k2', text: L('Vera rings the dealer', 'Vera satıcıyı arıyor', 'Vera ruft den Händler an') },
      { id: 'k3', text: L('The photographer’s card goes out', 'Fotoğrafçının kartı çıkış yapıyor', 'Die Karte der Fotografin geht hinaus') },
      { id: 'k4', text: L('Vera makes a second call', 'Vera ikinci bir arama yapıyor', 'Vera telefoniert ein zweites Mal') },
      { id: 'k5', text: L('Someone with an umbrella goes in at the loading bay', 'Şemsiyeli biri yükleme kapısından giriyor', 'Jemand mit Schirm geht an der Laderampe hinein') },
      { id: 'k6', text: L('The store door closes', 'Deponun kapısı kapanıyor', 'Die Lagertür geht zu') },
      { id: 'k7', text: L('The purge is started by hand', 'Azot elle başlatılıyor', 'Die Spülung wird von Hand gestartet') },
      { id: 'k8', text: L('The oxygen in the store is gone', 'Depodaki oksijen tükeniyor', 'Der Sauerstoff im Lager ist weg') },
      { id: 'k9', text: L('Vera signs the Brunnsvik certificate', 'Vera Brunnsvik belgesini imzalıyor', 'Vera unterschreibt das Brunnsvik-Zertifikat') },
    ],
    order: ['k1', 'k2', 'k3', 'k4', 'k5', 'k6', 'k7', 'k8'],
    outlier: 'k9',
    requires: {
      facts: ['f-mt-astrid-out', 'f-mt-call-wiik', 'f-mt-nora-out', 'f-mt-call-2124', 'f-mt-someone-bay', 'f-mt-door-2146', 'f-mt-manual', 'f-mt-o2-2150', 'f-mt-unsigned'],
    },
    conclusion: L('Someone came in at the bay after her second call and was there when the door shut.', 'İkinci aramasından sonra biri yükleme kapısından girdi ve kapı kapandığında oradaydı.', 'Nach ihrem zweiten Anruf kam jemand an der Rampe herein und war da, als die Tür zuging.'),
    confirmText: L(
      'After her second call someone came in at the door with no reader, and within a quarter of an hour the store was shut and filling with nitrogen. She never signed.',
      'İkinci aramasından sonra biri okuyucusu olmayan kapıdan girdi; çeyrek saat içinde depo kapandı ve azotla dolmaya başladı. Vera hiç imzalamadı.',
      'Nach ihrem zweiten Anruf kam jemand durch die Tür ohne Lesegerät herein, und binnen einer Viertelstunde war das Lager verschlossen und füllte sich mit Stickstoff. Unterschrieben hat sie nie.',
    ),
  },

  // ── side question: optional, makes the lie round easier
  {
    id: 'd-mt-card', kind: 'fill',
    title: L('The old card', 'Eski kart', 'Die alte Karte'),
    prompt: L(
      'The ink on the 1881 card: {ink} What a forger would need for it: {tools} Whose desk it was in: {who}.',
      '1881 tarihli karttaki mürekkep: {ink} Bir sahtecinin bunun için ihtiyaç duyacağı: {tools} Bunların durduğu masanın sahibi: {who}.',
      'Die Tinte auf der Karte von 1881: {ink} Was ein Fälscher dafür bräuchte: {tools} In wessen Schreibtisch das lag: {who}.',
    ),
    blanks: [
      { id: 'ink', type: 'fact', label: L('the ink', 'mürekkep', 'die Tinte'), accept: ['f-mt-ink-fresh'] },
      { id: 'tools', type: 'fact', label: L('the tools', 'malzeme', 'das Werkzeug'), accept: ['f-mt-ink'] },
      { id: 'who', type: 'person', label: L('whose', 'kimin', 'wessen'), accept: ['simon'] },
    ],
    requires: { facts: ['f-mt-ink-fresh'] },
    conclusion: L('The 1881 card was written weeks ago, with ink from Simon’s drawer.', '1881 kartı birkaç hafta önce, Simon’ın çekmecesindeki mürekkeple yazıldı.', 'Die Karte von 1881 wurde vor wenigen Wochen geschrieben, mit Tinte aus Simons Schublade.'),
    confirmText: L('The old card is new: written this autumn on an 1880s blank, in iron-gall ink like the bottle in Simon’s drawer.', 'Eski kart yeni: bu sonbahar, 1880’lerden kalma boş bir kartın üstüne, Simon’ın çekmecesindeki gibi demir-mazı mürekkebiyle yazılmış.', 'Die alte Karte ist neu: in diesem Herbst auf einen Vordruck aus den 1880ern geschrieben, mit Eisengallustinte wie aus dem Fläschchen in Simons Schublade.'),
  },
];
