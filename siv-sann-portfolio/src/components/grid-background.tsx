"use client";

import { useEffect, useRef } from "react";

/** A faint grid across the page, with the cells near the cursor lit up. */
export function GridBackground() {
  const lit = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        lit.current?.style.setProperty("--x", `${e.clientX}px`);
        lit.current?.style.setProperty("--y", `${e.clientY}px`);
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <div className="absolute inset-0 bg-[radial-gradient(60rem_40rem_at_85%_0%,rgb(91_90_255/0.22),transparent_65%),radial-gradient(50rem_36rem_at_0%_70%,rgb(34_160_238/0.12),transparent_65%)]" />
      <div className="grid-lines absolute inset-0 [--line:rgb(148_170_230/0.07)]" />
      <div
        ref={lit}
        className="grid-lines absolute inset-0 [--line:rgb(103_232_249/0.34)] [--x:-400px] [--y:-400px] [mask-image:radial-gradient(260px_at_var(--x)_var(--y),#000,transparent)]"
      />
    </div>
  );
}
