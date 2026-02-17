import { useState } from 'react';
import {
  StyleProp,
  StyleSheet,
  TextInput,
  TextInputProps,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';

import { Text } from '@/components/ui/Text';
import { Radius, Spacing } from '@/lib/constants';
import { useResolvedTheme } from '@/lib/theme-context';

type InputProps = TextInputProps & {
  label?: string;
  error?: string;
  containerStyle?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
};

export function Input({ label, error, containerStyle, inputStyle, ...rest }: InputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const { colors } = useResolvedTheme();

  return (
    <View style={containerStyle}>
      {label ? (
        <Text variant="caption" style={styles.label}>
          {label}
        </Text>
      ) : null}

      <TextInput
        placeholderTextColor={colors.muted}
        onFocus={(event) => {
          setIsFocused(true);
          rest.onFocus?.(event);
        }}
        onBlur={(event) => {
          setIsFocused(false);
          rest.onBlur?.(event);
        }}
        style={[
          styles.input,
          {
            color: colors.text,
            borderColor: error ? colors.danger : isFocused ? colors.primary : colors.border,
            backgroundColor: colors.surface,
          },
          inputStyle,
        ]}
        {...rest}
      />

      {error ? (
        <Text variant="caption" color={colors.danger} style={styles.error}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    marginBottom: Spacing.xs,
  },
  input: {
    borderWidth: 1,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    fontSize: 16,
  },
  error: {
    marginTop: Spacing.xs,
  },
});
