"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AFFIRMATIONS } from "@/data/affirmations";
import { getTheme as getThemeDef } from "@/lib/themes";

function shuffle<T>(arr: T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export default function WidgetPage() {
  const [index, setIndex] = useState(0);
  const [mounted, setMounted] = useState(false);
  const list = useMemo(() => shuffle(AFFIRMATIONS), []);

  useEffect(() => {
    setMounted(true);
    const tick = setInterval(() => {
      setIndex((i) => (i + 1) % list.length);
    }, 10000);
    return () => clearInterval(tick);
  }, [list.length]);

  const theme = getThemeDef("sunrise");
  const current = list[index];

  return (
    <div
      className="fixed inset-0 flex h-dvh w-full items-center justify-center overflow-hidden"
      style={{ background: theme.background }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,0,0,0) 40%, rgba(0,0,0,0.4) 100%)",
        }}
      />
      <AnimatePresence mode="wait">
        {mounted && (
          <motion.p
            key={current.id}
            initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="affirmation-text relative z-10 max-w-[90%] px-6 text-center text-2xl sm:text-3xl text-amber-50"
          >
            {current.text}
          </motion.p>
        )}
      </AnimatePresence>
      <div className="absolute bottom-2 right-3 z-10 text-[9px] tracking-wider uppercase text-white/50">
        I am · daily affirmations
      </div>
    </div>
  );
}
