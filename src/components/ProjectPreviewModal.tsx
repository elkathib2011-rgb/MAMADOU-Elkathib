import { useEffect, useState } from 'react';
import { BookOpen, CheckCircle2, Circle, RotateCcw, X } from 'lucide-react';
import { ProjectId, UpcomingProject } from '../data/projects';

interface ProjectPreviewModalProps {
  project: UpcomingProject | null;
  onClose: () => void;
  onRequestNotify: (projectId: ProjectId) => void;
}

interface StudentGradeRow {
  id: string;
  name: string;
  present: boolean;
  compo1: number;
  compo2: number;
}

const INITIAL_STUDENTS: StudentGradeRow[] = [
  { id: '1', name: 'Aminata Coulibaly', present: true, compo1: 8.5, compo2: 9.0 },
  { id: '2', name: 'Moussa Diarra', present: true, compo1: 7.0, compo2: 7.5 },
  { id: '3', name: 'Fatoumata Traoré', present: true, compo1: 9.0, compo2: 8.5 },
  { id: '4', name: 'Oumar Konaté', present: false, compo1: 6.5, compo2: 7.0 },
];

const QUIZ_QUESTIONS = [
  {
    category: 'Calcul · 3e année (1er cycle)',
    prompt: 'Awa achète 2 cahiers à 250 FCFA l’un. Combien paie-t-elle en tout ?',
    choices: ['450 FCFA', '500 FCFA', '550 FCFA'],
    answer: '500 FCFA',
    explanation: '250 + 250 = 500. Awa paie 500 FCFA.',
  },
  {
    category: 'Lecture · 1re année',
    prompt: 'Quel mot contient la syllabe « ba » ?',
    choices: ['banane', 'tomate', 'école'],
    answer: 'banane',
    explanation: 'Dans « ba-na-ne », la première syllabe est bien « ba ».',
  },
  {
    category: 'Français · 5e année',
    prompt: 'Complète au présent : « Les élèves ______ leur leçon. »',
    choices: ['révise', 'révisent', 'révisons'],
    answer: 'révisent',
    explanation: 'Le sujet « Les élèves » est au pluriel (3e personne), donc « révisent ».',
  },
];

const LESSON_SHEETS: Record<
  '1re année' | '3e année' | '6e année',
  Record<'Français / Lecture' | 'Calcul', { title: string; objectif: string; steps: string[] }>
> = {
  '1re année': {
    'Français / Lecture': {
      title: 'Fiche de préparation · Lecture : le son [m]',
      objectif: 'Identifier et lire la lettre « m » associée aux voyelles (ma, mi, mo, mu).',
      steps: [
        '1. Révision (5 min) : Rappel des voyelles a, i, o, u au tableau.',
        '2. Découverte (15 min) : Mots du milieu familier (maman, mangue, mil) et chasse au son [m].',
        '3. Application (15 min) : Lecture collective puis individuelle sur ardoise.',
      ],
    },
    Calcul: {
      title: 'Fiche de préparation · Addition simple jusqu’à 10',
      objectif: 'Réunir deux collections d’objets pour trouver leur somme.',
      steps: [
        '1. Calcul mental (5 min) : Compter de 1 à 10 à voix haute avec la classe.',
        '2. Manipulation (15 min) : Regrouper 4 bâtonnets et 3 cailloux pour trouver 7.',
        '3. Exercice sur ardoise (15 min) : 5 + 2 = ___  |  6 + 3 = ___',
      ],
    },
  },
  '3e année': {
    'Français / Lecture': {
      title: 'Cahier journal · Grammaire : le nom et le déterminant',
      objectif: 'Reconnaître le nom commun et choisir le déterminant adapté.',
      steps: [
        '1. Mise en situation (10 min) : Observation de phrases courtes au tableau.',
        '2. Synthèse (15 min) : Distinction entre noms de personnes, d’animaux et de choses.',
        '3. Évaluation formative (15 min) : Compléter 5 phrases avec le, la, un ou une.',
      ],
    },
    Calcul: {
      title: 'Fiche de préparation · La multiplication par 2 et par 5',
      objectif: 'Calculer rapidement des produits simples dans des situations concrètes.',
      steps: [
        '1. Calcul rapide (5 min) : Compter de 5 en 5 jusqu’à 50.',
        '2. Situation problème (15 min) : Prix de 5 mangues à 50 FCFA l’unité.',
        '3. Entraînement (15 min) : Exercices progressifs au cahier du jour.',
      ],
    },
  },
  '6e année': {
    'Français / Lecture': {
      title: 'Fiche de préparation · Accord du participe passé (préparation examen)',
      objectif: 'Accorder correctement le participe passé employé avec « être ».',
      steps: [
        '1. Rappel (10 min) : Identifier le sujet et l’auxiliaire dans la phrase.',
        '2. Règle (15 min) : Accord en genre et en nombre avec le sujet.',
        '3. Sujet type 6e année (20 min) : Dictée préparée et correction collective.',
      ],
    },
    Calcul: {
      title: 'Cahier journal · Problèmes de proportionnalité et pourcentages',
      objectif: 'Résoudre des problèmes concrets à l’aide de la règle de trois.',
      steps: [
        '1. Calcul mental (5 min) : 10 % et 50 % de nombres ronds.',
        '2. Résolution guidée (15 min) : Calcul d’une remise sur un lot de fournitures scolaires.',
        '3. Exercices d’entraînement (20 min) : Deux problèmes types de fin de 1er cycle.',
      ],
    },
  },
};

