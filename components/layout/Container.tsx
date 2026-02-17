import { PropsWithChildren } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Spacing } from '@/lib/constants';
import { useResolvedTheme } from '@/lib/theme-context';

type ContainerProps = PropsWithChildren;

// Shared screen wrapper with safe-area support and horizontal page gutters.
export function Container({ children }: ContainerProps) {
  const { colors } = useResolvedTheme();

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <View style={styles.content}>{children}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.sm,
  },
});
