import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import BottomTabs from './BottomTabs';
import {RootStackParamList} from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}>
        <Stack.Screen
          name="MainTabs"
          component={BottomTabs}
        />

        {/* We'll add these later */}
        {/* MovieDetail */}
        {/* Trailer */}
        {/* SeatSelection */}
      </Stack.Navigator>
    </NavigationContainer>
  );
}