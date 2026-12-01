import { FormEvent, useEffect, useState } from 'react';
import { Check, CheckCircle2, Copy, Mail, MessageCircle, Phone, Send } from 'lucide-react';
import { ProjectId, UPCOMING_PROJECTS } from '../data/projects';

type FormMode = 'idee' | 'lancement';

interface ContactSectionProps {
  preselectedProjectId: ProjectId | null;
  preselectedMode: FormMode | null;
}

interface SavedSubmission {
  id: string;
  mode: FormMode;
  name: string;
  email: string;
  locality: string;
  level: string;
  projectChoice: string;
  message: string;
  createdAt: string;
}

const STORAGE_KEY = 'mamadou_elkathib_suggestions_mali_v1';
const CONTACT_EMAIL = 'elkathib2011@gmail.com';
const CONTACT_PHONE_RAW = '+22375345862';
const CONTACT_PHONE_DISPLAY = '+223 75 34 58 62';
const WHATSAPP_NUMBER = '22375345862';
const WHATSAPP_DEFAULT_MESSAGE =
  "Bonjour Mamadou Elkathib, je suis enseignant(e) au Mali et j'ai une suggestion d'application.";
const EMAIL_FORM_SUBJECT = 'Suggestion application éducative - Mamadou Elkathib';

const MALI_LOCALITIES = [
  'District de Bamako',
  'Koulikoro',
  'Kayes',
  'Sikasso',
  'Ségou',
  'Mopti',
  'Tombouctou',
  'Gao',
  'Kidal',
  'Taoudénit',
  'Ménaka',
  'Bougouni',
  'Dioïla',
  'Koutiala',
  'San',
  'Nioro du Sahel',
  'Kita',
  'Bandiagara',
  'Douentza',
  'Autre localité du Mali',
];

const MALI_LEVELS = [
  '1re année (1er cycle)',
  '2e année (1er cycle)',
  '3e année (1er cycle)',
  '4e année (1er cycle)',
  '5e année (1er cycle)',
  '6e année (1er cycle)',
  'Classe multigrade',
  'Direction d’école fondamentale',
  'Conseiller pédagogique / CAP',
];

