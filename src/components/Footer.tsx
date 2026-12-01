import { Mail, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200/80 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div>
          <a
            href="#accueil"
            className="font-display text-base font-bold text-[#0F2942]"
          >
            Mamadou Elkathib
          </a>
          <p className="mt-1 text-sm text-slate-600">
            © 2026 Mamadou Elkathib - Solutions numériques pour l’école fondamentale au Mali
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 text-sm font-medium text-slate-700">
          <a
            href="tel:+22375345862"
            className="inline-flex items-center gap-2 hover:text-[#0F2942] transition-colors whitespace-nowrap"
          >
            <Phone className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
            <span className="tabular-nums">+223 75 34 58 62</span>
          </a>

          <a
            href="mailto:elkathib2011@gmail.com"
            className="inline-flex items-center gap-2 hover:text-[#0F2942] transition-colors whitespace-nowrap"
          >
            <Mail className="w-4 h-4 text-[#0F2942] shrink-0" aria-hidden="true" />
            <span>elkathib2011@gmail.com</span>
          </a>
        </div>

        <nav
          aria-label="Liens de pied de page"
          className="flex flex-wrap items-center gap-6 text-sm font-medium text-slate-600"
        >
          <a href="#mission" className="hover:text-[#0F2942] transition-colors">
            Mission
          </a>
          <a href="#applications" className="hover:text-[#0F2942] transition-colors">
            Applications à venir
          </a>
          <a href="#contact" className="hover:text-[#0F2942] transition-colors">
            Contact
          </a>
        </nav>
      </div>
    </footer>
  );
}
