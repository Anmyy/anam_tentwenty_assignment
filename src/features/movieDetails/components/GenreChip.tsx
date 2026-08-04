import React from 'react';
import {View, Text} from 'react-native';

interface Props {
  name: string;
  color: string;
}

const GenreChip = ({
  name,
  color,
}: Props) => {
  return (
    <View
      style={{
        backgroundColor: color,
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 20,
        marginRight: 8,
        marginBottom: 8,
      }}>
      <Text
        style={{
          color: '#FFF',
          fontSize: 12,
          fontFamily: 'Poppins-Medium',
        }}>
        {name}
      </Text>
    </View>
  );
};

export default GenreChip;