import React, { useMemo, useState } from 'react';
import { View } from 'react-native';

import { seats } from '../../data/seats';
import Seat from '../seat';

import styles from './styles';
import { SeatModel } from '../../types';

type Props = {
  seatSize: number;
  selectedSeats: SeatModel[];
  onToggleSeat: (seat: SeatModel) => void;
};

export default function SeatGrid({
  seatSize,
  selectedSeats,
  onToggleSeat,
}: Props) {
  const rows = useMemo(() => Array.from({ length: 10 }, (_, i) => i + 1), []);
  console.log('Seats:', seats.length);
  const renderSeat = (seat: (typeof seats)[number]) => {
    // Invisible placeholder to keep alignment
    if (!seat.exists) {
      return (
        <View
          key={seat.id}
          style={{
            width: seatSize,
            height: seatSize,
            margin: seatSize * 0.15,
          }}
        />
      );
    }

    return (
      <View
        key={seat.id}
        style={{
          margin: seatSize * 0.15,
        }}
      >
        <Seat
          size={seatSize}
          type={
            selectedSeats.some(s => s.id === seat.id) ? 'selected' : seat.type
          }
          onPress={
            seat.type === 'reserved' ? undefined : () => onToggleSeat(seat)
          }
        />
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {rows.map(row => {
        const rowSeats = seats.filter(s => s.row === row);

        const left = rowSeats.filter(s => s.section === 'left');

        const center = rowSeats.filter(s => s.section === 'center');

        const right = rowSeats.filter(s => s.section === 'right');

        return (
          <View
            key={row}
            style={[
              styles.row,
              {
                marginBottom: seatSize * 0.8,
              },
            ]}
          >
            {/* LEFT */}
            <View style={styles.block}>{left.map(renderSeat)}</View>

            {/* LEFT AISLE */}
            <View
              style={{
                width: seatSize * 2.2,
              }}
            />

            {/* CENTER */}
            <View style={styles.block}>{center.map(renderSeat)}</View>

            {/* RIGHT AISLE */}
            <View
              style={{
                width: seatSize * 2.2,
              }}
            />

            {/* RIGHT */}
            <View style={styles.block}>{right.map(renderSeat)}</View>
          </View>
        );
      })}
    </View>
  );
}
