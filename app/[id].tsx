import { StyleSheet, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

import { Container } from '@/components/layout/Container';
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { Spacing } from '@/lib/constants';

// Dynamic route example that reads the [id] param from expo-router.
export default function DetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <Container>
      <View style={styles.content}>
        <Text variant="h1">Detail Screen</Text>
        <Card>
          <Text variant="body">Route param id: {id}</Text>
        </Card>
      </View>
    </Container>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: Spacing.md,
  },
});
