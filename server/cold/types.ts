// SERVER-ONLY. The daily cold case (wave 11, stream D): one premise, one document, one suspect claim, a few records,
// and exactly one item that breaks the claim. The truth (`answer`, `proof.answer`, `explanation`) lives here only;
// the client gets a projection without it (server/cold/view.ts) until the case is solved or the attempts run out.

/** A player-facing string in both languages. Each side written natively (docs/VOICE_GUIDE.md). */
export interface Bi {
  en: string;
  tr: string;
  /** W33: German. Every cold case carries it; a missing side falls back to English. */
  de?: string;
}

export const B = (en: string, tr: string, de?: string): Bi => (de === undefined ? { en, tr } : { en, tr, de });

/** What kind of paper the document is (drives the label and the look of the sheet). */
export type ColdDocKind = 'log' | 'receipt' | 'statement' | 'timetable' | 'letter' | 'report' | 'ticket' | 'notice';

/** The kind of contradiction, for variety checks and the authoring index (never sent to the client). */
export type ColdTrick =
  | 'time' | 'weather' | 'tide' | 'closed' | 'handedness' | 'calendar' | 'currency' | 'timetable' | 'arithmetic'
  | 'distance' | 'light' | 'sequence' | 'capacity' | 'temperature'
  // added with cases #16–#60
  | 'language' | 'sound' | 'photo' | 'inventory' | 'access' | 'body' | 'age' | 'weight';

/** One pickable line or record. Ids are neutral (`d1`…, `r1`…) so an id never hints at the answer. */
export interface ColdItem {
  id: string;
  text: Bi;
}

export interface ColdRecord extends ColdItem {
  /** short source label: "Harbour office, tide table" */
  label: Bi;
}

export interface ColdCase {
  /** stable id, `cc-<slug>`; never shown */
  id: string;
  /** one line, shown above the document */
  title: Bi;
  /** 2–3 sentences, narrator voice ("sen" in Turkish) */
  premise: Bi;
  document: {
    kind: ColdDocKind;
    /** the document's own heading: "Bakery Holm — till receipt" */
    title: Bi;
    /** pickable lines (`d1`…), 5–14 of them, ~120–200 words in all */
    lines: ColdItem[];
  };
  suspect: {
    name: string;
    /** who they are, a few words */
    role: Bi;
    /** what they claim, in their own voice ("siz" + "Komiser" in Turkish) */
    claim: Bi;
  };
  /** 3–5 records / evidence snippets (`r1`…) */
  records: ColdRecord[];
  /** the one pick id (a document line or a record) that contradicts the claim */
  answer: string;
  /** optional second step: what the contradiction proves (2–3 options, ids `a`/`b`/`c`) */
  proof?: {
    question: Bi;
    options: { id: string; text: Bi }[];
    answer: string;
  };
  /** shown after the case is closed: why the picked item breaks the claim (2–4 sentences) */
  explanation: Bi;
  /** authoring index only */
  trick: ColdTrick;
}
