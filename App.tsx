import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { sampleWorkouts } from './src/data/sampleWorkouts';
import type { Workout } from './src/models/workout';
import CollectionScreen from './src/screens/CollectionScreen';
import WorkoutDetailScreen from './src/screens/WorkoutDetailScreen';
import WorkoutFormScreen from './src/screens/WorkoutFormScreen';
import { theme } from './src/theme/theme';

type ActiveScreen = 'collection' | 'detail' | 'form';

function formatCurrentDate(): string {
  return new Date().toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export default function App() {
  const [workouts, setWorkouts] = useState<Workout[]>(sampleWorkouts);
  const [screen, setScreen] = useState<ActiveScreen>('collection');
  const [selectedWorkoutId, setSelectedWorkoutId] = useState<string | null>(null);
  const [editingWorkout, setEditingWorkout] = useState<Workout | null>(null);

  const selectedWorkout =
    workouts.find((item) => item.id === selectedWorkoutId) ?? null;

  const handleOpenCreate = () => {
    setEditingWorkout(null);
    setScreen('form');
  };

  const handleOpenEdit = (workout: Workout) => {
    setEditingWorkout(workout);
    setScreen('form');
  };

  const handleSelectWorkout = (workout: Workout) => {
    setSelectedWorkoutId(workout.id);
    setScreen('detail');
  };

  const handleSaveWorkout = (
    data: Omit<Workout, 'id' | 'dateLabel'>,
    existingId?: string,
  ) => {
    if (existingId) {
      setWorkouts((prev) =>
        prev.map((item) =>
          item.id === existingId ? { ...item, ...data } : item,
        ),
      );
      setSelectedWorkoutId(existingId);
      setEditingWorkout(null);
      setScreen('detail');
      return;
    }

    const newWorkout: Workout = {
      ...data,
      id: `w-${Date.now()}`,
      dateLabel: formatCurrentDate(),
    };
    setWorkouts((prev) => [newWorkout, ...prev]);
    setEditingWorkout(null);
    setScreen('collection');
  };

  const handleDeleteWorkout = (workoutId: string) => {
    setWorkouts((prev) => prev.filter((item) => item.id !== workoutId));
    setSelectedWorkoutId(null);
    setScreen('collection');
  };

  const handleCancelForm = () => {
    setEditingWorkout(null);
    setScreen(selectedWorkout ? 'detail' : 'collection');
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar style="dark" />
        {screen === 'collection' && (
          <CollectionScreen
            workouts={workouts}
            onSelectWorkout={handleSelectWorkout}
            onCreatePress={handleOpenCreate}
          />
        )}

        {screen === 'detail' && selectedWorkout && (
          <WorkoutDetailScreen
            workout={selectedWorkout}
            onBack={() => {
              setSelectedWorkoutId(null);
              setScreen('collection');
            }}
            onEdit={handleOpenEdit}
            onDelete={handleDeleteWorkout}
          />
        )}

        {screen === 'form' && (
          <WorkoutFormScreen
            initialWorkout={editingWorkout}
            onSave={handleSaveWorkout}
            onCancel={handleCancelForm}
          />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
});