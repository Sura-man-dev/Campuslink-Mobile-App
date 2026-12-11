import { SymbolView } from 'expo-symbols';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/theme';
import { ETHIOPIAN_UNIVERSITIES } from '@/data/universities';
import { useTheme } from '@/hooks/use-theme';

type UniversityFilterProps = {
  selectedUniversityId: string;
  onSelectUniversity: (universityId: string) => void;
  itemCounts?: Record<string, number>;
};

export function UniversityFilter({
  selectedUniversityId,
  onSelectUniversity,
  itemCounts,
}: UniversityFilterProps) {
  const colors = useTheme();

  return (
    <View style={styles.container}>
      <View style={styles.heading}>
        <SymbolView
          name={{ ios: 'graduationcap.fill', android: 'school', web: 'school' }}
          size={15}
          tintColor={colors.textSecondary}
        />
        <Text style={[styles.headingText, { color: colors.textSecondary }]}>UNIVERSITIES</Text>
        <Text style={[styles.total, { color: colors.textMuted }]}>{ETHIOPIAN_UNIVERSITIES.length}</Text>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chips}
        accessibilityLabel="Filter by university">
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="All universities"
          accessibilityState={{ selected: selectedUniversityId === 'all' }}
          onPress={() => onSelectUniversity('all')}
          style={[
            styles.chip,
            selectedUniversityId === 'all'
              ? styles.chipSelected
              : { backgroundColor: colors.surface, borderColor: colors.border },
          ]}>
          <Text style={[styles.chipText, selectedUniversityId !== 'all' && { color: colors.textSecondary }]}>All universities</Text>
        </Pressable>
        {ETHIOPIAN_UNIVERSITIES.map((university) => {
          const selected = selectedUniversityId === university.id;
          const count = itemCounts?.[university.id];
          return (
            <Pressable
              key={university.id}
              accessibilityRole="button"
              accessibilityLabel={`${university.name}${count === undefined ? '' : `, ${count} posts`}`}
              accessibilityState={{ selected }}
              onPress={() => onSelectUniversity(university.id)}
              style={[
                styles.chip,
                selected
                  ? styles.chipSelected
                  : { backgroundColor: colors.surface, borderColor: colors.border },
              ]}>
              <Text style={[styles.shortName, !selected && { color: colors.text }]}>{university.shortName}</Text>
              <Text numberOfLines={1} style={[styles.fullName, !selected && { color: colors.textSecondary }]}>
                {university.name}
              </Text>
              {count ? (
                <Text style={[styles.count, !selected && { color: colors.textSecondary }]}>{count}</Text>
              ) : null}
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 8, paddingHorizontal: 12, paddingVertical: 12 },
  heading: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  headingText: { fontSize: 10, fontWeight: '800', letterSpacing: 0.8 },
  total: { fontSize: 10, fontWeight: '700' },
  chips: { gap: 7, paddingRight: 12 },
  chip: {
    minHeight: 34,
    maxWidth: 260,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 11,
    borderWidth: 1,
    borderRadius: 9,
  },
  chipSelected: { backgroundColor: Colors.light.accent, borderColor: Colors.light.accent },
  chipText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
  shortName: { color: '#FFFFFF', fontSize: 12, fontWeight: '800' },
  fullName: { color: '#DBEAFE', fontSize: 11, maxWidth: 150 },
  count: { color: '#FFFFFF', fontSize: 10, fontWeight: '700' },
});
