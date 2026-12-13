import { StyleSheet } from 'react-native';
import { theme } from './theme';

export type TypographyVariant = 'title' | 'subtitle' | 'body' | 'caption';

export const typography = StyleSheet.create({
  title: {
    fontSize: 24,
    lineHeight: 30,
    fontWeight: '700',
    color: theme.colors.text,
  },
  subtitle: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '600',
    color: theme.colors.text,
  },
  body: {
    fontSize: 16,
    lineHeight: 22,
    color: theme.colors.text,
  },
  caption: {
    fontSize: 13,
    lineHeight: 18,
    color: theme.colors.muted,
  },
});