import { useColorScheme as useNativeColorScheme } from 'react-native';

import { useAppStore } from '@/stores/useAppStore';

// Resolves app theme preference with a fallback to the platform color scheme.
export function useColorScheme() {
  const systemTheme = useNativeColorScheme();
  const appTheme = useAppStore((state) => state.theme);

  if (appTheme === 'light' || appTheme === 'dark') {
    return appTheme;
  }

  return systemTheme ?? 'light';
}
