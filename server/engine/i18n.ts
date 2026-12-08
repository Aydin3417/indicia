// SERVER-ONLY. Localisation: content strings are { en, tr }; the server sends one language only.
import type { CaseDefinition, Locale, Text } from './types.ts';
import { S_DE } from './i18n.de.ts';

export const LOCALES: Locale[] = ['en', 'tr', 'de'];

/** Resolve a content string. Missing Turkish (draft content) or German falls back to English. */
export function tx(t: Text | undefined, locale: Locale): string {
  if (t === undefined) return '';
  if (typeof t === 'string') return t;
  return (locale === 'tr' ? t.tr || t.en : locale === 'de' ? t.de || t.en : t.en) ?? '';
}

// ───────────────────────────────────────────── W33: per-case content language
// German arrived after most cases were written. A case is shown in German only when EVERY player-facing string in it
// has `de`; otherwise the whole case is served in English (with the UI still German and a note "Akte nur auf
// Englisch"), never a mix of German and English lines. Turkish and English are always complete (validated).

const textObj = (x: unknown): x is { en: string; tr?: string; de?: string } =>
  !!x && typeof x === 'object' && !Array.isArray(x) && typeof (x as { en?: unknown }).en === 'string' &&
  Object.keys(x).every((k) => k === 'en' || k === 'tr' || k === 'de');

/** Counts the content strings of a case and how many of them have German. */
export function germanCoverage(root: unknown): { total: number; de: number } {
  const seen = new Set<unknown>();
  const out = { total: 0, de: 0 };
  const walk = (x: unknown) => {
    if (!x || typeof x !== 'object' || seen.has(x)) return;
    seen.add(x);
    if (textObj(x)) {
      out.total++;
      if (typeof x.de === 'string' && x.de.trim()) out.de++;
      return;
    }
    for (const v of Object.values(x as Record<string, unknown>)) walk(v);
  };
  walk(root);
  return out;
}

const caseLocales = new WeakMap<object, Locale[]>();
/** The languages a case's content is complete in (cached per definition). */
export function caseContentLocales(def: CaseDefinition): Locale[] {
  let l = caseLocales.get(def);
  if (!l) {
    const c = germanCoverage(def);
    l = c.total > 0 && c.de === c.total ? ['en', 'tr', 'de'] : ['en', 'tr'];
    caseLocales.set(def, l);
  }
  return l;
}

/** The language a case's content is served in for a player who reads `locale`. */
export const caseLocale = (def: CaseDefinition, locale: Locale): Locale =>
  caseContentLocales(def).includes(locale) ? locale : 'en';

export const txs = (list: Text[] | undefined, locale: Locale): string[] => (list ?? []).map((t) => tx(t, locale));

/** All language variants of a string (for checks like guarded terms). */
export function variants(t: Text | undefined): string[] {
  if (t === undefined) return [];
  if (typeof t === 'string') return [t];
  return [t.en, t.tr, t.de].filter((x): x is string => !!x);
}

/** Accept-Language → locale. Only the first language that we support counts. */
export function localeFromHeader(header: string | undefined | null): Locale | undefined {
  if (!header) return undefined;
  const ranked = header
    .split(',')
    .map((part, i) => {
      const [tag, ...params] = part.trim().toLowerCase().split(';');
      const q = params.map((p) => /^q=([\d.]+)$/.exec(p.trim())).find(Boolean);
      return { tag, q: q ? Number(q[1]) : 1, i };
    })
    .filter((x) => x.tag)
    .sort((a, b) => b.q - a.q || a.i - b.i);
  for (const r of ranked) {
    const base = r.tag.split('-')[0];
    if (base === 'tr' || base === 'en' || base === 'de') return base;
  }
  return undefined;
}

export const isLocale = (v: unknown): v is Locale => v === 'en' || v === 'tr' || v === 'de';

