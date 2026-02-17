import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';

type UserCardProps = {
  name: string;
  email: string;
};

// Example composed component built from base UI primitives.
export function UserCard({ name, email }: UserCardProps) {
  return (
    <Card>
      <Text variant="h2">{name}</Text>
      <Text variant="caption">{email}</Text>
    </Card>
  );
}
