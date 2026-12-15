"use client";

import React, { useState } from "react";
import { Compass, Flame, Share2, Sparkles } from "lucide-react";
import { useStoredState } from "@/lib/useStoredState";
import { useToast } from "@/components/ui/ToastProvider";

type QuizKey = "cozy" | "party" | "adventure";

const QUIZ_OPTIONS: Array<{
  key: QuizKey;
  title: string;
  subtitle: string;
  icon: "flame" | "sparkles" | "compass";
}> = [
  {
    key: "cozy",
    title: "By the Fire",
    subtitle: "Warm cocoa in hand, timber hearth crackling.",
    icon: "flame",
  },
  {
    key: "party",
    title: "The Lantern Gathering",
    subtitle: "Carols, laughter, and candlelit tables.",
    icon: "sparkles",
  },
  {
    key: "adventure",
    title: "Out on the Ridge",
    subtitle: "Fresh snow trails under open winter stars.",
    icon: "compass",
  },
];

const QUIZ_RESULTS: Record<QuizKey, { title: string; description: string }> = {
  cozy: {
    title: "The Hearth Keeper",
    description:
      "You anchor the season in stillness, amber candlelight, and unhurried warmth.",
  },
  party: {
    title: "The Lantern Host",
    description:
      "You gather friends together and turn winter nights into shared celebration.",
  },
  adventure: {
    title: "The North Star",
    description:
      "Curious and steady, you find wonder along quiet pine paths and clear night skies.",
  },
};

const isQuizKeyOrNull = (v: unknown): v is QuizKey | null =>
  v === null || v === "cozy" || v === "party" || v === "adventure";

export function HolidayQuiz() {
  const [selected, setSelected] = useStoredState<QuizKey | null>(
    "ww:quiz-result",
    null,
    isQuizKeyOrNull
  );
  const [copiedFallback, setCopiedFallback] = useState<string | null>(null);
  const { showToast } = useToast();

  const choose = (key: QuizKey) => {
    setSelected(key);
    setCopiedFallback(null);
  };

  const shareResult = async () => {
    if (!selected) return;
    const res = QUIZ_RESULTS[selected];
    const shareText = `My Winter Wonder 2026 spirit is "${res.title}" — ${res.description}`;

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: "Winter Wonder 2026 — Holiday Spirit",
          text: shareText,
        });
        showToast({ title: "Result shared", tone: "success" });
        return;
      } catch {
        // User cancelled or unsupported; try clipboard below
      }
    }

    try {
      await navigator.clipboard.writeText(shareText);
      showToast({
        title: "Result copied",
        message: "Ready to paste wherever you share.",
        tone: "success",
      });
    } catch {
      setCopiedFallback(shareText);
    }
  };

  const result = selected ? QUIZ_RESULTS[selected] : null;

  return (
    <div
      id="quiz"
      className="rounded-[var(--radius-feature)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 md:p-8"
    >
      <p className="font-mono text-xs uppercase tracking-widest text-[var(--ww-glacier-ink)]">
        Holiday Persona
      </p>
      <h3 className="mt-2 font-display text-3xl text-[var(--ww-ink)]">
        It is Christmas Eve. Where do we find you?
      </h3>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {QUIZ_OPTIONS.map((opt) => {
          const active = selected === opt.key;
          return (
            <button
              key={opt.key}
              type="button"
              onClick={() => choose(opt.key)}
              aria-pressed={active}
              className={`flex min-h-24 flex-col items-start rounded-[var(--radius-card)] border p-4 text-left transition-colors ${
                active
                  ? "border-[var(--ww-ink)] bg-[var(--ww-ink)] text-[var(--ww-snow)]"
                  : "border-[var(--color-border)] bg-[var(--ww-paper)] text-[var(--ww-ink)] hover:border-[var(--ww-ink)]/50"
              }`}
            >
              <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--ww-hearth)]/25 text-[var(--ww-hearth-ink)]">
                {opt.icon === "flame" ? (
                  <Flame className="h-4 w-4" aria-hidden="true" />
                ) : opt.icon === "sparkles" ? (
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Compass className="h-4 w-4" aria-hidden="true" />
                )}
              </span>
              <span className="font-medium">{opt.title}</span>
              <span
                className={`mt-1 text-xs ${
                  active ? "text-[var(--ww-frost)]" : "text-[var(--color-text-muted)]"
                }`}
              >
                {opt.subtitle}
              </span>
            </button>
          );
        })}
      </div>

      {result ? (
        <div
          role="status"
          className="mt-6 flex flex-col justify-between gap-4 rounded-[var(--radius-card)] border border-[var(--ww-glacier-ink)]/30 bg-[var(--ww-frost)]/40 p-5 sm:flex-row sm:items-center"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--ww-glacier-ink)]">
              Saved locally
            </p>
            <h4 className="mt-1 font-display text-2xl text-[var(--ww-ink)]">
              {result.title}
            </h4>
            <p className="mt-1 text-sm text-[var(--color-text-muted)]">
              {result.description}
            </p>
          </div>
          <button
            type="button"
            onClick={shareResult}
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-[var(--radius-tight)] border border-[var(--ww-ink)] px-4 py-2 text-sm font-medium text-[var(--ww-ink)] hover:bg-[var(--ww-ink)] hover:text-[var(--ww-snow)]"
          >
            <Share2 className="h-4 w-4" aria-hidden="true" />
            Share result
          </button>
        </div>
      ) : null}

      {copiedFallback ? (
        <div className="mt-3 rounded-[var(--radius-tight)] border border-[var(--color-border)] bg-[var(--ww-paper)] p-3 text-xs text-[var(--ww-ink)]">
          Copy manually: <span className="font-mono">{copiedFallback}</span>
        </div>
      ) : null}
    </div>
  );
}
