/**
 * Unified Design System Tokens for CampusLink
 * Shared directly between React Web (CSS / Tailwind) and React Native (StyleSheet).
 */

export const CampusDesignTokens = {
  brand: {
    name: 'CampusLink',
    tagline: 'One Campus. Three Dedicated Platforms.',
  },
  colors: {
    canvas: '#000000',
    surface: '#09090B',
    surfaceSubtle: '#18181B',
    border: '#27272A',
    borderStrong: '#3F3F46',
    inkPrimary: '#FAFAFA',
    inkSecondary: '#A1A1AA',
    inkMuted: '#71717A',
    accentPrimary: '#2563EB',
    accentPrimaryHover: '#1D4ED8',
    accentSoft: '#172554',
    accentWarm: '#60A5FA',
    accentWarmSoft: '#1E3A8A',
    danger: '#EF4444',
    success: '#2563EB',
  },
  typography: {
    displayFamily: 'Outfit',
    bodyFamily: 'Plus Jakarta Sans',
    monoFamily: 'JetBrains Mono',
    scale: {
      hero: 44,
      h1: 28,
      h2: 20,
      h3: 16,
      body: 15,
      caption: 13,
      micro: 11,
    },
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  radii: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    pill: 9999,
  },
  touchTargets: {
    webMin: 40,
    mobileMin: 44,
    ctaHeight: 48,
  },
} as const;

export const REACT_NATIVE_THEME_SNIPPET = `// React Native Unified Theme (theme/tokens.ts)
import { StyleSheet } from 'react-native';

export const theme = {
  colors: {
    canvas: '${CampusDesignTokens.colors.canvas}',
    surface: '${CampusDesignTokens.colors.surface}',
    surfaceSubtle: '${CampusDesignTokens.colors.surfaceSubtle}',
    border: '${CampusDesignTokens.colors.border}',
    inkPrimary: '${CampusDesignTokens.colors.inkPrimary}',
    inkSecondary: '${CampusDesignTokens.colors.inkSecondary}',
    accentPrimary: '${CampusDesignTokens.colors.accentPrimary}',
    accentWarm: '${CampusDesignTokens.colors.accentWarm}',
  },
  spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
  radii: { sm: 8, md: 12, lg: 16, xl: 20 },
  typography: {
    display: 'Outfit-SemiBold',
    body: 'PlusJakartaSans-Regular',
    mono: 'JetBrainsMono-Medium',
  },
};

export const sharedStyles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.md,
  },
  primaryButton: {
    height: 48,
    borderRadius: theme.radii.md,
    backgroundColor: theme.colors.accentPrimary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.lg,
  },
});`;
