"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { timeline } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Build, SectionHeading } from "./build";

export function Timeline() {
  const [open, setOpen] = useState<number | null>(0);
  const track = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start 70%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });

  return (
    <section id="experience" className="py-16 sm:py-24">
      <SectionHeading title="Where I've worked and studied">Open an entry to see what I did there.</SectionHeading>
      <ol ref={track} className="relative space-y-4 pl-9 sm:pl-12">
        <span aria-hidden className="absolute top-3 bottom-3 left-[11px] w-0.5 rounded bg-white/10 sm:left-[15px]" />
        <motion.span
          aria-hidden
          style={{ scaleY: progress }}
          className="absolute top-3 bottom-3 left-[11px] w-0.5 origin-top rounded bg-linear-to-b from-[#22d3ee] via-[#5b8cff] to-[#b57bff] shadow-[0_0_14px_rgb(91_140_255/0.9)] sm:left-[15px]"
        />
        {timeline.map((r, i) => {
          const isOpen = open === i;
          return (
            <li key={r.title} className="relative">
              <span
                aria-hidden
                className={cn(
                  "absolute top-7 -left-[31px] size-3.5 rounded-full border-2 transition-all sm:-left-[39px]",
                  isOpen ? "border-primary bg-primary shadow-[0_0_18px_var(--primary)]" : "border-input bg-background",
                )}
              />
              <Build radius={16} tone={(["cyan", "blue", "purple", "teal"] as const)[i % 4]}>
                <div className={cn("glass rounded-2xl", isOpen ? "neon-border" : "border")} data-tone="cyan">
                  <h3>
                    <button
                      type="button"
                      id={`role-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`role-panel-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-start gap-4 rounded-2xl p-5 text-left sm:p-6"
                    >
                      <span className="flex-1">
                        <span className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                          <span className="text-xl font-semibold">{r.title}</span>
                          <span className="font-sans text-[15px] text-primary">{r.period}</span>
                        </span>
                        <span className="mt-1 block font-sans text-[15px] text-foreground/85">{r.place}</span>
                        <span className="mt-2 block font-sans text-pretty text-muted-foreground">{r.summary}</span>
                      </span>
                      <ChevronDown
                        aria-hidden
                        className={cn("mt-1 size-5 shrink-0 text-muted-foreground transition-transform", isOpen && "rotate-180")}
                      />
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`role-panel-${i}`}
                        role="region"
                        aria-labelledby={`role-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-6 sm:px-6">
                          <ul className="max-w-[68ch] list-disc space-y-2 border-t pt-4 pl-5 marker:text-primary">
                            {r.details.map((d) => (
                              <li key={d} className="leading-relaxed text-pretty">
                                {d}
                              </li>
                            ))}
                          </ul>
                          <ul className="mt-4 flex flex-wrap gap-1.5">
                            {r.tags.map((t) => (
                              <li key={t}>
                                <Badge>{t}</Badge>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Build>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
