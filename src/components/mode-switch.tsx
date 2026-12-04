import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, View } from 'react-native';

export type AppMode = 'social' | 'lost' | 'market';

const modes = [
  {
    id: 'social',
    label: 'Social',
    icon: { ios: 'person.2.fill', android: 'groups', web: 'groups' },
  },
  {
    id: 'lost',
    label: 'Lost and found',
    icon: { ios: 'magnifyingglass', android: 'search', web: 'search' },
  },
  {
    id: 'market',
    label: 'Marketplace',
    icon: { ios: 'bag.fill', android: 'shopping_bag', web: 'shopping_bag' },
  },
] as const;

type ModeSwitchProps = {
  mode: AppMode;
  onChange: (mode: AppMode) => void;
};

export function ModeSwitch({ mode, onChange }: ModeSwitchProps) {
  return (
    <View style={styles.switch}>
      {modes.map((item) => {
        const active = mode === item.id;
        return (
          <Pressable
            key={item.id}
            accessibilityRole="button"
            accessibilityLabel={item.label}
            accessibilityState={{ selected: active }}
            onPress={() => onChange(item.id)}
            style={[styles.icon, active && styles.iconActive]}>
            <SymbolView name={item.icon} size={16} tintColor={active ? '#FFFFFF' : '#1877F2'} />
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  switch: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 10,
    padding: 3,
    borderRadius: 10,
    backgroundColor: '#E7F3FF',
    gap: 2,
  },
  icon: {
    width: 32,
    height: 30,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconActive: {
    backgroundColor: '#1877F2',
  },
});
