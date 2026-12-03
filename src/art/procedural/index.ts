// W20-A: code-drawn stand-ins for missing painted art (covers, busts, scene plates, close-ups). Pure string builders;
// the React wrappers live in ../fallback.tsx. Painted art always wins: callers only reach for these when a lookup in
// ../index.ts comes back empty.
export { caseLook, bustLook, type CaseLook, type BustLook, type Motif } from './config';
export { coverSvg, coverAlt, type CoverOpts } from './cover';
export { bustSvg, type BustOpts } from './bust';
export { planSvg, detailSvg, PLAN_W, PLAN_H, type PlanScene, type PlanOpts, type DetailOpts } from './plan';
export { itemSvg, itemAccent } from './items';
export { svgDataUri, hash } from './svg';
