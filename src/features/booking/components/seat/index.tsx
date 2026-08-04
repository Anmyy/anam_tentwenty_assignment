import React from 'react';
import {View} from 'react-native';

import styles from './styles';
import { SeatType } from '../../types';

type Props = {
  type: SeatType;
  size?: number;
};

const COLORS = {
  regular: '#A6A6A6',
  selected: '#61C3F2',
  vip: '#CD9D0F',
};

const Seat = ({
  type,
  size = 8,
}: Props) => {
  return (
    <View
      style={[
        styles.seat,
        {
          width: size,
          height: size,
          borderRadius: 2,
          backgroundColor: COLORS[type],
        },
      ]}
    />
  );
};

export default Seat;