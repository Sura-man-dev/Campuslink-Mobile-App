import { useAppTheme } from '@/contexts/app-theme';

export function useColorScheme() {
	return useAppTheme().colorScheme;
}
