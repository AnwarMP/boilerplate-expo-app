import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/ui/Button';
import { Text } from '@/components/ui/Text';
import { Container } from '@/components/layout/Container';
import { Card } from '@/components/ui/Card';
import { useAppStore } from '@/stores/useAppStore';
import { Spacing } from '@/lib/constants';

// Profile tab demonstrates client-state usage through the Zustand store.
export default function ProfileScreen() {
  const { theme, isOnboarded, toggleTheme, completeOnboarding } = useAppStore();

  return (
    <Container>
      <View style={styles.content}>
        <Text variant="h1">Profile</Text>
        <Card>
          <Text variant="body">Current theme: {theme}</Text>
          <Text variant="body">Onboarded: {isOnboarded ? 'Yes' : 'No'}</Text>
          <View style={styles.actions}>
            <Button title="Toggle Theme" variant="secondary" onPress={toggleTheme} />
            {!isOnboarded && (
              <Button title="Complete Onboarding" variant="outline" onPress={completeOnboarding} />
            )}
          </View>
        </Card>
      </View>
    </Container>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: Spacing.md,
  },
  actions: {
    marginTop: Spacing.md,
    gap: Spacing.sm,
  },
});
