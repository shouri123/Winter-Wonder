"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { Sparkles, TreePine } from "lucide-react";
import { useMotionPreferences } from "@/lib/preferences";

const INITIAL_MIN_MS = 1750;
const INITIAL_MAX_MS = 2600;
const ROUTE_BUFFER_MS = 1050;
const FADE_OUT_MS = 500;

type PreloaderStage = "visible" | "fading" | "done";

interface TransitionState {
  id: number;
  durationMs: number;
  subtitle: string;
  stage: PreloaderStage;
}

const ROUTE_SUBTITLES: Record<string, string> = {
  "/": "Welcome to Winter Wonder",
  "/village": "Traveling to Santa's Village",
  "/arcade": "Opening the Christmas Arcade",
  "/history": "Stepping into Christmas History",
  "/around-the-world": "Flying Around the World",
  "/create": "Opening the Create Studio",
  "/experiences": "Loading Winter Wonder Stations",
  "/experiences/card-studio": "Setting Up the Card Studio",
  "/experiences/snow-globe": "Warming the Snow Globe Bench",
  "/journey": "Opening Your Christmas Journey",
  "/wish-list": "Opening Your Wish List",
  "/good-deeds": "Opening Good Deeds",
  "/letters": "Preparing Stationery & Wax Seal",
  "/track-santa": "Loading Santa's Demo Route",
  "/about": "About Winter Wonder",
};

function getRouteSubtitle(pathname: string, isInitial: boolean): string {
  if (isInitial) {
    return "Preparing your Christmas Wonderland";
  }
  return ROUTE_SUBTITLES[pathname] ?? "Preparing Winter Wonder";
}

function subscribeNoop() {
  return () => {};
}

export function WinterWonderPreloader() {
  const pathname = usePathname();
  const { reducedMotion } = useMotionPreferences();
  const isClient = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );

  const prevPathnameRef = useRef<string>(pathname);
  const runIdRef = useRef<number>(1);
  const [transition, setTransition] = useState<TransitionState>(() => ({
    id: 1,
    durationMs: INITIAL_MIN_MS,
    subtitle: getRouteSubtitle(pathname, true),
    stage: "visible",
  }));

  useEffect(() => {
    if (!isClient || reducedMotion) {
      return;
    }

    const isRouteChange = prevPathnameRef.current !== pathname;
    prevPathnameRef.current = pathname;

    const currentRunId = isRouteChange ? ++runIdRef.current : runIdRef.current;
    const minMs = isRouteChange ? ROUTE_BUFFER_MS : INITIAL_MIN_MS;
    const maxMs = isRouteChange ? ROUTE_BUFFER_MS + 150 : INITIAL_MAX_MS;
    const subtitle = getRouteSubtitle(pathname, !isRouteChange);

    const startedAt = Date.now();
    let startTimer: number | undefined;
    let fadeTimer: number | undefined;
    let doneTimer: number | undefined;
    let finished = false;

    const scheduleFade = () => {
      if (finished) return;
      finished = true;
      const elapsed = Date.now() - startedAt;
      const remaining = Math.max(0, minMs - elapsed);
      fadeTimer = window.setTimeout(() => {
        setTransition((prev) =>
          prev.id === currentRunId ? { ...prev, stage: "fading" } : prev
        );
        doneTimer = window.setTimeout(() => {
          setTransition((prev) =>
            prev.id === currentRunId ? { ...prev, stage: "done" } : prev
          );
        }, FADE_OUT_MS);
      }, remaining);
    };

    if (isRouteChange) {
      // Trigger state change asynchronously to avoid synchronous setState inside effect.
      startTimer = window.setTimeout(() => {
        setTransition({
          id: currentRunId,
          durationMs: ROUTE_BUFFER_MS,
          subtitle,
          stage: "visible",
        });
      }, 0);
      scheduleFade();
    } else if (document.readyState === "complete") {
      scheduleFade();
    } else {
      window.addEventListener("load", scheduleFade, { once: true });
    }

    const maxTimer = window.setTimeout(scheduleFade, maxMs);

    return () => {
      window.removeEventListener("load", scheduleFade);
      if (startTimer !== undefined) window.clearTimeout(startTimer);
      window.clearTimeout(maxTimer);
      if (fadeTimer !== undefined) window.clearTimeout(fadeTimer);
      if (doneTimer !== undefined) window.clearTimeout(doneTimer);
    };
  }, [pathname, isClient, reducedMotion]);

  if (!isClient || reducedMotion || transition.stage === "done") {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading ${transition.subtitle}`}
      data-preloader-stage={transition.stage}
      data-preloader-run={transition.id}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[radial-gradient(ellipse_at_center,var(--color-surface-warm)_0%,var(--color-page)_65%)] px-6 transition-opacity duration-500 ease-out ${
        transition.stage === "fading"
          ? "pointer-events-none opacity-0"
          : "opacity-100"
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
      <p className="mt-2.5 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--color-muted)]">
        {transition.subtitle}
      </p>

      {/* Hairline Progress Track (restarts per route transition) */}
      <div
        aria-hidden="true"
        className="mt-6 h-1.5 w-52 overflow-hidden rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]"
      >
        <div
          key={transition.id}
          style={{ animationDuration: `${transition.durationMs}ms` }}
          className="animate-ww-progress-sweep h-full w-full rounded-full bg-gradient-to-r from-[var(--color-green)] via-[var(--color-red)] to-[var(--color-gold)]"
        />
      </div>

      <span className="sr-only">Loading Winter Wonder experience</span>
    </div>
  );
}
