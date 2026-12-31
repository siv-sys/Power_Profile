"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { profile } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Build } from "./build";
import { VersionSwitch } from "./version-switch";

const links = [
  ["Work", "#work"],
  ["Skills", "#skills"],
  ["Experience", "#experience"],
  ["Contact", "#contact"],
] as const;

function Mark() {
  return (
    <svg viewBox="0 0 32 32" className="size-8" aria-hidden>
      <path d="M16 17l11 5.5L16 28 5 22.500z" fill="#5b8cff" />
      <path d="M16 10.500l11 5.500-11 5.500L5 16z" fill="#22d3ee" />
      <path d="M16 4l11 5.500L16 15 5 9.500z" fill="#b57bff" />
    </svg>
  );
}

export function SiteHeader({ cursorsOn, onToggleCursors }: { cursorsOn: boolean; onToggleCursors: () => void }) {
  const progress = useSpring(useScroll().scrollYProgress, { stiffness: 180, damping: 30 });

  return (
    <header className="sticky top-0 z-40 border-b bg-background/75 backdrop-blur-md">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5 font-display text-lg font-semibold">
          <Mark /> <span className="max-[430px]:sr-only">{profile.name}</span>
        </a>
        <div className="flex items-center gap-3">
          <ul className="flex items-center text-[15px]">
            {links.map(([label, href]) => (
              <li key={href}>
                <a href={href} className="flex h-11 items-center rounded-lg px-2.5 text-muted-foreground transition-colors hover:text-foreground sm:px-4">{label}</a>
              </li>
            ))}
          </ul>
          {/* Visitors who ask for reduced motion never get the drawn cursor, so they don't need the button. */}
          <button
            type="button"
            onClick={onToggleCursors}
            aria-pressed={cursorsOn}
            title={cursorsOn ? "Use the normal cursor" : "Use the drawn cursors"}
            className={cn(
              "hidden h-8 min-w-24 items-center justify-center rounded-full border px-3 text-[13px] font-medium whitespace-nowrap transition-colors motion-safe:lg:inline-flex",
              cursorsOn ? "border-primary/50 bg-primary/10 text-primary hover:border-primary" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {cursorsOn ? "Cursors On" : "Cursors Off"}
          </button>
          <VersionSwitch className="hidden md:inline-flex" />
        </div>
      </nav>
      <motion.span aria-hidden style={{ scaleX: progress }} className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-linear-to-r from-[#22d3ee] via-[#5b8cff] to-[#b57bff]" />
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 pt-8 pb-28 text-[15px] text-muted-foreground sm:px-6 sm:pb-8">
        <Build><p>{profile.name}, {profile.location}</p></Build>
      </div>
    </footer>
  );
}
