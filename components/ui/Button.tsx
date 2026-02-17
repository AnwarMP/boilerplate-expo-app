import { ActivityIndicator, Pressable, StyleSheet, ViewStyle } from 'react-native';
import { ReactNode } from 'react';

import { Text } from '@/components/ui/Text';
import { Radius, Spacing } from '@/lib/constants';
import { useResolvedTheme } from '@/lib/theme-context';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

type ButtonProps = {
  title: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  style?: ViewStyle;
};

const sizeMap = {
  sm: { paddingVertical: 8, paddingHorizontal: 12 },
  md: { paddingVertical: 12, paddingHorizontal: 16 },
  lg: { paddingVertical: 14, paddingHorizontal: 20 },
} as const;

export function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  style,
}: ButtonProps) {
  const { colors } = useResolvedTheme();

  const variantStyle: ViewStyle =
    variant === 'primary'
      ? { backgroundColor: colors.primary }
      : variant === 'secondary'
      ? { backgroundColor: colors.surfaceAlt }
      : variant === 'outline'
      ? { borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface }
      : { backgroundColor: 'transparent' };

  const textColor =
    variant === 'primary' ? colors.onPrimary : variant === 'ghost' ? colors.primary : colors.text;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.base,
        sizeMap[size],
        variantStyle,
        style,
        (disabled || loading) && styles.disabled,
        pressed && !(disabled || loading) && styles.pressed,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <>
          {leftIcon}
          <Text variant="body" color={textColor} style={styles.title}>
            {title}
          </Text>
          {rightIcon}
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: Spacing.xs,
  },
  title: {
    fontWeight: '600',
  },
  disabled: {
    opacity: 0.55,
  },
  pressed: {
    transform: [{ scale: 0.985 }],
  },
});
