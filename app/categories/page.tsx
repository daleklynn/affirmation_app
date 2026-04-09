"use client";

import { useEffect, useState } from "react";
import PageShell from "@/components/PageShell";
import { CATEGORIES, AFFIRMATIONS } from "@/data/affirmations";
import {
  getActiveCategories,
  setActiveCategories,
  toggleActiveCategory,
} from "@/lib/storage";

export default function CategoriesPage() {
  const [active, setActive] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setActive(getActiveCategories());
    setMounted(true);
  }, []);

  const toggle = (slug: string) => {
    setActive(toggleActiveCategory(slug));
  };

  const selectAll = () => {
    const all = CATEGORIES.map((c) => c.slug);
    setActiveCategories(all);
    setActive(all);
  };

  const clearAll = () => {
    setActiveCategories([]);
    setActive([]);
  };

  return (
    <PageShell
      title="Categories"
      subtitle="Choose the themes you want to practice. Leave all off to shuffle through everything."
    >
      <div className="mb-5 flex gap-2">
        <button
          type="button"
          onClick={selectAll}
          className="rounded-full glass px-4 py-2 text-xs font-medium text-white/90 hover:bg-white/10"
        >
          Select all
        </button>
        <button
          type="button"
          onClick={clearAll}
          className="rounded-full glass px-4 py-2 text-xs font-medium text-white/90 hover:bg-white/10"
        >
          Clear all
        </button>
      </div>

      <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {CATEGORIES.map((cat) => {
          const count = AFFIRMATIONS.filter((a) => a.category === cat.slug).length;
          const userSelected = mounted && active.includes(cat.slug);
          return (
            <li key={cat.slug}>
              <button
                type="button"
                onClick={() => toggle(cat.slug)}
                aria-pressed={userSelected}
                className={`w-full rounded-2xl border px-4 py-4 text-left transition-all ${
                  userSelected
                    ? "border-amber-300/60 bg-amber-100/10 shadow-[0_0_30px_-10px_rgba(247,178,108,0.6)]"
                    : "border-white/10 bg-white/[0.03] hover:bg-white/[0.06]"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xl" aria-hidden>
                        {cat.emoji}
                      </span>
                      <span className="serif text-lg text-white">{cat.name}</span>
                    </div>
                    <p className="mt-1 text-xs text-white/55 leading-relaxed">
                      {cat.description}
                    </p>
                    <p className="mt-2 text-[10px] tracking-wider uppercase text-white/40">
                      {count} affirmations
                    </p>
                  </div>
                  <div
                    aria-hidden
                    className={`mt-1 flex h-6 w-10 shrink-0 items-center rounded-full border transition-colors ${
                      userSelected
                        ? "border-amber-300/60 bg-amber-300/90"
                        : "border-white/20 bg-white/10"
                    }`}
                  >
                    <span
                      className={`h-5 w-5 rounded-full bg-white transition-transform ${
                        userSelected ? "translate-x-[18px]" : "translate-x-0.5"
                      }`}
                    />
                  </div>
                </div>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="mt-6 text-center text-xs text-white/40">
        {mounted && active.length === 0
          ? `All ${CATEGORIES.length} categories active (default).`
          : mounted
          ? `${active.length} of ${CATEGORIES.length} active.`
          : ""}
      </p>
    </PageShell>
  );
}
