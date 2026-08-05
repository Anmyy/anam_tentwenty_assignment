import React from 'react';
import {Pressable, Text, View} from 'react-native';

import Button from '@/components/Button';
import {COLORS} from '@/theme/colors';

type Props = {
  totalPrice: number;
};

export default function PriceFooter({totalPrice}: Props) {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'stretch',
        paddingHorizontal: 24,
        paddingVertical: 20,
        gap: 12,
      }}>
      {/* Total Price Button */}
      <Pressable
        onPress={() => {}}
        style={{
          flex: 3,
          backgroundColor: COLORS.lightGray,
          borderRadius: 12,
          justifyContent: 'center',
          paddingHorizontal: 16,
          minHeight: 56,
        }}>
        <Text
          style={{
            fontSize: 12,
            color: '#8F8F8F',
            fontFamily: 'Poppins-Regular',
          }}>
          Total Price
        </Text>

        <Text
          style={{
            fontSize: 20,
            fontFamily: 'Poppins-SemiBold',
            color: '#202C43',
          }}>
       ${totalPrice}
        </Text>
      </Pressable>

      {/* Proceed Button */}
      <View
        style={{
          flex: 7,
        }}>
        <Button
          title="Proceed to pay"
          onPress={() => {}}
          style={{
            height: 56,
          }}
        />
      </View>
    </View>
  );
}