import React from 'react';
import {View, Text, Pressable} from 'react-native';
import tw from 'twrnc';

import SearchIcon from '@/assets/icons/search.svg';

type Props = {
  onSearchPress: () => void;
};

const WatchHeader = ({onSearchPress}: Props) => {
  return (
    <View
      style={tw`h-14 px-4 flex-row items-center justify-between bg-white`}>
      <Text
        style={{
          fontFamily: 'Poppins-SemiBold',
          fontSize: 18,
          color: '#202C43',
        }}>
        Watch
      </Text>

      <Pressable onPress={onSearchPress}>
        <SearchIcon
          width={36}
          height={36}
        //   color="#202C43"
        />
      </Pressable>
    </View>
  );
};

export default WatchHeader;