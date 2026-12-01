export type ProjectId =
  | 'assistant-preparation'
  | 'gestion-effectifs'
  | 'exercices-fondamental';

export interface UpcomingProject {
  id: ProjectId;
  index: string;
  status: string;
  audience: string;
  title: string;
  shortTitle: string;
  description: string;
  highlights: string[];
  accentColor: 'navy' | 'emerald' | 'amber';
}

export const UPCOMING_PROJECTS: UpcomingProject[] = [
  {
    id: 'assistant-preparation',
    index: '01',
    status: 'En développement',
    audience: 'Pour les maîtres · 1re à 6e année',
    title: 'Assistant pour les fiches de préparation et le cahier journal',
    shortTitle: 'Fiches de préparation & cahier journal',
    description:
      'Préparez rapidement vos fiches de leçon et votre cahier journal en conformité avec les programmes officiels du 1er cycle de l’enseignement fondamental au Mali.',
    highlights: [
      'Trames conformes aux programmes maliens (1re à 6e année)',
      'Saisie rapide de l’objectif, des étapes et des exercices d’application',
      'Consultation et modification possibles hors connexion internet',
    ],
    accentColor: 'navy',
  },
  {
    id: 'gestion-effectifs',
    index: '02',
    status: 'En développement',
    audience: 'Pour les maîtres & directions',
    title: 'Gestion des effectifs, des absences et des moyennes',
    shortTitle: 'Effectifs, absences & moyennes',
    description:
      'Un outil pensé pour les classes à grands effectifs : suivi quotidien des présences, saisie des notes de compositions et calcul automatique des moyennes et classements du 1er cycle.',
    highlights: [
      'Adapté aux classes de 50 à 100+ élèves sans ralentissement',
      'Calcul automatique des moyennes (compositions et examens du 1er cycle)',
      'Fonctionnement local hors connexion avec sauvegarde sécurisée',
    ],
    accentColor: 'emerald',
  },
  {
    id: 'exercices-fondamental',
    index: '03',
    status: 'En développement',
    audience: 'Pour les élèves du fondamental',
    title: 'Exercices interactifs de lecture, de français et de calcul',
    shortTitle: 'Exercices lecture, français & calcul',
    description:
      'Des activités progressives et motivantes de la 1re à la 6e année pour consolider la lecture, l’orthographe, la conjugaison et le calcul avec des exemples proches du quotidien au Mali.',
    highlights: [
      'Parcours gradués de la 1re à la 6e année du fondamental',
      'Lecture syllabique, grammaire, problèmes pratiques et calcul mental',
      'Interface légère et fluide sur téléphone même sans connexion',
    ],
    accentColor: 'amber',
  },
];
