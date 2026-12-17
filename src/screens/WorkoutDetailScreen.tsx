import { Alert, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppButton from '../components/AppButton';
import AppText from '../components/AppText';
import { sportCategories } from '../data/categories';
import type { Workout } from '../models/workout';
import { theme } from '../theme/theme';

export type WorkoutDetailScreenProps = {
  workout: Workout;
  onBack: () => void;
  onEdit: (workout: Workout) => void;
  onDelete: (workoutId: string) => void;
};

export default function WorkoutDetailScreen({
  workout,
  onBack,
  onEdit,
  onDelete,
}: WorkoutDetailScreenProps) {
  const category = sportCategories.find((c) => c.id === workout.categoryId);

  const confirmDelete = () => {
    if (Platform.OS === 'web') {
      if (window.confirm(`Supprimer la séance « ${workout.title} » ?`)) {
        onDelete(workout.id);
      }
      return;
    }

    Alert.alert(
      'Supprimer la séance',
      `Voulez-vous vraiment supprimer « ${workout.title} » ?`,
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: () => onDelete(workout.id),
        },
      ],
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Pressable
          onPress={onBack}
          accessibilityRole="button"
          accessibilityLabel="Retour à la liste des séances"
          style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
        >
          <Ionicons
            name="arrow-back"
            size={22}
            color={theme.colors.text}
            accessible={false}
            importantForAccessibility="no"
            style={styles.fixed}
          />
          <AppText style={styles.backText}>Retour</AppText>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <View style={styles.badgeRow}>
            <View style={styles.categoryPill}>
              <Ionicons
                name={category?.icon ?? 'fitness-outline'}
                size={18}
                color={theme.colors.primary}
                accessible={false}
                importantForAccessibility="no"
                style={styles.fixed}
              />
              <AppText style={styles.categoryText}>
                {category?.label ?? 'Sport'}
              </AppText>
            </View>

            <View
              style={[
                styles.statusBadge,
                workout.completed ? styles.statusDone : styles.statusPlanned,
              ]}
            >
              <AppText
                style={[
                  styles.statusText,
                  workout.completed
                    ? styles.statusDoneText
                    : styles.statusPlannedText,
                ]}
              >
                {workout.completed ? 'Terminée' : 'Planifiée'}
              </AppText>
            </View>
          </View>

          <AppText variant="title">{workout.title}</AppText>

          <View style={styles.metricsRow}>
            <View style={styles.metricBox}>
              <Ionicons
                name="time-outline"
                size={20}
                color={theme.colors.primary}
                accessible={false}
                importantForAccessibility="no"
                style={styles.fixed}
              />
              <View style={styles.metricCopy}>
                <AppText variant="caption">Durée</AppText>
                <AppText variant="subtitle">{workout.durationMinutes} min</AppText>
              </View>
            </View>

            <View style={styles.metricBox}>
              <Ionicons
                name="calendar-outline"
                size={20}
                color={theme.colors.primary}
                accessible={false}
                importantForAccessibility="no"
                style={styles.fixed}
              />
              <View style={styles.metricCopy}>
                <AppText variant="caption">Date</AppText>
                <AppText variant="subtitle">{workout.dateLabel}</AppText>
              </View>
            </View>
          </View>

          <View style={styles.notesSection}>
            <AppText variant="subtitle">Notes d'entraînement</AppText>
            <AppText style={styles.notesText}>
              {workout.notes.trim()
                ? workout.notes
                : 'Aucune note ajoutée pour cette séance.'}
            </AppText>
          </View>
        </View>

        <View style={styles.actions}>
          <AppButton
            label="Modifier la séance"
            onPress={() => onEdit(workout)}
          />
          <AppButton
            label="Supprimer la séance"
            variant="danger"
            onPress={confirmDelete}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  fixed: {
    flexShrink: 0,
  },
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  topBar: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    minHeight: 44,
    gap: theme.spacing.xs,
  },
  backText: {
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.65,
  },
  content: {
    padding: theme.spacing.md,
    gap: theme.spacing.lg,
  },
  card: {
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  badgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
  categoryPill: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
    maxWidth: '100%',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: theme.radii.pill,
    backgroundColor: theme.colors.selected,
  },
  categoryText: {
    flexShrink: 1,
    fontSize: 13,
    fontWeight: '700',
    color: theme.colors.primary,
  },
  statusBadge: {
    flexShrink: 0,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: theme.radii.pill,
  },
  statusDone: {
    backgroundColor: theme.colors.selected,
  },
  statusPlanned: {
    backgroundColor: theme.colors.badgePlanned,
  },
  statusText: {
    fontSize: 13,
    fontWeight: '700',
  },
  statusDoneText: {
    color: theme.colors.primary,
  },
  statusPlannedText: {
    color: theme.colors.badgePlannedText,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    paddingTop: theme.spacing.sm,
  },
  metricBox: {
    flex: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    gap: theme.spacing.sm,
    backgroundColor: theme.colors.background,
    borderRadius: theme.radii.small,
  },
  metricCopy: {
    flex: 1,
    minWidth: 0,
  },
  notesSection: {
    gap: theme.spacing.xs,
    paddingTop: theme.spacing.sm,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  notesText: {
    color: theme.colors.text,
  },
  actions: {
    gap: theme.spacing.sm,
  },
});
