import { useState, type ReactNode } from 'react';
import { FlatList, Modal, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AppButton from './AppButton';
import AppText from './AppText';
import type { CategoryOptionProps } from './CategoryPickerItem';
import { sportCategories } from '../data/categories';
import type { SportCategory } from '../models/workout';
import { theme } from '../theme/theme';

export type { CategoryOptionProps };

export type AppModalPickerProps = {
  value: SportCategory | null;
  onChange: (category: SportCategory | null) => void;
  accessibilityLabel: string;
  placeholder?: string;
  renderOption?: (props: CategoryOptionProps) => ReactNode;
  numColumns?: 1 | 2 | 3;
};

export default function AppModalPicker({
  value,
  onChange,
  accessibilityLabel,
  placeholder = 'Choisir un sport',
  renderOption,
  numColumns = 1,
}: AppModalPickerProps) {
  const [visible, setVisible] = useState(false);

  const displayLabel = value?.label ?? placeholder;

  const handleSelect = (category: SportCategory) => {
    onChange(category);
    setVisible(false);
  };

  const handleCancel = () => {
    setVisible(false);
  };

  const handleClear = () => {
    onChange(null);
    setVisible(false);
  };

  return (
    <View>
      <Pressable
        onPress={() => setVisible(true)}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        accessibilityValue={{ text: displayLabel }}
        accessibilityHint="Ouvre la liste des sports"
        style={({ pressed }) => [styles.trigger, pressed && styles.pressed]}
      >
        <Ionicons
          name={value?.icon ?? 'fitness-outline'}
          size={22}
          color={value ? theme.colors.primary : theme.colors.muted}
          accessible={false}
          importantForAccessibility="no"
          style={styles.fixed}
        />
        <AppText
          numberOfLines={1}
          ellipsizeMode="tail"
          style={[styles.triggerText, !value && styles.placeholder]}
        >
          {displayLabel}
        </AppText>
        <Ionicons
          name="chevron-down"
          size={20}
          color={theme.colors.muted}
          accessible={false}
          importantForAccessibility="no"
          style={styles.fixed}
        />
      </Pressable>

      <Modal
        visible={visible}
        animationType="slide"
        onRequestClose={handleCancel}
      >
        <SafeAreaView style={styles.modalContainer} accessibilityViewIsModal>
          <AppText variant="title">Sélectionner un sport</AppText>
          <AppText variant="caption">
            Choisissez une discipline ou annulez pour conserver la sélection actuelle.
          </AppText>

          <FlatList<SportCategory>
            key={`categories-${numColumns}`}
            data={sportCategories}
            numColumns={numColumns}
            extraData={value?.id}
            keyExtractor={(item) => item.id}
            style={styles.list}
            contentContainerStyle={
              numColumns > 1 ? styles.gridContent : styles.listContent
            }
            renderItem={({ item }) => {
              const optionProps: CategoryOptionProps = {
                item,
                selected: item.id === value?.id,
                onPress: () => handleSelect(item),
              };

              if (renderOption) {
                return <>{renderOption(optionProps)}</>;
              }

              const isSelected = optionProps.selected;
              return (
                <Pressable
                  onPress={optionProps.onPress}
                  accessibilityRole="button"
                  accessibilityLabel={item.label}
                  accessibilityState={{ selected: isSelected }}
                  style={({ pressed }) => [
                    styles.optionRow,
                    isSelected && styles.optionSelected,
                    pressed && styles.pressed,
                  ]}
                >
                  <Ionicons
                    name={item.icon}
                    size={22}
                    color={isSelected ? theme.colors.primary : theme.colors.text}
                    accessible={false}
                    importantForAccessibility="no"
                    style={styles.fixed}
                  />
                  <AppText
                    style={[
                      styles.optionLabel,
                      isSelected && styles.optionLabelSelected,
                    ]}
                  >
                    {item.label}
                  </AppText>
                  {isSelected ? (
                    <Ionicons
                      name="checkmark-circle"
                      size={22}
                      color={theme.colors.primary}
                      accessible={false}
                      importantForAccessibility="no"
                      style={styles.fixed}
                    />
                  ) : null}
                </Pressable>
              );
            }}
          />

          <View style={styles.modalActions}>
            {value ? (
              <AppButton
                label="Effacer la sélection"
                variant="danger"
                onPress={handleClear}
              />
            ) : null}
            <AppButton
              label="Annuler"
              variant="secondary"
              onPress={handleCancel}
            />
          </View>
        </SafeAreaView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  fixed: {
    flexShrink: 0,
  },
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 50,
    paddingHorizontal: theme.spacing.md,
    gap: theme.spacing.sm,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radii.small,
  },
  triggerText: {
    flex: 1,
    minWidth: 0,
    color: theme.colors.text,
  },
  placeholder: {
    color: theme.colors.muted,
  },
  pressed: {
    opacity: 0.65,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.md,
    gap: theme.spacing.md,
  },
  list: {
    flex: 1,
  },
  listContent: {
    gap: theme.spacing.sm,
  },
  gridContent: {
    paddingBottom: theme.spacing.sm,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 56,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    gap: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.small,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  optionSelected: {
    backgroundColor: theme.colors.selected,
    borderColor: theme.colors.primary,
  },
  optionLabel: {
    flex: 1,
    minWidth: 0,
    fontWeight: '500',
  },
  optionLabelSelected: {
    fontWeight: '700',
    color: theme.colors.primary,
  },
  modalActions: {
    gap: theme.spacing.sm,
  },
});
