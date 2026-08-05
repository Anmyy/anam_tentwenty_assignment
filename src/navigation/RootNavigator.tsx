import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import BottomTabs from './BottomTabs';
import { RootStackParamList } from './types';
import MovieDetailsScreen from '@/features/movieDetails/screens/MovieDetailsScreen';
import BookingScreen from '@/features/booking/screens/BookingScreen';
import SeatMapScreen from '@/features/booking/screens/SeatMapScreen';
import TrailerScreen from '@/features/trailer/screen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="MainTabs" component={BottomTabs} />
        <Stack.Screen name="MovieDetails" component={MovieDetailsScreen} />
        <Stack.Screen name="Booking" component={BookingScreen} />
        <Stack.Screen name="SeatMap" component={SeatMapScreen} />
        <Stack.Screen name="Trailer" component={TrailerScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
