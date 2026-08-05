import React from 'react';
import {
  Pressable,
  Text,
  ActivityIndicator,
  View,
  ViewStyle,
} from 'react-native';

import styles from './styles';

interface Props {
  title: string;
  onPress: () => void;
  outlined?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  style?: ViewStyle;
}

const Button = ({
  title,
  onPress,
  outlined = false,
  loading = false,
  leftIcon,
  style,
}: Props) => {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.button,
        {
          backgroundColor: outlined
            ? 'transparent'
            : '#61C3F2',

          borderWidth: outlined ? 1 : 0,
          borderColor: '#FFFFFF',
        },
        style,
      ]}>
      {loading ? (
        <ActivityIndicator color="#FFF" />
      ) : (
        <>
          {leftIcon && (
            <View style={styles.icon}>
              {leftIcon}
            </View>
          )}

          <Text style={styles.title}>
            {title}
          </Text>
        </>
      )}
    </Pressable>
  );
};

export default Button;