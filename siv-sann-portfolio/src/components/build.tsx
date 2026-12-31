"use client";

import { useEffect, useRef } from "react";
import type { Tone } from "@/data/portfolio";
import { observeBuild } from "@/lib/builder";
import { cn } from "@/lib/utils";

/**
 * Wrap anything in <Build> and the cursor builds it when it scrolls into view.
 * Inside, add className="part" with style={{ "--i": n }} to bring pieces in one after another.
 */
export function Build({
  children, className, bodyClassName, tone = "cyan", radius,
}: {
  children: React.ReactNode; className?: string; bodyClassName?: string; tone?: Tone; radius?: number;
}) {
  // Plain text gets a looser outline; boxes with a radius are traced on their edge.
  const outline = radius ? "inset-0 size-full" : "-inset-x-2.5 -inset-y-1.5 h-[calc(100%+12px)] w-[calc(100%+20px)]";
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => observeBuild(root.current!), []);

  return (
    <div ref={root} data-build="wait" data-tone={tone} className={cn("build relative", className)}>
      <div className={cn("build-body", bodyClassName)}>{children}</div>
      <svg aria-hidden className={cn("build-outline pointer-events-none absolute overflow-visible text-tone", outline)}>
        <rect className="build-ghost" width="100%" height="100%" rx={radius ?? 10} />
        <rect className="build-line" width="100%" height="100%" rx={radius ?? 10} pathLength={1} />
      </svg>
    </div>
  );
}

/** Sets the order of a `part` inside a <Build>. */
export const part = (i: number) => ({ "--i": i }) as React.CSSProperties;

export function SectionHeading({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-8 max-w-2xl">
      <Build className="w-fit" tone="purple">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-[2.6rem] sm:leading-[1.1]">{title}</h2>
      </Build>
      <Build className="mt-3 w-fit" tone="blue">
        <p className="text-[17px] text-pretty text-muted-foreground">{children}</p>
      </Build>
    </div>
  );
}
