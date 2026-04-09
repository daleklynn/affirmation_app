import type { Affirmation } from "@/data/affirmations";

export const STORAGE_KEYS = {
  activeCategories: "iam-active-categories",
  favorites: "iam-favorites",
  customAffirmations: "iam-custom-affirmations",
  theme: "iam-theme",
  fontSize: "iam-font-size",
  mode: "iam-mode",
} as const;

export type FontSize = "small" | "medium" | "large";
export type ColorMode = "dark" | "light";

const isBrowser = () => typeof window !== "undefined";

function read<T>(key: string, fallback: T): T {
  if (!isBrowser()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (raw == null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // quota or disabled — swallow
  }
}

// --- Active categories ---
export function getActiveCategories(): string[] {
  return read<string[]>(STORAGE_KEYS.activeCategories, []);
}

export function setActiveCategories(slugs: string[]): void {
  write(STORAGE_KEYS.activeCategories, slugs);
}

export function toggleActiveCategory(slug: string): string[] {
  const current = getActiveCategories();
  const next = current.includes(slug)
    ? current.filter((s) => s !== slug)
    : [...current, slug];
  setActiveCategories(next);
  return next;
}

// --- Favorites ---
export function getFavorites(): string[] {
  return read<string[]>(STORAGE_KEYS.favorites, []);
}

export function isFavorited(id: string): boolean {
  return getFavorites().includes(id);
}

export function toggleFavorite(id: string): string[] {
  const current = getFavorites();
  const next = current.includes(id)
    ? current.filter((f) => f !== id)
    : [...current, id];
  write(STORAGE_KEYS.favorites, next);
  return next;
}

// --- Custom affirmations ---
export function getCustomAffirmations(): Affirmation[] {
  return read<Affirmation[]>(STORAGE_KEYS.customAffirmations, []);
}

export function addCustomAffirmation(text: string, category = "self-love"): Affirmation {
  const items = getCustomAffirmations();
  const affirmation: Affirmation = {
    id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    text: text.trim(),
    category,
    isCustom: true,
  };
  write(STORAGE_KEYS.customAffirmations, [...items, affirmation]);
  return affirmation;
}

export function updateCustomAffirmation(id: string, text: string): Affirmation[] {
  const items = getCustomAffirmations().map((item) =>
    item.id === id ? { ...item, text: text.trim() } : item,
  );
  write(STORAGE_KEYS.customAffirmations, items);
  return items;
}

export function deleteCustomAffirmation(id: string): Affirmation[] {
  const items = getCustomAffirmations().filter((item) => item.id !== id);
  write(STORAGE_KEYS.customAffirmations, items);
  return items;
}

// --- Theme ---
export function getTheme(): string {
  return read<string>(STORAGE_KEYS.theme, "sunrise");
}

export function setTheme(theme: string): void {
  write(STORAGE_KEYS.theme, theme);
}

// --- Font size ---
export function getFontSize(): FontSize {
  return read<FontSize>(STORAGE_KEYS.fontSize, "medium");
}

export function setFontSize(size: FontSize): void {
  write(STORAGE_KEYS.fontSize, size);
}

// --- Color mode ---
export function getColorMode(): ColorMode {
  return read<ColorMode>(STORAGE_KEYS.mode, "dark");
}

export function setColorMode(mode: ColorMode): void {
  write(STORAGE_KEYS.mode, mode);
}
