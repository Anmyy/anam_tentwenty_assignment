import {
  StyleSheet,
} from 'react-native';

export default StyleSheet.create({
  container: {
  height: 60,
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: '#FFFFFF',

  borderBottomWidth: 1,
  borderBottomColor: '#F2F2F6',
},

  backButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },

  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },

  title: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#202C43',
  },

  subtitle: {
    marginTop: 2,
    fontSize: 12,
    fontFamily: 'Poppins-Regular',
    color: '#61C3F2',
  },

  placeholder: {
    width: 44,
  },
});