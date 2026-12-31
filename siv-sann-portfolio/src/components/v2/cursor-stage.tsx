import { useEffect, useRef } from 'react';
import { mountWorkers } from '@/lib/builder';
import { COLLABORATOR_CURSORS, CursorWaypoint } from '@/data/portfolio-v2';

interface CursorStageProps {
  enabled: boolean;
}

function interpolateWaypoints(waypoints: CursorWaypoint[], progress: number): CursorWaypoint {
  if (progress <= waypoints[0].at) return waypoints[0];
  const last = waypoints[waypoints.length - 1];
  if (progress >= last.at) return last;

  for (let i = 0; i < waypoints.length - 1; i++) {
    const a = waypoints[i];
    const b = waypoints[i + 1];
    if (progress >= a.at && progress <= b.at) {
      const t = (progress - a.at) / Math.max(0.0001, b.at - a.at);
      const s = t * t * (3 - 2 * t);
      return {
        at: progress,
        xPct: a.xPct + (b.xPct - a.xPct) * s,
        yPct: a.yPct + (b.yPct - a.yPct) * s,
        status: t < 0.5 ? a.status : b.status,
        target: t < 0.5 ? a.target : b.target,
      };
    }
  }
  return last;
}

export function CursorStage({ enabled }: CursorStageProps) {
  const cursorElsRef = useRef<Array<HTMLDivElement | null>>([]);
  const statusElsRef = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    const inspectBoxes = Array.from(document.querySelectorAll<HTMLElement>('[data-inspect-id]'));

    if (!enabled) {
      inspectBoxes.forEach((box) => box.classList.remove('is-targeted'));
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const states = COLLABORATOR_CURSORS.map((cfg) => ({
      x: cfg.initialX,
      y: cfg.initialY,
      tx: cfg.initialX,
      ty: cfg.initialY,
    }));

    const { workers, unmount } = mountWorkers(states.length);
    let rafId = 0;

    const getScrollProgress = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      return Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const tick = () => {
      const progress = getScrollProgress();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const now = Date.now();
      const nextTargets = new Set<string>();

      COLLABORATOR_CURSORS.forEach((cfg, idx) => {
        const el = cursorElsRef.current[idx];
        const statusEl = statusElsRef.current[idx];
        if (!el) return;

        const pose = interpolateWaypoints(cfg.waypoints, progress);
        const driftX = reducedMotion ? 0 : Math.sin(now * 0.0012 + idx * 1.7) * 6;
        const driftY = reducedMotion ? 0 : Math.cos(now * 0.001 + idx * 2.1) * 5;

        const st = states[idx];
        st.tx = pose.xPct * vw + driftX;
        st.ty = pose.yPct * vh + driftY;

        const worker = workers[idx];
        if (worker.job) {
          // Busy drawing a block: follow its outline, then drift back.
          st.x = worker.x;
          st.y = worker.y;
        } else if (reducedMotion) {
          st.x = st.tx;
          st.y = st.ty;
        } else {
          st.x += (st.tx - st.x) * cfg.ease;
          st.y += (st.ty - st.y) * cfg.ease;
        }

        if (!worker.job) {
          // The cursors are hidden on small screens, where outlines draw themselves.
          Object.assign(worker, { x: st.x, y: st.y, opacity: el.offsetWidth ? 1 : 0 });
        }

        el.style.transform = `translate3d(${Math.round(st.x)}px, ${Math.round(st.y)}px, 0)`;
        const status = worker.job ? 'building' : pose.status;
        if (statusEl && statusEl.textContent !== status) {
          statusEl.textContent = status;
        }
        if (pose.target) {
          nextTargets.add(pose.target);
        }
      });

      inspectBoxes.forEach((box) => {
        const id = box.getAttribute('data-inspect-id');
        if (id && nextTargets.has(id)) {
          box.classList.add('is-targeted');
        } else {
          box.classList.remove('is-targeted');
        }
      });

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleScroll = () => {
      if (reducedMotion) tick();
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    tick();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
      unmount();
      inspectBoxes.forEach((box) => box.classList.remove('is-targeted'));
    };
  }, [enabled]);

  return (
    <div
      id="cursor-stage"
      aria-hidden="true"
      className={`hidden md:block transition-opacity duration-250 ${enabled ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
    >
      {COLLABORATOR_CURSORS.map((cursor, index) => (
        <div
          key={cursor.id}
          id={cursor.id}
          ref={(el) => {
            cursorElsRef.current[index] = el;
          }}
          className="collab-cursor flex items-start gap-1"
          style={{
            transform: `translate3d(${cursor.initialX}px, ${cursor.initialY}px, 0)`,
          }}
        >
          <svg width="18" height="20" viewBox="0 0 18 20" fill="none" className="shrink-0">
            <path
              d="M1.5 1.5L16 8.5L9.5 10.8L7.2 17.5L1.5 1.5Z"
              fill={cursor.colorHex}
              stroke="#0E0B0B"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
          <span
            className={`mt-3 px-2 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap ${cursor.badgeClass}`}
          >
            {cursor.name} ·{' '}
            <span
              ref={(el) => {
                statusElsRef.current[index] = el;
              }}
              className="cursor-status"
            >
              {cursor.initialStatus}
            </span>
          </span>
        </div>
      ))}
    </div>
  );
}
