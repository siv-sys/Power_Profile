import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import photo from '@/assets/siv-sann.webp';
import { Build } from '@/components/build';
import { profile } from '@/data/portfolio';
import { CURRENT_ROLE, HERO_STATS, HeroStat, NAME_LINES, TECH_STACK } from '@/data/portfolio-v2';

function AnimatedStat({ stat }: { stat: HeroStat }) {
  const [displayValue, setDisplayValue] = useState<string>(() => {
    const formatted = stat.decimals ? stat.target.toFixed(stat.decimals) : String(stat.target);
    return `${formatted}${stat.suffix}`;
  });

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const duration = 900;
    // Counting starts once the opening animation has cleared.
    const start = performance.now() + 1600;
    let rafId = 0;

    const step = (now: number) => {
      const elapsed = Math.max(0, now - start);
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = stat.target * eased;
      const formatted = stat.decimals ? current.toFixed(stat.decimals) : String(Math.round(current));
      setDisplayValue(`${formatted}${stat.suffix}`);
      if (t < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [stat]);

  return (
    <article
      data-inspect-id={stat.inspectId}
      className="inspector-box bg-surface-container-low border border-outline-variant rounded-sm p-gutter-md h-full flex flex-col justify-between gap-gutter-xs"
    >
      <span className="font-headline text-headline-lg text-on-surface tabular-nums leading-none">
        {displayValue}
      </span>
      <span className="font-body text-body-sm text-on-surface-variant">{stat.label}</span>
    </article>
  );
}

export function HeroSection() {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [frameSize, setFrameSize] = useState<{ w: number; h: number }>({ w: 1280, h: 1024 });
  const [orbOffset, setOrbOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isFrameActive, setIsFrameActive] = useState(false);

  useEffect(() => {
    const updateSize = () => {
      setFrameSize({ w: window.innerWidth, h: window.innerHeight });
    };
    updateSize();
    window.addEventListener('resize', updateSize, { passive: true });
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  const handleFrameMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setOrbOffset({ x: Math.round(nx * 22), y: Math.round(ny * 22) });
  };

  const handleFrameLeave = () => {
    setOrbOffset({ x: 0, y: 0 });
    setIsFrameActive(false);
  };

  return (
    <section
      id="home"
      data-section="home"
      className="relative pt-8 pb-0 overflow-hidden border-b border-outline-variant"
    >
      {/* Ambient Radial Glow */}
      <div className="hero-glow absolute inset-0 pointer-events-none" aria-hidden="true" />

      {/* Perspective 3D Grid Floor */}
      <div
        className="perspective-grid-wrap absolute inset-x-0 bottom-0 h-56 pointer-events-none"
        aria-hidden="true"
      >
        <div className="perspective-grid" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-page-margin pt-4 pb-12">
        {/* Oversized PORTFOLIO Wordmark */}
        <Build className="w-fit mx-auto mb-4" tone="purple">
          <div
            className="select-none pointer-events-none flex items-baseline justify-center overflow-hidden"
            aria-hidden="true"
          >
            <span className="font-display text-[56px] sm:text-[84px] lg:text-display-xl tracking-wider uppercase leading-none display-fade">
              PORTFOL
            </span>
            <span className="font-display text-[56px] sm:text-[84px] lg:text-display-xl tracking-wider uppercase leading-none display-outline">
              IO
            </span>
          </div>
        </Build>

        {/* 3-Column Bento Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
          {/* Left Column: Identity & CTAs */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-gutter-lg">
            <Build className="w-fit" bodyClassName="flex flex-col gap-gutter-md" tone="purple">
              <span className="font-body text-body-md italic text-on-surface-variant">Hello, I&apos;m</span>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface uppercase tracking-wide leading-none">
                {NAME_LINES.map((line, i) => (
                  <span key={line} className="block">
                    {line}
                    {i === NAME_LINES.length - 1 && '.'}
                  </span>
                ))}
              </h1>
              <div className="flex items-center gap-gutter-sm">
                <span className="inline-block w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
                <span className="font-label text-label-md uppercase text-accent">{profile.title}</span>
              </div>
              <p className="font-body text-body-md text-on-surface-variant max-w-xs text-pretty">
                {profile.intro}
              </p>
            </Build>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <Build radius={4} tone="purple">
                <a
                  href="#work"
                  data-cursor-hint="View Work"
                  className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-sm bg-primary text-on-primary hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-colors ease-state-change whitespace-nowrap shrink-0"
                >
                  <span className="font-body text-label-lg">View selected work</span>
                </a>
              </Build>

              <Build radius={4} tone="cyan">
                <a
                  href="#contact"
                  data-cursor-hint="Say Hi"
                  className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-sm bg-surface-container text-on-surface border border-outline-variant hover:bg-surface-container-high hover:border-outline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-colors ease-state-change whitespace-nowrap shrink-0"
                >
                  <span className="font-body text-label-lg">Get in touch</span>
                </a>
              </Build>

              <Build radius={4} tone="teal">
                <a
                  href={profile.cv}
                  download="Siv-Sann-CV.pdf"
                  data-cursor-hint="Save PDF"
                  className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-sm bg-surface-container text-on-surface border border-outline-variant hover:bg-surface-container-high hover:border-outline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-colors ease-state-change whitespace-nowrap shrink-0"
                >
                  <span className="font-body text-label-lg">Download CV</span>
                </a>
              </Build>
            </div>
          </div>

          {/* Center Column: Focal Atmospheric Orb / Inspector Frame */}
          <div className="lg:col-span-4 flex items-center justify-center">
            <Build className="w-full h-full" bodyClassName="h-full" radius={4} tone="purple">
              <div
                ref={frameRef}
                data-inspect-id="hero-core"
                data-cursor-hint="Interactive Frame"
                onMouseMove={handleFrameMove}
                onMouseEnter={() => setIsFrameActive(true)}
                onMouseLeave={handleFrameLeave}
                onClick={() => setIsFrameActive((prev) => !prev)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setIsFrameActive((prev) => !prev);
                  }
                }}
                aria-label={`Interactive frame with a portrait of ${profile.name}`}
                className="inspector-box w-full h-full min-h-72 rounded-sm border border-outline-variant hover:border-accent/70 bg-surface-container-low/70 flex flex-col items-center justify-center p-gutter-lg relative overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-colors"
              >
                <div
                  className="w-48 h-48 rounded-full bg-primary-container/50 border border-accent/40 flex items-center justify-center relative transition-transform duration-300 ease-cursor-glide"
                  style={{
                    transform: `translate3d(${orbOffset.x * 0.55}px, ${orbOffset.y * 0.55}px, 0) scale(${isFrameActive ? 1.04 : 1})`,
                  }}
                >
                  <div
                    className="w-40 h-40 rounded-full overflow-hidden border border-on-surface/20 transition-transform duration-300 ease-cursor-glide"
                    style={{
                      transform: `translate3d(${orbOffset.x * 0.3}px, ${orbOffset.y * 0.3}px, 0)`,
                    }}
                  >
                    <Image
                      src={photo}
                      alt={`Portrait of ${profile.name}`}
                      sizes="160px"
                      quality={90}
                      priority
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="mt-gutter-md flex items-center gap-gutter-sm">
                  <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                    FRAME · {frameSize.w} × {frameSize.h}
                  </span>
                </div>
              </div>
            </Build>
          </div>

          {/* Right Column: Currently Card + 3 Stat Cards */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-gutter-md">
            <Build radius={4} tone="blue">
              <article
                data-inspect-id="hero-currently"
                className="inspector-box bg-surface-container border border-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-sm"
              >
                <header className="flex items-center justify-between gap-gutter-md">
                  <span className="font-label text-label-sm uppercase text-on-surface-variant">
                    Currently
                  </span>
                  <span className="font-label text-label-sm uppercase text-on-surface-variant">
                    {profile.location}
                  </span>
                </header>
                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-body text-headline-sm text-on-surface text-balance">
                    {CURRENT_ROLE.title}, {CURRENT_ROLE.place}
                  </h2>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                    {CURRENT_ROLE.summary}
                  </p>
                </div>
              </article>
            </Build>

            {/* 3 Stat Cards Row */}
            <div className="grid grid-cols-3 gap-gutter-sm items-stretch">
              {HERO_STATS.map((stat) => (
                <Build key={stat.id} bodyClassName="h-full" radius={4} tone="teal">
                  <AnimatedStat stat={stat} />
                </Build>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll Cue */}
        <div className="flex items-center justify-center pt-gutter-lg">
          <Build tone="cyan">
            <a
              href="#about"
              data-cursor-hint="Scroll Down"
              className="font-label text-label-sm uppercase text-on-surface-variant hover:text-accent tracking-widest transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm px-2 py-1"
            >
              Scroll to move the cursors ↓
            </a>
          </Build>
        </div>
      </div>

      {/* Bottom Tech Stack Marquee */}
      <div className="relative z-10 border-t border-outline-variant bg-surface-container-lowest py-3 overflow-hidden">
        <div className="marquee-track items-center gap-gutter-xl">
          {[0, 1].map((dupIdx) => (
            <div
              key={dupIdx}
              aria-hidden={dupIdx === 1}
              className="flex items-center gap-gutter-xl px-gutter-md"
            >
              {TECH_STACK.map((item) => (
                <div key={`${dupIdx}-${item}`} className="flex items-center gap-gutter-xl shrink-0">
                  <span className="font-headline text-headline-lg text-on-surface uppercase tracking-wide whitespace-nowrap">
                    {item}
                  </span>
                  <span className="text-accent font-label text-label-md" aria-hidden="true">
                    ♦
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
