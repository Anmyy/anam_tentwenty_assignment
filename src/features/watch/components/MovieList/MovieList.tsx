import React from 'react';
import {FlatList} from 'react-native';

import MovieCard from '../MovieCard/MovieCard';
import {mockMovies} from '../../mockMovies';

const MovieList = () => {
  return (
    <FlatList
      data={mockMovies}
      keyExtractor={item => item.id.toString()}
      showsVerticalScrollIndicator={false}
      renderItem={({item}) => (
        <MovieCard
          title={item.title}
          poster={item.poster}
          onPress={() => {}}
        />
      )}
    />
  );
};

export default MovieList;