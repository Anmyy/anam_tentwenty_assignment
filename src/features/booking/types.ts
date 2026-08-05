export interface ShowTime {
  id: number;
  time: string;
  hall: string;
  price: string;
  bonus: string;
}

export type SeatType =
  | 'regular'
  | 'reserved'
  | 'vip'
  | 'selected'
  | 'hidden';


export interface SeatModel {
  id: string;
  row: number;
  column: number; 
  section: 'left' | 'center' | 'right';
  seatNumber: number;
  exists: boolean;
  type: SeatType;
  price: number;
}
