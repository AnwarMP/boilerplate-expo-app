import { View } from 'react-native';

import { Spacing } from '@/lib/constants';

type SpacerSize = keyof typeof Spacing;

type SpacerProps = {
  size?: SpacerSize;
};

// Vertical rhythm helper used between stacked blocks.
export function Spacer({ size = 'md' }: SpacerProps) {
  return <View style={{ height: Spacing[size] }} />;
}
