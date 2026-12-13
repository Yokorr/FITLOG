import type { ComponentProps } from 'react';
import type { Ionicons } from '@expo/vector-icons';

export type IconName = ComponentProps<typeof Ionicons>['name'];

export type SportCategory = {
  id: string;
  label: string;
  icon: IconName;
};

export type Workout = {
  id: string;
  title: string;
  durationMinutes: number;
  categoryId: string;
  notes: string;
  completed: boolean;
  dateLabel: string;
};

export type WorkoutFormValues = {
  title: string;
  duration: string;
  categoryId: string;
  notes: string;
  completed: boolean;
};