import React from 'react';
import { Pressable } from 'react-native';

import { SeatType } from '../../types';

type Props = {
  type: SeatType;
  size: number;
  onPress?: () => void;
};

const colors = {
  regular: '#61C3F2',
  reserved: '#A6A6A6',
  vip: '#564CA3',
  selected: '#CD9D0F',
  hidden: '#fff'
};

export default function Seat({ type, size, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={type === 'reserved'}
      style={{
        width: size,
        height: size,
        borderRadius: size / 3,
        backgroundColor: colors[type],
      }}
    />
  );
}
