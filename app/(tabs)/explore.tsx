import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/ui/Text';
import { Container } from '@/components/layout/Container';
import { Card } from '@/components/ui/Card';
import { Spacing } from '@/lib/constants';

// Secondary tab screen used for experimentation and future feature surfaces.
export default function ExploreScreen() {
  return (
    <Container>
      <View style={styles.content}>
        <Text variant="h1">Explore</Text>
        <Card>
          <Text variant="body">Use this tab for discovery surfaces, lists, and search workflows.</Text>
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