// ───────────────────────────────────────────── document markup
// Evidence body lines may mark phrases that become facts when tapped:
//   {{f-id|phrase}}   underlined (the player sees it is important)
//   {{?f-id|phrase}}  unmarked (the player has to notice it)

export interface MarkupSegment {
  text: string;
  factId?: string;
  subtle?: boolean;
  /** n-th marked phrase in this line */
  n?: number;
}

const MARK = /\{\{(\?)?([a-zA-Z0-9_-]+)\|([^}]*)\}\}/g;

export function parseMarkup(line: string): MarkupSegment[] {
  const out: MarkupSegment[] = [];
  let last = 0;
  let n = 0;
  for (const m of line.matchAll(MARK)) {
    if (m.index! > last) out.push({ text: line.slice(last, m.index) });
    out.push({ text: m[3], factId: m[2], subtle: !!m[1], n: n++ });
    last = m.index! + m[0].length;
  }
  if (last < line.length) out.push({ text: line.slice(last) });
  return out;
}

export const stripMarkup = (line: string): string => line.replace(MARK, (_m, _q, _id, phrase: string) => phrase);

/** Fact ids marked in a line, in order. */
export const markedFacts = (line: string): string[] => [...line.matchAll(MARK)].map((m) => m[2]);

// ───────────────────────────────────────────── system strings (engine-authored, not case content)

