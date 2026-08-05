import React, { useState } from 'react';
import { View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { RouteProp, useRoute } from '@react-navigation/native';

import Header from '@/components/Header';
import { RootStackParamList } from '@/navigation/types';

import SeatGrid from '../components/SeatGrid';
import ZoomControls from '../components/ZoomControls';
// import ScreenArc from '../components/ScreenArc';
import SeatLegend from '../components/SeatLegend';
import PriceFooter from '../components/PriceFooter';
import { SeatModel } from '../types';
import SelectedSeats from '../components/SelectedSeats';

const SeatMapScreen = () => {
  const route = useRoute<RouteProp<RootStackParamList, 'SeatMap'>>();

  const { movie, date, showTime } = route.params;

  const MIN_SIZE = 10;
  const MAX_SIZE = 26;

  const [seatSize, setSeatSize] = useState(MIN_SIZE);
  const [selectedSeats, setSelectedSeats] = useState<SeatModel[]>([]);

  const toggleSeat = (seat: SeatModel) => {
    setSelectedSeats(prev => {
      const exists = prev.find(s => s.id === seat.id);

      if (exists) {
        return prev.filter(s => s.id !== seat.id);
      }

      return [...prev, seat];
    });
  };
  const zoomIn = () => {
    setSeatSize(prev => Math.min(prev + 2, MAX_SIZE));
  };

  const zoomOut = () => {
    setSeatSize(prev => Math.max(prev - 2, MIN_SIZE));
  };

  // const selectedSeat =
  //   selectedSeats.length > 0 ? selectedSeats[selectedSeats.length - 1] : null;

  // const seatInfo = selectedSeat
  //   ? (() => {
  //       const [row, section, seat] = selectedSeat.split('-');

  //       return {
  //         row,
  //         column: seat,
  //       };
  //     })()
  //   : null;

  const totalPrice = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: '#fff',
      }}
    >
      <Header
        title={movie.title}
        subtitle={`${date} | ${showTime.time} ${showTime.hall}`}
      />

      {/* <ScreenArc /> */}

      <View
        style={{
          flex: 1,
        }}
      >
        <ScrollView
          horizontal
          scrollEnabled={seatSize > MIN_SIZE}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            alignItems: 'center',
            paddingHorizontal: 20,
          }}
        >
          <SeatGrid
            seatSize={seatSize}
            selectedSeats={selectedSeats}
            onToggleSeat={toggleSeat}
          />
        </ScrollView>
      </View>
      <View
        style={{
          position: 'absolute',
          bottom: 100,
          right: 10,
          alignSelf: 'center',
        }}
      >
        <ZoomControls onIncrease={zoomIn} onDecrease={zoomOut} />
      </View>

      <SeatLegend />

      <SelectedSeats seats={selectedSeats} onRemove={toggleSeat} />
      <PriceFooter totalPrice={totalPrice}/>
    </SafeAreaView>
  );
};

export default SeatMapScreen;
