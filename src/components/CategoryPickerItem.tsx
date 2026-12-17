import { Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppText from './AppText';
import type { SportCategory } from '../models/workout';
import { theme } from '../theme/theme';

export type CategoryOptionProps = {
  item: SportCategory;
  selected: boolean;
  onPress: () => void;
};

export default function CategoryPickerItem({
  item,
  selected,
  onPress,
}: CategoryOptionProps) {
  return (
    <Pressable
      onPress={() => onPress()}
      accessibilityRole="button"
      accessibilityLabel={item.label}
      accessibilityState={{ selected }}
      style={({ pressed }) => [
        styles.tile,
        selected && styles.selected,
        pressed && styles.pressed,
      ]}
    >
      <Ionicons
        name={item.icon}
        size={28}
        color={theme.colors.primary}
        accessible={false}
        importantForAccessibility="no"
      />
      <AppText style={[styles.label, selected && styles.selectedLabel]}>
        {item.label}
      </AppText>
      {selected ? (
        <AppText variant="caption" style={styles.selectedIndicator}>
          Sélectionné
        </AppText>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    minWidth: 0,
    minHeight: 112,
    margin: theme.spacing.xs,
    padding: theme.spacing.md,
    borderRadius: theme.radii.small,
    borderWidth: 2,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.xs,
  },
  selected: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.selected,
  },
  pressed: {
    opacity: 0.65,
  },
  label: {
    width: '100%',
    textAlign: 'center',
  },
  selectedLabel: {
    fontWeight: '700',
  },
  selectedIndicator: {
    fontWeight: '700',
    color: theme.colors.primary,
    textAlign: 'center',
  },
});
