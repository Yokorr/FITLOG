import { useState } from 'react';
import { FlatList, Modal, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AppButton from './AppButton';
import AppText from './AppText';
import { sportCategories } from '../data/categories';
import type { SportCategory } from '../models/workout';
import { theme } from '../theme/theme';

export type AppModalPickerProps = {
  value: SportCategory | null;
  onChange: (category: SportCategory | null) => void;
  accessibilityLabel: string;
  placeholder?: string;
};

export default function AppModalPicker({
  value,
  onChange,
  accessibilityLabel,
  placeholder = 'Choisir un sport',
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
        />
        <AppText style={[styles.triggerText, !value && styles.placeholder]}>
          {displayLabel}
        </AppText>
        <Ionicons
          name="chevron-down"
          size={20}
          color={theme.colors.muted}
          accessible={false}
          importantForAccessibility="no"
        />
      </Pressable>

      <Modal
        visible={visible}
        animationType="slide"
        onRequestClose={handleCancel}
      >
        <SafeAreaView style={styles.modalContainer}>
          <AppText variant="title">Sélectionner un sport</AppText>
          <AppText variant="caption">
            Choisissez une discipline ou annulez pour conserver la sélection actuelle.
          </AppText>

          <FlatList<SportCategory>
            data={sportCategories}
            extraData={value}
            keyExtractor={(item) => item.id}
            style={styles.list}
            contentContainerStyle={styles.listContent}
            renderItem={({ item }) => {
              const isSelected = item.id === value?.id;
              return (
                <Pressable
                  onPress={() => handleSelect(item)}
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
                  />
                  <AppText style={[styles.optionLabel, isSelected && styles.optionLabelSelected]}>
                    {item.label}
                  </AppText>
                  {isSelected ? (
                    <Ionicons
                      name="checkmark-circle"
                      size={22}
                      color={theme.colors.primary}
                      accessible={false}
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
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 56,
    paddingHorizontal: theme.spacing.md,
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