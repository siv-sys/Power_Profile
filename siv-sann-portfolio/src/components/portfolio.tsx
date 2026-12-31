"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { ArrowCursor } from "./arrow-cursor";
import { ChatWidget } from "./chat-widget";
import { Contact } from "./contact";
import { GridBackground } from "./grid-background";
import { Hero } from "./hero";
import { Intro } from "./intro";
import { Projects } from "./projects";
import { SiteFooter, SiteHeader } from "./site-chrome";
import { Skills } from "./skills";
import { Timeline } from "./timeline";
import { FloatingVersionSwitch } from "./version-switch";

export function Portfolio() {
  const [chatOpen, setChatOpen] = useState(false);
  const [cursorsOn, setCursorsOn] = useState(true);

  return (
    <MotionConfig reducedMotion="user">
      <Intro />
      {cursorsOn && <ArrowCursor />}
      <GridBackground />
      <SiteHeader cursorsOn={cursorsOn} onToggleCursors={() => setCursorsOn((on) => !on)} />
      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        <Hero onOpenChat={() => setChatOpen(true)} />
        <Projects />
        <Skills />
        <Timeline />
        <Contact />
      </main>
      <SiteFooter />
      <FloatingVersionSwitch />
      <ChatWidget open={chatOpen} onOpenChange={setChatOpen} />
    </MotionConfig>
  );
}
