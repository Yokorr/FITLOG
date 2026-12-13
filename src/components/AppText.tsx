import { Text, type TextProps } from 'react-native';
import { typography, type TypographyVariant } from '../theme/typography';

export type AppTextProps = TextProps & {
  variant?: TypographyVariant;
};

export default function AppText({
  variant = 'body',
  style,
  children,
  ...props
}: AppTextProps) {
  return (
    <Text style={[typography[variant], style]} {...props}>
      {children}
    </Text>
  );
}