import { useSyncExternalStore } from 'react';
import { useAppTheme } from '@/contexts/app-theme';

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

/**
 * To support static rendering, this value needs to be re-calculated on the client side for web
 */
export function useColorScheme() {
  const hasHydrated = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  const { colorScheme } = useAppTheme();

  if (hasHydrated) {
    return colorScheme;
  }

  return 'dark';
}
