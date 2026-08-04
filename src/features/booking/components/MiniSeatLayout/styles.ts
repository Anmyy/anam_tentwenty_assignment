import {StyleSheet} from 'react-native';

export default StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  row: {
    flexDirection: 'row',
    marginBottom: 4,
    alignItems: 'center',
  },

  block: {
    flexDirection: 'row',
  },

  aisle: {
    width: 20,
  },

  screenArc: {
    width: 90,
    height: 6,
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
    backgroundColor: '#61C3F2',
    marginTop: 12,
  },

  screenText: {
    marginTop: 4,
    fontSize: 8,
    color: '#8F8F8F',
    fontFamily: 'Poppins-Regular',
  },
});