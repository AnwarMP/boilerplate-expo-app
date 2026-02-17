import { useMemo } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Link } from 'expo-router';

import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { Container } from '@/components/layout/Container';
import { Spacer } from '@/components/layout/Spacer';
import { usePosts } from '@/hooks/useApi';
import { Spacing } from '@/lib/constants';
import { useResolvedTheme } from '@/lib/theme-context';

export default function HomeScreen() {
  const { data, isLoading, isError } = usePosts();
  const { colorScheme, colors } = useResolvedTheme();

  const previewItems = useMemo(() => data?.slice(0, 3) ?? [], [data]);

  return (
    <Container>
      <ScrollView contentContainerStyle={styles.content}>
        <Text variant="h1">Welcome to your Expo boilerplate</Text>
        <Text variant="body" color={colors.muted}>
          Theme: {colorScheme}
        </Text>

        <Spacer size="md" />

        <Card>
          <Text variant="h2">Starter Features</Text>
          <Text variant="body" style={styles.cardText}>
            Expo Router, TanStack Query, Zustand, reusable UI primitives, and strict TypeScript.
          </Text>
          <Link href="/42" asChild>
            <Button title="Go to Detail Screen" variant="primary" size="md" />
          </Link>
        </Card>

        <Spacer size="lg" />

        <Text variant="h2">Latest Posts (JSONPlaceholder)</Text>
        {isLoading && <Text variant="body">Loading data...</Text>}
        {isError && <Text variant="body" color={colors.danger}>Failed to load posts.</Text>}

        {!isLoading && !isError && (
          <View style={styles.list}>
            {previewItems.map((post) => (
              <Card key={post.id} style={styles.postCard}>
                <Text variant="h2">#{post.id}</Text>
                <Text variant="body">{post.title}</Text>
              </Card>
            ))}
          </View>
        )}
      </ScrollView>
    </Container>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: Spacing.xl,
  },
  cardText: {
    marginTop: Spacing.sm,
    marginBottom: Spacing.md,
  },
  list: {
    marginTop: Spacing.sm,
    gap: Spacing.sm,
  },
  postCard: {
    paddingVertical: Spacing.sm,
  },
});
