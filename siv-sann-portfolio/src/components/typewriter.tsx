"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export function Typewriter({ phrases }: { phrases: string[] }) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(phrases[0].length);
  const [deleting, setDeleting] = useState(false);
  const phrase = phrases[index];

  useEffect(() => {
    if (reduced) return;
    const full = length === phrase.length;
    const wait = !deleting && full ? 1900 : deleting ? 28 : 58;
    const timer = setTimeout(() => {
      if (!deleting && full) setDeleting(true);
      else if (deleting && length === 0) {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      } else setLength((l) => l + (deleting ? -1 : 1));
    }, wait);
    return () => clearTimeout(timer);
  }, [reduced, length, deleting, phrase, phrases.length]);

  return (
    <p className="min-h-8 font-display text-xl text-primary sm:text-2xl">
      <span className="sr-only">{phrases.join(", ")}</span>
      <span aria-hidden>
        {reduced ? phrases[0] : phrase.slice(0, length)}
        <span className="ml-1 inline-block h-[1em] w-[3px] translate-y-[0.15em] animate-[caret_1s_steps(1)_infinite] rounded bg-primary" />
      </span>
    </p>
  );
}
