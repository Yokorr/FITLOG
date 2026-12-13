import type { SportCategory } from '../models/workout';

export const sportCategories: readonly SportCategory[] = [
  { id: 'padel', label: 'Padel', icon: 'tennisball-outline' },
  { id: 'strength', label: 'Musculation', icon: 'barbell-outline' },
  { id: 'cycling', label: 'Cyclisme', icon: 'bicycle-outline' },
  { id: 'running', label: 'Course à pied', icon: 'walk-outline' },
  { id: 'swimming', label: 'Natation', icon: 'water-outline' },
];

export const sportCategoryIds = sportCategories.map((c) => c.id);