import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Yup from 'yup';
import AppButton from '../components/AppButton';
import AppText from '../components/AppText';
import AppForm from '../components/forms/AppForm';
import AppFormField from '../components/forms/AppFormField';
import AppFormPicker from '../components/forms/AppFormPicker';
import AppFormSwitch from '../components/forms/AppFormSwitch';
import SubmitButton from '../components/forms/SubmitButton';
import { sportCategoryIds } from '../data/categories';
import type { Workout, WorkoutFormValues } from '../models/workout';
import { theme } from '../theme/theme';
import { parseDuration } from '../utils/parseDuration';

export type WorkoutFormScreenProps = {
  initialWorkout: Workout | null;
  onSave: (data: Omit<Workout, 'id' | 'dateLabel'>, existingId?: string) => void;
  onCancel: () => void;
};

const workoutValidationSchema = Yup.object({
  title: Yup.string()
    .trim()
    .required('Le titre de la séance est obligatoire.')
    .min(3, 'Le titre doit contenir au moins 3 caractères.')
    .max(80, 'Le titre ne peut pas dépasser 80 caractères.'),
  duration: Yup.string()
    .required('La durée est obligatoire.')
    .test(
      'valid-duration',
      'Entrez un nombre entier entre 1 et 600 minutes.',
      (value) => parseDuration(value ?? '') !== null,
    ),
  categoryId: Yup.string()
    .required('Veuillez sélectionner un sport.')
    .oneOf([...sportCategoryIds], 'Veuillez sélectionner un sport valide.'),
  notes: Yup.string()
    .trim()
    .max(500, 'Les notes ne peuvent pas dépasser 500 caractères.'),
  completed: Yup.boolean().required(),
});

export default function WorkoutFormScreen({
  initialWorkout,
  onSave,
  onCancel,
}: WorkoutFormScreenProps) {
  const isEditing = initialWorkout !== null;

  const initialValues: WorkoutFormValues = initialWorkout
    ? {
        title: initialWorkout.title,
        duration: String(initialWorkout.durationMinutes),
        categoryId: initialWorkout.categoryId,
        notes: initialWorkout.notes,
        completed: initialWorkout.completed,
      }
    : {
        title: '',
        duration: '',
        categoryId: '',
        notes: '',
        completed: false,
      };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.topBar}>
        <Pressable
          onPress={onCancel}
          accessibilityRole="button"
          accessibilityLabel="Annuler et revenir en arrière"
          style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
        >
          <Ionicons
            name="close"
            size={24}
            color={theme.colors.text}
            accessible={false}
          />
          <AppText style={styles.backText}>Annuler</AppText>
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <AppText variant="title">
            {isEditing ? 'Modifier la séance' : 'Nouvelle séance'}
          </AppText>
          <AppText variant="caption">
            {isEditing
              ? 'Mettez à jour les informations de votre entraînement.'
              : 'Renseignez les détails de votre séance sportive.'}
          </AppText>
        </View>

        <AppForm<WorkoutFormValues>
          initialValues={initialValues}
          validationSchema={workoutValidationSchema}
          onSubmit={(values, helpers) => {
            const parsedMinutes = parseDuration(values.duration);
            if (parsedMinutes === null) {
              helpers.setFieldError(
                'duration',
                'Entrez un nombre entier entre 1 et 600 minutes.',
              );
              helpers.setSubmitting(false);
              return;
            }

            onSave(
              {
                title: values.title.trim(),
                durationMinutes: parsedMinutes,
                categoryId: values.categoryId,
                notes: values.notes.trim(),
                completed: values.completed,
              },
              initialWorkout?.id,
            );
            helpers.setSubmitting(false);
          }}
        >
          <View style={styles.formFields}>
            <AppFormField
              name="title"
              label="Titre de la séance *"
              accessibilityLabel="Titre de la séance"
              placeholder="Ex. Match de padel ou Sortie vélo"
              icon="create-outline"
            />

            <AppFormField
              name="duration"
              label="Durée (en minutes) *"
              accessibilityLabel="Durée en minutes"
              placeholder="Ex. 60"
              icon="time-outline"
              keyboardType="number-pad"
            />

            <AppFormPicker
              name="categoryId"
              label="Sport *"
              accessibilityLabel="Sport de la séance"
            />

            <AppFormSwitch
              name="completed"
              label="Statut de la séance"
              accessibilityLabel="Marquer la séance comme terminée"
            />

            <AppFormField
              name="notes"
              label="Notes et ressentis (optionnel)"
              accessibilityLabel="Notes d'entraînement"
              placeholder="Objectifs, exercices réalisés, sensations..."
              icon="document-text-outline"
              multiline
            />

            <View style={styles.submitGroup}>
              <SubmitButton
                label={
                  isEditing
                    ? 'Enregistrer les modifications'
                    : 'Ajouter la séance'
                }
              />
              <AppButton
                label="Annuler"
                variant="secondary"
                onPress={onCancel}
              />
            </View>
          </View>
        </AppForm>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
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
  header: {
    gap: theme.spacing.xs,
  },
  formFields: {
    gap: theme.spacing.md,
  },
  submitGroup: {
    marginTop: theme.spacing.sm,
    gap: theme.spacing.sm,
  },
});