export function ContactSection({
  preselectedProjectId,
  preselectedMode,
}: ContactSectionProps) {
  const [mode, setMode] = useState<FormMode>('idee');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [locality, setLocality] = useState('District de Bamako');
  const [level, setLevel] = useState('3e année (1er cycle)');
  const [projectChoice, setProjectChoice] = useState<string>('assistant-preparation');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SavedSubmission | null>(null);
  const [copiedDirect, setCopiedDirect] = useState(false);

  useEffect(() => {
    if (preselectedMode) {
      setMode(preselectedMode);
    }
    if (preselectedProjectId) {
      setProjectChoice(preselectedProjectId);
    }
  }, [preselectedProjectId, preselectedMode]);

  const getProjectLabel = (choice: string) => {
    if (choice === 'nouvelle-idee') return 'Nouvelle idée d’application';
    return UPCOMING_PROJECTS.find((p) => p.id === choice)?.shortTitle ?? 'Toutes les applications';
  };

  const buildDirectSummaryText = (entry?: SavedSubmission | null) => {
    if (entry) {
      const actionLabel =
        entry.mode === 'idee' ? 'Suggestion d’enseignant' : 'Inscription au lancement';
      return `Bonjour Mamadou Elkathib,\n\nObjet : ${actionLabel} (${getProjectLabel(entry.projectChoice)})\nNom : ${entry.name}\nLocalité : ${entry.locality}\nClasse / Fonction : ${entry.level}\nE-mail : ${entry.email}${
        entry.message ? `\n\nMessage :\n${entry.message}` : ''
      }`;
    }
    return WHATSAPP_DEFAULT_MESSAGE;
  };

  const buildWhatsAppUrl = (text: string) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

  const buildMailtoUrl = (subject: string, body: string) =>
    `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setError('Veuillez indiquer votre nom ou prénom.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Veuillez saisir une adresse e-mail valide.');
      return;
    }

    if (mode === 'idee' && trimmedMessage.length < 10) {
      setError('Décrivez votre besoin ou votre suggestion en quelques mots (minimum 10 caractères).');
      return;
    }

    const record: SavedSubmission = {
      id: `${Date.now()}`,
      mode,
      name: trimmedName,
      email: trimmedEmail,
      locality,
      level,
      projectChoice,
      message: trimmedMessage,
      createdAt: new Date().toISOString(),
    };

    try {
      const existingRaw = localStorage.getItem(STORAGE_KEY);
      const existing: SavedSubmission[] = existingRaw ? JSON.parse(existingRaw) : [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([record, ...existing].slice(0, 20)));
    } catch {
      // Ignore storage errors cleanly
    }

    const emailBody = buildDirectSummaryText(record);
    const mailtoUrl = buildMailtoUrl(EMAIL_FORM_SUBJECT, emailBody);

    setSubmitted(record);
    setName('');
    setEmail('');
    setMessage('');

    // Open default email client directly with pre-filled recipient, subject, and body
    window.location.href = mailtoUrl;
  };

  const handleCopyMessage = async () => {
    const text = buildDirectSummaryText(submitted);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedDirect(true);
      window.setTimeout(() => setCopiedDirect(false), 2500);
    } catch {
      setCopiedDirect(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-22 bg-white border-t border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left column: Invitation for Bamako & Mali regions + Direct WhatsApp / Call / Email */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-amber-700 tracking-tight mb-3">
              Contact & Suggestions · Bamako et régions
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F2942] [text-wrap:balance]">
              Construisons ces outils avec les maîtres du Mali
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Que vous exerciez dans le District de Bamako ou dans les régions du Mali, partagez les réalités de votre école fondamentale (effectifs, cahier journal, compositions, besoin hors connexion) pour façonner ces applications avec nous.
            </p>

            {/* Direct Contact Buttons */}
            <div className="mt-8 pt-6 border-t border-slate-200 space-y-3">
              <p className="text-sm font-semibold text-[#0F2942]">
                Contact direct et rapide
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href={buildWhatsAppUrl(WHATSAPP_DEFAULT_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-5 py-3 text-sm font-semibold text-white bg-emerald-700 rounded-xl hover:bg-emerald-800 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Écrire sur WhatsApp ({CONTACT_PHONE_DISPLAY})</span>
                </a>

                <a
                  href={`tel:${CONTACT_PHONE_RAW}`}
                  className="inline-flex items-center justify-center gap-2.5 px-5 py-3 text-sm font-semibold text-[#0F2942] bg-slate-50 border border-slate-300 rounded-xl hover:bg-slate-100 transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Appeler directement ({CONTACT_PHONE_DISPLAY})</span>
                </a>

                <a
                  href={buildMailtoUrl(EMAIL_FORM_SUBJECT, WHATSAPP_DEFAULT_MESSAGE)}
                  className="inline-flex items-center justify-center gap-2.5 px-5 py-3 text-sm font-semibold text-[#0F2942] bg-slate-50 border border-slate-300 rounded-xl hover:bg-slate-100 transition-colors whitespace-nowrap"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Envoyer un e-mail ({CONTACT_EMAIL})</span>
                </a>
              </div>
              <p className="text-xs text-slate-500">
                Échanges ouverts avec les maîtres, directeurs d’école et conseillers pédagogiques de tout le Mali.
              </p>
            </div>
          </div>

          {/* Right column: Suggestion & Launch Notification Form */}
          <div className="lg:col-span-7">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8">
              {submitted ? (
                <div className="space-y-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#0F2942]">
                        Merci {submitted.name}, votre messagerie va s’ouvrir
                      </h3>
                      <p className="mt-1.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                        Votre message destiné à <strong>{CONTACT_EMAIL}</strong> est prêt avec le sujet « {EMAIL_FORM_SUBJECT} ». Si votre application de messagerie ne s’est pas ouverte automatiquement, utilisez les boutons ci-dessous.
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200 space-y-3">
                    <p className="text-xs font-semibold text-slate-600">
                      Envoyer directement ou copier votre message :
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <a
                        href={buildMailtoUrl(
                          EMAIL_FORM_SUBJECT,
                          buildDirectSummaryText(submitted)
                        )}
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0F2942] rounded-lg hover:bg-[#163859] transition-colors"
                      >
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        <span>Ouvrir la messagerie ({CONTACT_EMAIL})</span>
                      </a>
                      <a
                        href={buildWhatsAppUrl(buildDirectSummaryText(submitted))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Envoyer par WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                      >
                        {copiedDirect ? (
                          <>
                            <Check className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                            <span>Copié</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" aria-hidden="true" />
                            <span>Copier</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setSubmitted(null)}
                      className="text-sm font-semibold text-[#0F2942] hover:underline underline-offset-4 cursor-pointer"
                    >
                      Envoyer une autre suggestion
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Interactive mode selector */}
                  <div>
                    <span className="block text-sm font-semibold text-[#0F2942] mb-2">
                      Que souhaitez-vous faire ?
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-1 bg-slate-200/70 rounded-xl">
                      <button
                        type="button"
                        onClick={() => {
                          setMode('idee');
                          setError(null);
                        }}
                        className={`py-2.5 px-4 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                          mode === 'idee'
                            ? 'bg-white text-[#0F2942] shadow-xs'
                            : 'text-slate-600 hover:text-[#0F2942]'
                        }`}
                      >
                        Partager un besoin / une idée
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setMode('lancement');
                          setError(null);
                        }}
                        className={`py-2.5 px-4 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                          mode === 'lancement'
                            ? 'bg-white text-[#0F2942] shadow-xs'
                            : 'text-slate-600 hover:text-[#0F2942]'
                        }`}
                      >
                        Être informé du lancement
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-slate-700 mb-1.5"
                      >
                        Nom et prénom
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ex. : Seydou Keïta"
                        className="w-full px-3.5 py-2.5 text-sm sm:text-base bg-white border border-slate-300 rounded-xl text-[#0F2942] placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-slate-700 mb-1.5"
                      >
                        Adresse e-mail
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nom@exemple.ml"
                        className="w-full px-3.5 py-2.5 text-sm sm:text-base bg-white border border-slate-300 rounded-xl text-[#0F2942] placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-locality"
                        className="block text-sm font-medium text-slate-700 mb-1.5"
                      >
                        Ville ou région (Mali)
                      </label>
                      <select
                        id="contact-locality"
                        value={locality}
                        onChange={(e) => setLocality(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm sm:text-base bg-white border border-slate-300 rounded-xl text-[#0F2942] focus:border-emerald-600 focus:outline-none"
                      >
                        {MALI_LOCALITIES.map((loc) => (
                          <option key={loc} value={loc}>
                            {loc}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-level"
                        className="block text-sm font-medium text-slate-700 mb-1.5"
                      >
                        Classe ou fonction (1er cycle)
                      </label>
                      <select
                        id="contact-level"
                        value={level}
                        onChange={(e) => setLevel(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm sm:text-base bg-white border border-slate-300 rounded-xl text-[#0F2942] focus:border-emerald-600 focus:outline-none"
                      >
                        {MALI_LEVELS.map((lvl) => (
                          <option key={lvl} value={lvl}>
                            {lvl}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-project"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      Application concernée
                    </label>
                    <select
                      id="contact-project"
                      value={projectChoice}
                      onChange={(e) => setProjectChoice(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm sm:text-base bg-white border border-slate-300 rounded-xl text-[#0F2942] focus:border-emerald-600 focus:outline-none"
                    >
                      {UPCOMING_PROJECTS.map((proj) => (
                        <option key={proj.id} value={proj.id}>
                          {proj.shortTitle}
                        </option>
                      ))}
                      <option value="nouvelle-idee">Nouvelle idée d’application</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      {mode === 'idee'
                        ? 'Vos besoins en classe ou suggestions'
                        : 'Précisions complémentaires (facultatif)'}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        mode === 'idee'
                          ? 'Ex. : J’ai 75 élèves en 4e année à Sikasso et j’aimerais gagner du temps sur le calcul des moyennes de composition et les fiches de lecture...'
                          : 'Ex. : Prévenez-moi dès que l’assistant pour le cahier journal sera prêt pour la rentrée.'
                      }
                      className="w-full px-3.5 py-2.5 text-sm sm:text-base bg-white border border-slate-300 rounded-xl text-[#0F2942] placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none resize-y"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="text-sm font-medium text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5"
                    >
                      {error}
                    </p>
                  )}

                  <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-[#0F2942] rounded-xl hover:bg-[#163859] active:scale-[0.98] transition-all cursor-pointer"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {mode === 'idee' ? 'Envoyer ma suggestion' : 'M’inscrire au lancement'}
                      </span>
                    </button>

                    <span className="text-xs text-slate-500">
                      Aucune publicité · Vos coordonnées restent confidentielles.
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
