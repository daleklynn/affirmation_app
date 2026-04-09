"use client";

import { motion } from "framer-motion";
import type { Affirmation } from "@/data/affirmations";
import { getCategoryBySlug } from "@/data/affirmations";
import { getTheme, FONT_SIZE_CLASS } from "@/lib/themes";
import type { FontSize } from "@/lib/storage";
import FavoriteButton from "./FavoriteButton";

interface AffirmationCardProps {
  affirmation: Affirmation;
  themeId: string;
  fontSize: FontSize;
  showFavorite?: boolean;
  showCategory?: boolean;
}

export default function AffirmationCard({
  affirmation,
  themeId,
  fontSize,
  showFavorite = true,
  showCategory = true,
}: AffirmationCardProps) {
  const theme = getTheme(themeId);
  const category = getCategoryBySlug(affirmation.category);

  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden"
      style={{ background: theme.background }}
    >
      {/* Vignette overlay for readability */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,0,0,0) 40%, rgba(0,0,0,0.45) 100%)",
        }}
      />

      {/* Category pill */}
      {showCategory && category && (
        <motion.div
          key={`cat-${affirmation.id}`}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="absolute top-24 left-1/2 z-10 -translate-x-1/2"
        >
          <div className="glass rounded-full px-4 py-1.5 text-xs font-medium tracking-widest uppercase text-white/90">
            <span className="mr-1">{category.emoji}</span>
            {category.name}
          </div>
        </motion.div>
      )}

      {/* Affirmation text */}
      <motion.div
        key={affirmation.id}
        initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto flex max-w-2xl flex-col items-center px-8 text-center"
      >
        <p
          className={`affirmation-text ${FONT_SIZE_CLASS[fontSize]} ${theme.textClass}`}
        >
          {affirmation.text}
        </p>
      </motion.div>

      {/* Favorite button */}
      {showFavorite && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="absolute bottom-28 left-1/2 z-10 -translate-x-1/2 text-white"
        >
          <FavoriteButton affirmationId={affirmation.id} />
        </motion.div>
      )}
    </div>
  );
}
