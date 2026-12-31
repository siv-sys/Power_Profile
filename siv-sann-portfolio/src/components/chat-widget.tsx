"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { profile } from "@/data/portfolio";
import { ask, quickPrompts, type ChatMessage } from "@/lib/assistant";
import { cn } from "@/lib/utils";

const greeting: ChatMessage = {
  role: "assistant",
  content: `Hi! I answer questions about ${profile.name}'s skills, projects and experience. What would you like to know?`,
};

export function ChatWidget({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [messages, setMessages] = useState<ChatMessage[]>([greeting]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || busy) return;
    const next: ChatMessage[] = [...messages, { role: "user", content }];
    setMessages(next);
    setDraft("");
    setBusy(true);
    const reply = await ask(next);
    setMessages([...next, { role: "assistant", content: reply }]);
    setBusy(false);
  }

  const asked = new Set(messages.filter((m) => m.role === "user").map((m) => m.content));
  const prompts = quickPrompts.filter((p) => !asked.has(p));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <motion.button
          type="button"
          data-tone="purple"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ y: -3 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="neon-border fixed! right-4 bottom-4 z-40 flex h-13 items-center rounded-full bg-popover/90 px-5 font-medium shadow-[0_10px_44px_-10px_var(--tone)] backdrop-blur-md sm:right-6 sm:bottom-6"
        >
          Ask my AI Assistant 🤖
        </motion.button>
      </DialogTrigger>
      <DialogContent
        data-tone="purple"
        onOpenAutoFocus={(e) => {
          // On touch screens, focusing the field would cover the chat with the keyboard.
          if (window.matchMedia("(pointer: fine)").matches) {
            e.preventDefault();
            input.current?.focus();
          }
        }}
        className="neon-border fixed! inset-x-0 bottom-0 h-[86dvh] rounded-t-3xl sm:inset-x-auto sm:right-6 sm:bottom-6 sm:h-[min(620px,calc(100dvh-3rem))] sm:w-[410px] sm:rounded-3xl"
      >
        <div className="border-b px-5 py-4 pr-16">
          <DialogTitle className="font-display text-lg font-semibold">Ask about my work</DialogTitle>
          <DialogDescription className="text-[14px] text-muted-foreground">Answers come from my résumé.</DialogDescription>
        </div>

        <div ref={log} role="log" aria-live="polite" className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-5 py-5">
          {messages.map((m, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "w-fit max-w-[88%] rounded-2xl px-4 py-2.5 text-[15px] leading-relaxed [overflow-wrap:anywhere] whitespace-pre-line",
                m.role === "user" ? "ml-auto rounded-br-sm bg-primary text-primary-foreground" : "rounded-bl-sm bg-muted",
              )}
            >
              {m.content}
            </motion.p>
          ))}
          {busy && (
            <p className="flex w-fit gap-1.5 rounded-2xl rounded-bl-sm bg-muted px-4 py-4">
              <span className="sr-only">Writing a reply</span>
              {[0, 1, 2].map((d) => <span key={d} aria-hidden className="size-1.5 animate-bounce rounded-full bg-tone" style={{ animationDelay: `${d * 0.12}s` }} />)}
            </p>
          )}
        </div>

        <div className="border-t p-4">
          {prompts.length > 0 && (
            <div className="mb-3 flex flex-wrap gap-1.5">
              {prompts.map((p) => (
                <button key={p} type="button" disabled={busy} onClick={() => send(p)} className="min-h-10 rounded-full border border-input px-3 text-[14px] text-foreground/90 transition-colors hover:border-tone hover:bg-white/5 disabled:opacity-50">
                  {p}
                </button>
              ))}
            </div>
          )}
          <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); send(draft); }}>
            <Input ref={input} value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={500} aria-label="Your question" placeholder="Ask a question" className="h-11" />
            <Button type="submit" size="icon" disabled={busy || !draft.trim()} aria-label="Send question"><Send aria-hidden /></Button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
