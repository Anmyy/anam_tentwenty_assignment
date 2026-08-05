import React from 'react';
import {View, Text} from 'react-native';

import {miniSeatLayout} from '../../data/miniSeatLayout';
import styles from './styles';
import Seat from '../seat';

const MiniSeatLayout = () => {
  return (
    <View style={styles.container}>
      {miniSeatLayout.map((row, rowIndex) => (
        <View
          key={rowIndex}
          style={styles.row}>
          {row.map((seat, index) => {
            if (seat === '') {
              return (
                <View
                  key={index}
                  style={styles.aisle}
                />
              );
            }

            return (
              <Seat
                key={index}
                type={seat}
                size={6}
              />
            );
          })}
        </View>
      ))}

      <View style={styles.screenArc} />

      <Text style={styles.screenText}>
        SCREEN
      </Text>
    </View>
  );
};

export default MiniSeatLayout;