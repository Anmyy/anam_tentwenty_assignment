import {useWindowDimensions} from 'react-native';

export const useResponsive = () => {
  const {width, height} = useWindowDimensions();

  const isLandscape = width > height;

  return {
    width,
    height,
    isLandscape,
  };
};