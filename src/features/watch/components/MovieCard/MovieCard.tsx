import React from 'react';
import {
  ImageBackground,
  Pressable,
  Text,
  View,
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';
import {MovieCardProps} from './types';

const MovieCard = ({
  title,
  poster,
  onPress,
}: MovieCardProps) => {
  return (
    <Pressable onPress={onPress}>
      <ImageBackground
        source={{uri: poster}}
        imageStyle={{
          borderRadius: 12,
        }}
        style={{
          height: 180,
          marginHorizontal: 16,
          marginVertical: 10,
          overflow: 'hidden',
          borderRadius: 12,
        }}>
        <LinearGradient
          colors={[
            'transparent',
            'rgba(0,0,0,0.8)',
          ]}
          style={{
            flex: 1,
            justifyContent: 'flex-end',
            padding: 16,
          }}>
          <Text
            style={{
              color: '#fff',
              fontSize: 18,
              fontFamily: 'Poppins-Regular',
            }}>
            {title}
          </Text>
        </LinearGradient>
      </ImageBackground>
    </Pressable>
  );
};

export default MovieCard;