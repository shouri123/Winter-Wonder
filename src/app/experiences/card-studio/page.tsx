import type { Metadata } from "next";
import Link from "next/link";
import { CardStudio } from "@/features/card-studio/CardStudio";

export const metadata: Metadata = {
  title: "Christmas Card Studio",
  description:
    "Compose a seasonal keepsake card and download a 4:5 PNG directly to your device.",
};

export default function CardStudioPage() {
  return (
    <section className="bg-[var(--color-page)] py-12 text-[var(--color-ink)] md:py-16">
      <div className="atlas-container space-y-10">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--color-border)] pb-8 md:flex-row md:items-end">
          <div>
            <Link
              href="/"
              className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--color-green)] underline underline-offset-4 hover:text-[var(--color-red)]"
            >
              Back to North Pole Wonderland
            </Link>
            <h1
              className="mt-3 font-display text-[var(--color-green)]"
              style={{ fontSize: "var(--type-section)" }}
            >
              Christmas Card Studio
            </h1>
            <p className="prose-measure mt-3 text-base text-[var(--color-muted)]">
              Pick a stationery edition, personalize your winter message, and
              export a crisp 4:5 PNG keepsake right in your browser.
            </p>
          </div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
            Station 01, Local Print Room
          </p>
        </div>

        <CardStudio />
      </div>
    </section>
  );
}
