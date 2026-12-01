import { useState } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';

export function HeroSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="accueil" className="pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-18 lg:pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Editorial proposition */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-semibold text-emerald-700 tracking-tight mb-4">
              Enseignement fondamental au Mali <span aria-hidden="true">·</span> 1er cycle (1re à 6e année)
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] font-bold tracking-tight text-[#0F2942] [text-wrap:balance]">
              Des outils numériques simples pour l’école primaire
            </h1>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 max-w-xl">
              Conçues sur mesure pour les maîtres et les élèves des écoles fondamentales au Mali, nos futures applications respectent les programmes officiels et s’adaptent aux réalités de la classe, y compris hors connexion internet.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#applications"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#0F2942] rounded-xl hover:bg-[#163859] active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
              >
                <span>Découvrir les projets</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center px-5 py-3.5 text-sm sm:text-base font-semibold text-[#0F2942] bg-white border border-slate-300 rounded-xl hover:bg-slate-100 hover:border-slate-400 transition-colors whitespace-nowrap shrink-0"
              >
                Proposer une idée
              </a>
            </div>
          </div>

          {/* Right column: Focal classroom photograph */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:min-h-[380px] rounded-2xl overflow-hidden border border-slate-200/90 bg-slate-100">
              {!imageError ? (
                <img
                  src="/src/assets/images/hero_ecole_primaire_1796146511072.jpg"
                  alt="Bureau d'enseignant d'école fondamentale avec tablette pédagogique, cahiers de préparation et crayons"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-100 via-emerald-50/40 to-amber-50/40">
                  <BookOpen className="w-12 h-12 text-[#0F2942] mb-3" aria-hidden="true" />
                  <p className="font-display font-semibold text-lg text-[#0F2942]">
                    Outils pédagogiques pour le 1er cycle au Mali
                  </p>
                  <p className="text-sm text-slate-600 mt-1 max-w-xs">
                    Fiches de préparation, gestion des effectifs et exercices de la 1re à la 6e année.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-width summary strip below split */}
        <div className="mt-12 sm:mt-16 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          <div>
            <p className="text-sm font-semibold text-[#0F2942] tabular-nums">
              01. Programmes officiels du Mali
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Des contenus et trames alignés sur les exigences du 1er cycle fondamental, de la 1re à la 6e année.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-[#0F2942] tabular-nums">
              02. Classes à grands effectifs
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Pensé pour gérer aisément 60, 80 ou plus de 100 élèves lors de l’appel et du calcul des moyennes.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-[#0F2942] tabular-nums">
              03. Utilisable hors connexion
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Fonctionnement fluide sur smartphone sans réseau permanent, à Bamako comme dans les régions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