export function ProjectPreviewModal({
  project,
  onClose,
  onRequestNotify,
}: ProjectPreviewModalProps) {
  const [students, setStudents] = useState<StudentGradeRow[]>(INITIAL_STUDENTS);
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [lessonYear, setLessonYear] = useState<'1re année' | '3e année' | '6e année'>('3e année');
  const [lessonSubject, setLessonSubject] = useState<'Français / Lecture' | 'Calcul'>('Calcul');

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const togglePresence = (id: string) => {
    setStudents((prev) =>
      prev.map((row) => (row.id === id ? { ...row, present: !row.present } : row))
    );
  };

  const adjustCompo2 = (id: string, delta: number) => {
    setStudents((prev) =>
      prev.map((row) => {
        if (row.id !== id) return row;
        const nextVal = Math.min(10, Math.max(0, Number((row.compo2 + delta).toFixed(1))));
        return { ...row, compo2: nextVal };
      })
    );
  };

  const presentCount = students.filter((s) => s.present).length;
  const classAverage = (
    students.reduce((sum, s) => sum + (s.compo1 + s.compo2) / 2, 0) / students.length
  ).toFixed(2);

  const activeQuestion = QUIZ_QUESTIONS[quizIndex];
  const isCorrect = selectedChoice === activeQuestion.answer;
  const sheet = LESSON_SHEETS[lessonYear][lessonSubject];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-emerald-700">
              Aperçu interactif · {project.audience}
            </p>
            <h3
              id="modal-project-title"
              className="font-display text-lg sm:text-xl font-bold text-[#0F2942]"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer l’aperçu"
            className="w-11 h-11 rounded-lg flex items-center justify-center text-slate-500 hover:text-[#0F2942] hover:bg-slate-100 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Interactive Demo Content */}
        <div className="p-6 overflow-y-auto space-y-5">
          {project.id === 'assistant-preparation' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                  {(['1re année', '3e année', '6e année'] as const).map((year) => (
                    <button
                      key={year}
                      type="button"
                      onClick={() => setLessonYear(year)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                        lessonYear === year
                          ? 'bg-white text-[#0F2942] shadow-xs'
                          : 'text-slate-600 hover:text-[#0F2942]'
                      }`}
                    >
                      {year}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                  {(['Français / Lecture', 'Calcul'] as const).map((subject) => (
                    <button
                      key={subject}
                      type="button"
                      onClick={() => setLessonSubject(subject)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                        lessonSubject === subject
                          ? 'bg-white text-[#0F2942] shadow-xs'
                          : 'text-slate-600 hover:text-[#0F2942]'
                      }`}
                    >
                      {subject}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-200">
                  <span className="text-xs font-semibold text-slate-600">
                    Programme du Mali · {lessonYear} · {lessonSubject}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    Disponible hors ligne
                  </span>
                </div>
                <h4 className="font-display text-base font-bold text-[#0F2942]">
                  {sheet.title}
                </h4>
                <p className="text-sm text-slate-700">
                  <strong className="text-[#0F2942]">Objectif :</strong> {sheet.objectif}
                </p>
                <ul className="space-y-2 text-sm text-slate-700 leading-relaxed pt-1">
                  {sheet.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {project.id === 'gestion-effectifs' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-slate-200 text-sm">
                <span className="font-medium text-slate-700">
                  4e année (extrait de classe) <span aria-hidden="true">·</span> Notes sur 10
                </span>
                <div className="flex items-center gap-4 tabular-nums">
                  <span className="text-slate-600">
                    Présents :{' '}
                    <strong className="text-[#0F2942]">
                      {presentCount}/{students.length}
                    </strong>
                  </span>
                  <span className="text-slate-600">
                    Moyenne générale :{' '}
                    <strong className="text-emerald-700">{classAverage} / 10</strong>
                  </span>
                </div>
              </div>

              <div className="divide-y divide-slate-200">
                {students.map((student) => {
                  const avg = ((student.compo1 + student.compo2) / 2).toFixed(2);
                  return (
                    <div
                      key={student.id}
                      className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => togglePresence(student.id)}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                            student.present
                              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                              : 'bg-slate-50 border-slate-200 text-slate-600'
                          }`}
                        >
                          {student.present ? (
                            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : (
                            <Circle className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                          <span>{student.present ? 'Présent' : 'Absent'}</span>
                        </button>
                        <span className="font-medium text-[#0F2942] text-sm sm:text-base">
                          {student.name}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 tabular-nums text-xs sm:text-sm">
                        <span className="text-slate-500">C1 : {student.compo1}</span>
                        <div className="inline-flex items-center gap-1.5 bg-slate-100 rounded-lg px-2 py-1">
                          <span className="text-slate-600">C2 :</span>
                          <button
                            type="button"
                            onClick={() => adjustCompo2(student.id, -0.5)}
                            aria-label={`Diminuer note de ${student.name}`}
                            className="w-6 h-6 rounded bg-white border border-slate-200 font-bold text-[#0F2942] hover:bg-slate-50 cursor-pointer"
                          >
                            -
                          </button>
                          <span className="font-semibold text-[#0F2942] w-8 text-center">
                            {student.compo2}
                          </span>
                          <button
                            type="button"
                            onClick={() => adjustCompo2(student.id, 0.5)}
                            aria-label={`Augmenter note de ${student.name}`}
                            className="w-6 h-6 rounded bg-white border border-slate-200 font-bold text-[#0F2942] hover:bg-slate-50 cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                        <span className="font-semibold text-emerald-700 w-16 text-right">
                          Moy. {avg}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {project.id === 'exercices-fondamental' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
                <span>{activeQuestion.category}</span>
                <span className="tabular-nums">
                  Question {quizIndex + 1} / {QUIZ_QUESTIONS.length}
                </span>
              </div>

              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200">
                <p className="font-display text-xl font-bold text-[#0F2942]">
                  {activeQuestion.prompt}
                </p>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {activeQuestion.choices.map((choice) => {
                    const isSelected = selectedChoice === choice;
                    const choiceIsRight = choice === activeQuestion.answer;
                    let buttonStyle =
                      'bg-white border-slate-300 text-[#0F2942] hover:bg-slate-100';
                    if (selectedChoice) {
                      if (choiceIsRight) {
                        buttonStyle = 'bg-emerald-600 border-emerald-600 text-white';
                      } else if (isSelected) {
                        buttonStyle = 'bg-amber-600 border-amber-600 text-white';
                      } else {
                        buttonStyle = 'bg-white border-slate-200 text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={choice}
                        type="button"
                        onClick={() => setSelectedChoice(choice)}
                        className={`py-3 px-4 rounded-xl border font-semibold text-base transition-colors cursor-pointer ${buttonStyle}`}
                      >
                        {choice}
                      </button>
                    );
                  })}
                </div>

                {selectedChoice && (
                  <div className="mt-4 pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <p className="text-sm text-slate-700">
                      <strong className={isCorrect ? 'text-emerald-700' : 'text-amber-700'}>
                        {isCorrect ? 'Bravo ! ' : 'Presque ! '}
                      </strong>
                      {activeQuestion.explanation}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedChoice(null);
                        setQuizIndex((prev) => (prev + 1) % QUIZ_QUESTIONS.length);
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0F2942] bg-white border border-slate-300 rounded-lg hover:bg-slate-100 shrink-0 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Question suivante</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate-600">
            Version complète en cours de développement pour le 1er cycle au Mali.
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-[#0F2942] cursor-pointer"
            >
              Fermer
            </button>
            <button
              type="button"
              onClick={() => {
                const targetId = project.id;
                onClose();
                onRequestNotify(targetId);
              }}
              className="px-4 py-2 text-sm font-semibold text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors cursor-pointer"
            >
              M’avertir au lancement
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
