@'
# FitLog — Gestionnaire d'activités sportives

Application mobile réalisée avec **React Native**, **Expo** et **TypeScript** dans le cadre du projet individuel final (Modules M01 à M08).

## Fonctionnalités principales

- **Journal des séances (`CollectionScreen`)** : affichage via `FlatList` avec compteur global (nombre de séances et volume total en minutes), barre de recherche, filtres par statut (*Toutes*, *Terminées*, *Planifiées*) et écran d'état vide (`EmptyState`).
- **Détail d'une séance (`WorkoutDetailScreen`)** : consultation complète (discipline, statut, durée, date, notes) avec actions de modification et de suppression confirmée.
- **Création et édition (`WorkoutFormScreen`)** : formulaire piloté par **Formik** et validé par **Yup** comprenant :
  - un champ texte (`title`, 3 à 80 caractères),
  - un champ numérique strict (`duration`, entier entre 1 et 600 minutes via `parseDuration`),
  - un sélecteur de sport en `Modal` (`AppModalPicker`) qui conserve la sélection précédente en cas d'annulation,
  - un interrupteur contrôlé (`Switch` via `AppFormSwitch`) pour marquer la séance comme terminée ou planifiée,
  - un champ texte multiligne (`notes`, 500 caractères max).

## Architecture du projet

```text
src/
├── components/         # Composants visuels réutilisables (AppButton, AppTextInput, AppModalPicker, WorkoutCard, EmptyState)
│   └── forms/          # Adaptateurs Formik (AppForm, AppFormField, AppFormPicker, AppFormSwitch, ErrorMessage, SubmitButton)
├── data/               # Catégories de sports et données de démonstration initiales
├── models/             # Contrats TypeScript (Workout, WorkoutFormValues, SportCategory)
├── screens/            # Écrans fonctionnels (CollectionScreen, WorkoutDetailScreen, WorkoutFormScreen)
├── theme/              # Palette de couleurs et typographie cohérentes
└── utils/              # Validation et normalisation numérique stricte (parseDuration)
