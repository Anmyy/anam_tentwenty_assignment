import React from 'react';
import { Pressable, Text, View } from 'react-native';

import MiniSeatLayout from '../MiniSeatLayout';
import { ShowTime } from '../../types';

import styles from './styles';

type Props = {
  item: ShowTime;
  selected: boolean;
  onPress: () => void;
};

const ShowtimeCard = ({ item, selected, onPress }: Props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.time}>
        {item.time}

        <Text style={styles.hall}> {item.hall}</Text>
      </Text>
      <Pressable
        onPress={onPress}
        style={[styles.previewContainer, selected && styles.selectedPreview]}
      >
        <MiniSeatLayout />
      </Pressable>

      <Text style={styles.price}>
        From <Text style={styles.priceBold}>{item.price}</Text> or{' '}
        <Text style={styles.priceBold}>{item.bonus}</Text>
      </Text>
    </View>
  );
};

export default ShowtimeCard;
