import {StyleSheet} from 'react-native';

export default StyleSheet.create({
  container: {
    position: 'absolute',
    right: 16,
    bottom: 180,
    flexDirection: 'row',
  },

  button: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
    elevation: 3,
  },

  symbol: {
    fontSize: 18,
    fontFamily: 'Poppins-SemiBold',
    color: '#202C43',
  },
});