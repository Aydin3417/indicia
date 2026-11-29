# Review — Product, retention, monetization, market, content scale

Reviewer: product. Date: 29 Nov 2026. Basis: README, ARCHITECTURE, PLAN_V2, PLAN_WAVE4/5/7, PLAYTEST_V4/V5,
handoff K/N/S, `app/premium.tsx`, `src/purchases/types.ts`, `server/billing.ts`, `server/analytics.ts`,
`server/service.ts` (events), the three case sources, `app/onboarding.tsx`, `app/hq/*`. I played the first minutes of
*İlk Nöbet* (TR, fresh profile, 375×812, headless Chrome with `--mute-audio`, API 8824 / web 8834, both stopped after)
and looked at HQ, the case library and the paywall copy. I did no device run, and I have no real store data. Market
facts come from public sources (listed at the end). Pricing and conversion figures are estimates unless a source says otherwise.

## Verdict

**The game is well made, but the product around it isn't designed yet.** The investigation loop is unusually good
for mobile: a locked truth, the clock as the core resource, claim duels, deductions the game confirms, and a
confrontation finale. The painted art is store-grade, and the validator plus budget simulator are a real authoring
asset that most indie teams never build. What's missing is everything that turns a good game into a store business:

1. **Not enough to buy.** The free tier includes the tutorial and Kessler, the best and longest case (60–100 min). Plus
   offers one more case and "400 free-text questions a day" for a feature that is optional by design (P6). A
   $6.99/month subscription for one case is a churn-and-refund machine.
2. **No reason to come back once the cases are done.** There are about 3 hours of content in total, with no daily
   format, no notifications and no account. Day 30 retention will be close to zero by construction.
3. **No content engine.** One full case is about 29k words (TR+EN together), 87 findings and 12 deductions, plus about
   50 images. Hand-built, that takes months. Without a cheaper content format between cases, no model works.
4. **No clear hook for the store page or TikTok yet.** "Realistic murder investigation" describes the game but isn't
   a reason to download it.

None of this is fatal, and most of it is design work, not engineering. But a launch as-is would probably get good
reviews, few downloads and almost no revenue.

## Findings

Impact: how much it moves downloads, retention or revenue. Effort: S ≤ 2 days, M ≤ 2 weeks, L > 2 weeks.

### Positioning and hook

| # | Finding | Impact | Effort |
|---|---|---|---|
| P1 | **The best differentiator goes unsaid.** The mobile "AI detective" space is crowded and generic (Case Mind, CrimeChat, Mystery Lab daily AI cases, Perdify, Shadow Echo, Detective Protocol…), and reviews complain that AI cases don't hold together. Indicia's truth is hand-written and locked on the server. Every suspect lies on purpose, and every lie can be broken with evidence. That's the pitch: *"Hand-written murders. Every suspect lies. Break them with evidence."* / *"Her şüpheli yalan söylüyor. Kanıtla çürüt."* Don't lead with AI at all. It's decoration (P6), and putting it in front puts you in the crowded bin. | High | S |
| P2 | **The signature moment is "present evidence → the lie cracks"** (claim card breaks, portrait changes, composure drops). It's your Phoenix Wright "Objection!" moment. Build the store screenshots, the trailer and the TikTok format around it, not around the briefing or the map. | High | S |
| P3 | "Indicia" is still a working name (PLAN §8). It doesn't help store search, and Turkish players can't easily say or spell it. Use a name and subtitle that carry keywords, e.g. *"Indicia: Murder Mystery"* / TR subtitle *"Dedektif · Cinayet Çözme"*. Decide before the store listings exist, because renaming later costs reviews and ranking. | Med | S |
| P4 | The tutorial is a theft and the third case is an arson, but the copy says "murder investigation". That's fine, but the store text should say "crimes" or "cases" so a theft tutorial doesn't feel like bait. | Low | S |

### First session (played)

