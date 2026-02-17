import { Text as RNText, StyleProp, StyleSheet, TextProps as RNTextProps, TextStyle } from 'react-native';
import { ReactNode } from 'react';

import { FontSizes } from '@/lib/constants';
import { useResolvedTheme } from '@/lib/theme-context';

type TextVariant = 'h1' | 'h2' | 'body' | 'caption';

type TextProps = RNTextProps & {
  variant?: TextVariant;
  color?: string;
  children: ReactNode;
  style?: StyleProp<TextStyle>;
};

const variantStyles: Record<TextVariant, TextStyle> = {
  h1: { fontSize: FontSizes.h1, fontWeight: '700', lineHeight: 40 },
  h2: { fontSize: FontSizes.h2, fontWeight: '600', lineHeight: 30 },
  body: { fontSize: FontSizes.body, fontWeight: '400', lineHeight: 24 },
  caption: { fontSize: FontSizes.caption, fontWeight: '400', lineHeight: 20 },
};

export function Text({ variant = 'body', color, style, children, ...rest }: TextProps) {
  const { colors } = useResolvedTheme();

  return (
    <RNText style={[styles.base, variantStyles[variant], { color: color ?? colors.text }, style]} {...rest}>
      {children}
    </RNText>
  );
}

const styles = StyleSheet.create({
  base: {
    includeFontPadding: false,
  },
});
