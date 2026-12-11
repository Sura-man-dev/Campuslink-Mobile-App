import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

import type { AppColorScheme } from '@/constants/theme';

const THEME_STORAGE_KEY = 'campuslink-mobile-theme';

type AppThemeContextValue = {
  colorScheme: AppColorScheme;
  setColorScheme: (scheme: AppColorScheme) => void;
};

const AppThemeContext = createContext<AppThemeContextValue>({
  colorScheme: 'dark',
  setColorScheme: () => undefined,
});

export function AppThemeProvider({ children }: { children: ReactNode }) {
  const [colorScheme, setColorSchemeState] = useState<AppColorScheme>('dark');

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(THEME_STORAGE_KEY)
      .then((savedScheme) => {
        if (active && (savedScheme === 'light' || savedScheme === 'dark')) {
          setColorSchemeState(savedScheme);
        }
      })
      .catch(() => undefined);

    return () => {
      active = false;
    };
  }, []);

  const setColorScheme = (scheme: AppColorScheme) => {
    setColorSchemeState(scheme);
    void AsyncStorage.setItem(THEME_STORAGE_KEY, scheme).catch(() => undefined);
  };

  return (
    <AppThemeContext.Provider value={{ colorScheme, setColorScheme }}>
      {children}
    </AppThemeContext.Provider>
  );
}

export function useAppTheme() {
  return useContext(AppThemeContext);
}