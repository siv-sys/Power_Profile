"use client";

import { useEffect, useRef } from "react";
import { mountCursor } from "@/lib/builder";

/** The arrow's gradient, from tip to tail, and its outer edge. Change these to recolour the cursor. */
const colors = { from: "#8b3dff", middle: "#3f7bff", to: "#22e0ee", edge: "#1b0f52" };

const helpers = ["purple", "cyan", "blue", "teal"] as const;
const ARROW = "M6 4 6 98 28 77 43 111 68 100 52 67 80 64Z";
/** The margins put the arrow's tip exactly on the click point. */
const shape = "absolute top-0 left-0 -mt-[1.2px] -ml-[1.9px] h-[36.5px] w-[26px] origin-[1.9px_1.2px] overflow-visible opacity-0 will-change-transform";

/** A gradient arrow, plus four small ones that trail it and build the page. Movement lives in lib/builder.ts. */
export function ArrowCursor() {
  const box = useRef<HTMLDivElement>(null);
  const main = useRef<SVGSVGElement>(null);

  useEffect(() => mountCursor([...box.current!.querySelectorAll<SVGElement>("[data-helper]")], main.current!), []);

  return (
    <div ref={box} aria-hidden className="pointer-events-none fixed inset-0 z-[100] overflow-hidden">
      {helpers.map((tone, i) => (
        <svg key={tone} data-helper data-tone={tone} viewBox="0 0 84 118" className={`${shape} text-tone drop-shadow-[0_0_7px_var(--tone)]`} style={{ zIndex: helpers.length - i }}>
          <path d={ARROW} fill="currentColor" fillOpacity=".55" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" />
        </svg>
      ))}
      <svg ref={main} viewBox="0 0 84 118" className={`${shape} z-10 drop-shadow-[0_3px_7px_rgb(63_123_255/0.65)]`}>
        <defs>
          <linearGradient id="cursor-fill" x1="10" y1="4" x2="52" y2="108" gradientUnits="userSpaceOnUse">
            <stop offset="0.08" stopColor={colors.from} />
            <stop offset="0.52" stopColor={colors.middle} />
            <stop offset="0.95" stopColor={colors.to} />
          </linearGradient>
        </defs>
        <path d={ARROW} fill="none" stroke={colors.edge} strokeWidth="16" strokeLinejoin="miter" />
        <path d={ARROW} fill="url(#cursor-fill)" stroke="#fff" strokeWidth="6.5" strokeLinejoin="miter" />
      </svg>
    </div>
  );
}
