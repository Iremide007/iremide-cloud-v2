import { useState } from 'react';
import { CertificationsSection } from '@/src/components/CertificationsSection';
import { CliTerminal } from '@/src/components/CliTerminal';
import { ContactFooter } from '@/src/components/ContactFooter';
import { ExperienceSection } from '@/src/components/ExperienceSection';
import { Header } from '@/src/components/Header';
import { Hero } from '@/src/components/Hero';
import { PostMortemsSection } from '@/src/components/PostMortemsSection';
import { ProjectsSection } from '@/src/components/ProjectsSection';
import { ResumeModal } from '@/src/components/ResumeModal';

export default function App() {
  const [mode, setMode] = useState<'gui' | 'cli'>('gui');
  const [resumeOpen, setResumeOpen] = useState(false);
  const [defaultTabSignal, setDefaultTabSignal] = useState<{
    tab: 'overview' | 'architecture';
    nonce: number;
  }>({ tab: 'overview', nonce: 0 });

  const scrollToSection = (sectionId: string) => {
    setMode('gui');
    window.requestAnimationFrame(() => {
      if (sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handleInspectArchitecture = () => {
    setMode('gui');
    setDefaultTabSignal((prev) => ({ tab: 'architecture', nonce: prev.nonce + 1 }));
    window.requestAnimationFrame(() => {
      const el = document.getElementById('projects');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handleLaunchCli = () => {
    setMode('cli');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#090B0E] text-slate-100">
      <Header
        mode={mode}
        onNavigateSection={scrollToSection}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main className="no-print">
        {mode === 'cli' ? (
          <CliTerminal
            onExit={() => setMode('gui')}
            onOpenResume={() => setResumeOpen(true)}
          />
        ) : (
          <>
            <Hero
              onInspectArchitecture={handleInspectArchitecture}
              onLaunchCli={handleLaunchCli}
              onJumpToCertifications={() => scrollToSection('certifications')}
            />
            <ProjectsSection defaultTabSignal={defaultTabSignal} />
            <ExperienceSection />
            <PostMortemsSection />
            <CertificationsSection />
            <ContactFooter
              onLaunchCli={handleLaunchCli}
              onOpenResume={() => setResumeOpen(true)}
            />
          </>
        )}
      </main>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
