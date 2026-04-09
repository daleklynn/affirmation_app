export interface Theme {
  id: string;
  name: string;
  description: string;
  background: string;
  accent: string;
  textClass: string;
  swatch: string;
}

export const THEMES: Theme[] = [
  {
    id: "sunrise",
    name: "Sunrise Warm",
    description: "Soft apricots and rose gold.",
    background:
      "radial-gradient(at 20% 20%, #f7b26c 0%, transparent 50%), radial-gradient(at 80% 0%, #f06c9b 0%, transparent 55%), radial-gradient(at 50% 100%, #6e3b8a 0%, transparent 60%), linear-gradient(140deg, #2a0f3d 0%, #4a1a47 50%, #7a2d4d 100%)",
    accent: "#f7b26c",
    textClass: "text-amber-50",
    swatch: "linear-gradient(135deg, #f7b26c, #f06c9b, #6e3b8a)",
  },
  {
    id: "ocean",
    name: "Ocean Calm",
    description: "Deep blues and sea glass.",
    background:
      "radial-gradient(at 30% 20%, #5eead4 0%, transparent 55%), radial-gradient(at 80% 80%, #3b82f6 0%, transparent 55%), radial-gradient(at 10% 100%, #1e1b4b 0%, transparent 60%), linear-gradient(160deg, #042f4e 0%, #0c4a6e 50%, #1e3a8a 100%)",
    accent: "#5eead4",
    textClass: "text-cyan-50",
    swatch: "linear-gradient(135deg, #5eead4, #3b82f6, #1e1b4b)",
  },
  {
    id: "forest",
    name: "Forest Deep",
    description: "Mossy greens and quiet earth.",
    background:
      "radial-gradient(at 20% 30%, #a7f3d0 0%, transparent 50%), radial-gradient(at 80% 80%, #065f46 0%, transparent 55%), radial-gradient(at 60% 0%, #166534 0%, transparent 55%), linear-gradient(140deg, #052e16 0%, #14532d 60%, #1a2e05 100%)",
    accent: "#a7f3d0",
    textClass: "text-emerald-50",
    swatch: "linear-gradient(135deg, #a7f3d0, #065f46, #052e16)",
  },
  {
    id: "midnight",
    name: "Midnight Sky",
    description: "Starlit indigo and violet.",
    background:
      "radial-gradient(at 20% 10%, #818cf8 0%, transparent 55%), radial-gradient(at 80% 90%, #c084fc 0%, transparent 55%), radial-gradient(at 50% 50%, #1e1b4b 0%, transparent 70%), linear-gradient(180deg, #0b0b2a 0%, #1a1240 50%, #2a1560 100%)",
    accent: "#c084fc",
    textClass: "text-indigo-50",
    swatch: "linear-gradient(135deg, #818cf8, #c084fc, #0b0b2a)",
  },
  {
    id: "desert",
    name: "Desert Gold",
    description: "Warm sand and clay sunsets.",
    background:
      "radial-gradient(at 20% 80%, #fde68a 0%, transparent 55%), radial-gradient(at 80% 20%, #c2410c 0%, transparent 55%), radial-gradient(at 50% 100%, #78350f 0%, transparent 60%), linear-gradient(140deg, #451a03 0%, #7c2d12 50%, #b45309 100%)",
    accent: "#fde68a",
    textClass: "text-amber-50",
    swatch: "linear-gradient(135deg, #fde68a, #c2410c, #451a03)",
  },
  {
    id: "pastel",
    name: "Soft Pastel",
    description: "Cotton candy daydream.",
    background:
      "radial-gradient(at 30% 20%, #fbcfe8 0%, transparent 55%), radial-gradient(at 80% 60%, #c7d2fe 0%, transparent 55%), radial-gradient(at 50% 100%, #bae6fd 0%, transparent 60%), linear-gradient(160deg, #fdf2f8 0%, #ede9fe 50%, #e0f2fe 100%)",
    accent: "#f472b6",
    textClass: "text-rose-950",
    swatch: "linear-gradient(135deg, #fbcfe8, #c7d2fe, #bae6fd)",
  },
  {
    id: "rose",
    name: "Rose Quartz",
    description: "Gentle blush and cream.",
    background:
      "radial-gradient(at 20% 20%, #fecaca 0%, transparent 55%), radial-gradient(at 80% 80%, #f43f5e 0%, transparent 55%), radial-gradient(at 50% 50%, #9f1239 0%, transparent 70%), linear-gradient(160deg, #3f0018 0%, #701a35 50%, #9f1239 100%)",
    accent: "#fecaca",
    textClass: "text-rose-50",
    swatch: "linear-gradient(135deg, #fecaca, #f43f5e, #3f0018)",
  },
  {
    id: "aurora",
    name: "Aurora",
    description: "Northern-lights green and violet.",
    background:
      "radial-gradient(at 20% 10%, #34d399 0%, transparent 55%), radial-gradient(at 80% 60%, #22d3ee 0%, transparent 55%), radial-gradient(at 40% 100%, #8b5cf6 0%, transparent 60%), linear-gradient(160deg, #021b1a 0%, #0b2545 50%, #1e1147 100%)",
    accent: "#34d399",
    textClass: "text-emerald-50",
    swatch: "linear-gradient(135deg, #34d399, #22d3ee, #8b5cf6)",
  },
];

export function getTheme(id: string): Theme {
  return THEMES.find((t) => t.id === id) ?? THEMES[0];
}

export const FONT_SIZE_CLASS: Record<"small" | "medium" | "large", string> = {
  small: "text-3xl sm:text-4xl md:text-5xl",
  medium: "text-4xl sm:text-5xl md:text-6xl",
  large: "text-5xl sm:text-6xl md:text-7xl",
};
