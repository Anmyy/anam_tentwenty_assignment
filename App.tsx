import { View, Text, Image } from 'react-native';
import React from 'react';

import { COLORS } from '@/theme/colors';
import { FONTS } from '@/theme/fonts';
import {WatchIcon} from './src/assets/icons';


const App = () => {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background }}>
      <Text
        style={{
          color: COLORS.primary,
          fontFamily: FONTS.extraBold,
          // fontSize: 18,
        }}
      >
        App hello
      </Text>
      {/* <WatchIcon
      width={24}
      height={24}
      
    /> */}
    </View>
  );
};

export default App;