const S = {
  // errors
  no_time: { en: 'Not enough time left today. End the day.', tr: 'Bugün buna yetecek vakit kalmadı. Günü kapat.' },
  not_here: { en: 'You are not there. Travel first.', tr: 'Orada değilsin. Önce oraya git.' },
  unavailable: { en: 'Not available at this hour.', tr: 'Bu saatte görüşmeye müsait değil.' },
  refused: { en: 'They will not talk to you again today.', tr: 'Bugün seninle bir daha konuşmayacak.' },
  not_open: { en: 'Start the interview first.', tr: 'Önce görüşmeyi başlat.' },
  lab_full: { en: 'The lab is already working on two items. Wait for a result.', tr: 'Laboratuvarın iki hattı da dolu. Bir sonucun çıkmasını bekle.' },
  phase_finale: { en: 'The confrontation has started. The investigation is closed.', tr: 'Yüzleşme başladı. Soruşturma kapandı.' },
  phase_awaiting: { en: 'Your time is up. Read what came in overnight, file what you can, then see the prosecutor.', tr: 'Süren doldu. Gece gelenleri oku, dosyalayabildiğini dosyala, sonra savcının karşısına çık.' },
  nothing_to_press: { en: 'Nothing more to draw out of that. Present proof against it, or move on.', tr: 'Bundan daha fazlası çıkmaz. Ya karşısına kanıt koy ya da geç.' },
  press_later: { en: 'Not yet. You need to know more before this goes anywhere.', tr: 'Henüz değil. Bunun üstüne gitmek için önce daha fazlasını bilmelisin.' },
  wait_nothing: { en: 'There is nothing to wait for right now.', tr: 'Şu an beklenecek bir şey yok.' },
  wait_bad: { en: 'Wait between 15 minutes and 4 hours.', tr: '15 dakika ile 4 saat arası bekleyebilirsin.' },
  late_limit: { en: 'No more guesses on this one before the prosecutor.', tr: 'Savcıya çıkmadan önce bu soruda başka tahmin hakkın yok.' },
  nudge_one: { en: 'Look again at “{0}”; the rest holds.', tr: '“{0}” boşluğuna bir daha bak; gerisi tutuyor.' },
  nudge_many: { en: 'More than one blank is off. Start with “{0}”.', tr: 'Birden fazla boşluk yanlış. İşe “{0}” ile başla.' },
  nudge_outlier: { en: 'Look again at the card you set aside.', tr: 'Ayırdığın karta bir daha bak.' },
  nudge_order: { en: 'The card you set aside is right; the order is not.', tr: 'Ayırdığın kart doğru; sıra tutmuyor.' },
  blank_generic: { en: 'this blank', tr: 'bu boşluk' },
  phase_closed: { en: 'This case is closed.', tr: 'Bu dosya kapandı.' },
  not_host: { en: 'In a shared investigation only the lead investigator does this.', tr: 'Ortak soruşturmada bunu yalnız Başkomiser yapar.' },
  claim_closed: { en: 'That claim is no longer on the table.', tr: 'Bu iddia artık masada değil.' },
  not_owned: { en: 'That is not in your notebook.', tr: 'Bu senin defterinde yok.' },
  locked: { en: 'Not available yet.', tr: 'Henüz açık değil.' },
  lab_overnight: { en: 'No need to send it: tonight’s call brings it.', tr: 'Göndermene gerek yok: bu geceki telefonla gelecek.' },
  unknown: { en: 'Nothing there.', tr: 'Orada bir şey yok.' },
  already: { en: 'Already done.', tr: 'Bu zaten yapıldı.' },
  needs_tool: { en: 'You need the right tool for that.', tr: 'Bunun için doğru alet gerekiyor.' },
  bad_fill: { en: 'Fill every blank.', tr: 'Tüm boşlukları doldur.' },
  // outcomes
  probe_miss_uv: { en: 'Nothing fluoresces here.', tr: 'Burada ışıyan bir şey yok.' },
  probe_miss_dust: { en: 'The powder shows nothing here.', tr: 'Toz burada hiçbir şey göstermiyor.' },
  press_nothing: { en: 'That is all I have to say about it.', tr: 'Bu konuda söyleyeceğim bu kadar.' },
  resist_2: { en: 'You’re close to something. You’re not there.', tr: 'Bir şeye yaklaşıyorsunuz. Ama henüz değil.' },
  resist_3: { en: 'That doesn’t change what I said. Not on its own.', tr: 'Bu, söylediğimi değiştirmez. Tek başına değiştirmez.' },
  wrong_present: { en: 'And? That proves nothing.', tr: 'Ee? Bu hiçbir şey kanıtlamıyor.' },
  patience_out: { en: 'The interview is over for today.', tr: 'Bugünlük görüşme bitti.' },
  resist_default: { en: 'That is not enough to make me say otherwise.', tr: 'Sözümden dönmem için bu yetmez.' },
  deduction_wrong: { en: 'It doesn\'t hold.', tr: 'Tutmuyor.' },
  hint_none: { en: 'No further guidance. Trust the evidence.', tr: 'Başka yol gösteremem. Kanıtlara güven.' },
  lab_ready: { en: 'Lab result ready', tr: 'Laboratuvar sonucu hazır' },
  // wave 10
  detail_miss: { en: 'Nothing there that tells you anything.', tr: 'Orada dikkatini çeken bir şey yok.' },
  collect_nothing: { en: 'Nothing useful in that line.', tr: 'O satırda işe yarar bir şey yok.' },
  caught_note: { en: 'Caught in a lie — it is on record for the confrontation. No time lost.', tr: 'Yalanı yakalandı — yüzleşme için kayda geçti. Vakit kaybetmedin.' },
  ask_free: { en: 'Nothing in that question they could take up. It cost no time; raise a topic or ask about something you hold.', tr: 'Bu soruda tutunacakları bir şey yoktu. Vakit harcamadın; bir konu aç ya da elindeki bir şeyi sor.' },
  ask_firm_miss: { en: 'Nothing in that question they could take up, and pressing it took the time all the same. Raise a topic or put something you hold to them.', tr: 'Bu soruda tutunacakları bir şey yoktu; üstüne gitmek yine de vakit yedi. Bir konu aç ya da elindeki bir şeyi önüne koy.' },
  charge_too_soon: { en: 'The prosecutor will not hear a name with nothing behind it. Confirm at least one deduction first.', tr: 'Savcı arkasında hiçbir şey olmayan bir ismi dinlemez. Önce en az bir çıkarımı doğrula.' },
  charge_repeat: { en: 'The prosecutor has already thrown that charge out.', tr: 'Savcı bu suçlamayı zaten reddetti.' },
  // {1} = the real cost (durationText): "2 hours", "1 hour 45 minutes" / "2 saat", "1 saat 45 dakika"
  charge_thrown_out: { en: 'The prosecutor throws out the charge against {0}: it does not hold. {1} lost, and the Proof star with it — the case stays open. A second wrong charge closes it.', tr: 'Savcı {0} hakkındaki suçlamayı reddediyor: tutmuyor. {1} gitti, Kanıt yıldızı da onunla — dosya açık kalıyor. İkinci yanlış suçlama dosyayı kapatır.' },
  charge_thrown_out_free: { en: 'The prosecutor throws out the charge against {0}: it does not hold. The Proof star is lost — the case stays open. A second wrong charge closes it.', tr: 'Savcı {0} hakkındaki suçlamayı reddediyor: tutmuyor. Kanıt yıldızı gitti — dosya açık kalıyor. İkinci yanlış suçlama dosyayı kapatır.' },
  finale_half: { en: 'One piece holds. This one needs a second.', tr: 'Bir parça tutuyor. Bunun için ikincisi de lazım.' },
  finale_counter_wrong: { en: 'That does not answer what is on the table. Try again.', tr: 'Bu, masadakine cevap değil. Bir daha dene.' },
  // finale
  finale_wrong: { en: 'Not good enough. Try again.', tr: 'Yetmez. Bir daha dene.' },
  verdict_confession: { en: 'Confession', tr: 'İtiraf' },
  // W26-F (PLAYTEST_V13): back in the room later the same case: a short return line, not the opening again
  interview_again_0: { en: 'You again, Detective. Go on.', tr: 'Yine siz, Komiser. Buyurun.' },
  interview_again_1: { en: 'Back already, Detective? Ask, then.', tr: 'Bu kadar çabuk mu döndünüz, Komiser? Sorun bakalım.' },
  interview_again_2: { en: 'Where were we, Detective?', tr: 'Nerede kalmıştık, Komiser?' },
  // W37-A: every move talks back. A1, an item that answers another claim of this suspect (suspect-neutral, never names it)
  present_misaimed_0: { en: 'That’s not what I said about this.', tr: 'Bu konuda öyle bir şey demedim ki.' },
  present_misaimed_1: { en: 'You’re mixing things up, Detective. That’s about something else.', tr: 'Karıştırıyorsunuz, Komiser. O başka bir şeyle ilgili.' },
  present_misaimed_2: { en: 'Keep that for another question. It doesn’t touch this one.', tr: 'Onu başka bir soruya saklayın. Bununla bir ilgisi yok.' },
  // A2, a confrontation answer that answers another round or the counter-move
  finale_misplaced_0: { en: 'You’re ahead of yourself, Detective. That isn’t what we’re on.', tr: 'Acele ediyorsunuz, Komiser. Şu an onu konuşmuyoruz.' },
  finale_misplaced_1: { en: 'That answers a different question. Not this one.', tr: 'O başka bir sorunun cevabı. Bunun değil.' },
  finale_misplaced_2: { en: 'Hold on to that. It isn’t what I just said.', tr: 'Onu elinizde tutun. Az önce söylediğim şey o değil.' },
  // A4, a probe miss close to an unfound trace
  probe_near_uv: { en: 'Something glows faintly, close by. Not quite here.', tr: 'Yakında bir yerde soluk bir ışıma var. Tam burası değil.' },
  probe_near_dust: { en: 'The powder picks up something faint close by. Not quite here.', tr: 'Toz yakınlarda belli belirsiz bir iz yakalıyor. Tam burası değil.' },
  // A5, a wrong filing of a sentence with three or more blanks: how many hold ({0} right of {1})
  deduction_holds: { en: '{0} of {1} blanks hold.', tr: '{1} boşluktan {0} tanesi tutuyor.' },
  deduction_holds_one: { en: '1 of {1} blanks holds.', tr: '{1} boşluktan biri tutuyor.' },
  // W41-E (P2 #2): a wrong timeline: how many cards of the order sit in their right place ({0} right of {1})
  deduction_holds_order: { en: '{0} of {1} cards are in their place.', tr: '{1} karttan {0} tanesi yerinde.' },
  deduction_holds_order_one: { en: '1 of {1} cards is in its place.', tr: '{1} karttan biri yerinde.' },
  // W41-E (P1 #9): an item that bears the suspect's claim out (free, no patience lost)
  present_agrees_0: { en: 'That’s what I said, Detective.', tr: 'Ben de onu söylüyorum, Komiser.' },
  present_agrees_1: { en: 'Yes. That bears me out.', tr: 'Evet. Bu beni doğruluyor.' },
  present_agrees_2: { en: 'Exactly. I told you so.', tr: 'Aynen öyle. Size söylemiştim.' },
  // W41-E (P1 #9, P2 #5): wrong-present dismissals by what was shown. grave = the victim or the death (never a quip)
  dismiss_grave_0: { en: '(A pause.) What has that to do with what I said, Detective?', tr: '(Bir an susar.) Bunun benim söylediğimle ne ilgisi var, Komiser?' },
  dismiss_grave_1: { en: '(Looks away.) I know how it ended. That isn’t what we were talking about.', tr: '(Gözlerini kaçırır.) Nasıl bittiğini biliyorum. Ama konuştuğumuz bu değildi.' },
  dismiss_grave_2: { en: 'Don’t use that to score a point. Not that.', tr: 'Bunu laf sokmak için kullanmayın. Bunu değil.' },
  dismiss_document_0: { en: 'Paper. It doesn’t say what you think it says about me.', tr: 'Kâğıt. Benim hakkımda sandığınız şeyi söylemiyor.' },
  dismiss_document_1: { en: 'I’ve read it. It doesn’t touch what I told you.', tr: 'Okudum. Size söylediğime dokunmuyor.' },
  dismiss_document_2: { en: 'Someone else’s page. And?', tr: 'Başkasının yazdığı bir sayfa. Ee?' },
  dismiss_object_0: { en: 'I’ve no idea what that’s meant to show.', tr: 'Bunun neyi göstermesi gerektiğini anlamadım.' },
  dismiss_object_1: { en: 'You can put that down, Detective. It’s nothing to do with me.', tr: 'Onu bırakabilirsiniz, Komiser. Benimle bir ilgisi yok.' },
  dismiss_object_2: { en: 'A thing on a table. Not an answer.', tr: 'Masada bir eşya. Cevap değil.' },
  dismiss_finding_0: { en: 'That may well be true. It doesn’t change what I said.', tr: 'Doğru olabilir. Söylediğimi değiştirmez.' },
  dismiss_finding_1: { en: 'And? That proves nothing about me.', tr: 'Ee? Bu benim hakkımda hiçbir şey kanıtlamıyor.' },
  dismiss_finding_2: { en: 'You heard that somewhere. It doesn’t touch my answer.', tr: 'Bunu bir yerden duymuşsunuz. Benim cevabımla bir ilgisi yok.' },
  // W41-E (P1 #14, P2 #20): said before the deflection when a firm question reached nothing (bristling) or a gentle one
  ask_firm_lead_0: { en: '(Arms folded.) There’s no need to raise your voice, Detective.', tr: '(Kollarını kavuşturur.) Sesinizi yükseltmenize gerek yok, Komiser.' },
  ask_firm_lead_1: { en: '(A hard look.) Shouting won’t get you a different answer.', tr: '(Sert bir bakış.) Bağırınca başka bir cevap alamazsınız.' },
  ask_firm_lead_2: { en: 'Careful, Detective. I’ve been civil so far.', tr: 'Dikkat edin, Komiser. Şimdiye kadar kibar davrandım.' },
  ask_gentle_lead_0: { en: '(A small breath.) I’d like to help, I would.', tr: '(Hafifçe iç çeker.) Yardım etmek isterdim, gerçekten.' },
  ask_gentle_lead_1: { en: '(Softer now.) I don’t know what you want me to say to that.', tr: '(Sesi yumuşar.) Buna ne dememi istediğinizi bilmiyorum.' },
  ask_gentle_lead_2: { en: 'Kind of you to put it like that.', tr: 'Böyle sormanız incelik.' },
  // W41-E (P1 #8, P2 #14): the accused's reaction to a wrong answer in the confrontation (rounds without an authored `miss`)
  finale_miss_0: { en: '(A thin smile.) Is that it? That has nothing to do with me.', tr: '(İnce bir gülümseme.) Bu kadar mı? Bunun benimle bir ilgisi yok.' },
  finale_miss_1: { en: '(Leans back.) You’ll need better than that, Detective.', tr: '(Arkasına yaslanır.) Bundan iyisini bulmanız lazım, Komiser.' },
  finale_miss_2: { en: '(Almost relieved.) That proves nothing about me, and you know it.', tr: '(Neredeyse rahatlamış.) Bu benim hakkımda hiçbir şey kanıtlamıyor, siz de biliyorsunuz.' },
  // A8, the file reopened from this morning after a weak or wrongful close
  rewound: { en: 'The file is open again, as it stood this morning. The Proof star is out of reach this time.', tr: 'Dosya bu sabahki hâliyle yeniden açık. Bu sefer Kanıt yıldızı yok.' },
  no_rewind: { en: 'This file cannot be reopened.', tr: 'Bu dosya yeniden açılamaz.' },
  verdict_charged: { en: 'Charged — the case holds', tr: 'İddianame hazır — dava sağlam' },
  verdict_weak: { en: 'Right name, weak case', tr: 'Doğru isim, zayıf dava' },
  verdict_wrongful: { en: 'Wrongful accusation', tr: 'Haksız suçlama' },
  verdict_detail_confession: { en: 'Every defence fell. The accused confessed.', tr: 'Bütün savunmalar çöktü. Sanık itiraf etti.' },
  verdict_detail_charged: { en: 'Motive, means and opportunity, each anchored in evidence.', tr: 'Saik, araç ve fırsat; her biri kanıta bağlı.' },
  // W26-F: a charge with lost rounds says which held and which did not ({0} = proven, {1} = not proven; lists)
  verdict_detail_charged_split_1: { en: '{0} were proven; {1} was not. The charge holds all the same.', tr: '{0} kanıtlandı; {1} kanıtlanamadı. Dava yine de sağlam.' },
  verdict_detail_charged_split_n: { en: '{0} were proven; {1} were not. The charge holds all the same.', tr: '{0} kanıtlandı; {1} kanıtlanamadı. Dava yine de sağlam.' },
  round_kind_motive: { en: 'the motive', tr: 'saik' },
  round_kind_means: { en: 'the means', tr: 'araç' },
  round_kind_opportunity: { en: 'the opportunity', tr: 'fırsat' },
  round_kind_lie: { en: 'the lie', tr: 'yalan' },
  round_kind_staging: { en: 'the staging', tr: 'sahneleme' },
  verdict_detail_weak: { en: 'You named the killer, but the defence found room.', tr: 'Katili doğru buldun ama savunma bir açık yakaladı.' },
  verdict_detail_wrongful: { en: 'You accused the wrong person. The real killer is still free.', tr: 'Yanlış kişiyi suçladın. Asıl katil hâlâ dışarıda.' },
  // case-aware wording (meta.crime): a theft has a thief, not a killer
  verdict_detail_weak_theft: { en: 'You named the thief, but the defence found room.', tr: 'Hırsızı doğru buldun ama savunma bir açık yakaladı.' },
  verdict_detail_wrongful_theft: { en: 'You accused the wrong person. The real thief walks free, and what was taken is still missing.', tr: 'Yanlış kişiyi suçladın. Asıl hırsız elini kolunu sallayarak dolaşıyor; çalınan da hâlâ kayıp.' },
  // wave 7: an arson has someone who set the fire — nobody was killed
  verdict_detail_weak_arson: { en: 'You named the one who set the fire, but the defence found room.', tr: 'Yangını çıkaranı doğru buldun ama savunma bir açık yakaladı.' },
  verdict_detail_wrongful_arson: { en: 'You accused the wrong person. Whoever set the fire walks free, and the ashes keep their secret.', tr: 'Yanlış kişiyi suçladın. Yangını çıkaran elini kolunu sallayarak dolaşıyor; kül de sırrını saklıyor.' },
  // wave 7: an open deduction card that the notebook cannot complete yet (PLAYTEST_V4 §7.6)
  deduction_not_yet: { en: 'Not yet: something this question needs is not in your notebook. Keep investigating before you file.', tr: 'Henüz değil: bu sorunun istediği bir şey defterinde yok. Dosyalamadan önce araştırmaya devam et.' },
  // co-op (wave 5)
  private_first: { en: 'That is still only in your own notes. Read it out to the team first (it is free).', tr: 'Bu hâlâ yalnızca senin notlarında. Önce ekibe oku (ücretsiz).' },
  not_private: { en: 'Nothing like that in your private notes.', tr: 'Özel notlarında böyle bir şey yok.' },
  held: { en: '{0} is questioning them right now. Follow along, or take someone else.', tr: 'Şu an {0} sorguluyor. İzleyebilir ya da başka birine geçebilirsin.' },
  no_suggest: { en: 'Suggestions are for the confrontation, while a round is open.', tr: 'Öneri yalnızca yüzleşmede, açık bir tur varken yapılır.' },
  not_member: { en: 'That investigator is not in this room.', tr: 'Bu komiser bu odada değil.' },
  lead_online: { en: 'The lead investigator is still here. Ask them to hand over.', tr: 'Başkomiser hâlâ burada. Görevi devretmesini iste.' },
  act_share: { en: 'read out to the team: {0}', tr: 'ekibe okudu: {0}' },
  act_share_left: { en: 'left their notes on the desk ({0})', tr: 'notlarını masaya bıraktı ({0})' },
  act_handover: { en: 'is now the lead investigator', tr: 'artık Başkomiser' },
  act_done: { en: 'is done for today', tr: 'bugünlük işini bitirdi' },
  act_day_all: { en: 'everyone is done: day {0} is over', tr: 'herkes işini bitirdi: {0}. gün kapandı' },
  act_intent_go: { en: 'is heading to {0}', tr: 'yola çıktı: {0}' },
  act_intent_interview: { en: 'will question {0}', tr: 'sorgulayacak: {0}' },
  act_intent_lab: { en: 'is waiting for the lab: {0}', tr: 'laboratuvarı bekliyor: {0}' },
  act_draft: { en: 'pencilled in a deduction: {0}', tr: 'bir çıkarımı karaladı: {0}' },
  act_suggest: { en: 'suggested a chip for {0}', tr: 'şuna bir öneri bıraktı: {0}' },
  act_finale_suggest: { en: 'suggests: {0}', tr: 'öneriyor: {0}' },
  // night forks
  no_fork: { en: 'No decision is waiting from last night.', tr: 'Dün geceden bekleyen bir karar yok.' },
  // activity (shared investigations)
  act_travel: { en: 'went to {0}', tr: 'gitti: {0}' },
  act_inspect: { en: 'inspected {0}', tr: 'inceledi: {0}' },
  act_detail: { en: 'found a detail: {0}', tr: 'bir ayrıntı buldu: {0}' },
  act_fact: { en: 'noted a finding', tr: 'bir bulgu not etti' },
  act_lab: { en: 'sent {0} to the lab', tr: 'laboratuvara gönderdi: {0}' },
  act_lab_collect: { en: 'collected lab results', tr: 'laboratuvar sonuçlarını aldı' },
  act_interview: { en: 'started questioning {0}', tr: 'sorguya başladı: {0}' },
  act_break: { en: 'broke a claim by {0}', tr: 'bir iddiayı çürüttü: {0}' },
  act_deduce: { en: 'confirmed a deduction', tr: 'bir çıkarımı doğruladı' },
  act_day: { en: 'ended day {0}', tr: '{0}. günü kapattı' },
  act_finale: { en: 'began the confrontation with {0}', tr: 'yüzleşmeyi başlattı: {0}' },
  act_hint: { en: 'asked the desk sergeant for a pointer', tr: 'nöbetçi amirden ipucu istedi' },
  former_member: { en: 'Former member', tr: 'Eski üye' },
  // wave 8: the default display name every new profile gets, shown in the viewer's language (co-op rooms, team, log)
  default_investigator: { en: 'Detective', tr: 'Komiser' },
  act_open: { en: 'opened the room', tr: 'odayı açtı' },
  act_join: { en: 'joined the investigation', tr: 'soruşturmaya katıldı' },
  act_left: { en: 'left the room', tr: 'odadan ayrıldı' },
  act_lock: { en: 'locked the room', tr: 'odayı kilitledi' },
  act_unlock: { en: 'reopened the room', tr: 'odayı yeniden açtı' },
  act_remove: { en: 'removed {0} from the room', tr: '{0} adlı kişiyi odadan çıkardı' },
  // ranks (grow with the best stars per case)
  rank_0: { en: 'Trainee Detective', tr: 'Komiser Adayı' },
  rank_1: { en: 'Junior Detective', tr: 'Komiser Yardımcısı' },
  rank_2: { en: 'Detective', tr: 'Komiser' },
  rank_3: { en: 'Senior Detective', tr: 'Başkomiser' },
  rank_4: { en: 'Lead Detective', tr: 'Emniyet Amiri' },
  rank_5: { en: 'Chief of Detectives', tr: 'Emniyet Müdürü' },
  // refusals outside the engine
  quota_free: { en: 'You have used today’s free questions. Detective Plus raises the limit.', tr: 'Bugünkü ücretsiz soru hakkını kullandın. Dedektif Plus bu sınırı yükseltir.' },
  quota_plus: { en: 'Daily question limit reached. It resets at midnight UTC.', tr: 'Günlük soru sınırına ulaştın. Gece yarısı (UTC) sıfırlanır.' },
  // reports
  station: { en: 'Station', tr: 'Emniyet' },
  day_title: { en: 'Day {0}', tr: '{0}. gün' },
} as const satisfies Record<string, { en: string; tr: string }>;

