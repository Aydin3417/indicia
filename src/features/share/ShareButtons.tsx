// Wave 19, stream S: the entry points. Each reads only spoiler-free fields from the view (see text.ts) and opens the
// SharePanel. The verdict asks the profile for the rank when the panel opens (no rank on the card if that fails).
import { useMemo, useState } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import type { DailyView, InvestigationView, Locale } from '../../../shared/api';
import { api } from '../../api/client';
import { coverArt } from '../../art';
import { coverSvg, svgDataUri } from '../../art/procedural';
import { useI18n, useT } from '../../i18n';
import { Btn } from '../deduction/kit';
import { shareLink } from './config';
import { SharePanel } from './SharePanel';
import { dailyCard, dailyText, verdictCard, verdictText, type DailyShareInput, type VerdictShareInput } from './text';

/** The verdict's share input. Reads counts and flags only: never `result.title/detail`, the accused or the debrief. */
export function verdictInput(view: InvestigationView, link: string, rank?: string): VerdictShareInput | null {
  const r = view.result;
  if (!r) return null;
  return {
    locale: view.locale,
    caseId: view.case.id,
    title: view.case.title,
    caseNumber: view.case.caseNumber,
    offence: r.offence ?? view.case.offence ?? r.crime ?? view.case.crime ?? 'murder',
    outcome: r.outcome,
    culpritCorrect: r.culpritCorrect,
    stars: r.stars,
    day: view.clock.day,
    days: view.clock.days,
    elapsed: view.clock.elapsed,
    rank,
    link,
  };
}

/** The cold case's share input: the number, the tries, the proof step, time and streak. Never the case's words. */
export function dailyInput(view: DailyView, locale: Locale, link: string): DailyShareInput {
  const p = view.play;
  const proof = p.proof && p.proof.chosen !== undefined ? p.proof.chosen === p.proof.correct : undefined;
  return {
    locale,
    number: view.number,
    solved: p.status === 'solved',
    picks: p.picks.map((x) => x.ok),
    maxAttempts: view.maxAttempts,
    proof,
    seconds: p.seconds,
    streak: view.streak.current,
    link,
  };
}

/** The drawn cover for a case without a poster, sized like the story card's art (1080 × 1440): as a picture (the web
 *  canvas export draws it like any image) and as SVG markup (the in-app preview and the native export draw it inline). */
export function drawnShareCover(caseId: string, caseNumber?: string) {
  const xml = coverSvg(caseId, 1080, 1440, { caseNumber, clearTop: 0.16, clearBottom: 0.34 });
  // the picture needs its pixel size spelled out, or a canvas reads an SVG as 300 × 150
  return { src: { uri: svgDataUri(xml.replace('<svg ', '<svg width="1080" height="1440" ')) }, w: 1080, h: 1440, xml };
}

export function VerdictShareButton({ view, label, kind = 'secondary', small, style }: {
  view: InvestigationView; label?: string; kind?: 'secondary' | 'ghost'; small?: boolean; style?: StyleProp<ViewStyle>;
}) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [rank, setRank] = useState<string | undefined>();
  const link = shareLink({ kind: 'case', caseId: view.case.id });
  const input = useMemo(() => verdictInput(view, link, rank), [view, link, rank]);
  const art = coverArt(view.case.id);
  const caseId = view.case.id;
  const caseNumber = view.case.caseNumber;
  // W20-A: a case without its poster shares its drawn cover (the same drawing as in the app), at the card's art size
  const cover = useMemo(() => (art ? { src: art.src, w: art.w, h: art.h } : drawnShareCover(caseId, caseNumber)), [art, caseId, caseNumber]);
  const card = useMemo(() => (input ? verdictCard(input) : null), [input]);
  if (!input || !card) return null;
  const show = () => {
    setOpen(true);
    if (!rank) api.me().then((me) => setRank(me.rank)).catch(() => undefined);
  };
  return (
    <>
      <Btn label={label ?? t('share.open')} kind={kind} small={small} onPress={show} style={style} />
      {open ? (
        <SharePanel visible onClose={() => setOpen(false)} card={card} text={verdictText(input)} cover={cover} name={`indicia-${view.case.id}`} />
      ) : null}
    </>
  );
}

export function DailyShareButton({ view, style }: { view: DailyView; style?: StyleProp<ViewStyle> }) {
  const t = useT();
  const locale = useI18n((s) => s.locale);
  const [open, setOpen] = useState(false);
  const link = shareLink({ kind: 'daily' });
  const card = useMemo(() => dailyCard(dailyInput(view, locale, link)), [view, locale, link]);
  if (!view.play.share) return null;
  return (
    <>
      <Btn label={t('share.openDaily')} onPress={() => setOpen(true)} style={style} />
      {open ? (
        <SharePanel visible onClose={() => setOpen(false)} card={card} text={dailyText(view.play.share, link)} name={`indicia-cold-${view.number}`} />
      ) : null}
    </>
  );
}
