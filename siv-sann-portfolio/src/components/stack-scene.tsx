"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { skillGroups, type SkillGroup, type SkillGroupId } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Build } from "./build";
import { INTRO_DELAY } from "./intro";

/** Line drawings etched on each glass plate. */
const etchings: Record<SkillGroupId, React.ReactNode> = {
  ai: (
    <>
      <path d="M50 50 22 26M50 50l30-20M50 50 26 78M50 50l28 26M22 26l58 4M26 78l52-2" />
      <circle cx="50" cy="50" r="9" fill="currentColor" fillOpacity=".5" />
      <circle cx="22" cy="26" r="5" />
      <circle cx="80" cy="30" r="5" />
      <circle cx="26" cy="78" r="5" />
      <circle cx="78" cy="76" r="5" />
    </>
  ),
  frontend: (
    <>
      <rect x="14" y="18" width="72" height="64" rx="5" />
      <path d="M14 31h72M34 31v51" />
      <circle cx="21" cy="24.5" r="1.6" />
      <circle cx="27" cy="24.5" r="1.6" />
      <rect x="41" y="39" width="38" height="17" rx="2" fill="currentColor" fillOpacity=".35" />
      <rect x="41" y="62" width="16" height="13" rx="2" />
      <rect x="63" y="62" width="16" height="13" rx="2" />
      <path d="M20 40h8M20 48h8M20 56h8" />
    </>
  ),
  backend: (
    <>
      <rect x="16" y="16" width="30" height="24" rx="3" />
      <path d="M16 24h30M16 32h30" />
      <rect x="56" y="38" width="30" height="24" rx="3" fill="currentColor" fillOpacity=".3" />
      <path d="M56 46h30M56 54h30" />
      <rect x="16" y="62" width="30" height="24" rx="3" />
      <path d="M16 70h30M16 78h30" />
      <path d="M46 28h12v10M46 74h12V62" />
    </>
  ),
  devops: (
    <>
      <rect x="16" y="18" width="68" height="17" rx="3" />
      <rect x="16" y="41" width="68" height="17" rx="3" fill="currentColor" fillOpacity=".25" />
      <rect x="16" y="64" width="68" height="17" rx="3" />
      <path d="M42 26.5h34M42 49.5h34M42 72.5h34" />
      <circle cx="24" cy="26.5" r="2.4" fill="currentColor" />
      <circle cx="32" cy="26.5" r="2.4" />
      <circle cx="24" cy="49.5" r="2.4" fill="currentColor" />
      <circle cx="32" cy="49.5" r="2.4" />
      <circle cx="24" cy="72.5" r="2.4" fill="currentColor" />
      <circle cx="32" cy="72.5" r="2.4" />
    </>
  ),
};

function Plate({
  group,
  index,
  active,
  activeIndex,
  delay,
  onSelect,
  px,
}: {
  group: SkillGroup;
  index: number;
  active: boolean;
  activeIndex: number;
  delay: number;
  onSelect: () => void;
  px: MotionValue<number>;
}) {
  const count = skillGroups.length;
  // Upper plates drift further than lower ones, which reads as depth.
  const x = useTransform(px, (v) => v * (count - index) * 7);
  // Plates above the selected one lift to open a gap over it.
  const lift = index < activeIndex ? -16 : index > activeIndex ? 10 : 0;

  return (
    <motion.div
      data-tone={group.tone}
      className="absolute left-0 h-[calc(var(--s)*0.707)] w-[calc(var(--s)*1.414)]"
      style={{ x, top: `calc(var(--step) * ${index} + 16px)`, zIndex: count - index }}
      initial={{ opacity: 0, y: -70 }}
      animate={{ opacity: 1, y: lift }}
      transition={{ type: "spring", stiffness: 120, damping: 17, delay }}
    >
      {index < count - 1 && (
        <span className="absolute top-1/2 left-1/2 h-[calc(var(--step)+18px)] w-[3px] -translate-x-1/2 overflow-hidden rounded bg-white/10">
          <span
            className="block h-2/5 w-full animate-[pulse-down_2.8s_linear_infinite] rounded bg-tone shadow-[0_0_14px_2px_var(--tone)]"
            style={{ animationDelay: `${index * 0.5}s` }}
          />
        </span>
      )}
      <div
        data-cursor
        onClick={onSelect}
        onPointerEnter={(e) => e.pointerType === "mouse" && onSelect()}
        className={cn(
          "absolute top-1/2 left-1/2 size-[var(--s)] cursor-pointer rounded-[18px] border-2 text-tone transition-[background,border-color,box-shadow] duration-300",
          active
            ? "border-tone bg-[color-mix(in_oklab,var(--tone)_34%,#0a1024_74%)] shadow-[0_0_60px_-4px_var(--tone),inset_0_0_40px_-10px_var(--tone)]"
            : "border-[color-mix(in_oklab,var(--tone)_50%,transparent)] bg-[color-mix(in_oklab,var(--tone)_12%,#0a1024_80%)]",
        )}
        style={{ transform: "translate(-50%, -50%) rotateX(60deg) rotateZ(-45deg)" }}
      >
        <svg
          viewBox="0 0 100 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          className={cn("size-full transition-opacity duration-300", active ? "opacity-100" : "opacity-55")}
        >
          {etchings[group.id]}
        </svg>
      </div>
    </motion.div>
  );
}

