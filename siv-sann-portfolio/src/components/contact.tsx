"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Copy, Send } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { profile, socials } from "@/data/portfolio";
import { sendMessage, type ContactMessage, type SendResult } from "@/lib/contact";
import { cn, copyText } from "@/lib/utils";
import { Build, part, SectionHeading } from "./build";
import { Magnetic } from "./magnetic";

function CopyEmail() {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const label = { idle: "Copy email", copied: "Copied! ✅", failed: "Select and copy it" }[state];

  return (
    <Button
      type="button"
      variant="outline"
      className={cn("min-w-36 overflow-hidden", state === "copied" && "border-emerald-400/60 bg-emerald-400/10")}
      onClick={async () => {
        setState((await copyText(profile.email)) ? "copied" : "failed");
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setState("idle"), 2200);
      }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={state}
          aria-live="polite"
          className="inline-flex items-center gap-2"
          initial={{ y: 14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -14, opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          {state === "idle" && <Copy aria-hidden />}
          {label}
        </motion.span>
      </AnimatePresence>
    </Button>
  );
}

const DRAFT = "contact-draft";
type Status = "idle" | "sending" | SendResult;

const notes: Partial<Record<Status, string>> = {
  sent: "Message sent. I'll reply by email.",
  drafted: "Your email app should now be open with this message. If it isn't, copy my address and send it from there.",
  failed: "That didn't send. Copy my address and email me directly.",
};

function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  // Keep a half-written message through an accidental reload.
  useEffect(() => {
    try {
      const draft = JSON.parse(sessionStorage.getItem(DRAFT) ?? "{}") as Record<string, string>;
      for (const [name, value] of Object.entries(draft)) {
        const field = form.current?.elements.namedItem(name);
        if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) field.value ||= value;
      }
    } catch {
      /* storage is optional */
    }
  }, []);

  const read = () => Object.fromEntries(new FormData(form.current!)) as ContactMessage;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const data = read();
    setStatus("sending");
    const result = await sendMessage(data);
    if (result === "sent") {
      form.current?.reset();
      try {
        sessionStorage.removeItem(DRAFT);
      } catch {
        /* storage is optional */
      }
    }
    setStatus(result);
  }

  return (
    <form
      ref={form}
      onSubmit={onSubmit}
      onInput={() => {
        try {
          sessionStorage.setItem(DRAFT, JSON.stringify(read()));
        } catch {
          /* storage is optional */
        }
      }}
      data-tone="cyan"
      className="glass neon-border grid gap-5 rounded-3xl p-5 sm:grid-cols-2 sm:p-7"
    >
      <div style={part(0)} className="part grid gap-2">
        <Label htmlFor="name">Your name</Label>
        <Input id="name" name="name" autoComplete="name" required maxLength={80} />
      </div>
      <div style={part(1)} className="part grid gap-2">
        <Label htmlFor="email">Your email</Label>
        <Input id="email" name="email" type="email" autoComplete="email" required />
      </div>
      <div style={part(3)} className="part grid gap-2 sm:col-span-2">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          name="message"
          required
          maxLength={2000}
          placeholder="What are you building, and when do you need it?"
        />
      </div>
      <div style={part(5)} className="part flex flex-wrap items-center gap-4 sm:col-span-2">
        <Button type="submit" size="lg" disabled={status === "sending"}>
          {status === "sending" ? "Sending" : "Send message"} <Send aria-hidden />
        </Button>
        <p role="status" className="min-w-52 flex-1 text-[15px] text-muted-foreground">
          {notes[status]}
        </p>
      </div>
    </form>
  );
}

export function Contact() {
  return (
    <section id="contact" className="grid gap-x-12 py-16 sm:py-24 lg:grid-cols-[0.85fr_1fr] lg:items-center">
      <div className="mb-10 lg:mb-0">
        <SectionHeading title="Tell me what you're building">
          Based in {profile.location}. Open to full-time roles and freelance projects.
        </SectionHeading>
        <Build className="mb-3 w-fit">
          <p className="font-display text-xl break-words sm:text-2xl">{profile.email}</p>
        </Build>
        <Build className="w-fit" radius={12}>
          <CopyEmail />
        </Build>
        <ul className="mt-8 flex flex-wrap gap-3">
          {socials.map((s) => (
            <li key={s.label}>
              <Build radius={22} tone="purple">
                <Magnetic>
                  {s.url ? (
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      className={cn(buttonVariants({ variant: "outline" }), "rounded-full")}
                    >
                      {s.label} <ArrowUpRight aria-hidden />
                    </a>
                  ) : (
                    <span
                      title="Add this link in src/data/portfolio.ts"
                      className={cn(buttonVariants({ variant: "outline" }), "rounded-full border-dashed text-muted-foreground")}
                    >
                      {s.label}
                    </span>
                  )}
                </Magnetic>
              </Build>
            </li>
          ))}
        </ul>
      </div>
      <Build radius={24}>
        <ContactForm />
      </Build>
    </section>
  );
}
