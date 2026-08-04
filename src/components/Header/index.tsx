import React from 'react';
import {
  View,
  Text,
  Pressable,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';

import BackIcon from '@/assets/icons/back.svg';

import styles from './styles';

type Props = {
  title: string;
  subtitle?: string;
};

const Header = ({
  title,
  subtitle,
}: Props) => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.backButton}
        onPress={() => navigation.goBack()}>
        <BackIcon
          width={18}
          height={18}
        />
      </Pressable>

      <View style={styles.center}>
        <Text
          numberOfLines={1}
          style={styles.title}>
          {title}
        </Text>

        {subtitle && (
          <Text style={styles.subtitle}>
            {subtitle}
          </Text>
        )}
      </View>

      {/* Balance the layout */}
      <View style={styles.placeholder} />
    </View>
  );
};

export default Header;