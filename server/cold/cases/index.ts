// SERVER-ONLY. The authored cold cases in calendar order: #1 falls on COLD_EPOCH (server/cold/calendar.ts), then one
// a day, wrapping around. Append new cases at the end; never reorder or remove a published one (the number→case
// mapping of past days would change). Validated by `npm run validate:cases`.
import type { ColdCase } from '../types.ts';
import { card, florist, storm, train, wrist } from './batch1.ts';
import { bike, glasses, tide, twoSeater, wedding } from './batch2.ts';
import { choir, ice, postmark, saga, square } from './batch3.ts';
import {
  blueTrail, coldRoom, dartsHand, dryBasin, falckWill, firemanBoots, flatCalm, masterCard, mondayPaper, nightExpress,
  plainAsDay, raffle, silentBell, thursdayMarket, toolStore,
} from './batch4.ts';
import {
  cliffBeach, coinsOnly, drainedPool, firstWages, fobThree, halsted, highRoof, lateSnow, lostWallet, muralSelfie,
  postponedMatch, redSticker, taxiMeter, weighbridge, zReport,
} from './batch5.ts';
import {
  bib214, buzzer, canteenFriday, cardOnly, darkLight, drumKit, fullHouse, leftShears, longTide, newOffice, noAllergy,
  scooter, stitches, thinIce, twelveSpoons,
} from './batch6.ts';

export const COLD_CASES: readonly ColdCase[] = Object.freeze([
  florist, //    #1  closed shop          d6
  storm, //      #2  weather              r1
  wrist, //      #3  left / right         d4
  train, //      #4  timetable            d6
  card, //       #5  payment              r1
  glasses, //    #6  receipt arithmetic   d4
  tide, //       #7  tide                 d3
  twoSeater, //  #8  capacity             d4
  wedding, //    #9  calendar             d3
  bike, //       #10 distance             r2
  choir, //      #11 sequence             d8
  saga, //       #12 boat on the slipway  r2
  square, //     #13 light                d3
  postmark, //   #14 postmark date        d7
  ice, //        #15 temperature          r1
  falckWill, //      #16 language (spelling)  d3
  dryBasin, //       #17 tide                 r1
  silentBell, //     #18 sound                d5
  raffle, //         #19 arithmetic           d6
  dartsHand, //      #20 handedness           d4
  thursdayMarket, // #21 calendar             d3
  mondayPaper, //    #22 photo                d5
  toolStore, //      #23 inventory            d4
  flatCalm, //       #24 weather              r3
  masterCard, //     #25 access               d7
  nightExpress, //   #26 timetable            d4
  firemanBoots, //   #27 body                 d3
  coldRoom, //       #28 temperature          r1
  plainAsDay, //     #29 light                d2
  blueTrail, //      #30 distance             r1
  coinsOnly, //      #31 payment              d4
  drainedPool, //    #32 closed               d3
  postponedMatch, // #33 sound                d5
  redSticker, //     #34 time                 d4
  highRoof, //       #35 capacity             d2
  muralSelfie, //    #36 photo                d5
  halsted, //        #37 language (spelling)  r2
  firstWages, //     #38 age                  r1
  cliffBeach, //     #39 tide                 r2
  fobThree, //       #40 access               d5
  zReport, //        #41 sequence             d6
  weighbridge, //    #42 weight               d3
  taxiMeter, //      #43 arithmetic           d5
  lateSnow, //       #44 weather              r1
  lostWallet, //     #45 inventory            d4
  longTide, //       #46 timetable            d2
  bib214, //         #47 photo                d5
  leftShears, //     #48 handedness           d3
  noAllergy, //      #49 body                 d4
  canteenFriday, //  #50 calendar             d1
  darkLight, //      #51 light                d2
  drumKit, //        #52 sound                d4
  cardOnly, //       #53 payment              d3
  stitches, //       #54 time                 d4
  scooter, //        #55 distance / speed     d3
  newOffice, //      #56 language (anachronism) r1
  thinIce, //        #57 temperature          d3
  buzzer, //         #58 access               d5
  fullHouse, //      #59 capacity             d4
  twelveSpoons, //   #60 inventory            d3
]);
