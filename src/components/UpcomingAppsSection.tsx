import { ArrowUpRight, BookOpenCheck, Check, Clock, ClipboardCheck, Eye, FileSpreadsheet } from 'lucide-react';
import { ProjectId, UPCOMING_PROJECTS, UpcomingProject } from '../data/projects';

interface UpcomingAppsSectionProps {
  onPreviewProject: (project: UpcomingProject) => void;
  onNotifyProject: (projectId: ProjectId) => void;
}

function getProjectIcon(id: ProjectId) {
  switch (id) {
    case 'assistant-preparation':
      return <FileSpreadsheet className="w-6 h-6 text-[#0F2942]" aria-hidden="true" />;
    case 'gestion-effectifs':
      return <ClipboardCheck className="w-6 h-6 text-emerald-700" aria-hidden="true" />;
    case 'exercices-fondamental':
      return <BookOpenCheck className="w-6 h-6 text-amber-700" aria-hidden="true" />;
  }
}

function getAccentTopBar(accent: UpcomingProject['accentColor']) {
  switch (accent) {
    case 'navy':
      return 'bg-[#0F2942]';
    case 'emerald':
      return 'bg-emerald-600';
    case 'amber':
      return 'bg-amber-600';
  }
}

function getStatusColor(accent: UpcomingProject['accentColor']) {
  switch (accent) {
    case 'navy':
      return 'text-[#0F2942]';
    case 'emerald':
      return 'text-emerald-700';
    case 'amber':
      return 'text-amber-700';
  }
}

export function UpcomingAppsSection({
  onPreviewProject,
  onNotifyProject,
}: UpcomingAppsSectionProps) {
  return (
    <section id="applications" className="py-16 sm:py-22 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-emerald-700 tracking-tight mb-3">
            Bientôt disponible · 1er cycle (1re à 6e année)
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F2942] [text-wrap:balance]">
            Trois applications conçues pour le fondamental au Mali
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Découvrez les premiers outils en cours de préparation, utilisables avec ou sans connexion internet. Vous pouvez tester un aperçu de chaque projet dès maintenant.
          </p>
        </div>

        {/* 3 Project Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {UPCOMING_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between bg-white border border-slate-200/90 rounded-2xl overflow-hidden hover:border-slate-300 transition-colors"
            >
              {/* Subtle top hairline bar */}
              <div className={`h-1.5 w-full ${getAccentTopBar(project.accentColor)}`} />

              <div className="p-6 sm:p-7 flex-1 flex flex-col">
                {/* Clean unboxed metadata kicker (no pill capsules) */}
                <div className="flex items-center justify-between gap-3">
                  <div className={`inline-flex items-center gap-1.5 text-xs font-semibold ${getStatusColor(project.accentColor)}`}>
                    <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{project.status}</span>
                    <span className="text-slate-400" aria-hidden="true">·</span>
                    <span className="text-slate-600 font-medium">{project.audience}</span>
                  </div>
                  <span className="text-xs font-semibold text-slate-400 tabular-nums">
                    {project.index}
                  </span>
                </div>

                {/* Icon & Title */}
                <div className="mt-5 flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
                    {getProjectIcon(project.id)}
                  </div>
                  <h3 className="font-display text-xl font-bold leading-snug text-[#0F2942]">
                    {project.title}
                  </h3>
                </div>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600">
                  {project.description}
                </p>

                {/* Concrete highlights */}
                <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card footer actions */}
              <div className="px-6 sm:px-7 py-4 border-t border-slate-100 flex items-center justify-between gap-3 bg-slate-50/50">
                <button
                  type="button"
                  onClick={() => onPreviewProject(project)}
                  className="inline-flex items-center gap-2 py-2 px-3.5 text-sm font-semibold text-[#0F2942] bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Eye className="w-4 h-4" aria-hidden="true" />
                  <span>Aperçu</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNotifyProject(project.id)}
                  className="inline-flex items-center gap-1.5 py-2 px-3 text-sm font-semibold text-emerald-700 hover:text-emerald-800 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Être averti</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
