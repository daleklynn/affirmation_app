"use client";

import { useCallback, useEffect, useState } from "react";
import { useSwipeable } from "react-swipeable";
import { AnimatePresence, motion } from "framer-motion";
import type { Affirmation } from "@/data/affirmations";
import AffirmationCard from "./AffirmationCard";
import type { FontSize } from "@/lib/storage";

interface SwipeContainerProps {
  affirmations: Affirmation[];
  themeId: string;
  fontSize: FontSize;
  emptyMessage?: string;
}

export default function SwipeContainer({
  affirmations,
  themeId,
  fontSize,
  emptyMessage,
}: SwipeContainerProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  // Reset index if list shrinks
  useEffect(() => {
    if (index >= affirmations.length) {
      setIndex(0);
    }
  }, [affirmations.length, index]);

  const next = useCallback(() => {
    if (affirmations.length === 0) return;
    setDirection(1);
    setIndex((i) => (i + 1) % affirmations.length);
  }, [affirmations.length]);

  const prev = useCallback(() => {
    if (affirmations.length === 0) return;
    setDirection(-1);
    setIndex((i) => (i - 1 + affirmations.length) % affirmations.length);
  }, [affirmations.length]);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === " ") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        prev();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  const handlers = useSwipeable({
    onSwipedLeft: next,
    onSwipedRight: prev,
    onSwipedUp: next,
    onSwipedDown: prev,
    trackMouse: true,
    preventScrollOnSwipe: true,
  });

  if (affirmations.length === 0) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-b from-indigo-950 via-purple-950 to-black text-center text-white/80 p-8">
        <div className="max-w-md">
          <p className="serif text-2xl mb-3">Nothing here yet</p>
          <p className="text-sm text-white/60">
            {emptyMessage ??
              "Turn on a few categories to start your practice."}
          </p>
        </div>
      </div>
    );
  }

  const affirmation = affirmations[index];

  return (
    <div {...handlers} className="relative h-full w-full touch-none select-none">
      <AnimatePresence mode="wait" initial={false} custom={direction}>
        <motion.div
          key={affirmation.id}
          custom={direction}
          initial={{ opacity: 0, x: direction * 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction * -40 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <AffirmationCard
            affirmation={affirmation}
            themeId={themeId}
            fontSize={fontSize}
          />
        </motion.div>
      </AnimatePresence>

      {/* Navigation arrows (desktop) */}
      <button
        type="button"
        onClick={prev}
        aria-label="Previous affirmation"
        className="absolute left-4 top-1/2 z-20 hidden -translate-y-1/2 items-center justify-center rounded-full glass h-12 w-12 text-white/90 md:inline-flex hover:scale-105 transition-transform"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>
      <button
        type="button"
        onClick={next}
        aria-label="Next affirmation"
        className="absolute right-4 top-1/2 z-20 hidden -translate-y-1/2 items-center justify-center rounded-full glass h-12 w-12 text-white/90 md:inline-flex hover:scale-105 transition-transform"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>

      {/* Pagination dots (shows a few) */}
      <div className="pointer-events-none absolute top-16 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5">
        <div className="glass rounded-full px-3 py-1 text-[10px] font-medium tracking-wider text-white/75">
          {index + 1} / {affirmations.length}
        </div>
      </div>
    </div>
  );
}
