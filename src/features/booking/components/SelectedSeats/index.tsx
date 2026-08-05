import React from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';

import CloseIcon from '@/assets/icons/close.svg';

import { SeatModel } from '../../types';

type Props = {
  seats: SeatModel[];
  onRemove: (seat: SeatModel) => void;
};

export default function SelectedSeats({ seats, onRemove }: Props) {
  return (
    <View
      style={{
        height: 40,
        marginTop: 12,
      }}
    >
      <FlatList
        horizontal
        data={seats}
        keyExtractor={item => item.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 24,
        }}
        renderItem={({ item }) => (
          <View
            style={{
              backgroundColor: '#F2F2F2',
              borderRadius: 18,
              paddingHorizontal: 12,
              paddingVertical: 6,
              marginRight: 8,
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <Text
              style={{
                fontFamily: 'Poppins-SemiBold',
                fontSize: 13,
              }}
            >
              {item.column} / {item.row}
            </Text>

            <Pressable
              onPress={() => onRemove(item)}
              style={{
                marginLeft: 8,
              }}
            >
              <CloseIcon width={12} height={12} />
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}