| # | Finding | Impact | Effort |
|---|---|---|---|
| F1 | **The first screen is about 250 words of briefing before the first tap.** The art and tone are great, but a TikTok-sourced player who installed for "find the lie" sits through rules ("SAAT NASIL İŞLER", four paragraphs) before acting. Show one image and one sentence ("A chronometer vanished at 01:40. You have until 07:00."), then a single button. Teach the clock rules the first time they matter. | High | S |
| F2 | **The first scene action took four input steps** (drag the torch → dashed outline appears → tap → "İncele" confirm), and my first close-up said "Başka bir şey gözüne çarpmıyor" after 20 minutes of game time. The first 60 seconds should guarantee a find with haptic feedback, then a fast route to the first interview break. | High | S–M |
| F3 | HQ shows **"Bugünkü serbest sorular: 0 / 80"** to a brand-new player. It frames the game as rationed and advertises a quota for something they haven't seen. Hide it until the player has used free text once. | Med | S |
| F4 | **No funnel instrumentation inside the tutorial** (see Analytics). You can't tell whether players drop at the briefing, the scene, the first interview or the finale. | High | S |
| F5 | The dev build took about 60 s to the first screen and about 30 s to the first scene plate. A production export is ~1.2 MB / FCP 1.5 s per PLAYTEST_V5, so this is a dev artefact. But every action needs the server (no offline play), so subway and weak-signal sessions will fail. Expect "needs internet" reviews, and make error/retry states graceful. | Med | M |

### Retention

| # | Finding | Impact | Effort |
|---|---|---|---|
| R1 | **The case-day structure is a natural D1–D3 loop that nothing uses yet.** Each in-game day is a session that ends on a night event, a ready-made cliffhanger ("Rehinci kaydı geldi", "Clara avukat tuttu"). Use a local notification the next morning with the night event's line ("The pawnshop record came in. Day 2 is waiting."). No server push is needed. This is the cheapest retention you will ever get. | High | S |
| R2 | **The daily cold case is the main retention feature, and it isn't built** (PLAN §4 "sonraki faz"). Format: one document or statement, one suspect line, one contradiction, a 3–5 minute solve, a streak, and a spoiler-free share card (Wordle-style: `Indicia #41 🔎🔎🟥🟩 · 2 dk`). It drives D7/D30 retention, gives TikTok a daily post, and can be authored cheaply (see Content). | Very high | M |
| R3 | **There's no account or cloud save.** Supabase Auth isn't in the app, and the profile is anonymous per device. A paying player who changes phones loses progress and purchases (only Restore helps with purchases). That means 1-star reviews and broken retention cohorts (reinstall = new user). At least add Sign in with Apple/Google before charging money. | High | M |
| R4 | **Replay value is low by design** (a mystery you've solved is solved). The three-star system helps a little (Clock and Proof stars invite one replay). Don't count on replays. Count on new content (Content) and on co-op replaying a case *with a friend who hasn't played it* (that's the real replay). | Med | — |
| R5 | Rank in the dossier ("Stajyer Müfettiş") is progression with no payoff. Tie ranks to visible unlocks (a desk theme, a case-file stamp, an early look at the next case) and to the cold-case streak. | Low–Med | S |

### Monetization

| # | Finding | Impact | Effort |
|---|---|---|---|
| M1 | **The current Plus offer is weak.** b1 "400 questions in your own words a day" sells an optional, AI-or-keyword feature. Without an AI key it's keyword routing with authored answers, so players paying for it will feel cheated. b2 "Plus case files as they are released" is one case today, with no release date. Test prices are $6.99/month or $44.99/year. | High | — |
| M2 | **The genre's mobile norm is free to start, then a one-time unlock.** *The Case of the Golden Idol* relaunched on mobile in Feb 2026 as free-to-try with a premium unlock and no IAP. *Duck Detective* is a free download with a one-time unlock for a 2–3 hour game. *Timelie* is a free demo with a $5.99–6.99 unlock. *Monument Valley 3* gives the first chapters free. Premium releases on mobile grew a lot in 2025 (AppMagic: +77% titles) but are still a small share of downloads. Subscriptions in this genre exist only with a large catalogue or a daily feed. | High | — |
| M3 | **Giving Kessler away free gives away the product.** The tutorial (8–15 min) is the demo. Kessler day 1 (about 25–30 min, ending on the first night cliffhanger) is the perfect paywall point: the player is invested, the night event has just landed, and the next morning is the hook. | High | S |
| M4 | **Turkey is a test market, not a revenue market.** Domestic mobile IAP revenue in Türkiye was about $347M in 2025, dominated by puzzle F2P. Use TR as a soft-launch and community market (your audience is there, and the TR writing is native, which is rare), but price and plan revenue for US/UK/DE/NL. Use Apple/Google local price tiers for TR, not a converted USD price. | Med | S |
| M5 | **Don't add ads or energy.** The "clock is never for sale" promise (b3) is good positioning against June's Journey-style F2P. Keep it, and say it on the store page. | Med | — |

