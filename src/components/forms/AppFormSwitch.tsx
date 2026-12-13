import { StyleSheet, Switch, View } from 'react-native';
import { useFormikContext } from 'formik';
import AppText from '../AppText';
import ErrorMessage from './ErrorMessage';
import { theme } from '../../theme/theme';

export type AppFormSwitchProps = {
  name: string;
  label: string;
  accessibilityLabel: string;
};

export default function AppFormSwitch({
  name,
  label,
  accessibilityLabel,
}: AppFormSwitchProps) {
  const { values, errors, touched, setFieldValue, setFieldTouched } =
    useFormikContext<Record<string, unknown>>();

  const checked = Boolean(values[name]);
  const rawError = errors[name];
  const error = typeof rawError === 'string' ? rawError : undefined;

  return (
    <View style={styles.wrapper}>
      <View style={styles.row}>
        <View style={styles.copy}>
          <AppText style={styles.label}>{label}</AppText>
          <AppText variant="caption">
            {checked ? 'Séance effectuée' : 'Séance planifiée à venir'}
          </AppText>
        </View>
        <Switch
          accessibilityLabel={accessibilityLabel}
          value={checked}
          onValueChange={(nextValue) => {
            void setFieldValue(name, nextValue);
            void setFieldTouched(name, true);
          }}
          trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
          thumbColor={theme.colors.surface}
          ios_backgroundColor={theme.colors.border}
        />
      </View>
      <ErrorMessage visible={Boolean(touched[name])} error={error} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: theme.spacing.xs,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    gap: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.small,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  copy: {
    flex: 1,
    gap: 2,
  },
  label: {
    fontWeight: '600',
    fontSize: 15,
  },
});