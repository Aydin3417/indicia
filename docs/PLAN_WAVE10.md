# Wave 10 — what the five reviews found, and what gets built now

Sources: [docs/review/gameplay.md](review/gameplay.md), [ui.md](review/ui.md), [code.md](review/code.md),
[product.md](review/product.md), [narrative.md](review/narrative.md) (29–30 Nov 2026).

## The one-paragraph diagnosis

The production values (art, writing, engine, truth/AI separation) are ahead of the game design and far ahead of the
product around it. Three things hold it back: (1) **the game reasons for the player** — deduction prompts print the
conclusion, hotspots are ringed, the finale is solved by matching titles, and being right in an interview is punished as
"guessing"; (2) **the shell reads as a prototype** — no title screen, heavy desk chrome, core screens are text lists,
payoffs land as toasts, the finale hides its best art; (3) **nothing has left localhost** — no real auth, Supabase path
broken (cases FK, 2.3 s validation per cold start, lost updates), webhook unsafe, invite links unusable, no device run.

## Streams in this wave (each agent in its own git worktree, merged by the lead)

| Stream | Owns | Goal |
|---|---|---|
| **G — Gameplay engine** | `server/engine/**` (not case files), `scripts/validate-cases.ts`, `scripts/simulate-budget.ts`, engine tests | gameplay.md top-10 items 1, 2, 3, 5, 8, 9-checks; code.md M1 (scene-detail cheat) |
| **C — Case content & language** | `server/cases/**`, `server/content/**`, `src/i18n/**`, `src/features/*/strings.ts` | narrative.md fixes (Kessler structure, Fennick logic, 30 worst lines, TR glossary, dedup), gameplay.md item 4 (prompts that don't print the conclusion), data for G's new contradiction/present features |
| **U1 — First impression & shell** | `app/_layout.tsx`, `app/index.tsx`, `app/onboarding.tsx`, `app/hq/**`, `app/premium.tsx`, `app/settings.tsx`, `app/case/**`, `src/theme/**`, `src/components/**` | ui.md items 2, 5, 9 (cold open/title, paywall, contrast/targets/states, TR leaks in UI), product.md first-60-seconds |
| **U2 — Desk & payoff moments** | `app/desk/**`, `src/features/{desk,finale,interview,night,notebook,scene,deduction,coop}/**` (except `strings.ts`), `src/feel/**` | ui.md items 1, 3, 4, 6, 7, 8, 10 (finale art, night-fork step, desk chrome, juice pack, lineup, map thumbnails, physical notebook) |
| **P — Platform & robustness** | `server/http/**`, `server/store/**`, `server/service.ts`, `server/billing.ts`, `server/analytics.ts`, `server/ai/**`, `src/api/**`, `src/purchases/**`, `src/state/**`, `supabase/**` | code.md C2, C3, C4, H1, H3, H5, H6, M2, M3, M5 + client resilience; Supabase anonymous-auth code path (no live project needed) |
| **A — Art (lead, via Google Flow in Chrome)** | `assets/art/**` new files only | ui.md art wishlist #1 key art, #3 desk, #4 prosecutor, #6 rank insignia |

Shared rule: if you need a change in a file you don't own, make the smallest possible edit and list it in your
handoff note (`docs/handoff/W10-<stream>.md`) so the lead can resolve merge conflicts.

## Not in this wave (need the owner or a later wave)

- **Business model** (product.md: free start + one-time casebook unlock, paywall at Kessler night 1) — owner decision.
- **Live Supabase project, Apple/Google sign-in, RevenueCat products, store listing** — need the owner's accounts.
- **Real device run** — needs EAS build + the owner's phone.
- **Daily cold case, case 4, local next-morning notification, authoring pipeline** — next wave, after this one lands.
