import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  ImageBackground,
  StatusBar,
} from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import dayjs from 'dayjs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { RootStackParamList } from '@/navigation/types';
import { API } from '@/config/api';
import { getMovieDetails } from '../services/movieDetails';
import { MovieDetails } from '../types';
import Button from '@/components/Button';
import WatchIcon from '@/assets/icons/watch.svg';
import { genreColors } from '@/utils/genreColors';
import GenreChip from '../components/GenreChip';
import styles from './styles';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const MovieDetailsScreen = () => {
  const route = useRoute<RouteProp<RootStackParamList, 'MovieDetails'>>();
  const navigation = useNavigation<NavigationProp>();
  const { movieId } = route.params;

  const [movie, setMovie] = useState<MovieDetails | null>(null);

  useEffect(() => {
    loadMovie();
  }, []);

  const loadMovie = async () => {
    const data = await getMovieDetails(movieId);
    setMovie(data);
  };

  if (!movie) {
    return null;
  }

  return (
    <>
      <StatusBar barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
        <ImageBackground
          source={{
            uri: API.IMAGE_BASE_URL + movie.backdrop_path,
          }}
          style={styles.heroImage}
        >
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,.85)']}
            style={styles.gradient}
          >
            <Text style={styles.title}>{movie.title}</Text>

            <Text style={styles.releaseDate}>
              In Theaters {dayjs(movie.release_date).format('MMMM D, YYYY')}
            </Text>

            <View style={styles.buttonContainer}>
              <Button
                title="Get Tickets"
                onPress={() =>
                  navigation.navigate('Booking', {
                    movie,
                  })
                }
              />

              <Button
                title="Watch Trailer"
                outlined
                leftIcon={<WatchIcon width={16} height={16} color="#FFFFFF" />}
                onPress={() =>
                  navigation.navigate('Trailer', {
                    movieId: movie.id,
                    title: movie.title,
                  })
                }
              />
            </View>
          </LinearGradient>
        </ImageBackground>

        <View style={styles.contentContainer}>
          <Text style={styles.sectionTitle}>Genres</Text>

          <View style={styles.genresContainer}>
            {movie.genres.map(item => (
              <GenreChip
                key={item.id}
                name={item.name}
                color={genreColors[item.name] ?? '#61C3F2'}
              />
            ))}
          </View>

          <Text style={styles.overviewTitle}>Overview</Text>

          <Text style={styles.overview}>{movie.overview}</Text>
        </View>
      </ScrollView>
    </>
  );
};

export default MovieDetailsScreen;
