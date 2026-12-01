import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MissionSection } from './components/MissionSection';
import { UpcomingAppsSection } from './components/UpcomingAppsSection';
import { ProjectPreviewModal } from './components/ProjectPreviewModal';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectId, UpcomingProject } from './data/projects';

export default function App() {
  const [previewProject, setPreviewProject] = useState<UpcomingProject | null>(null);
  const [contactProjectId, setContactProjectId] = useState<ProjectId | null>(null);
  const [contactMode, setContactMode] = useState<'idee' | 'lancement' | null>(null);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleNavigateContact = () => {
    setContactMode('idee');
    scrollToContact();
  };

  const handleNotifyProject = (projectId: ProjectId) => {
    setContactProjectId(projectId);
    setContactMode('lancement');
    scrollToContact();
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar onNavigateContact={handleNavigateContact} />

      <main className="flex-1">
        <HeroSection />
        <MissionSection />
        <UpcomingAppsSection
          onPreviewProject={(project) => setPreviewProject(project)}
          onNotifyProject={handleNotifyProject}
        />
        <ContactSection
          preselectedProjectId={contactProjectId}
          preselectedMode={contactMode}
        />
      </main>

      <Footer />

      <ProjectPreviewModal
        project={previewProject}
        onClose={() => setPreviewProject(null)}
        onRequestNotify={handleNotifyProject}
      />
    </div>
  );
}
