import { INITIALS } from '@/data/portfolio-v2';

/** The logo's dot and rings, from the centre out. Sizes match the circle in the hero. */
const rings = [
  { size: 'size-10', look: 'bg-accent' },
  { size: 'size-28', look: 'bg-accent/30 border border-on-surface/20' },
  { size: 'size-44', look: 'bg-primary-container/50 border border-accent/60' },
];

/** Opening animation: the logo's dot lands, grows into its rings, then opens onto the page. */
export function Intro() {
  return (
    <div
      aria-hidden
      className="intro pointer-events-none fixed inset-0 z-[90] grid place-items-center overflow-hidden bg-surface"
    >
      {rings.map((ring, i) => (
        <span
          key={ring.size}
          className={`intro-ring col-start-1 row-start-1 rounded-full ${ring.size} ${ring.look}`}
          style={{ animationDelay: `${i * 0.14}s, ${0.95 + (rings.length - 1 - i) * 0.05}s` }}
        />
      ))}
      <span className="intro-initials col-start-1 row-start-1 font-headline text-headline-lg tracking-widest text-on-surface">
        {INITIALS}
      </span>
    </div>
  );
}
