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
    <section className="bg-[var(--ground)] pt-16 pb-20 text-[var(--ink)] md:pt-24">
      <div className="atlas-container space-y-10">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--line)] pb-8 md:flex-row md:items-end">
          <div>
            <Link
              href="/"
              className="inline-flex min-h-11 items-center text-[14px] font-semibold text-[var(--ink)] underline decoration-[var(--line)] underline-offset-4 hover:decoration-[var(--ink)]"
            >
              Back to North Pole Wonderland
            </Link>
            <h1
              className="mt-4 font-display font-extrabold text-[var(--ink)]"
              style={{
                fontSize: "var(--type-section)",
                lineHeight: 0.92,
                letterSpacing: 0,
              }}
            >
              Christmas Card Studio
            </h1>
            <p className="prose-measure mt-4 text-[17px] leading-[1.55] text-[var(--muted)]">
              Pick a stationery edition, personalize your winter message, and
              export a crisp 4:5 PNG keepsake right in your browser.
            </p>
          </div>
          <p className="text-[14px] text-[var(--muted)]">
            Station 01, Local Print Room
          </p>
        </div>

        <CardStudio />
      </div>
    </section>
  );
}
