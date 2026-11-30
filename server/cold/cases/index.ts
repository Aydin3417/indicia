// SERVER-ONLY. The authored cold cases in calendar order: #1 falls on COLD_EPOCH (server/cold/calendar.ts), then one
// a day, wrapping around. Append new cases at the end; never reorder or remove a published one (the number→case
// mapping of past days would change). Validated by `npm run validate:cases`.
import type { ColdCase } from '../types.ts';
import { card, florist, storm, train, wrist } from './batch1.ts';
import { bike, glasses, tide, twoSeater, wedding } from './batch2.ts';
import { choir, ice, postmark, saga, square } from './batch3.ts';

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
]);
