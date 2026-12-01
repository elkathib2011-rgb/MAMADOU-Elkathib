import { useState } from 'react';
import { GraduationCap } from 'lucide-react';

const MISSION_PILLARS = [
  {
    number: '01',
    title: 'Alléger la charge des maîtres face aux grands effectifs',
    description:
      'Dans de nombreuses écoles fondamentales du Mali, gérer 60 à 100 élèves tout en rédigeant les fiches de préparation, le cahier journal et les relevés de compositions demande un effort considérable. Nos outils automatisent ces calculs et préparations.',
  },
  {
    number: '02',
    title: 'Respecter les programmes officiels du 1er cycle (1re à 6e année)',
    description:
      'Chaque module est élaboré selon la progression pédagogique malienne en lecture, français et mathématiques, avec des exercices clairs et motivants adaptés à l’âge des élèves.',
  },
  {
    number: '03',
    title: 'Fonctionner partout au Mali, même sans connexion internet',
    description:
      'Parce que l’accès internet varie entre Bamako et les régions, les applications sont pensées pour fonctionner hors connexion sur smartphone, avec une prise en main immédiate.',
  },
];

export function MissionSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="mission" className="py-16 sm:py-22 bg-white border-y border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left column: Classroom collaboration image */}
          <div className="lg:col-span-5 flex order-2 lg:order-1">
            <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:min-h-[420px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
              {!imageError ? (
                <img
                  src="/src/assets/images/mission_apprentissage_primaire_1796146511094.jpg"
                  alt="Élèves du primaire collaborant avec enthousiasme autour d'une tablette et de fiches d'exercices"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-emerald-50/60 to-slate-100">
                  <GraduationCap className="w-12 h-12 text-emerald-700 mb-3" aria-hidden="true" />
                  <p className="font-display font-semibold text-lg text-[#0F2942]">
                    Au service de l’école fondamentale au Mali
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right column: Editorial mission narrative */}
          <div className="lg:col-span-7 flex flex-col justify-center order-1 lg:order-2">
            <p className="text-sm font-semibold text-amber-700 tracking-tight mb-3">
              Notre mission
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F2942] [text-wrap:balance]">
              Des solutions pensées pour les réalités des écoles fondamentales au Mali
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 max-w-2xl">
              Le projet Mamadou Elkathib accompagne les maîtres et les élèves du 1er cycle (de la 1re à la 6e année) avec des applications fiables, conformes aux programmes nationaux et capables de travailler sans connexion internet.
            </p>

            <div className="mt-8 divide-y divide-slate-200 border-t border-slate-200">
              {MISSION_PILLARS.map((pillar) => (
                <div key={pillar.number} className="py-5 first:pt-5 last:pb-0">
                  <h3 className="font-display text-lg font-semibold text-[#0F2942] tabular-nums">
                    {pillar.number}. {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
