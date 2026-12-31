import { ArrowUpRight } from 'lucide-react';
import { Build, part } from '@/components/build';
import { projects, type Project } from '@/data/portfolio';
import { highlight, PROJECT_INSPECT_IDS } from '@/data/portfolio-v2';

const tones = ['purple', 'teal', 'blue', 'cyan'] as const;

interface WorkSectionProps {
  onSelectProject: (project: Project) => void;
}

export function WorkSection({ onSelectProject }: WorkSectionProps) {
  return (
    <section
      id="work"
      data-section="work"
      className="py-section border-b border-outline-variant bg-surface relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-page-margin flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
          <Build className="lg:col-span-7 w-fit" tone="purple">
            <span className="font-label text-label-sm uppercase text-accent block mb-2">
              02 — Selected Work
            </span>
            <h2 className="font-display text-display-lg-mobile lg:text-display-lg uppercase leading-none">
              <span className="text-on-surface block">Things I&apos;ve</span>
              <span className="text-accent block">Built.</span>
            </h2>
          </Build>
          <Build className="lg:col-span-5 w-fit lg:justify-self-end" tone="blue">
            <p className="lg:text-right font-body text-body-md text-on-surface-variant text-pretty">
              From exam platforms and chat bots to online shops and stock control.
            </p>
          </Build>
        </div>

        {projects.map((project, index) => (
          <Build key={project.slug} radius={4} tone={tones[index % tones.length]}>
            <article
              data-inspect-id={PROJECT_INSPECT_IDS[index]}
              data-cursor-hint={`Inspect ${project.title}`}
              onClick={() => onSelectProject(project)}
              className="inspector-box group bg-surface-container border border-outline-variant hover:border-accent rounded-sm p-gutter-lg flex flex-col gap-gutter-lg transition-colors cursor-pointer"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
                <div className="lg:col-span-4 flex items-center gap-gutter-md">
                  <span
                    aria-hidden="true"
                    className="inline-block w-2.5 h-2.5 rounded-full bg-accent shrink-0"
                  />
                  <h3 className="font-headline text-headline-lg text-on-surface uppercase leading-none">
                    {project.title}
                  </h3>
                </div>

                <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {project.summary}
                  </p>
                  <div className="flex flex-wrap items-center gap-gutter-sm">
                    {project.stack.map((tech, i) => (
                      <span
                        key={tech}
                        style={part(i + 2)}
                        className="part inline-flex items-center px-3 py-1 rounded-full bg-surface-container-high border border-outline-variant text-on-surface-variant font-label text-label-sm whitespace-nowrap"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-3 flex items-center justify-between lg:justify-end gap-gutter-lg">
                  <div className="flex flex-col gap-1 lg:items-end lg:text-right">
                    <span className="font-headline text-[24px] text-on-surface leading-none">
                      {highlight(project)}
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">{project.category}</span>
                  </div>
                  <button
                    type="button"
                    aria-label={`Open ${project.title} details`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProject(project);
                    }}
                    className="inline-flex items-center justify-center w-9 h-9 shrink-0 rounded-full bg-surface-container-high text-on-surface border border-outline-variant group-hover:bg-primary group-hover:text-on-primary group-hover:border-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {index === 0 && project.details && (
                <ul className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md p-gutter-md rounded-sm bg-surface-container-lowest border border-outline-variant">
                  {project.details.map((detail, i) => (
                    <li
                      key={detail}
                      style={part(i + 3)}
                      className="part p-gutter-md rounded-sm bg-surface-container-low border border-outline-variant flex flex-col gap-gutter-xs"
                    >
                      <span
                        className={`font-label text-label-sm ${i === 0 ? 'text-accent' : 'text-on-surface'}`}
                      >
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="font-body text-body-sm text-on-surface-variant">{detail}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          </Build>
        ))}
      </div>
    </section>
  );
}
