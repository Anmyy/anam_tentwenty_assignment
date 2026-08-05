// style={{
//         height: 56,
//         borderRadius: 10,
//         justifyContent: 'center',
//         alignItems: 'center',
//         flexDirection: 'row',
//         backgroundColor: outlined
//           ? 'transparent'
//           : '#61C3F2',

//         borderWidth: outlined ? 1 : 0,
//         borderColor: '#FFFFFF',

//         marginTop: 12,
//       }}>

import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  button: {
    height: 56,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    // marginTop: 12,
  },

  title: {
    color: '#FFF',
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
  },

  icon: {
    marginRight: 8,
  },
});
