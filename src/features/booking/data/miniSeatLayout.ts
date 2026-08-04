import { SeatType } from "../types";


export const miniSeatLayout: (SeatType | '')[][] = [
  ['vip', 'regular', 'regular', '', 'regular', 'selected', 'regular'],
  ['regular', 'regular', 'vip', '', 'regular', 'regular', 'selected'],
  ['regular', 'selected', 'regular', '', 'vip', 'regular', 'regular'],
  ['regular', 'regular', 'regular', '', 'regular', 'vip', 'regular'],
  ['selected', 'regular', 'regular', '', 'regular', 'regular', 'vip'],
  ['regular', 'vip', 'regular', '', 'selected', 'regular', 'regular'],
];