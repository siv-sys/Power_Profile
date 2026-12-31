"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { skillGroups, type Level } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Build, part, SectionHeading } from "./build";

const bars: Record<Level, number> = { Daily: 3, Confident: 2, Learning: 1 };

export function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-24">
      <SectionHeading title="What I work with">
        Daily means I use it every working day. Confident means I&apos;ve shipped with it. Learning means what it says.
      </SectionHeading>
      <div className="grid gap-x-8 gap-y-12 lg:grid-cols-2">
        {skillGroups.map((g) => (
          <div key={g.id} data-tone={g.tone}>
            <Build tone={g.tone} className="w-fit pr-2">
              <h3 className="flex items-center gap-3 text-xl font-semibold">
                <span aria-hidden className="size-3.5 rotate-45 rounded-[3px] bg-tone shadow-[0_0_16px_var(--tone)]" />
                {g.title}
              </h3>
            </Build>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {g.skills.map((s) => (
                <li key={s.name}>
                  <Build tone={g.tone} radius={16} className="h-full" bodyClassName="h-full">
                    <motion.div
                      whileHover={{ y: -4 }}
                      transition={{ type: "spring", stiffness: 320, damping: 20 }}
                      className="glass glow-hover h-full rounded-2xl border p-4 hover:border-tone"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-medium">{s.name}</span>
                        <Badge variant={s.level === "Learning" ? "dashed" : "tone"}>{s.level}</Badge>
                      </div>
                      <div aria-hidden className="mt-3 grid grid-cols-3 gap-1">
                        {[1, 2, 3].map((n) => (
                          <span
                            key={n}
                            style={part(n)}
                            className={cn("grow h-1 rounded-full", n <= bars[s.level] ? "bg-tone" : "bg-white/10")}
                          />
                        ))}
                      </div>
                      <p className="mt-3 text-[14px] text-muted-foreground">{s.usedFor}</p>
                    </motion.div>
                  </Build>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
