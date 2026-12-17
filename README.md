# FitLog — Gestionnaire d'activités sportives

Application mobile développée avec **React Native**, **Expo** et **TypeScript** dans le cadre du projet individuel (modules M01 à M09).

## Prérequis

- **Node.js** (version LTS) et **npm**
- **Git**
- Pour tester sur téléphone : l'application **Expo Go** (iOS ou Android), sur le même réseau Wi-Fi que l'ordinateur — ou un émulateur Android / simulateur iOS installé en local.

## Installation et lancement

1. **Cloner le dépôt**
   ```bash
   git clone [https://github.com/Yokorr/FITLOG.git](https://github.com/Yokorr/FITLOG.git)
   cd FITLOG
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```
   *(Pour une installation strictement identique au `package-lock.json`, tu peux aussi utiliser `npm ci`.)*

3. **Démarrer le serveur Expo**
   ```bash
   npx expo start
   ```

4. **Ouvrir l'application**
   - **Sur téléphone (Expo Go)** : scanner le QR code affiché dans le terminal (via l'appareil photo sur iOS ou l'application Expo Go sur Android).
   - **Sur émulateur / simulateur** : appuyer sur `a` (Android) ou `i` (iOS) dans le terminal Expo.
   - **Sur navigateur (aperçu rapide)** : appuyer sur `w`.

5. **En cas de cache bloqué ou de fichiers non mis à jour**
   ```bash
   npx expo start -c
   ```

## Vérification technique

Vérifier les types TypeScript sans compiler de build :

```bash
npx tsc --noEmit
```

## Fonctionnalités principales

- **Journal des séances (`CollectionScreen`)** :
  - Affichage via `FlatList` avec compteur global (nombre de séances et volume total en minutes).
  - Barre de recherche (titre et notes) et filtres par statut (*Toutes*, *Terminées*, *Planifiées*).
  - Écran d'état vide (`EmptyState`) distinguant l'absence totale de séances et un filtre sans résultat.
- **Lignes robustes et chevrons (`WorkoutCard` — M09.1)** :
  - Props optionnelles avec valeurs par défaut (`showChevron = false`, `titleNumberOfLines = 1`, `subtitleNumberOfLines = 2`).
  - Éléments fixes protégés (`flexShrink: 0` sur l'icône, le badge de statut et le chevron `chevron-forward`) et zone texte flexible (`flex: 1`, `minWidth: 0`) avec troncature `ellipsizeMode="tail"`.
- **Détail d'une séance (`WorkoutDetailScreen`)** :
  - Affichage intégral (titre, sport, statut, durée, date, notes sans troncature).
  - Blocs de métriques protégés contre les débordements sur petits écrans (`flexShrink: 0` et `minWidth: 0`).
  - Modification pré-remplie et suppression avec confirmation (`Alert.alert` sur mobile, `window.confirm` sur web).
- **Création et édition (`WorkoutFormScreen`)** :
  - Formulaire piloté par **Formik** et validé par **Yup** : titre (3 à 80 caractères), durée entière stricte (1 à 600 min via `parseDuration`), sport requis, interrupteur de statut (`AppFormSwitch`) et notes (500 caractères max).
- **Sélecteur de sport flexible et responsive (`AppModalPicker` / `CategoryPickerItem` — M09.2)** :
  - Sélection contrôlée par le parent (`value` / `onChange`), annulation et bouton Retour Android conservant la valeur précédente, effacement explicite (`onChange(null)`).
  - Prop optionnelle `renderOption` avec repli automatique sur la liste verticale par défaut (`numColumns = 1`).
  - Tuile dédiée (`CategoryPickerItem`) sans état local, avec retour tactile et indication de sélection combinant bordure, fond, texte en gras et libellé *Sélectionné*.
  - Grille responsive dans `AppFormPicker` via `useWindowDimensions` : **2 colonnes** sous 600 unités logiques, **3 colonnes** à partir de 600 (avec `key` dynamique sur la `FlatList` et `extraData={value?.id}`).

## Architecture du projet

```text
src/
├── components/
│   ├── AppButton.tsx
│   ├── AppModalPicker.tsx      # Modale générique contrôlée (renderOption, numColumns)
│   ├── AppText.tsx
│   ├── AppTextInput.tsx
│   ├── CategoryPickerItem.tsx  # Tuile de catégorie accessible et sans état local
│   ├── EmptyState.tsx
│   ├── WorkoutCard.tsx         # Ligne de liste robuste avec chevron optionnel
│   └── forms/                  # Adaptateurs Formik (AppForm, AppFormField, AppFormPicker, AppFormSwitch, ErrorMessage, SubmitButton)
├── data/                       # Catégories de sports et données initiales de démonstration
├── models/                     # Types TypeScript (Workout, WorkoutFormValues, SportCategory)
├── screens/                    # CollectionScreen, WorkoutDetailScreen, WorkoutFormScreen
├── theme/                      # Couleurs, espacements, rayons et typographie
└── utils/                      # Normalisation et validation numérique stricte (parseDuration)
```

## Limites connues

- Les séances sont stockées en mémoire dans l'état React (aucun backend ni persistance locale après redémarrage).
- Les nouvelles séances reçoivent automatiquement la date du jour plutôt qu'un sélecteur de date natif.
