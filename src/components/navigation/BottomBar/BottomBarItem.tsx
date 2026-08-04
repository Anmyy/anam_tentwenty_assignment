import React from 'react';
import {Pressable, Text, View} from 'react-native';

import {COLORS} from '@/theme/colors';
import styles from './styles';

type Props = {
  label: string;
  focused: boolean;
  onPress: () => void;
  Icon: React.ComponentType<{
    width?: number;
    height?: number;
    color?: string;
  }>;
};

const BottomBarItem = ({
  label,
  focused,
  onPress,
  Icon,
}: Props) => {
  return (
    <Pressable
      style={styles.tabItem}
      onPress={onPress}
      android_ripple={{color: 'transparent'}}>
      <View
        style={[
          styles.iconWrapper,
          focused && styles.activeIconWrapper,
        ]}>
        <Icon
          width={22}
          height={22}
          color={focused ? COLORS.tab.active : COLORS.tab.inactive}
        />
      </View>

      <Text
        style={[
          styles.label,
          {
            color: focused
              ? COLORS.text.light
              : COLORS.text.secondary,
          },
        ]}>
        {label}
      </Text>
    </Pressable>
  );
};

export default BottomBarItem;