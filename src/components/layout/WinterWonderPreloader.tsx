"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import { Sparkles, TreePine } from "lucide-react";
import { useMotionPreferences } from "@/lib/preferences";

const PRELOADER_SESSION_KEY = "ww:preloader-seen";
const MIN_DISPLAY_MS = 650;
const MAX_DISPLAY_MS = 1100;
const FADE_OUT_MS = 380;

type PreloaderStage = "visible" | "fading" | "done";

function subscribeNoop() {
  return () => {};
}

function getShouldShowSnapshot(): boolean {
  try {
    return window.sessionStorage.getItem(PRELOADER_SESSION_KEY) !== "1";
  } catch {
    return true;
  }
}

export function WinterWonderPreloader() {
  const { reducedMotion } = useMotionPreferences();
  const shouldShowOnFirstVisit = useSyncExternalStore(
    subscribeNoop,
    getShouldShowSnapshot,
    () => false
  );
  const [stage, setStage] = useState<PreloaderStage>("visible");

  useEffect(() => {
    if (!shouldShowOnFirstVisit || reducedMotion) {
      return;
    }

    try {
      window.sessionStorage.setItem(PRELOADER_SESSION_KEY, "1");
    } catch {
      // Ignore storage access errors in private contexts.
    }

    const startedAt = Date.now();
    let fadeTimer: number | undefined;
    let doneTimer: number | undefined;
    let finished = false;

    const beginFade = () => {
      if (finished) return;
      finished = true;
      const elapsed = Date.now() - startedAt;
      const remaining = Math.max(0, MIN_DISPLAY_MS - elapsed);
      fadeTimer = window.setTimeout(() => {
        setStage("fading");
        doneTimer = window.setTimeout(() => {
          setStage("done");
        }, FADE_OUT_MS);
      }, remaining);
    };

    const maxTimer = window.setTimeout(beginFade, MAX_DISPLAY_MS);

    if (document.readyState === "complete") {
      beginFade();
    } else {
      window.addEventListener("load", beginFade, { once: true });
    }

    return () => {
      window.removeEventListener("load", beginFade);
      window.clearTimeout(maxTimer);
      if (fadeTimer !== undefined) window.clearTimeout(fadeTimer);
      if (doneTimer !== undefined) window.clearTimeout(doneTimer);
    };
  }, [shouldShowOnFirstVisit, reducedMotion]);

  if (!shouldShowOnFirstVisit || reducedMotion || stage === "done") {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Winter Wonder"
      data-preloader-stage={stage}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[radial-gradient(ellipse_at_center,var(--color-surface-warm)_0%,var(--color-page)_65%)] px-6 transition-opacity duration-300 ease-out ${
        stage === "fading" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {/* Crafted Crest & Rotating Golden Orbit */}
      <div className="relative flex h-28 w-28 items-center justify-center">
        <svg
          viewBox="0 0 120 120"
          aria-hidden="true"
          className="animate-ww-ring-spin absolute inset-0 h-full w-full text-[var(--color-gold)]"
        >
          <circle
            cx="60"
            cy="60"
            r="52"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.24"
            strokeWidth="1.5"
          />
          <path
            d="M 60 8 A 52 52 0 0 1 112 60"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="60" cy="8" r="3.5" fill="#C62828" />
          <circle cx="112" cy="60" r="2.75" fill="#145334" />
        </svg>

        <span className="animate-ww-seal-float relative flex h-16 w-16 items-center justify-center rounded-full border-2 border-[var(--color-surface)] bg-[var(--color-red)] text-white shadow-[0_14px_28px_-10px_rgba(198,40,40,0.45)] ring-1 ring-[var(--color-gold)]/60">
          <TreePine className="h-7 w-7" aria-hidden="true" />
        </span>

        <Sparkles
          aria-hidden="true"
          className="animate-ww-star-twinkle absolute -right-1 top-3 h-4 w-4 text-[var(--color-gold)]"
        />
        <Sparkles
          aria-hidden="true"
          style={{ animationDelay: "0.45s" }}
          className="animate-ww-star-twinkle absolute -left-2 bottom-5 h-3.5 w-3.5 text-[var(--color-red)]"
        />
      </div>

      {/* Brand Wordmark */}
      <p className="mt-6 font-hero-display text-4xl font-bold leading-none tracking-[-0.02em] text-[var(--color-green-deep)] sm:text-5xl">
        Winter <span className="text-[var(--color-red)]">Wonder</span>
      </p>
      <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--color-muted)]">
        Preparing your Christmas Wonderland
      </p>

      {/* Hairline Progress Track */}
      <div
        aria-hidden="true"
        className="mt-6 h-1.5 w-48 overflow-hidden rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]"
      >
        <div className="animate-ww-progress-sweep h-full w-full rounded-full bg-gradient-to-r from-[var(--color-green)] via-[var(--color-red)] to-[var(--color-gold)]" />
      </div>

      <span className="sr-only">Loading Winter Wonder experience</span>
    </div>
  );
}
