import {StyleSheet} from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },

  heading: {
    marginTop: 40,
    marginBottom: 15,
    fontSize: 18,
    fontFamily: 'Poppins-SemiBold',
  },

dateListContainer: {
  height: 42,
  marginBottom: 20,
},
  dateChip: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    marginRight: 10,
  },

  selectedDate: {
    backgroundColor: '#61C3F2',
  },

  dateText: {
    fontFamily: 'Poppins-Medium',
  },

  selectedDateText: {
    color: '#fff',
  },

  card: {
    width: 250,
    marginTop: 25,
    marginRight: 16,
  },

  time: {
    fontFamily: 'Poppins-SemiBold',
  },

  hall: {
    color: '#8F8F8F',
    marginBottom: 10,
  },

 seatPreview: {
  height: 150,
  borderWidth: 1,
  borderColor: '#61C3F2',
  borderRadius: 12,
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: '#F7F7F7',
},

  price: {
    marginTop: 10,
    fontFamily: 'Poppins-Regular',
  },
});