import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Build, part } from '@/components/build';
import { skillGroups, timeline } from '@/data/portfolio';
import { SKILL_COUNT } from '@/data/portfolio-v2';

export function TrackRecordSection() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section
      id="track-record"
      data-section="track-record"
      className="py-section border-b border-outline-variant bg-surface"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-page-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-gutter-lg">
            <Build className="w-fit" bodyClassName="flex flex-col gap-gutter-sm" tone="purple">
              <span className="font-label text-label-sm uppercase text-accent">
                03 — Skills &amp; Experience
              </span>
              <h2 className="font-display text-display-lg-mobile lg:text-display-lg uppercase leading-none">
                <span className="text-on-surface block">Fast Hands.</span>
                <span className="text-accent block">Real Results.</span>
              </h2>
            </Build>

            <Build radius={4} tone="cyan">
              <article
                data-inspect-id="track-metric"
                className="inspector-box bg-surface-container-low border border-outline-variant rounded-sm p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-md"
              >
                <div className="flex items-end gap-gutter-md">
                  <span className="font-display text-[76px] sm:text-display-xl text-accent leading-none tabular-nums">
                    {SKILL_COUNT}
                  </span>
                  <span className="font-body text-body-md text-on-surface-variant pb-2">
                    tools across {skillGroups.length} layers of the stack
                  </span>
                </div>
                <dl className="flex flex-col gap-gutter-md pt-gutter-md border-t border-outline-variant">
                  {skillGroups.map((group, i) => (
                    <div key={group.id} style={part(i + 2)} className="part flex flex-col gap-1">
                      <dt className="font-label text-label-sm uppercase text-on-surface">{group.title}</dt>
                      <dd className="font-body text-body-md text-on-surface-variant text-pretty">
                        {group.skills.map((s) => s.name).join(', ')}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            </Build>
          </div>

          <div className="lg:col-span-7 flex flex-col">
            <Build
              className="flex flex-1 flex-col"
              bodyClassName="flex flex-1 flex-col"
              radius={4}
              tone="teal"
            >
              <div
                data-inspect-id="track-timeline"
                className="inspector-box bg-surface-container border border-outline-variant rounded-sm divide-y divide-outline-variant flex-1 flex flex-col justify-between"
              >
                {timeline.map((item, i) => {
                  const isExpanded = expanded === item.title;
                  return (
                    <div
                      key={item.title}
                      className="flex flex-1 flex-col justify-center hover:bg-surface-container-high/60 transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => setExpanded(isExpanded ? null : item.title)}
                        aria-expanded={isExpanded}
                        data-cursor-hint={isExpanded ? 'Collapse' : 'View Details'}
                        className="w-full p-gutter-lg flex items-center justify-between gap-gutter-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
                      >
                        <span style={part(i + 1)} className="part flex flex-col gap-gutter-xs">
                          <span className="font-body text-headline-sm text-on-surface">{item.title}</span>
                          <span className="font-label text-label-sm uppercase text-on-surface-variant">
                            {item.place}
                          </span>
                        </span>
                        <span className="flex items-center gap-gutter-md shrink-0 max-w-[45%]">
                          <span className="font-headline text-[20px] sm:text-[28px] text-accent text-right leading-none">
                            {item.period}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 shrink-0 transition-transform ${
                              isExpanded ? 'rotate-180 text-accent' : 'text-on-surface-variant'
                            }`}
                            aria-hidden="true"
                          />
                        </span>
                      </button>

                      {isExpanded && (
                        <div className="px-gutter-lg pb-gutter-lg flex flex-col gap-gutter-sm border-t border-outline-variant/50 bg-surface-container-low/60">
                          <p className="font-body text-body-md text-on-surface pt-gutter-md text-pretty">
                            {item.summary}
                          </p>
                          <ul className="flex flex-col gap-1.5 list-disc pl-5">
                            {item.details.map((detail) => (
                              <li key={detail} className="font-body text-body-md text-on-surface-variant">
                                {detail}
                              </li>
                            ))}
                          </ul>
                          <p className="pt-gutter-xs text-on-surface-variant font-label text-label-sm">
                            {item.tags.join(' · ')}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </Build>
          </div>
        </div>
      </div>
    </section>
  );
}