/** The full stack, drawn as one. Hover, tap or tab through the layers. */
export function StackScene() {
  const reduced = useReducedMotion();
  const [activeId, setActiveId] = useState<SkillGroupId>("ai");
  const activeIndex = skillGroups.findIndex((g) => g.id === activeId);
  const active = skillGroups[activeIndex];
  // Layers drop in one by one on load. After that, they respond at once.
  const [entered, setEntered] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setEntered(true), (INTRO_DELAY + 1) * 1000);
    return () => clearTimeout(timer);
  }, []);
  const area = useRef<HTMLDivElement>(null);
  const px = useSpring(useMotionValue(0), { stiffness: 90, damping: 18 });

  return (
    <div
      ref={area}
      className="mx-auto w-fit [--s:142px] [--step:58px] sm:[--s:220px] sm:[--step:76px]"
      onPointerMove={(e) => {
        if (reduced || e.pointerType !== "mouse" || !area.current) return;
        const r = area.current.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width - 0.5);
      }}
      onPointerLeave={() => px.set(0)}
    >
      <div className="relative h-[calc(var(--s)*0.707+var(--step)*3+36px)] w-[calc(var(--s)*1.414+118px)] sm:w-[calc(var(--s)*1.414+150px)]">
        <div aria-hidden>
          {skillGroups.map((g, i) => (
            <Plate
              key={g.id}
              group={g}
              index={i}
              active={g.id === activeId}
              activeIndex={activeIndex}
              delay={entered || reduced ? 0 : INTRO_DELAY + (skillGroups.length - i) * 0.07}
              onSelect={() => setActiveId(g.id)}
              px={px}
            />
          ))}
        </div>
        {skillGroups.map((g, i) => (
          <button
            key={g.id}
            type="button"
            data-tone={g.tone}
            aria-pressed={g.id === activeId}
            onClick={() => setActiveId(g.id)}
            onPointerEnter={(e) => e.pointerType === "mouse" && setActiveId(g.id)}
            className={cn(
              "absolute left-[calc(var(--s)*1.414+4px)] flex h-11 -translate-y-1/2 items-center gap-2 text-left font-display text-[14px] leading-tight transition-colors sm:text-base",
              g.id === activeId ? "text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
            style={{ top: `calc(var(--step) * ${i} + var(--s) * 0.354 + 16px)` }}
          >
            <span className={cn("h-0.5 rounded bg-tone transition-[width]", g.id === activeId ? "w-5 sm:w-7" : "w-2 sm:w-3")} />
            {g.title}
          </button>
        ))}
      </div>
      <Build tone={active.tone}>
        <div data-tone={active.tone} aria-live="polite" className="mt-3 min-h-28 max-w-[calc(var(--s)*1.414+150px)] sm:min-h-24">
          <p className="text-[15px] text-muted-foreground">{active.blurb}</p>
          <ul className="mt-2.5 flex flex-wrap gap-1.5">
            {active.skills.slice(0, 4).map((s) => (
              <li key={s.name}>
                <Badge variant="tone">{s.name}</Badge>
              </li>
            ))}
          </ul>
        </div>
      </Build>
    </div>
  );
}
