import React from 'react';
import {ActivityIndicator, FlatList, View} from 'react-native';

import {API} from '@/config/api';
import MovieCard from '../MovieCard/MovieCard';
import { Movie } from '@/types/movie';

type Props = {
  movies: Movie[];
  loading: boolean;
  onMoviePress: (movie: Movie) => void;
};

const MovieList = ({movies, loading,  onMoviePress}: Props) => {
   console.log("🚀 ~ MovieList ~ loading:", loading)
   if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }
  return (
    <FlatList
      data={movies}
      keyExtractor={item => item.id.toString()}
      showsVerticalScrollIndicator={false}
      renderItem={({item}) => (
        <MovieCard
          title={item.title}
         poster={`${API.IMAGE_BASE_URL}${item.poster_path}`}
          onPress={() => onMoviePress(item)}
        />
      )}
    />
  );
};

export default MovieList;