export type SysKey = keyof typeof S;
/** Every system string key (for optional, case-specific variants such as `verdict_detail_weak_theft`). */
export const SYS_KEYS: Readonly<Record<string, unknown>> = S;

/** Wave 12: a span of game time in words, for engine sentences ("2 hours", "1 hour 45 minutes" / "2 saat", "1 saat 45 dakika"). */
export function durationText(minutes: number, locale: Locale): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  const parts: string[] = [];
  if (locale === 'tr') {
    if (h) parts.push(`${h} saat`);
    if (m || !h) parts.push(`${m} dakika`);
  } else if (locale === 'de') {
    if (h) parts.push(`${h} ${h === 1 ? 'Stunde' : 'Stunden'}`);
    if (m || !h) parts.push(`${m} ${m === 1 ? 'Minute' : 'Minuten'}`);
  } else {
    if (h) parts.push(`${h} hour${h === 1 ? '' : 's'}`);
    if (m || !h) parts.push(`${m} minute${m === 1 ? '' : 's'}`);
  }
  return parts.join(' ');
}

export function sys(key: SysKey, locale: Locale, ...args: (string | number)[]): string {
  let s: string = locale === 'de' ? (S_DE[key] ?? S[key].en) : S[key][locale];
  args.forEach((a, i) => (s = s.replace(`{${i}}`, String(a))));
  return s;
}
