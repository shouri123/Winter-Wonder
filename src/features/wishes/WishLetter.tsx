"use client";

import React, { useId, useState } from "react";
import { BookmarkCheck, Mail, RotateCcw } from "lucide-react";
import { useStoredState } from "@/lib/useStoredState";
import { useToast } from "@/components/ui/ToastProvider";

interface StoredWish {
  text: string;
  savedAt: string;
}

const isStoredWishOrNull = (v: unknown): v is StoredWish | null =>
  v === null ||
  (typeof v === "object" &&
    typeof (v as StoredWish).text === "string" &&
    typeof (v as StoredWish).savedAt === "string");

export function WishLetter() {
  const textareaId = useId();
  const [draft, setDraft] = useState("");
  const [savedWish, setSavedWish, resetStoredWish] =
    useStoredState<StoredWish | null>(
      "ww:wish-draft",
      null,
      isStoredWishOrNull
    );
  const [error, setError] = useState<string | null>(null);
  const { showToast } = useToast();

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned) {
      setError("Write a short winter wish before saving.");
      return;
    }

    const record: StoredWish = {
      text: cleaned.slice(0, 280),
      savedAt: new Date().toLocaleDateString(),
    };
    setError(null);
    setSavedWish(record);
    showToast({
      title: "Wish saved on this device",
      message: "Stored privately in your browser only.",
      tone: "success",
    });
  };

  const resetWish = () => {
    resetStoredWish();
    setDraft("");
    setError(null);
  };

  return (
    <div
      id="wish"
      className="rounded-[var(--radius-feature)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 md:p-8"
    >
      <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--ww-glacier-ink)]">
        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
        Local Winter Note
      </div>
      <h3 className="mt-2 font-display text-3xl text-[var(--ww-ink)]">
        Keep a winter wish
      </h3>
      <p className="mt-2 text-sm text-[var(--color-text-muted)]">
        Saved locally in your browser as a seasonal note—never transmitted to an
        external server.
      </p>

      {savedWish ? (
        <div className="mt-6 rounded-[var(--radius-card)] border border-[var(--ww-hearth-ink)]/30 bg-[var(--ww-paper)] p-5">
          <div className="flex items-center gap-2 text-sm font-medium text-[var(--ww-hearth-ink)]">
            <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
            Saved on this device ({savedWish.savedAt})
          </div>
          <p className="mt-3 font-display text-2xl text-[var(--ww-ink)]">
            “{savedWish.text}”
          </p>
          <button
            type="button"
            onClick={resetWish}
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-tight)] border border-[var(--color-border)] px-4 py-2 text-sm font-medium text-[var(--ww-ink)] hover:bg-black/5"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Write another note
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor={textareaId}
              className="block text-sm font-medium text-[var(--ww-ink)]"
            >
              Your winter wish
            </label>
            <textarea
              id={textareaId}
              rows={3}
              maxLength={280}
              value={draft}
              onChange={(e) => {
                setDraft(e.target.value);
                if (error) setError(null);
              }}
              placeholder="A quiet snowfall, good health, or a moment with family..."
              className="mt-2 w-full rounded-[var(--radius-tight)] border border-[var(--color-border)] bg-[var(--ww-paper)] p-3 text-base text-[var(--ww-ink)] placeholder:text-[var(--ww-muted-dark)]/70"
            />
            {error ? (
              <p role="alert" className="mt-1.5 text-xs text-[var(--ww-berry)]">
                {error}
              </p>
            ) : null}
          </div>
          <button
            type="submit"
            className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius-tight)] bg-[var(--ww-ink)] px-5 py-2.5 text-sm font-medium text-[var(--ww-snow)] transition-opacity hover:opacity-90"
          >
            Save wish locally
          </button>
        </form>
      )}
    </div>
  );
}
