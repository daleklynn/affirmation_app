"use client";

import { useEffect, useMemo, useState } from "react";
import SwipeContainer from "@/components/SwipeContainer";
import {
  getActiveCategories,
  getCustomAffirmations,
  getFontSize,
  getTheme,
  type FontSize,
} from "@/lib/storage";
import {
  getAffirmationsForCategories,
  type Affirmation,
} from "@/data/affirmations";

function shuffle<T>(arr: T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export default function HomePage() {
  const [mounted, setMounted] = useState(false);
  const [activeCategories, setActiveCategories] = useState<string[]>([]);
  const [custom, setCustom] = useState<Affirmation[]>([]);
  const [themeId, setThemeId] = useState("sunrise");
  const [fontSize, setFontSize] = useState<FontSize>("medium");

  useEffect(() => {
    setActiveCategories(getActiveCategories());
    setCustom(getCustomAffirmations());
    setThemeId(getTheme());
    setFontSize(getFontSize());
    setMounted(true);
  }, []);

  const affirmations = useMemo(() => {
    if (!mounted) return [];
    const pool = getAffirmationsForCategories(activeCategories, custom);
    return shuffle(pool);
  }, [mounted, activeCategories, custom]);

  return (
    <div className="fixed inset-0 h-dvh w-full">
      {mounted ? (
        <SwipeContainer
          affirmations={affirmations}
          themeId={themeId}
          fontSize={fontSize}
          emptyMessage="Visit the Categories tab to choose what you'd like to practice today."
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-b from-indigo-950 via-purple-950 to-black">
          <div className="serif text-white/70 text-xl animate-pulse">Breathe in…</div>
        </div>
      )}
    </div>
  );
}
