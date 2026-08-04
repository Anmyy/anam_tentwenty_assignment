import { COLORS } from '@/theme/colors';
import {StyleSheet} from 'react-native';


const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#2E2739',
    height: 78,

    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,

    alignItems: 'center',
    justifyContent: 'space-around',

    paddingHorizontal: 8,
    paddingTop: 10,
    paddingBottom: 8,
  },

  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  iconWrapper: {
    width: 46,
    height: 46,
    borderRadius: 23,

    justifyContent: 'center',
    alignItems: 'center',
  },

  activeIconWrapper: {
    backgroundColor: COLORS.primary,
  },

  label: {
    marginTop: 4,
    fontFamily: 'Poppins-Regular',
    fontSize: 10,
    textAlign: 'center',
  },
});

export default styles;