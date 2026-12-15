import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CardStudio } from "@/features/card-studio/CardStudio";

export const metadata: Metadata = {
  title: "Christmas Card Studio",
  description:
    "Compose a seasonal North Pole Parchment, Midnight Starlight, or Evergreen keepsake card and download a 4:5 PNG directly to your device.",
};

export default function CardStudioPage() {
  return (
    <section className="bg-[var(--np-midnight)] py-12 text-[var(--np-snow)] md:py-20">
      <div className="atlas-container space-y-10">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--color-border)] pb-8 md:flex-row md:items-end">
          <div>
            <Link
              href="/"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[var(--np-gold)] transition-opacity hover:opacity-80"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to North Pole Wonderland
            </Link>
            <h1
              className="mt-3 font-display leading-none tracking-tight text-[var(--np-gold)]"
              style={{ fontSize: "var(--type-display-lg)" }}
            >
              Christmas Card Studio
            </h1>
            <p className="prose-measure mt-3 text-sm text-[var(--np-snow-muted)] md:text-base">
              Pick a stationery edition, personalize your winter message, and
              export a crisp 4:5 PNG keepsake right in your browser.
            </p>
          </div>
          <p className="font-mono text-xs text-[var(--np-evergreen-bright)]">
            Station 01 · Local Print Room
          </p>
        </div>

        <CardStudio />
      </div>
    </section>
  );
}
