const tones = ["teal", "blue", "cyan", "purple"] as const;

/** How long the hero stack waits, in seconds, while the intro plays. */
export const INTRO_DELAY = 1;

/** Opening animation: four layers drop into a stack, then open onto the page. Pure CSS, so it always clears. */
export function Intro() {
  return (
    <div aria-hidden className="intro pointer-events-none fixed inset-0 z-[90] grid place-items-center overflow-hidden bg-background">
      <div className="relative h-24 w-48">
        {tones.map((t, i) => (
          <svg
            key={t}
            data-tone={t}
            viewBox="0 0 200 100"
            className="intro-layer absolute inset-0 overflow-visible text-tone drop-shadow-[0_0_18px_var(--tone)]"
            style={{ "--rest": `${(1.5 - i) * 26}px`, "--out": `${(1.5 - i) * 330}px`, animationDelay: `${i * 0.09}s, 0.95s` } as React.CSSProperties}
          >
            <path d="M100 4 196 50 100 96 4 50Z" fill="currentColor" fillOpacity=".24" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          </svg>
        ))}
      </div>
    </div>
  );
}
