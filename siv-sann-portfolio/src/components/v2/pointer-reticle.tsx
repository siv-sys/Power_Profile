import { useEffect, useRef } from 'react';

export function PointerReticle() {
  const reticleRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLSpanElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const reticle = reticleRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!reticle || !ring || !label || reducedMotion) return;

    const handleMove = (e: MouseEvent) => {
      reticle.style.opacity = '1';
      reticle.style.transform = `translate3d(${e.clientX - 8}px, ${e.clientY - 8}px, 0)`;

      const target = e.target as HTMLElement | null;
      const hintEl = target?.closest?.('[data-cursor-hint]') as HTMLElement | null;
      if (hintEl) {
        ring.style.transform = 'scale(1.4)';
        label.textContent = hintEl.getAttribute('data-cursor-hint') ?? '';
        label.classList.remove('hidden');
      } else {
        ring.style.transform = 'scale(1)';
        label.classList.add('hidden');
      }
    };

    const handleLeave = () => {
      reticle.style.opacity = '0';
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <div
      ref={reticleRef}
      id="pointer-reticle"
      className="pointer-reticle hidden md:flex items-center gap-2"
      aria-hidden="true"
    >
      <span
        ref={ringRef}
        className="w-4 h-4 rounded-full border border-accent bg-surface-dim/40 transition-transform"
      />
      <span
        ref={labelRef}
        className="px-2 py-0.5 rounded-full bg-surface-container-highest border border-outline-variant font-label text-label-sm text-on-surface whitespace-nowrap hidden"
      />
    </div>
  );
}
