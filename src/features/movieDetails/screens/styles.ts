import {Dimensions, StyleSheet} from 'react-native';

const {width} = Dimensions.get('window');

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  heroImage: {
    height: 520,
    justifyContent: 'flex-end',
  },

  gradient: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 32,
  },

  title: {
    fontSize: 28,
    color: '#FFFFFF',
    fontFamily: 'Poppins-SemiBold',
    textAlign: 'center',
  },

  releaseDate: {
    marginTop: 8,
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    textAlign: 'center',
  },

  buttonContainer: {
    width: width * 0.70,
    marginTop: 24,
    gap:12,
  },

  contentContainer: {
    backgroundColor: '#FFFFFF',
    // borderTopLeftRadius: 32,
    // borderTopRightRadius: 32,
    // marginTop: -18,
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 40,
  },

  sectionTitle: {
    fontSize: 18,
    color: '#202C43',
    fontFamily: 'Poppins-SemiBold',
    marginBottom: 16,
  },

  genresContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  overviewTitle: {
    marginTop: 28,
    fontSize: 18,
    color: '#202C43',
    fontFamily: 'Poppins-SemiBold',
  },

  overview: {
    marginTop: 12,
    fontSize: 14,
    lineHeight: 24,
    color: '#8F8F8F',
    fontFamily: 'Poppins-Regular',
  },
});