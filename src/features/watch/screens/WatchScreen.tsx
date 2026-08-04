import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

import WatchHeader from '../components/WatchHeader/WatchHeader';
import MovieList from '../components/MovieList/MovieList';
import { COLORS } from '@/theme/colors';

// import WatchHeader from '../components/WatchHeader';
// import MovieList from '../components/MovieList';

const WatchScreen = () => {
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: COLORS.background,
      }}>
      <WatchHeader
        onSearchPress={() => {}}
      />

      <MovieList />
    </SafeAreaView>
  );
};

export default WatchScreen;