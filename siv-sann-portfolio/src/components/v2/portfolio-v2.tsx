'use client';

import { useState } from 'react';
import { FloatingVersionSwitch } from '@/components/version-switch';
import type { Project } from '@/data/portfolio';
import { AboutSection } from './about-section';
import { ContactFooter } from './contact-footer';
import { ContactModal } from './contact-modal';
import { CursorStage } from './cursor-stage';
import { HeroSection } from './hero-section';
import { Intro } from './intro';
import { Navbar } from './navbar';
import { PointerReticle } from './pointer-reticle';
import { ProjectModal } from './project-modal';
import { TrackRecordSection } from './track-record-section';
import { WorkSection } from './work-section';

export function PortfolioV2() {
  const [cursorsEnabled, setCursorsEnabled] = useState(true);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div
      data-version="v2"
      className="min-h-screen flex flex-col bg-surface text-on-surface font-body relative selection:bg-primary selection:text-on-primary"
    >
      <Intro />
      <CursorStage enabled={cursorsEnabled} />
      <PointerReticle />

      <Navbar
        cursorsEnabled={cursorsEnabled}
        onToggleCursors={() => setCursorsEnabled((prev) => !prev)}
      />

      <main className="flex-1 flex flex-col">
        <HeroSection />
        <AboutSection />
        <WorkSection onSelectProject={setSelectedProject} />
        <TrackRecordSection />
      </main>

      <ContactFooter onOpenMessageModal={() => setContactOpen(true)} />
      <FloatingVersionSwitch />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
