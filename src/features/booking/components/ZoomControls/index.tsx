import React from 'react';
import {Pressable, Text, View} from 'react-native';

import styles from './styles';


type Props = {
  onIncrease: () => void;
  onDecrease: () => void;
};

const ZoomControls = ({
  onIncrease,
  onDecrease,
}: Props) => {
  return (
    <View style={styles.container}>
      <Pressable
        style={styles.button}
        onPress={onIncrease}>
        <Text style={styles.symbol}>+</Text>
      </Pressable>

      <Pressable
        style={styles.button}
        onPress={onDecrease}>
        <Text style={styles.symbol}>−</Text>
      </Pressable>
    </View>
  );
};

export default ZoomControls;