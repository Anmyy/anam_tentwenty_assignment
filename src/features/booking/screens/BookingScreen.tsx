import React, { useState } from 'react';
import { View, Text, FlatList, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import dayjs from 'dayjs';

import { RootStackParamList } from '@/navigation/types';
import { dates } from '../data/dates';
import styles from './styles';
import Button from '@/components/Button';
import { showtimes } from '../data/showTimes';
import Header from '@/components/Header';
import MiniSeatLayout from '../components/MiniSeatLayout';
import ShowtimeCard from '../components/ShowTimeCard';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

const BookingScreen = () => {
  const route = useRoute<RouteProp<RootStackParamList, 'Booking'>>();
 const navigation =
  useNavigation<
    NativeStackNavigationProp<RootStackParamList>
  >();
  const { movie } = route.params;

  const [selectedDate, setSelectedDate] = useState(dates[0]);

  const [selectedShowTime, setSelectedShowTime] = useState(showtimes[0].id);
  const selectedShowTimeObj = showtimes.find(s => s.id === selectedShowTime)!;
  return (
    <SafeAreaView style={styles.container}>
      <Header
        title={movie.title}
        subtitle={`In Theaters ${dayjs(movie.release_date).format(
          'MMMM D, YYYY',
        )}`}
      />

      <Text style={styles.heading}>Date</Text>
      <View style={styles.dateListContainer}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={dates}
          keyExtractor={item => item}
          contentContainerStyle={{
            alignItems: 'center',
          }}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => setSelectedDate(item)}
              style={[
                styles.dateChip,
                selectedDate === item && styles.selectedDate,
              ]}
            >
              <Text
                style={[
                  styles.dateText,
                  selectedDate === item && styles.selectedDateText,
                ]}
              >
                {item}
              </Text>
            </Pressable>
          )}
        />
      </View>

      <FlatList
        horizontal
        data={showtimes}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <ShowtimeCard
            item={item}
            selected={selectedShowTime === item.id}
            onPress={() => setSelectedShowTime(item.id)}
          />
        )}
      />

      <Button
        title="Select Seats"
        onPress={() =>
          navigation.navigate('SeatMap', {
            movie,
            date: selectedDate,
            showTime: selectedShowTimeObj,
          })
        }
      />
    </SafeAreaView>
  );
};

export default BookingScreen;