### Content scalability

| # | Finding | Impact | Effort |
|---|---|---|---|
| C1 | **Measured authoring cost.** Fennick is about 28.7k words across 8 TS files (~2,600 lines), with both languages inside. Kessler is about 38.6k. First Watch is about 5k. Each full case also needs about 45–60 painted images (233 in the registry across three cases), a balance pass against simulator targets, and a native playtest. My estimate: a skilled human writing by hand would need **120–200 hours per full case**. With the agent pipeline used so far (one agent wave plus an art wave plus a test wave), it's **about 25–40 owner hours** of direction, review and playtest, plus about 1–2 weeks of calendar time. That's one full case a month at best, alongside everything else. | High | — |
| C2 | **The validator, simulator and playthrough are the foundation of a case compiler.** Make the pipeline explicit: (1) the owner writes a short *case bible* (truth, timeline, cast, motive, the 6–8 key contradictions) in structured YAML or a spreadsheet; (2) an offline AI step drafts the TS modules (claim cards, press lines, tells, documents, TR+EN); (3) `validate:cases` + `simulate:budget` + `playthrough` gate it automatically; (4) a human edits and plays; (5) the case is frozen as a versioned file (`case_versions` already exists). This keeps the truth/AI separation intact: **AI helps at authoring time, offline, and everything it writes is reviewed and frozen.** At runtime the AI still only routes questions and phrases. The validator already rejects unsolvable or leaky cases, which is exactly the guardrail AI drafting needs. | Very high | M–L |
| C3 | **You need three content sizes, not one.** *Full case* (3 days, 60–90 min, quarterly flagship). *Short case* (1 day, 20–30 min, First Watch scale: ~5k words, ~10–15 images, 6–10 owner hours with the pipeline, every 2 weeks). *Cold case* (daily, 1 contradiction, ~300 words, 0–1 image, 30–60 min each, authored in batches of 30). The engine already supports short cases (First Watch is one). Cold cases need a small new mode. | Very high | M |
| C4 | **Turkish-set cases are an underused advantage** (PLAN §8 deferred it: "İkinci vaka (Türkiye'de geçen)"). A case in an Istanbul yalı or an Izmir olive press, written in native Turkish, is something no competitor has, and it's good for TR press and TikTok. Selma from İzmir in Fennick shows the voice works. | Med | M |
| C5 | Server-side case delivery (truth lives on the server) is a hidden strength: **new cases ship without an app update.** Market this ("a new case every two weeks") and use it to run live events. | Med | — |

### Co-op as a growth lever

