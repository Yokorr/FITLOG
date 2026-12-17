import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import AppButton from '../components/AppButton';
import AppText from '../components/AppText';
import AppTextInput from '../components/AppTextInput';
import EmptyState from '../components/EmptyState';
import WorkoutCard from '../components/WorkoutCard';
import type { Workout } from '../models/workout';
import { theme } from '../theme/theme';

export type CollectionScreenProps = {
  workouts: Workout[];
  onSelectWorkout: (workout: Workout) => void;
  onCreatePress: () => void;
};

type FilterStatus = 'all' | 'completed' | 'planned';

export default function CollectionScreen({
  workouts,
  onSelectWorkout,
  onCreatePress,
}: CollectionScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('all');

  const totalMinutes = workouts.reduce(
    (sum, item) => sum + item.durationMinutes,
    0,
  );

  const filteredWorkouts = workouts.filter((item) => {
    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'completed' && item.completed) ||
      (statusFilter === 'planned' && !item.completed);

    const normalizedQuery = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !normalizedQuery ||
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.notes.toLowerCase().includes(normalizedQuery);

    return matchesStatus && matchesQuery;
  });

  const filters: { id: FilterStatus; label: string }[] = [
    { id: 'all', label: 'Toutes' },
    { id: 'completed', label: 'Terminées' },
    { id: 'planned', label: 'Planifiées' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerCopy}>
          <AppText variant="title">FitLog</AppText>
          <AppText variant="caption">
            {workouts.length} séance{workouts.length > 1 ? 's' : ''} • {totalMinutes} min au total
          </AppText>
        </View>
      </View>

      {workouts.length > 0 ? (
        <View style={styles.controls}>
          <AppTextInput
            icon="search-outline"
            placeholder="Rechercher une séance..."
            accessibilityLabel="Rechercher une séance par titre ou note"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <View style={styles.filterRow}>
            {filters.map((filter) => {
              const active = statusFilter === filter.id;
              return (
                <Pressable
                  key={filter.id}
                  onPress={() => setStatusFilter(filter.id)}
                  accessibilityRole="button"
                  accessibilityLabel={`Filtrer : ${filter.label}`}
                  accessibilityState={{ selected: active }}
                  style={[styles.chip, active && styles.chipActive]}
                >
                  <AppText
                    style={[styles.chipText, active && styles.chipTextActive]}
                  >
                    {filter.label}
                  </AppText>
                </Pressable>
              );
            })}
          </View>
        </View>
      ) : null}

      <FlatList<Workout>
        data={filteredWorkouts}
        keyExtractor={(item) => item.id}
        style={styles.list}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <WorkoutCard
            workout={item}
            showChevron
            onPress={() => onSelectWorkout(item)}
          />
        )}
        ListEmptyComponent={
          workouts.length === 0 ? (
            <EmptyState
              title="Aucune séance enregistrée"
              description="Commencez votre journal sportif en ajoutant votre première séance d'entraînement."
              actionLabel="Ajouter une séance"
              onAction={onCreatePress}
            />
          ) : (
            <EmptyState
              title="Aucun résultat"
              description="Aucune séance ne correspond à votre recherche ou au filtre sélectionné."
              actionLabel="Réinitialiser les filtres"
              onAction={() => {
                setSearchQuery('');
                setStatusFilter('all');
              }}
            />
          )
        }
      />

      <View style={styles.footer}>
        <AppButton
          label="+ Nouvelle séance"
          onPress={onCreatePress}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    paddingHorizontal: theme.spacing.md,
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.sm,
  },
  headerCopy: {
    gap: 2,
  },
  controls: {
    paddingHorizontal: theme.spacing.md,
    paddingBottom: theme.spacing.sm,
    gap: theme.spacing.sm,
  },
  filterRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: theme.radii.pill,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  chipActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
    color: theme.colors.text,
  },
  chipTextActive: {
    color: theme.colors.onPrimary,
  },
  list: {
    flex: 1,
  },
  listContent: {
    padding: theme.spacing.md,
    gap: theme.spacing.sm,
    flexGrow: 1,
  },
  footer: {
    padding: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
  },
  
});