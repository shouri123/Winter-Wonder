"use client";

import React from "react";
import { Bookmark, Check, Coffee, Gift, Headphones } from "lucide-react";
import type { HolidayPick } from "@/types/content";
import { useStoredState } from "@/lib/useStoredState";
import { useToast } from "@/components/ui/ToastProvider";

interface HolidayPicksProps {
  picks: HolidayPick[];
}

const EMPTY_PICKS: string[] = [];

const isStringArray = (v: unknown): v is string[] =>
  Array.isArray(v) && v.every((item) => typeof item === "string");

export function HolidayPicks({ picks }: HolidayPicksProps) {
  const [savedIds, setSavedIds] = useStoredState<string[]>(
    "ww:saved-picks",
    EMPTY_PICKS,
    isStringArray
  );
  const { showToast } = useToast();

  const togglePick = (pick: HolidayPick) => {
    const exists = savedIds.includes(pick.id);
    const next = exists
      ? savedIds.filter((id) => id !== pick.id)
      : [...savedIds, pick.id];
    setSavedIds(next);
    showToast({
      title: exists ? "Removed from inspiration" : "Inspiration saved",
      message: `${pick.title} (${next.length} saved on this device)`,
      tone: "info",
    });
  };

  return (
    <div id="picks" className="space-y-6">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--ww-glacier-ink)]">
            Curated Inspiration · Non-Commercial
          </p>
          <h3 className="mt-2 font-display text-3xl text-[var(--ww-ink)]">
            Holiday Gift Picks
          </h3>
        </div>
        <p className="font-mono text-xs text-[var(--color-text-muted)]">
          {savedIds.length} saved on this device
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {picks.map((pick) => {
          const isSaved = savedIds.includes(pick.id);
          return (
            <article
              key={pick.id}
              className="flex flex-col justify-between rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-tight)] bg-[var(--ww-frost)] text-[var(--ww-glacier-ink)]">
                    {pick.iconName === "coffee" ? (
                      <Coffee className="h-5 w-5" aria-hidden="true" />
                    ) : pick.iconName === "headphones" ? (
                      <Headphones className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <Gift className="h-5 w-5" aria-hidden="true" />
                    )}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--color-text-muted)]">
                    {pick.category}
                  </span>
                </div>
                <h4 className="mt-4 font-display text-2xl text-[var(--ww-ink)]">
                  {pick.title}
                </h4>
                <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                  {pick.description}
                </p>
                <p className="mt-3 text-xs text-[var(--ww-hearth-ink)]">
                  {pick.note}
                </p>
              </div>

              <button
                type="button"
                onClick={() => togglePick(pick)}
                aria-pressed={isSaved}
                className={`mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[var(--radius-tight)] border px-4 py-2 text-sm font-medium transition-colors ${
                  isSaved
                    ? "border-[var(--ww-ink)] bg-[var(--ww-ink)] text-[var(--ww-snow)]"
                    : "border-[var(--color-border)] text-[var(--ww-ink)] hover:border-[var(--ww-ink)]"
                }`}
              >
                {isSaved ? (
                  <Check className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Bookmark className="h-4 w-4" aria-hidden="true" />
                )}
                {isSaved ? "Saved inspiration" : "Save inspiration"}
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
}
