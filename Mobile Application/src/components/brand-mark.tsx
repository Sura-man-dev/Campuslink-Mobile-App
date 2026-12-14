import { Image, StyleSheet, View } from 'react-native';

type BrandMarkProps = {
  size?: number;
};

export function BrandMark({ size = 36 }: BrandMarkProps) {
  return (
    <View
      accessibilityRole="image"
      accessibilityLabel="CampusLink logo"
      style={[styles.mark, { width: size, height: size, borderRadius: Math.round(size * 0.22) }]}>
      <Image
        source={require('@/assets/images/Futuristic C Education Emblem.png')}
        style={{ width: size, height: size }}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  mark: {
    overflow: 'hidden',
  },
});
