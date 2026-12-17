import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppText from './AppText';
import { sportCategories } from '../data/categories';
import type { Workout } from '../models/workout';
import { theme } from '../theme/theme';

export type WorkoutCardProps = {
  workout: Workout;
  onPress: () => void;
  showChevron?: boolean;
  titleNumberOfLines?: number;
  subtitleNumberOfLines?: number;
};

export default function WorkoutCard({
  workout,
  onPress,
  showChevron = false,
  titleNumberOfLines = 1,
  subtitleNumberOfLines = 2,
}: WorkoutCardProps) {
  const category = sportCategories.find((c) => c.id === workout.categoryId);
  const subtitle = `${category?.label ?? 'Autre'} • ${workout.durationMinutes} min • ${workout.dateLabel}`;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${workout.title}, ${category?.label ?? 'Sport'}, ${workout.durationMinutes} minutes, ${workout.completed ? 'Terminée' : 'Planifiée'}`}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.iconBox}>
        <Ionicons
          name={category?.icon ?? 'fitness-outline'}
          size={24}
          color={theme.colors.primary}
          accessible={false}
          importantForAccessibility="no"
        />
      </View>

      <View style={styles.content}>
        <AppText
          variant="subtitle"
          numberOfLines={titleNumberOfLines}
          ellipsizeMode="tail"
        >
          {workout.title}
        </AppText>
        <AppText
          variant="caption"
          numberOfLines={subtitleNumberOfLines}
          ellipsizeMode="tail"
        >
          {subtitle}
        </AppText>
      </View>

      <View
        style={[
          styles.badge,
          workout.completed ? styles.badgeDone : styles.badgePlanned,
        ]}
      >
        <AppText
          numberOfLines={1}
          style={[
            styles.badgeText,
            workout.completed ? styles.badgeDoneText : styles.badgePlannedText,
          ]}
        >
          {workout.completed ? 'Terminée' : 'Planifiée'}
        </AppText>
      </View>

      {showChevron ? (
        <Ionicons
          name="chevron-forward"
          size={20}
          color={theme.colors.muted}
          accessible={false}
          importantForAccessibility="no"
          style={styles.fixed}
        />
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    gap: theme.spacing.sm,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  pressed: {
    opacity: 0.7,
  },
  iconBox: {
    width: 44,
    height: 44,
    flexShrink: 0,
    borderRadius: theme.radii.small,
    backgroundColor: theme.colors.selected,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    minWidth: 0,
    gap: theme.spacing.xs,
  },
  badge: {
    flexShrink: 0,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: theme.radii.pill,
  },
  badgeDone: {
    backgroundColor: theme.colors.selected,
  },
  badgePlanned: {
    backgroundColor: theme.colors.badgePlanned,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  badgeDoneText: {
    color: theme.colors.primary,
  },
  badgePlannedText: {
    color: theme.colors.badgePlannedText,
  },
  fixed: {
    flexShrink: 0,
  },
});
