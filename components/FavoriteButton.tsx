"use client";

import { useEffect, useState } from "react";
import { isFavorited, toggleFavorite } from "@/lib/storage";

interface FavoriteButtonProps {
  affirmationId: string;
  onToggle?: (isFav: boolean) => void;
  className?: string;
}

export default function FavoriteButton({
  affirmationId,
  onToggle,
  className = "",
}: FavoriteButtonProps) {
  const [favorited, setFavorited] = useState(false);

  useEffect(() => {
    setFavorited(isFavorited(affirmationId));
  }, [affirmationId]);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const next = toggleFavorite(affirmationId);
    const isNowFav = next.includes(affirmationId);
    setFavorited(isNowFav);
    onToggle?.(isNowFav);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
      aria-pressed={favorited}
      className={`inline-flex h-12 w-12 items-center justify-center rounded-full glass transition-transform active:scale-90 ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill={favorited ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ color: favorited ? "#f87171" : "currentColor" }}
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    </button>
  );
}
