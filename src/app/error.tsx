"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { Home, RotateCcw, Snowflake } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Winter Wonder route error:", error);
  }, [error]);

  return (
    <section className="flex min-h-[68vh] items-center bg-[var(--color-page)] py-16 text-[var(--color-ink)]">
      <div className="atlas-container flex flex-col items-center text-center">
        <span className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-red-soft)] text-[var(--color-red)]">
          <Snowflake className="h-8 w-8" aria-hidden="true" />
        </span>
        <p className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-red)]">
          Winter Wonder · Temporary Flurry
        </p>
        <h1
          className="mt-2 font-hero-display font-bold text-[var(--color-green-deep)]"
          style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)" }}
        >
          Something Interrupted the Magic
        </h1>
        <p className="mt-3 max-w-md text-base leading-relaxed text-[var(--color-muted)]">
          Your device-saved Wish List, Good Deeds, Letters, and XP are safe in
          browser storage. Try reloading this view or head back to the homepage.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="btn-wonder-primary inline-flex min-h-12 cursor-pointer items-center gap-2 px-6 text-sm font-semibold"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="btn-wonder-secondary inline-flex min-h-12 items-center gap-2 px-5 text-sm font-semibold"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>Return Home</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
