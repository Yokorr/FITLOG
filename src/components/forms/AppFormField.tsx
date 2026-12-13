import { StyleSheet, View } from 'react-native';
import { useFormikContext } from 'formik';
import AppText from '../AppText';
import AppTextInput, { type AppTextInputProps } from '../AppTextInput';
import ErrorMessage from './ErrorMessage';
import { theme } from '../../theme/theme';

export type AppFormFieldProps = Omit<
  AppTextInputProps,
  'value' | 'defaultValue' | 'onChangeText' | 'onBlur'
> & {
  name: string;
  label?: string;
};

export default function AppFormField({
  name,
  label,
  ...props
}: AppFormFieldProps) {
  const { values, handleChange, handleBlur, errors, touched } =
    useFormikContext<Record<string, unknown>>();

  const rawValue = values[name];
  const value = typeof rawValue === 'string' ? rawValue : '';
  const rawError = errors[name];
  const error = typeof rawError === 'string' ? rawError : undefined;

  return (
    <View style={styles.container}>
      {label ? <AppText style={styles.label}>{label}</AppText> : null}
      <AppTextInput
        {...props}
        value={value}
        onChangeText={handleChange(name)}
        onBlur={handleBlur(name)}
      />
      <ErrorMessage visible={Boolean(touched[name])} error={error} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: theme.spacing.xs,
  },
  label: {
    fontWeight: '600',
    fontSize: 15,
  },
});