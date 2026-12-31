import { useEffect, useState } from 'react';
import { VersionSwitch } from '@/components/version-switch';
import { profile } from '@/data/portfolio';
import { NAV_ITEMS } from '@/data/portfolio-v2';

interface NavbarProps {
  cursorsEnabled: boolean;
  onToggleCursors: () => void;
}

export function Navbar({ cursorsEnabled, onToggleCursors }: NavbarProps) {
  const [activeId, setActiveId] = useState<string>('home');
  const [scrollPct, setScrollPct] = useState<string>('00%');

  useEffect(() => {
    const updateScrollState = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setScrollPct(`${String(Math.round(progress * 100)).padStart(2, '0')}%`);

      const sections = document.querySelectorAll<HTMLElement>('[data-section]');
      const scrollMid = window.scrollY + window.innerHeight * 0.35;
      let nextActive = 'home';

      sections.forEach((sec) => {
        if (sec.offsetTop <= scrollMid) {
          nextActive = sec.getAttribute('data-section') || nextActive;
        }
      });

      if (window.scrollY + window.innerHeight >= doc.scrollHeight - 40) {
        nextActive = 'contact';
      }

      setActiveId(nextActive);
    };

    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });
    updateScrollState();

    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  return (
    <header className="sticky top-4 z-30 flex items-center justify-center px-gutter-md pointer-events-none">
      <nav
        aria-label="Primary portfolio navigation"
        className="pointer-events-auto inline-flex items-center gap-gutter-xs p-1.5 rounded-full bg-surface-container-high/95 backdrop-blur-sm border border-outline-variant shadow-[0_8px_24px_rgba(0,0,0,0.45)] max-w-full overflow-x-auto [scrollbar-width:none]"
      >
        <a
          href="#home"
          aria-label={`${profile.name}, home`}
          data-cursor-hint="Top"
          className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-surface-container border border-outline-variant mr-1 shrink-0 hover:border-accent transition-colors"
        >
          <span
            className={`inline-block w-2.5 h-2.5 rounded-full ${profile.available ? 'bg-accent' : 'bg-outline'}`}
          />
        </a>

        <div role="tablist" aria-label="Portfolio sections" className="inline-flex items-center gap-1 shrink-0">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(item.id)}
                className={`px-3 sm:px-4 py-1.5 rounded-full whitespace-nowrap shrink-0 transition-colors ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  isActive
                    ? 'bg-inverse-surface text-inverse-on-surface'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <span className="font-label text-label-md">{item.label}</span>
              </a>
            );
          })}
        </div>

        <div className="hidden sm:flex items-center gap-2 pl-2 pr-2 border-l border-outline-variant shrink-0">
          <span className="font-label text-label-sm text-on-surface-variant tabular-nums min-w-[34px] text-center">
            {scrollPct}
          </span>
          <button
            type="button"
            onClick={onToggleCursors}
            aria-pressed={cursorsEnabled}
            data-cursor-hint={cursorsEnabled ? 'Hide Cursors' : 'Show Cursors'}
            title={cursorsEnabled ? 'Hide the drifting cursors' : 'Show the drifting cursors'}
            className={`hidden md:inline-flex items-center px-2 py-1 rounded-full font-label text-[11px] whitespace-nowrap shrink-0 border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
              cursorsEnabled
                ? 'border-accent/50 bg-primary-container/40 text-on-primary-container hover:border-accent'
                : 'border-outline-variant bg-surface-container text-on-surface-variant hover:text-on-surface'
            }`}
          >
            {cursorsEnabled ? 'Cursors On' : 'Cursors Off'}
          </button>
        </div>

        <VersionSwitch className="hidden md:inline-flex" />
      </nav>
    </header>
  );
}
