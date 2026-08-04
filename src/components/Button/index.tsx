import React from 'react';
import {
  Pressable,
  Text,
  ActivityIndicator,
  View,
} from 'react-native';

interface Props {
  title: string;
  onPress: () => void;
  outlined?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
}

const Button = ({
  title,
  onPress,
  outlined = false,
  loading = false,
  leftIcon,
}: Props) => {
  return (
    <Pressable
      onPress={onPress}
      style={{
        height: 56,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
        backgroundColor: outlined
          ? 'transparent'
          : '#61C3F2',

        borderWidth: outlined ? 1 : 0,
        borderColor: '#FFFFFF',

        marginTop: 12,
      }}>
      {loading ? (
        <ActivityIndicator color="#FFF" />
      ) : (
        <>
          {leftIcon && (
            <View
              style={{
                marginRight: 8,
              }}>
              {leftIcon}
            </View>
          )}

          <Text
            style={{
              color: '#FFF',
              fontFamily: 'Poppins-SemiBold',
              fontSize: 16,
            }}>
            {title}
          </Text>
        </>
      )}
    </Pressable>
  );
};

export default Button;