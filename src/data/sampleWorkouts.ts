import type { Workout } from '../models/workout';

export const sampleWorkouts: Workout[] = [
  {
    id: 'w-1',
    title: 'Match de padel - Double',
    durationMinutes: 90,
    categoryId: 'padel',
    notes: 'Travail des volées au filet et défense sur vitre. Bon rythme sur 3 sets.',
    completed: true,
    dateLabel: '10 déc. 2026',
  },
  {
    id: 'w-2',
    title: 'Séance Push - Pectoraux & Épaules',
    durationMinutes: 65,
    categoryId: 'strength',
    notes: 'Développé couché 4x8, élévations latérales 4x12, extensions triceps poulie.',
    completed: true,
    dateLabel: '08 déc. 2026',
  },
  {
    id: 'w-3',
    title: 'Sortie route Forêt de Fontainebleau',
    durationMinutes: 110,
    categoryId: 'cycling',
    notes: '48 km à allure endurance fondamentale, D+ 420 m.',
    completed: false,
    dateLabel: '12 déc. 2026',
  },
];