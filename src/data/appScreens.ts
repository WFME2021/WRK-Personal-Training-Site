export type AppScreenId =
  | 'daily-hub'
  | 'programme-library'
  | 'habits-macros'
  | 'nutrition-plans'
  | 'protein-nutrition-log'
  | 'strength-log'
  | 'shopping-list-flatlay';

export interface AppScreenItem {
  id: AppScreenId;
  src: string;
  alt: string;
  title: string;
  caption: string;
  surface: 'cream' | 'white' | 'photo';
}

export const APP_SCREENS: Record<AppScreenId, AppScreenItem> = {
  'daily-hub': {
    id: 'daily-hub',
    src: '/assets/aistudio/Gemini_Generated_Image_gm60rmgm60rmgm60__1__c95d9e59.jpeg',
    alt: 'WRK Training App daily hub displaying calorie target, step sync, workout schedule, and Apple Health, Google Fit, and Fitbit integrations',
    title: 'Daily Hub & Wearable Sync',
    caption: 'Today’s schedule, step sync, and quick actions in one calm home screen.',
    surface: 'cream',
  },
  'programme-library': {
    id: 'programme-library',
    src: '/assets/aistudio/Gemini_Generated_Image_gm60rmgm60rmgm60_7bd11f9c.jpeg',
    alt: 'WRK Training App searchable library of workouts, nutrition guides, and multi-week training programmes',
    title: 'Searchable Programme Library',
    caption: 'Filter structured workouts and nutrition templates by goal, equipment, or starting point.',
    surface: 'cream',
  },
  'habits-macros': {
    id: 'habits-macros',
    src: '/assets/aistudio/Gemini_Generated_Image_reedqireedqireed_23a138f2.jpeg',
    alt: 'WRK Training App habit checklist for water, morning routine, and daily steps alongside macro breakdown',
    title: 'Daily Habits & Check-Ins',
    caption: 'Tick off water, steps, and sleep routines alongside straightforward daily nutrition.',
    surface: 'cream',
  },
  'nutrition-plans': {
    id: 'nutrition-plans',
    src: '/assets/aistudio/Gemini_Generated_Image_vvv153vvv153vvv1_30cd2923.jpeg',
    alt: 'WRK Training App structured nutrition plans and interactive supermarket shopping list',
    title: 'Meal Plans & Shopping Lists',
    caption: 'Structured 7-day meal ideas paired with a ready-to-shop grocery checklist.',
    surface: 'cream',
  },
  'protein-nutrition-log': {
    id: 'protein-nutrition-log',
    src: '/assets/aistudio/Gemini_Generated_Image_lnasq1lnasq1lnas_b757f3fd.jpeg',
    alt: 'WRK Training App daily protein and nutrition tracker showing breakfast foods and serving logger',
    title: 'Protein & Food Logging',
    caption: 'Keep everyday protein and portions front and centre without rigid food spreadsheets.',
    surface: 'cream',
  },
  'strength-log': {
    id: 'strength-log',
    src: '/images/wrk-app-preview.jpg',
    alt: 'WRK Training App strength workout log on a wooden desk showing completed sets, reps, and weights in kilograms',
    title: 'Simple Strength & Set Logging',
    caption: 'Clear sets, reps, and kilograms logged in seconds from a gym floor or living room.',
    surface: 'photo',
  },
  'shopping-list-flatlay': {
    id: 'shopping-list-flatlay',
    src: '/assets/aistudio/Gemini_Generated_Image_ihkffoihkffoihkf_13a74310.jpeg',
    alt: 'WRK Training App interactive shopping list beside everyday whole foods',
    title: 'Practical Supermarket Checklist',
    caption: 'Real everyday groceries ready for the week ahead.',
    surface: 'white',
  },
};

export const getAppScreens = (ids: AppScreenId[]): AppScreenItem[] =>
  ids.map((id) => APP_SCREENS[id]);
