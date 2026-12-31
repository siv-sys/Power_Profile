import { Build, part } from '@/components/build';
import { profile } from '@/data/portfolio';
import { ABOUT_META } from '@/data/portfolio-v2';

export function AboutSection() {
  return (
    <section
      id="about"
      data-section="about"
      className="py-section border-b border-outline-variant bg-surface"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-page-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <Build radius={4} tone="cyan">
              <article
                data-inspect-id="about-title"
                className="inspector-box bg-surface-container border border-outline-variant rounded-sm p-gutter-lg"
              >
                <span className="font-label text-label-sm uppercase text-accent block mb-2">01 — About</span>
                <h2 className="font-body text-headline-md text-on-surface">Background &amp; Goals</h2>
              </article>
            </Build>

            <Build radius={4} tone="teal">
              <div
                data-inspect-id="about-meta"
                className="inspector-box bg-surface-container-low border border-outline-variant rounded-sm divide-y divide-outline-variant"
              >
                {ABOUT_META.map((row, i) => (
                  <div
                    key={row.label}
                    style={part(i)}
                    className="part px-gutter-lg py-3 flex items-center justify-between gap-gutter-md"
                  >
                    <span className="font-label text-label-sm uppercase text-on-surface-variant shrink-0">
                      {row.label}
                    </span>
                    <span className="font-body text-body-sm text-on-surface text-right">{row.value}</span>
                  </div>
                ))}
              </div>
            </Build>
          </div>

          <div className="lg:col-span-8">
            <Build radius={4} tone="purple">
              <div
                data-inspect-id="about-manifesto"
                className="inspector-box bg-surface-container-low border border-outline-variant rounded-sm p-gutter-lg sm:p-gutter-xl"
              >
                <p className="font-body text-[20px] sm:text-headline-md text-on-surface leading-relaxed text-pretty">
                  {profile.intro} <span className="text-accent font-semibold">{profile.goal}</span>{' '}
                  <span className="text-on-surface-variant">
                    {profile.availabilityDetail.replace(/^Yes\. /, '')}
                  </span>
                </p>
              </div>
            </Build>
          </div>
        </div>
      </div>
    </section>
  );
}
