import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import DashboardScreen from '@/features/dashboard/screens/DashboardScreen';
import WatchScreen from '@/features/watch/screens/WatchScreen';
import SearchScreen from '@/features/search/screens/SearchScreen';
import MediaLibScreen from '@/features/media/screens/MediaLibScreen';
import MoreScreen from '@/features/more/screens/MoreScreen';
import BottomBar from '@/components/navigation/BottomBar';

import { BottomTabParamList } from './types';

const Tab = createBottomTabNavigator<BottomTabParamList>();

export default function BottomTabs() {
  return (
    <Tab.Navigator
      initialRouteName="Watch"
      screenOptions={{
        headerShown: false,
      }}
      tabBar={props => <BottomBar {...props} />}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Watch" component={WatchScreen} />
      {/* <Tab.Screen name="Search" component={SearchScreen} /> */}
      <Tab.Screen name="MediaLibrary" component={MediaLibScreen} />
      <Tab.Screen name="More" component={MoreScreen} />
    </Tab.Navigator>
  );
}