| # | Finding | Impact | Effort |
|---|---|---|---|
| G1 | **Per-player clocks make co-op genuinely better than solo** (handoff N: split teams confess with 3★, teams that move together fail). That's rare and marketable: *"Solve a murder with a friend — split up or run out of time."* | High | — |
| G2 | **The invite link `/join/CODE` exists, and a web build exists. Combine them.** An invited friend should land in the **web version in the browser, playing in 10 seconds, with no install**, and get an install prompt at the end of the day. That's the whole growth loop. Today the link assumes the app. Also add deferred deep links (store → app opens in the room) and attribution of installs to the inviter (Branch/AppsFlyer free tier or a simple referrer). | Very high | M |
| G3 | Monetization in co-op: **only the host needs to own the case** (guests play free in the host's room). This is the strongest viral pricing rule in the genre, the same logic as party games. Guests who like it buy to host their own. | High | S |
| G4 | Co-op needs friends present at the same time. Add async help ("ask a friend to read this document" via the link) later. Live co-op is enough to launch with. | Low | L |

### Analytics (what's there, what's missing)

Server-side events exist and are clean (no typed text, EU Mixpanel, opt-out): `case_started`, `interview_started`,
`topic_opened`, `deduction_filed`, `lab_submitted/collected`, `hint_used`, `day_ended`, `finale_started/round/finished`,
`room_joined`, `quota_reached`, `purchase_verified`, `plus_ended`, plus client `paywall_viewed`, `purchase_started/cancelled`,
`invite_shared`, `onboarding_completed`. Missing, in priority order:

1. `app_opened` {days_since_install, session_n}, needed for D1/D7/D30 cohorts. Without it nothing else matters.
2. Tutorial funnel: `briefing_viewed`, `scene_opened`, `first_find`, `claim_broken` {first: true}, `deduction_confirmed` {first},
   `finale_won/lost`. Some of these can come from existing events with a `first` flag.
3. `case_completed` {case, stars, minutes_real, outcome}. `finale_finished` may cover this, but real minutes per day matter.
4. `locked_case_tapped` {case}, `paywall_viewed.source` values (`case_card`, `night_cliffhanger`, `quota`, `hq`).
5. `invite_link_opened` {web|app, room}, `guest_installed` {inviter}, the viral coefficient.
6. `notification_opt_in`, `notification_opened` {kind: night_event | cold_case}.
7. `cold_case_played/solved` {streak}, `share_card_created`.
8. Store attribution (campaign / TikTok link) via a UTM-carrying landing page.

## Recommended business model

**"Free to start, own the casebook" (premium unlock), with subscriptions only once there's a weekly content feed.**

| Layer | What | Price (US / TR, to test) |
|---|---|---|
| Free | Tutorial (*İlk Nöbet*) + **Kessler day 1** + the **daily cold case** (streak, share card) + co-op as a guest in anyone's room | — |
| **Casebook unlock** (one-time, non-consumable) | Kessler days 2–3 + *Ash and Glaze* + every short case in "Season 1" | $6.99 launch ($9.99 list) / about ₺149–199 TR tier |
| Single case (later) | each new full case, à la carte, for players who don't own the season | $2.99 / about ₺59–79 |
| Season pass (month 3+, once cadence holds) | Season 2 (e.g. 2 full + 6 short cases), early access | $9.99 per season |
| Subscription | **Hold until** you ship ≥ 2 short cases a month for 3 months straight; then "Plus" = all cases + cold-case archive + early access, at about $3.99/month or $24.99/year | — |

Why: (1) it matches what this genre's players accept on mobile (Golden Idol, Duck Detective, Timelie); (2) a $6.99 one-time
payment converts better than a subscription when the catalogue is 2–3 cases, and it causes no renewal churn or refunds; (3) the night-1 paywall
lands at the moment of highest investment; (4) "host owns, guests free" turns every buyer into a distribution channel;
(5) free text and AI stay a free feature (cap abuse silently on the server), because charging for them sells the weakest part.
RevenueCat already supports non-consumables. The server's entitlement model needs a per-case/season entitlement
next to `plus` (`profiles.plan` is binary today).

Expect a small business, and plan for it. A premium-unlock narrative game with good reviews and organic TikTok
typically converts a low single-digit percentage of installs. 10k installs/month × 3% × $6.99 ≈ $2k/month gross before
store cut. The upside comes from co-op virality and a daily cold-case habit, not from pricing.

## Pre-launch must-haves (soft launch gate)

1. **Native device build played end to end** on one iPhone and one Android (gestures, haptics, audio, memory). PLAYTEST_V5 lists this as item 1. Without it, nothing else counts.
2. **Real store path**: RevenueCat live, the casebook non-consumable, Restore, a per-case entitlement on the server, App Store / Play accounts sorted out (the EAS account mix-up from the Cotidie experience applies here).
3. **Account / cloud save** (Sign in with Apple + Google, anonymous → linked) so purchases and progress survive a new phone.
4. **First-session cut**: briefing shrunk to one screen, a guaranteed first find in under 60 s, the quota line hidden (F1–F3).
5. **Paywall moved** to the end of Kessler day 1 (night cliffhanger), with copy rewritten around cases, not questions.
6. **Night-event local notification** next morning (R1), with opt-in asked after day 1, not on launch.
7. **Analytics items 1–5** above, plus a Mixpanel funnel dashboard (install → tutorial done → Kessler day 1 → paywall → buy; D1/D7).
8. **Co-op invite opens in the web build** for guests, with an install prompt at day end (G2), and the host-owns rule (G3).
9. **Store page**: final name + subtitle, 6 screenshots led by the "lie cracks" moment, a 20–25 s preview video, TR and EN written natively, privacy labels (analytics only, no tracking).
10. **Offline/error states** that don't lose a move (retry queue or clear "reconnect" message).
11. Server hosting that won't fall over on a TikTok spike (another reviewer's area; it's a product risk because every action is online).

## 90-day roadmap

**Weeks −4 to 0: pre-launch** (the must-haves above). In parallel, start the TikTok account now with 20–30 posts banked
(see the content angle below), and build a waitlist / pre-registration.

**Days 1–14: soft launch in TR + one English market** (e.g. the Netherlands or the Nordics, both cheap and fluent in English).
Goals: tutorial completion ≥ 60%, Kessler day 1 completion ≥ 35%, paywall → purchase ≥ 4% of viewers, D1 ≥ 30%.
Fix the biggest funnel drop every week. Ship the **first short case** (built with the pipeline) in week 2 to test the cadence.

**Days 15–45: retention layer.**
- Daily cold case live with streak + share card (R2). Author 60 in one batch before turning it on.
- Case compiler v1 (C2): the bible template → AI draft → validator gate. Measure owner hours on short case #2.
- Rank unlocks tied to streaks (R5).
- Deferred deep links + inviter attribution (G2).

**Days 46–90: global launch + cadence.**
- Global launch (US/UK/DE/TR) once the soft-launch KPIs hold. Pitch Apple/Google featuring with the "no energy, no ads,
  hand-written cases" angle and the bilingual native writing (editors like that story).
- Short case every 2 weeks (4 by day 90), one **Turkish-set** short case (C4).
- Start full case #4 using the compiler, targeting about day 120.
- Decide the season pass vs subscription question using real data (the number of players who finish everything within 14 days).

### TikTok / IG angle (the owner's channel)

Your TikTok data from Cotidie says **carousels outperform video** (avg ~5.1k vs much lower). The format writes itself:

- **"Find the lie" carousel** (5–7 slides): slide 1 the crime in one line + a painted plate; slides 2–4 three suspect
  statements as claim cards; slide 5 one piece of evidence; last slide "Who lied? Answer in the app — or in the comments."
  You have one slide set per case already in the art and text, and every cold case becomes a post. Spoiler-safe:
  use cold cases and early-case material, never finale solutions.
- **"The lie cracks" 10 s video**: claim card → present evidence → crack animation + portrait change. Screen-record it on the device.
- **Co-op duo content**: two friends, split-screen, "we had 4 hours each" — the format that drives installs in party games.
- TR first (your audience, native voice), EN in parallel. Lead with the hook line, not the game name.

## Ranked top 10 actions

1. **Run the game on a real phone end to end** and fix what breaks. Nothing ships without it.
2. **Switch the model to free start + one-time casebook unlock**, with the paywall at Kessler's first night and free text free (M1–M3).
3. **Cut the first 60 seconds**: one-screen briefing, a guaranteed first find, the first lie cracked within about 3 minutes (F1–F2).
4. **Add account/cloud save and the real RevenueCat path** (non-consumable, per-case entitlement, restore) (R3).
5. **Instrument the funnel and cohorts** (`app_opened`, tutorial steps, paywall source, invites) and build one Mixpanel dashboard.
6. **Make co-op invites open in the web build with "host owns, guests free"** plus inviter attribution. That's the growth loop (G2–G3).
7. **Ship the night-event morning notification** (R1). It takes a day to build and gives the best D1/D2 return of anything here.
8. **Build the daily cold case** (streak + share card) as the retention and TikTok engine (R2).
9. **Turn authoring into a pipeline** (case bible → offline AI draft → validator/simulator gate → human edit → frozen version) and add the short-case format, aiming for one every 2 weeks (C2–C3).
10. **Lock the name/subtitle and build the store page plus TikTok carousels around "Every suspect lies — break them with evidence"**, starting the account before launch (P1–P3).

## Sources

- The Case of the Golden Idol — mobile relaunch, model: [Pocket Gamer](https://www.pocketgamer.com/the-curse-of-the-golden-idol/back-on-mobile-available-now), [Gaming on Phone](https://gamingonphone.com/news/the-case-of-the-golden-idol-makes-a-comeback-on-mobile-after-netflix-games-removal-bringing-its-award-winning-detective-adventure-fun), [App Store](https://apps.apple.com/us/app/-/id6443831605), [ixbt.games (Feb 2026)](https://ixbt.games/en/news/2026/02/08/detektivnyi-xit-the-case-of-the-golden-idol-vernulsia-na-mobilnye-ustroistva-posle-udaleniia-iz-netflix-games.html)
- Duck Detective mobile (free + one-time unlock, 2–3 h): [appgefahren](https://www.appgefahren.de/?p=377129), [Pocket Gamer](https://www.pocketgamer.com/duck-detective-the-secret-salami/out-now), [App Store](https://apps.apple.com/us/app/-/id6503263073)
- Try-before-you-buy examples: [Timelie](https://finalboss.io/timelie-just-hit-mobile-worldwide-and-i-think), [A Space for the Unbound](https://allthings.how/a-space-for-the-unbound-lands-on-android-with-a-free-first-chapter/), [Reviver](https://gamedeveloper.com/press-release/critically-acclaimed-narrative-puzzle-game-reviver-launches-on-mobile-devices-january-21-st), [Google Play Game Trials](https://developer.android.com/games/distribute/game-trials), [premium on mobile rising](https://www.pockettactics.com/premium-mobile-games-increase), [mobilegamer.biz — launching premium on mobile](https://mobilegamer.biz/how-to-launch-a-premium-game-on-mobile/)
- June's Journey $1B+ / audience: [gamesmarket](https://www.gamesmarket.global/hidden-object-world-champion-wooga-breaks-the-billion-dollar-sales-barrier-with-junes-journey-da3e1cdb00044a61b9eb1cd43d165679/), [OMR](https://omr.com/de/daily/junes-journey-wooga-strategie)
- AI detective apps: [Case Mind](https://play.google.com/store/apps/details?id=com.casemind), [CrimeChat](https://apps.apple.com/us/app/crimechat/id6446483261), [AI Suspects](https://apps.apple.com/us/app/id6451045551?l=en-us), [Mystery Lab](https://apps.apple.com/app/id6761289483), [Perdify](https://apps.apple.com/us/app/perdify/id6757751915), [Detective Protocol](https://apps.apple.com/us/app/id6759249109)
- Türkiye market: [gamedev.net — $347M domestic 2025](https://gamedev.net/news/turkiyes-domestic-mobile-revenue-grew-6-to-347m-in-2025-r3836/), [Mobidictum — AppMagic 2026 report](https://mobidictum.com/appmagic-turkiye-mobile-gaming-landscape-2026/), [Adjust Türkiye 2025](https://www.adjust.com/blog/turkey-app-trends-2025/)
