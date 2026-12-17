import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { useFormikContext } from 'formik';
import AppModalPicker from '../AppModalPicker';
import AppText from '../AppText';
import CategoryPickerItem from '../CategoryPickerItem';
import ErrorMessage from './ErrorMessage';
import { sportCategories } from '../../data/categories';
import { theme } from '../../theme/theme';

export type AppFormPickerProps = {
  name: string;
  label?: string;
  accessibilityLabel: string;
};

export default function AppFormPicker({
  name,
  label,
  accessibilityLabel,
}: AppFormPickerProps) {
  const { width } = useWindowDimensions();
  const numColumns: 2 | 3 = width < 600 ? 2 : 3;

  const { values, errors, touched, setFieldValue, setFieldTouched } =
    useFormikContext<Record<string, unknown>>();

  const selectedId = typeof values[name] === 'string' ? values[name] : '';
  const selectedCategory =
    sportCategories.find((item) => item.id === selectedId) ?? null;
  const rawError = errors[name];
  const error = typeof rawError === 'string' ? rawError : undefined;

  return (
    <View style={styles.container}>
      {label ? <AppText style={styles.label}>{label}</AppText> : null}
      <AppModalPicker
        value={selectedCategory}
        accessibilityLabel={accessibilityLabel}
        numColumns={numColumns}
        renderOption={(optionProps) => <CategoryPickerItem {...optionProps} />}
        onChange={(item) => {
          void setFieldValue(name, item?.id ?? '');
          void setFieldTouched(name, true);
        }}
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
