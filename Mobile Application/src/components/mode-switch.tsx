import { useState } from 'react';
import { SymbolView } from 'expo-symbols';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useThemedStyles } from '@/hooks/use-themed-styles';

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
  const colors = useTheme();
  const styles = useThemedStyles(baseStyles);
  const [open, setOpen] = useState(false);
  const currentMode = modes.find((item) => item.id === mode) ?? modes[0];

  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Switch platform. Current platform: ${currentMode.label}`}
        accessibilityHint="Opens the platform selector"
        accessibilityState={{ expanded: open }}
        onPress={() => setOpen(true)}
        style={styles.trigger}>
        <SymbolView
          name={{ ios: 'arrow.2.squarepath', android: 'swap_horiz', web: 'swap_horiz' }}
          size={19}
          tintColor={colors.accent}
        />
      </Pressable>

      <Modal transparent animationType="fade" visible={open} onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.overlay} onPress={() => setOpen(false)}>
          <Pressable style={styles.menu} onPress={(event) => event.stopPropagation()}>
            <Text style={styles.menuTitle}>Switch platform</Text>
            <Text style={styles.menuSubtitle}>Choose where you want to go</Text>
            <View style={styles.options}>
              {modes.map((item) => {
                const active = mode === item.id;
                return (
                  <Pressable
                    key={item.id}
                    accessibilityRole="button"
                    accessibilityLabel={item.label}
                    accessibilityState={{ selected: active }}
                    onPress={() => {
                      onChange(item.id);
                      setOpen(false);
                    }}
                    style={[styles.option, active && styles.optionActive]}>
                    <View style={[styles.optionIcon, active && styles.optionIconActive]}>
                      <SymbolView name={item.icon} size={17} tintColor={active ? '#FFFFFF' : colors.accent} />
                    </View>
                    <Text style={[styles.optionLabel, active && styles.optionLabelActive]}>{item.label}</Text>
                    {active ? (
                      <SymbolView
                        name={{ ios: 'checkmark.circle.fill', android: 'check_circle', web: 'check_circle' }}
                        size={18}
                        tintColor={colors.accent}
                      />
                    ) : null}
                  </Pressable>
                );
              })}
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

const baseStyles = StyleSheet.create({
  trigger: {
    width: 36,
    height: 36,
    marginLeft: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    backgroundColor: Colors.light.accentSoft,
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.42)',
  },
  menu: {
    width: '100%',
    maxWidth: 360,
    alignSelf: 'center',
    padding: 18,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000000',
    shadowOpacity: 0.16,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 12 },
    elevation: 8,
  },
  menuTitle: {
    color: '#111827',
    fontSize: 18,
    fontWeight: '800',
  },
  menuSubtitle: {
    color: '#6B7280',
    fontSize: 13,
    marginTop: 4,
  },
  options: {
    gap: 6,
    marginTop: 16,
  },
  option: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  optionActive: {
    backgroundColor: Colors.light.accentSoft,
  },
  optionIcon: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
  },
  optionIconActive: {
    backgroundColor: Colors.light.accent,
  },
  optionLabel: {
    flex: 1,
    color: '#374151',
    fontSize: 14,
    fontWeight: '600',
  },
  optionLabelActive: {
    color: Colors.light.accent,
    fontWeight: '700',
  },
});
