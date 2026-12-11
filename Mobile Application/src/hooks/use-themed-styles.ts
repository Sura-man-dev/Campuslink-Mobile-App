import { useMemo } from 'react';

import { Colors } from '@/constants/theme';
import { useAppTheme } from '@/contexts/app-theme';

type AppPalette = (typeof Colors)[keyof typeof Colors];

const TEXT_COLOR_MAP: Record<string, keyof AppPalette> = {
  '#050505': 'text',
  '#09090b': 'text',
  '#000000': 'text',
  '#142d4e': 'text',
  '#111827': 'text',
  '#536276': 'textSecondary',
  '#60646c': 'textSecondary',
  '#65676b': 'textSecondary',
  '#66758a': 'textSecondary',
  '#6b7280': 'textSecondary',
  '#71717a': 'textSecondary',
  '#8996a6': 'textMuted',
  '#8995a4': 'textMuted',
  '#8a8d91': 'textMuted',
  '#aab5c1': 'textMuted',
};

const SURFACE_COLOR_MAP: Record<string, keyof AppPalette> = {
  '#ffffff': 'surface',
  '#f0f2f5': 'backgroundElement',
  '#f0f0f3': 'backgroundElement',
  '#f3f4f6': 'backgroundElement',
  '#f5f7fa': 'background',
  '#f6f8fa': 'background',
  '#e4e6eb': 'backgroundSelected',
  '#e7eef8': 'accentSoft',
  '#e7f3ff': 'accentSoft',
  '#eff6ff': 'accentSoft',
};

const BORDER_COLORS = new Set([
  '#ced0d4',
  '#d5d9d9',
  '#e3e9ef',
  '#e4e6eb',
  '#e9edf2',
]);

function themeStyle(style: object, palette: AppPalette) {
  const entries = Object.entries(style).map(([property, value]) => {
    if (typeof value !== 'string') return [property, value];

    const normalized = value.toLowerCase();
    if (property === 'color' && TEXT_COLOR_MAP[normalized]) {
      return [property, palette[TEXT_COLOR_MAP[normalized]]];
    }
    if (property === 'backgroundColor' && SURFACE_COLOR_MAP[normalized]) {
      return [property, palette[SURFACE_COLOR_MAP[normalized]]];
    }
    if (property.toLowerCase().includes('border') && property.endsWith('Color') && BORDER_COLORS.has(normalized)) {
      return [property, palette.border];
    }
    return [property, value];
  });

  return Object.fromEntries(entries);
}

export function useThemedStyles<T extends Record<string, object>>(baseStyles: T): T {
  const { colorScheme } = useAppTheme();
  const palette = Colors[colorScheme];

  return useMemo(() => {
    return Object.fromEntries(
      Object.entries(baseStyles).map(([name, style]) => [name, themeStyle(style, palette)])
    ) as T;
  }, [baseStyles, palette]);
}