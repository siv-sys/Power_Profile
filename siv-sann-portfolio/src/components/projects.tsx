"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Code2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { projects, type Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Build, part, SectionHeading } from "./build";
import { ProjectArt } from "./project-art";

const filters = ["All", ...new Set(projects.map((p) => p.category))];

/** Bento spans out of six columns, by how many cards are showing. */
const layouts: Record<number, number[]> = { 1: [6], 2: [3, 3], 3: [6, 3, 3], 4: [4, 2, 2, 4], 6: [4, 2, 2, 4, 3, 3], 8: [4, 2, 2, 4, 4, 2, 2, 4] };
const spanClass: Record<number, string> = { 2: "lg:col-span-2", 3: "lg:col-span-3", 4: "lg:col-span-4", 6: "lg:col-span-6" };

function ProjectCard({ project, span }: { project: Project; span: number }) {
  const reduced = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spring = { stiffness: 180, damping: 18 };
  const tilt = span > 3 ? 5 : 9;
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-tilt, tilt]), spring);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [tilt, -tilt]), spring);
  const wide = span > 3;

  return (
    <motion.article
      layout
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={spanClass[span]}
      onPointerMove={(e) => {
        if (reduced || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <Build tone={project.tone} radius={24} className="h-full" bodyClassName="h-full [perspective:1100px]">
        <motion.div
          data-tone={project.tone}
          style={{ rotateX, rotateY }}
          className={cn(
            "glass neon-border glow-hover flex h-full flex-col gap-5 rounded-3xl p-5 sm:p-6",
            wide && "sm:flex-row sm:items-stretch sm:gap-7",
          )}
        >
          <div
            style={part(0)}
            className={cn("part min-h-52 rounded-2xl bg-background/60 p-4", wide && "grid sm:w-[48%] sm:shrink-0")}
          >
            <ProjectArt kind={project.art} />
          </div>
          <div className="flex min-w-0 flex-1 flex-col">
            <h3 style={part(1)} className="part text-2xl font-semibold tracking-tight">
              {project.title}
            </h3>
            <p style={part(2)} className="part mt-1.5 font-medium text-[color-mix(in_oklab,var(--tone)_75%,white)]">
              {project.metric}
            </p>
            <p style={part(3)} className="part mt-3 leading-relaxed text-pretty text-muted-foreground">
              {project.summary}
            </p>
            {wide && project.details && (
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-pretty marker:text-tone max-sm:hidden">
                {project.details.map((d, i) => (
                  <li key={d} style={part(4 + i)} className="part">
                    {d}
                  </li>
                ))}
              </ul>
            )}
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {project.stack.map((s, i) => (
                <li key={s} style={part(5 + i)} className="part">
                  <Badge>{s}</Badge>
                </li>
              ))}
            </ul>
            <div style={part(8)} className="part mt-auto flex flex-wrap gap-2 pt-6">
              {project.demoUrl ? (
                <Button asChild variant="outline" className="px-4">
                  <a href={project.demoUrl} target="_blank" rel="noreferrer">
                    Live demo <ArrowUpRight aria-hidden />
                  </a>
                </Button>
              ) : (
                <Button asChild variant="outline" className="px-4">
                  <a href="#contact">Request a demo</a>
                </Button>
              )}
              {project.repoUrl && (
                <Button asChild variant="ghost" className="px-4">
                  <a href={project.repoUrl} target="_blank" rel="noreferrer">
                    <Code2 aria-hidden /> GitHub
                  </a>
                </Button>
              )}
            </div>
          </div>
        </motion.div>
      </Build>
    </motion.article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState("All");
  const shown = projects.filter((p) => filter === "All" || p.category === filter);
  const spans = layouts[shown.length] ?? shown.map(() => 3);

  return (
    <section id="work" className="py-16 sm:py-24">
      <SectionHeading title="Projects people can use">
        From exam platforms and chat bots to online shops and stock control.
      </SectionHeading>
      <div role="group" aria-label="Filter projects" className="mb-6 flex flex-wrap gap-2">
        {filters.map((f) => (
          <Build key={f} radius={22}>
            <button
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={cn(
                "relative h-11 rounded-full border px-5 text-[15px] transition-colors",
                filter === f
                  ? "border-transparent text-primary-foreground"
                  : "bg-white/[0.04] text-muted-foreground hover:text-foreground",
              )}
            >
              {filter === f && (
                <motion.span
                  layoutId="filter"
                  className="absolute inset-0 rounded-full bg-primary"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative font-medium">{f}</span>
            </button>
          </Build>
        ))}
      </div>
      <div className="grid gap-5 lg:grid-cols-6">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p, i) => (
            <ProjectCard key={p.slug} project={p} span={spans[i]} />
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
