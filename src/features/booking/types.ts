
export interface ShowTime {
  id: number;
  time: string;
  hall: string;
  price: string;
  bonus: string;
}

export type SeatType =
  | 'regular'
  | 'selected'
  | 'vip';