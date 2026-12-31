"use client";

import Image from "next/image";
import { ArrowDown, Bot, Download } from "lucide-react";
import photo from "@/assets/siv-sann.webp";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/portfolio";
import { Build } from "./build";
import { StackScene } from "./stack-scene";
import { Typewriter } from "./typewriter";

export function Hero({ onOpenChat }: { onOpenChat: () => void }) {
  return (
    <section id="top" className="grid items-center gap-x-8 gap-y-12 pt-10 pb-20 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[1.08fr_1fr] lg:pt-4">
      <div>
        <div className="flex flex-wrap items-center gap-4">
          <Build className="w-fit" tone="purple" radius={72}>
            <div data-tone="purple" className="neon-border size-28 rounded-full sm:size-36 p-1 shadow-[0_0_36px_-8px_var(--tone)]">
              <Image src={photo} alt={`Portrait of ${profile.name}`} sizes="144px" quality={90} priority className="size-full rounded-full object-cover" />
            </div>
          </Build>
          {profile.available && (
            <Build className="w-fit" tone="teal" radius={20}>
              <p className="glass inline-flex items-center gap-2.5 rounded-full border border-emerald-400/30 py-1.5 pr-4 pl-3 text-[15px]">
                <span className="relative flex size-2.5">
                  <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/70" />
                  <span className="relative size-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_2px_rgb(52_211_153/0.8)]" />
                </span>
                {profile.availability}
              </p>
            </Build>
          )}
        </div>
        <Build className="mt-6 w-fit" tone="purple">
          <h1 className="text-[2.15rem] leading-[1.04] font-bold tracking-[-0.035em] sm:text-6xl">
            Hi, I&apos;m <span className="whitespace-nowrap">{profile.name}</span> <span className="whitespace-nowrap">👋 —</span>{" "}
            <span className="block">{profile.title}</span>
          </h1>
        </Build>
        <Build className="mt-5">
          <Typewriter phrases={profile.typewriter} />
        </Build>
        <Build className="mt-4 w-fit" tone="blue">
          <p className="max-w-[52ch] text-[17px] leading-relaxed text-pretty text-muted-foreground">{profile.intro}</p>
        </Build>
        <div className="mt-8 flex flex-wrap gap-3">
          <Build radius={12}>
            <Button asChild size="lg">
              <a href="#work">
                Explore Work <ArrowDown aria-hidden />
              </a>
            </Button>
          </Build>
          <Build radius={12} tone="purple">
            <Button size="lg" variant="outline" onClick={onOpenChat}>
              <Bot aria-hidden /> Chat with my AI Bot
            </Button>
          </Build>
          <Build radius={12} tone="teal">
            <Button asChild size="lg" variant="outline">
              <a href={profile.cv} download="Siv-Sann-CV.pdf">
                <Download aria-hidden /> Download CV
              </a>
            </Button>
          </Build>
        </div>
      </div>
      <StackScene />
    </section>
  );
}
