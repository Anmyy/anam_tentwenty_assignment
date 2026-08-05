import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import YoutubePlayer from 'react-native-youtube-iframe';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import Header from '@/components/Header';
import { RootStackParamList } from '@/navigation/types';
import { getMovieTrailer } from '@/services/api/trailor';

const TrailerScreen = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const route = useRoute<RouteProp<RootStackParamList, 'Trailer'>>();

  const { movieId, title } = route.params;

  const [loading, setLoading] = useState(true);
  const [videoId, setVideoId] = useState('');
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    loadTrailer();
  }, []);

  const loadTrailer = async () => {
    try {
      const trailer = await getMovieTrailer(movieId);

      if (trailer) {
        setVideoId(trailer.key);
      }
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
        }}
      >
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!videoId) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: '#fff',
        }}
      >
        <Header title={title} subtitle="Official Trailer" />

        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Text>No Trailer Available</Text>
        </View>
      </View>
    );
  }

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: '#000',
      }}
    >
      <Header title={title} />

      <YoutubePlayer
        height={250}
        width={'100%'}
        play={playing}
        videoId={videoId}
        onChangeState={(state: string) => {
          if (state === 'ended') {
            navigation.goBack();
          }
        }}
      />
    </SafeAreaView>
  );
};

export default TrailerScreen;
