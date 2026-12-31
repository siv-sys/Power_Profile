import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { Project } from '@/data/portfolio';
import { highlight } from '@/data/portfolio-v2';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const links = [
    { label: 'Live demo', url: project.demoUrl },
    { label: 'GitHub', url: project.repoUrl },
  ].filter((link) => link.url);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-surface-dim/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-surface-container border border-outline-variant rounded-sm shadow-[0_24px_64px_rgba(0,0,0,0.75)] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-gutter-md p-gutter-lg bg-surface-container border-b border-outline-variant">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-accent uppercase">{project.category}</span>
            <h2
              id="project-modal-title"
              className="font-display text-headline-lg text-on-surface uppercase leading-none"
            >
              {project.title}
            </h2>
          </div>
          <button
            type="button"
            autoFocus
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-high border border-outline-variant text-on-surface hover:bg-primary hover:text-on-primary hover:border-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-gutter-lg flex flex-col gap-gutter-lg">
          <p className="font-headline text-[32px] text-on-surface leading-none">{highlight(project)}</p>

          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase text-accent">Overview</span>
            <p className="font-body text-body-md text-on-surface leading-relaxed text-pretty">{project.summary}</p>
          </div>

          {project.details && (
            <ul className="flex flex-col gap-2">
              {project.details.map((detail) => (
                <li key={detail} className="font-body text-body-md text-on-surface flex items-start gap-gutter-sm">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase text-on-surface-variant">Built with</span>
            <p className="font-label text-label-lg text-on-surface">{project.stack.join(' · ')}</p>
          </div>

          <div className="flex flex-wrap gap-gutter-sm pt-gutter-md border-t border-outline-variant">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-gutter-lg py-2.5 rounded-sm bg-primary text-on-primary hover:bg-primary-container font-body text-label-lg transition-colors"
              >
                {link.label} <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            ))}
            {!project.demoUrl && (
              <a
                href="#contact"
                onClick={onClose}
                className="inline-flex items-center px-gutter-lg py-2.5 rounded-sm bg-surface-container-high border border-outline-variant text-on-surface hover:border-outline font-body text-label-lg transition-colors"
              >
                Request a demo
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
