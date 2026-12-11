import { StyleSheet, Text, View } from 'react-native';

import { BrandMark } from '@/components/brand-mark';
import { useTheme } from '@/hooks/use-theme';

type BrandLockupProps = {
  size?: number;
};

export function BrandLockup({ size = 28 }: BrandLockupProps) {
  const colors = useTheme();

  return (
    <View accessibilityRole="image" accessibilityLabel="CampusLink" style={styles.lockup}>
      <BrandMark size={size} />
      <Text style={[styles.name, { color: colors.text }]}>
        Campus<Text style={{ color: colors.accent }}>Link</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  lockup: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  name: { fontSize: 16, fontWeight: '800', letterSpacing: -0.4 },
});
