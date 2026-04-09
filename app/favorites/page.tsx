"use client";

import { useEffect, useState } from "react";
import PageShell from "@/components/PageShell";
import {
  AFFIRMATIONS,
  getCategoryBySlug,
  type Affirmation,
} from "@/data/affirmations";
import {
  getCustomAffirmations,
  getFavorites,
  toggleFavorite,
} from "@/lib/storage";

export default function FavoritesPage() {
  const [favs, setFavs] = useState<Affirmation[]>([]);
  const [mounted, setMounted] = useState(false);

  const refresh = () => {
    const ids = getFavorites();
    const all = [...AFFIRMATIONS, ...getCustomAffirmations()];
    const items = ids
      .map((id) => all.find((a) => a.id === id))
      .filter((a): a is Affirmation => !!a);
    setFavs(items);
  };

  useEffect(() => {
    refresh();
    setMounted(true);
  }, []);

  const remove = (id: string) => {
    toggleFavorite(id);
    refresh();
  };

  return (
    <PageShell
      title="Favorites"
      subtitle="The affirmations that moved you. Tap the heart to remove one."
    >
      {mounted && favs.length === 0 ? (
        <div className="mt-10 text-center">
          <div className="serif text-xl text-white/80">
            No favorites yet
          </div>
          <p className="mt-2 text-sm text-white/50 max-w-sm mx-auto">
            Tap the heart on any affirmation to save it here.
          </p>
        </div>
      ) : (
        <ul className="flex flex-col gap-3">
          {favs.map((a) => {
            const cat = getCategoryBySlug(a.category);
            return (
              <li
                key={a.id}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <p className="serif text-xl text-white leading-snug">
                      {a.text}
                    </p>
                    {cat && (
                      <p className="mt-2 text-[10px] tracking-wider uppercase text-white/40">
                        <span className="mr-1">{cat.emoji}</span>
                        {cat.name}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(a.id)}
                    aria-label="Remove from favorites"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose-500/20 text-rose-300 hover:bg-rose-500/30"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
                      fill="currentColor"
                      stroke="currentColor"
                      strokeWidth={1.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </PageShell>
  );
}
