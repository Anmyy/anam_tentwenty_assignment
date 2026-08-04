import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {useNavigation} from '@react-navigation/native';

import WatchHeader from '../components/WatchHeader/WatchHeader';
import MovieList from '../components/MovieList/MovieList';
import { COLORS } from '@/theme/colors';
import { Movie } from '@/types/movie';
import { getUpcomingMovies } from '@/services/api/movies';
import { Config } from 'react-native-config';

const WatchScreen = () => {
  const navigation = useNavigation();
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMovies();
  }, []);

  const loadMovies = async () => {
    console.log(Config.TMDB_BASE_URL);
console.log(Config.TMDB_API_KEY);
    try {
      const data = await getUpcomingMovies();
      setMovies(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: COLORS.background,
      }}
    >
      <WatchHeader onSearchPress={() => {}} />

      <MovieList
        movies={movies}
        loading={loading}
        onMoviePress={(movie) =>
        navigation.navigate('MovieDetails', {
            movieId: movie.id,
        })
    }
      />
    </SafeAreaView>
  );
};

export default WatchScreen;
