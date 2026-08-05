import { SeatModel, SeatType } from '../types';

const reserved = [
  '3-center-8',
  '4-center-10',
  '5-left-2',
  '5-right-4',
  '7-center-11',
  '8-center-6',
];

export const seats: SeatModel[] = [];

for (let row = 1; row <= 10; row++) {
  const leftExists =
    row === 1
      ? [4, 5]
      : row <= 4
      ? [2, 3, 4, 5]
      : [1, 2, 3, 4, 5];

  const rightExists =
    row === 1
      ? [1, 2]
      : row <= 4
      ? [1, 2, 3, 4]
      : [1, 2, 3, 4, 5];

  const createSeat = (
    section: 'left' | 'center' | 'right',
    seatNumber: number,
    exists: boolean,
  ) => {
    const id = `${row}-${section}-${seatNumber}`;

    let type: SeatType = 'regular';

    // Hidden seats on cinema edges
    if (!exists) {
      type = 'hidden';
    }

    // Last row is VIP
    else if (row === 10) {
      type = 'vip';
    }

    // Reserved seats
    if (reserved.includes(id)) {
      type = 'reserved';
    }

    const seat: SeatModel = {
      id,
      row,
      column: seatNumber,
      section,
      type,
      price: type === 'vip' ? 150 : 50,
      exists,
      seatNumber,
    };

    seats.push(seat);
  };

  // LEFT
  for (let i = 1; i <= 5; i++) {
    createSeat('left', i, leftExists.includes(i));
  }

  // CENTER
  for (let i = 1; i <= 14; i++) {
    createSeat('center', i, true);
  }

  // RIGHT
  for (let i = 1; i <= 5; i++) {
    createSeat('right', i, rightExists.includes(i));
  }
}