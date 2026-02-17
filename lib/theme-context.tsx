import { createContext, PropsWithChildren, useContext, useMemo } from 'react';

import { Colors } from '@/lib/constants';
import { useColorScheme } from '@/hooks/useColorScheme';

export type AppTheme = 'light' | 'dark';

type ThemeContextValue = {
  colorScheme: AppTheme;
  colors: (typeof Colors)[AppTheme];
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

// Provides theme colors for all screens/components.
export function ThemeProvider({ children }: PropsWithChildren) {
  const colorScheme = useColorScheme();

  const value = useMemo(
    () => ({
      colorScheme,
      colors: Colors[colorScheme],
    }),
    [colorScheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useResolvedTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('useResolvedTheme must be used within ThemeProvider');
  }

  return context;
}
