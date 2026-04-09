"use client";

import { useEffect, useState } from "react";
import PageShell from "@/components/PageShell";
import { CATEGORIES, type Affirmation } from "@/data/affirmations";
import {
  addCustomAffirmation,
  deleteCustomAffirmation,
  getCustomAffirmations,
  updateCustomAffirmation,
} from "@/lib/storage";

export default function CustomPage() {
  const [items, setItems] = useState<Affirmation[]>([]);
  const [mounted, setMounted] = useState(false);
  const [text, setText] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0].slug);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState("");

  useEffect(() => {
    setItems(getCustomAffirmations());
    setMounted(true);
  }, []);

  const handleAdd = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    // Auto-prepend "I am" if missing
    const formatted = /^i\s*am\b/i.test(trimmed)
      ? trimmed
      : `I am ${trimmed.replace(/^i\s+/i, "")}`;
    addCustomAffirmation(formatted, category);
    setText("");
    setItems(getCustomAffirmations());
  };

  const handleDelete = (id: string) => {
    setItems(deleteCustomAffirmation(id));
  };

  const startEdit = (a: Affirmation) => {
    setEditingId(a.id);
    setEditingText(a.text);
  };

  const saveEdit = () => {
    if (!editingId) return;
    const trimmed = editingText.trim();
    if (!trimmed) {
      setEditingId(null);
      return;
    }
    setItems(updateCustomAffirmation(editingId, trimmed));
    setEditingId(null);
    setEditingText("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingText("");
  };

  return (
    <PageShell
      title="Your Affirmations"
      subtitle="Write the words you need to hear. They'll join the rotation on your practice screen."
    >
      <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 mb-6">
        <label htmlFor="affirmation-input" className="text-xs uppercase tracking-wider text-white/50">
          New affirmation
        </label>
        <textarea
          id="affirmation-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="I am…"
          rows={2}
          className="mt-2 w-full resize-none rounded-xl bg-black/30 border border-white/10 p-3 serif text-xl text-white placeholder:text-white/30 focus:outline-none focus:border-amber-300/60"
        />
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-full bg-black/40 border border-white/10 px-3 py-2 text-xs text-white/90 focus:outline-none"
            aria-label="Category for new affirmation"
          >
            {CATEGORIES.map((c) => (
              <option key={c.slug} value={c.slug} className="bg-black text-white">
                {c.name}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={handleAdd}
            disabled={!text.trim()}
            className="ml-auto rounded-full bg-amber-300 px-5 py-2 text-xs font-semibold text-amber-950 transition-all hover:bg-amber-200 disabled:opacity-40"
          >
            Add affirmation
          </button>
        </div>
      </div>

      {mounted && items.length === 0 ? (
        <p className="text-center text-sm text-white/50 mt-6">
          You haven&apos;t written any yet. Start with one sentence that feels true.
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          {items.map((a) => (
            <li
              key={a.id}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
            >
              {editingId === a.id ? (
                <div>
                  <textarea
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                    rows={2}
                    className="w-full resize-none rounded-xl bg-black/30 border border-white/10 p-3 serif text-lg text-white focus:outline-none focus:border-amber-300/60"
                  />
                  <div className="mt-3 flex justify-end gap-2">
                    <button
                      onClick={cancelEdit}
                      className="rounded-full px-4 py-2 text-xs text-white/70 hover:bg-white/5"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={saveEdit}
                      className="rounded-full bg-amber-300 px-4 py-2 text-xs font-semibold text-amber-950"
                    >
                      Save
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-start justify-between gap-3">
                  <p className="serif text-lg text-white leading-snug flex-1">
                    {a.text}
                  </p>
                  <div className="flex shrink-0 gap-1">
                    <button
                      onClick={() => startEdit(a)}
                      aria-label="Edit"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/80 hover:bg-white/20"
                    >
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 20h9" />
                        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => handleDelete(a.id)}
                      aria-label="Delete"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-rose-500/20 text-rose-300 hover:bg-rose-500/30"
                    >
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 6h18" />
                        <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        <path d="M19 6 18 20a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                      </svg>
                    </button>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </PageShell>
  );
}
