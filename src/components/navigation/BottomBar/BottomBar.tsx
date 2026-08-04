import React from 'react';
import { View } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';

import BottomBarItem from './BottomBarItem';
import styles from './styles';

// Import your SVGs
import DashboardIcon from '@/assets/icons/dashboard.svg';
import WatchIcon from '@/assets/icons/watch.svg';
import MediaLibIcon from '@/assets/icons/media.svg';
import MoreIcon from '@/assets/icons/more.svg';

import { TABS } from '@/constants/tabs';

const BottomBar = ({ state, descriptors, navigation }: BottomTabBarProps) => {
  return (
    <View style={styles.container}>
      {state.routes.map((route, index) => {
        const focused = state.index === index;

        const onPress = () => {
          navigation.navigate(route.name);
        };

        const tab = TABS[route.name as keyof typeof TABS];

        const Icon = tab.Icon;

        return (
          <BottomBarItem
            key={route.key}
           label={tab.label}
            Icon={Icon}
            focused={focused}
            onPress={onPress}
          />
        );
      })}
    </View>
  );
};

export default BottomBar;
