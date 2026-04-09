"use client";

import { useEffect, useState } from "react";
import PageShell from "@/components/PageShell";
import { THEMES } from "@/lib/themes";
import {
  getColorMode,
  getFontSize,
  getTheme,
  setColorMode,
  setFontSize,
  setTheme,
  type ColorMode,
  type FontSize,
} from "@/lib/storage";

const FONT_SIZES: { id: FontSize; label: string }[] = [
  { id: "small", label: "Small" },
  { id: "medium", label: "Medium" },
  { id: "large", label: "Large" },
];

export default function SettingsPage() {
  const [themeId, setThemeIdState] = useState("sunrise");
  const [fontSize, setFontSizeState] = useState<FontSize>("medium");
  const [mode, setMode] = useState<ColorMode>("dark");
  const [copied, setCopied] = useState(false);
  const [embedUrl, setEmbedUrl] = useState("");

  useEffect(() => {
    setThemeIdState(getTheme());
    setFontSizeState(getFontSize());
    setMode(getColorMode());
    if (typeof window !== "undefined") {
      const origin = window.location.origin;
      const base = window.location.pathname.replace(/\/(settings\/?|widget\/?)?$/, "");
      setEmbedUrl(`${origin}${base}/widget`);
    }
  }, []);

  const chooseTheme = (id: string) => {
    setTheme(id);
    setThemeIdState(id);
  };

  const chooseSize = (size: FontSize) => {
    setFontSize(size);
    setFontSizeState(size);
  };

  const chooseMode = (m: ColorMode) => {
    setColorMode(m);
    setMode(m);
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-mode", m);
    }
  };

  const embedSnippet = `<iframe src="${embedUrl}" width="350" height="220" style="border:0;border-radius:16px;overflow:hidden" title="I Am - Daily Affirmation"></iframe>`;

  const copyEmbed = async () => {
    try {
      await navigator.clipboard.writeText(embedSnippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignored
    }
  };

  return (
    <PageShell
      title="Settings"
      subtitle="Make this practice feel like yours."
    >
      {/* Theme picker */}
      <section className="mb-8">
        <h2 className="mb-3 text-xs uppercase tracking-wider text-white/50">
          Background theme
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {THEMES.map((t) => {
            const active = t.id === themeId;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => chooseTheme(t.id)}
                aria-pressed={active}
                className={`relative overflow-hidden rounded-2xl border p-0 transition-all ${
                  active
                    ? "border-amber-300/70 shadow-[0_0_30px_-10px_rgba(247,178,108,0.8)]"
                    : "border-white/10"
                }`}
              >
                <div
                  className="h-24 w-full"
                  style={{ background: t.background }}
                />
                <div className="p-3 text-left">
                  <div className="serif text-sm text-white">{t.name}</div>
                  <div className="text-[10px] text-white/50">{t.description}</div>
                </div>
                {active && (
                  <div className="absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-amber-300 text-amber-950">
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
                      <path d="m5 12 5 5 9-11" />
                    </svg>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Font size */}
      <section className="mb-8">
        <h2 className="mb-3 text-xs uppercase tracking-wider text-white/50">
          Text size
        </h2>
        <div className="flex gap-2">
          {FONT_SIZES.map((s) => {
            const active = s.id === fontSize;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => chooseSize(s.id)}
                aria-pressed={active}
                className={`flex-1 rounded-full border px-4 py-3 text-sm transition-all ${
                  active
                    ? "border-amber-300/70 bg-amber-300/10 text-amber-100"
                    : "border-white/10 bg-white/[0.03] text-white/70 hover:bg-white/[0.06]"
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Color mode */}
      <section className="mb-8">
        <h2 className="mb-3 text-xs uppercase tracking-wider text-white/50">
          Appearance
        </h2>
        <div className="flex gap-2">
          {(["dark", "light"] as ColorMode[]).map((m) => {
            const active = m === mode;
            return (
              <button
                key={m}
                type="button"
                onClick={() => chooseMode(m)}
                aria-pressed={active}
                className={`flex-1 rounded-full border px-4 py-3 text-sm capitalize transition-all ${
                  active
                    ? "border-amber-300/70 bg-amber-300/10 text-amber-100"
                    : "border-white/10 bg-white/[0.03] text-white/70"
                }`}
              >
                {m}
              </button>
            );
          })}
        </div>
      </section>

      {/* Embed */}
      <section className="mb-8">
        <h2 className="mb-3 text-xs uppercase tracking-wider text-white/50">
          Embed widget
        </h2>
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
          <p className="text-xs text-white/60 leading-relaxed">
            Drop this snippet anywhere HTML is allowed — a blog, a Notion page,
            a dashboard. It rotates a new affirmation every 10 seconds.
          </p>
          <pre className="mt-3 overflow-x-auto rounded-lg bg-black/50 p-3 text-[11px] text-white/80 font-mono whitespace-pre-wrap break-all">
            {embedSnippet || "…"}
          </pre>
          <button
            type="button"
            onClick={copyEmbed}
            className="mt-3 rounded-full bg-amber-300 px-4 py-2 text-xs font-semibold text-amber-950"
          >
            {copied ? "Copied!" : "Copy embed code"}
          </button>
        </div>
      </section>

      <p className="text-center text-xs text-white/30 mt-10">
        Built with love. Your data stays on your device.
      </p>
    </PageShell>
  );
}
