import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppButton from './AppButton';
import AppText from './AppText';
import { theme } from '../theme/theme';

export type EmptyStateProps = {
  title: string;
  description: string;
  actionLabel: string;
  onAction: () => void;
};

export default function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <Ionicons
        name="barbell-outline"
        size={48}
        color={theme.colors.primary}
        accessible={false}
      />
      <AppText variant="subtitle" style={styles.centered}>
        {title}
      </AppText>
      <AppText variant="caption" style={styles.centered}>
        {description}
      </AppText>
      <AppButton label={actionLabel} onPress={onAction} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.xl,
    gap: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  centered: {
    textAlign: 'center',
  },
});