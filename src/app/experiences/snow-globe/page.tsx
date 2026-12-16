import type { Metadata } from "next";
import Link from "next/link";
import { SnowGlobeBuilder } from "@/features/snow-globe/SnowGlobeBuilder";

export const metadata: Metadata = {
  title: "Snow Globe Studio",
  description:
    "Craft an interactive winter snow globe, shake or swirl the snow, save presets locally, and export a 1:1 PNG keepsake.",
};

export default function SnowGlobeStudioPage() {
  return (
    <section className="bg-[var(--color-page)] py-12 text-[var(--color-ink)] md:py-16">
      <div className="atlas-container space-y-10">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--color-border)] pb-8 md:flex-row md:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/create"
                className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--color-green)] underline underline-offset-4 hover:text-[var(--color-red)]"
              >
                Back to Create Studio
              </Link>
              <Link
                href="/experiences"
                className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--color-muted)] underline underline-offset-4 hover:text-[var(--color-green)]"
              >
                All Experiences
              </Link>
            </div>
            <h1
              className="mt-3 font-display text-[var(--color-green)]"
              style={{ fontSize: "var(--type-section)" }}
            >
              Observatory Snow Globe Studio
            </h1>
            <p className="prose-measure mt-3 text-base text-[var(--color-muted)]">
              Pick a winter centerpiece, companion, pedestal base, and snow
              atmosphere. Shake or swirl the glass and save keepsakes locally.
            </p>
          </div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
            Station 03, Observatory
          </p>
        </div>

        <SnowGlobeBuilder />
      </div>
    </section>
  );
}
