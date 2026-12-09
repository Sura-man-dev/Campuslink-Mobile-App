import { StyleSheet, Text, View } from 'react-native';

type BrandMarkProps = {
  size?: number;
  color?: string;
  glyphColor?: string;
};

export function BrandMark({ size = 36, color = '#1877F2', glyphColor = '#FFFFFF' }: BrandMarkProps) {
  return (
    <View
      accessibilityRole="image"
      accessibilityLabel="Campuslink"
      style={[
        styles.mark,
        {
          width: size,
          height: size,
          borderRadius: Math.round(size * 0.22),
          backgroundColor: color,
        },
      ]}>
      <Text
        style={[
          styles.glyph,
          {
            color: glyphColor,
            fontSize: Math.round(size * 0.68),
            lineHeight: Math.round(size * 0.74),
          },
        ]}>
        c
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  mark: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  glyph: {
    fontWeight: '800',
    letterSpacing: -1,
    marginTop: -1,
  },
});
