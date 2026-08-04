import {StyleSheet} from 'react-native';

export default StyleSheet.create({
  container: {
    width: 260,
    marginRight: 16,
    padding: 12,
    backgroundColor: '#FFFFFF',
  },
  previewContainer: {
    marginTop: 12,
    height: 180,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#DDDDDD',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9F9F9',
},
selectedPreview: {
    borderColor: '#61C3F2',
    borderWidth: 2,
},

  time: {
    fontSize: 16,
    color: '#202C43',
    fontFamily: 'Poppins-SemiBold',
  },

  hall: {
    marginTop: 4,
    fontSize: 12,
    color: '#8F8F8F',
    fontFamily: 'Poppins-Regular',
  },
  price: {
    marginTop: 12,
    fontSize: 12,
    color: '#8F8F8F',
    fontFamily: 'Poppins-Regular',
  },

  priceBold: {
    color: '#202C43',
    fontFamily: 'Poppins-SemiBold',
  },
});