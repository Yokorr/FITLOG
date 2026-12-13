import { StyleSheet } from 'react-native';
import AppText from '../AppText';
import { theme } from '../../theme/theme';

export type ErrorMessageProps = {
  error?: string;
  visible?: boolean;
};

export default function ErrorMessage({
  error,
  visible = false,
}: ErrorMessageProps) {
  if (!visible || !error) {
    return null;
  }

  return (
    <AppText accessibilityLiveRegion="polite" style={styles.error}>
      Erreur : {error}
    </AppText>
  );
}

const styles = StyleSheet.create({
  error: {
    color: theme.colors.danger,
    fontSize: 14,
    fontWeight: '500',
  },
});