import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { IconName } from '../models/workout';
import { theme } from '../theme/theme';
import { typography } from '../theme/typography';

export type AppTextInputProps = TextInputProps & {
  icon?: IconName;
};

export default function AppTextInput({
  icon,
  multiline = false,
  style,
  ...props
}: AppTextInputProps) {
  return (
    <View style={[styles.container, multiline && styles.multilineContainer]}>
      {icon ? (
        <Ionicons
          name={icon}
          size={20}
          color={theme.colors.muted}
          accessible={false}
          importantForAccessibility="no"
          style={multiline ? styles.multilineIcon : undefined}
        />
      ) : null}
      <TextInput
        placeholderTextColor={theme.colors.muted}
        multiline={multiline}
        textAlignVertical={multiline ? 'top' : 'center'}
        style={[
          typography.body,
          styles.input,
          multiline && styles.multilineInput,
          style,
        ]}
        {...props}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 50,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    gap: theme.spacing.sm,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radii.small,
  },
  multilineContainer: {
    alignItems: 'flex-start',
    minHeight: 110,
    paddingTop: 12,
  },
  multilineIcon: {
    marginTop: 2,
  },
  input: {
    flex: 1,
    color: theme.colors.text,
  },
  multilineInput: {
    minHeight: 86,
  },
});