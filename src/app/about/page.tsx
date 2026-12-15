import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/christmas/PageHero";
import { SectionHeading } from "@/components/christmas/SectionHeading";

export const metadata: Metadata = {
  title: "About North Pole Wonderland",
  description:
    "Learn about the local-first craft, visual design principles, and destinations behind Winter Wonder 2026.",
};

export default function AboutPage() {
  return (
    <div className="bg-[var(--color-page)] text-[var(--color-ink)]">
      <PageHero
        eyebrow="About This Wonderland"
        title="Crafted for"
        accentWord="Warm Winter Nights"
        description="North Pole — Winter Wonder 2026 brings together storybook holiday craft, regional midwinter history, workshop mini-games, and personal keepsake tools without accounts, tracking, or fake metrics."
        imageSrc="/images/gallery/lantern-clearing.webp"
        imageAlt="Warm brass lantern hanging beside a timber winter trail post at twilight"
        imageAspectClass="aspect-[4/3]"
        actions={
          <Link
            href="/village"
            className="btn-wonder-primary inline-flex min-h-12 items-center px-6 py-3 text-sm font-semibold"
          >
            Visit Santa&apos;s Village
          </Link>
        }
      />

      <section className="py-16">
        <div className="atlas-container grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <SectionHeading
              eyebrow="Principles"
              title="Honest Play & Device-Private Keepsakes"
            />
            <p className="prose-measure text-base leading-relaxed text-[var(--color-muted)]">
              Every interactive corner of this site runs right inside your
              browser. Wish list items, good deeds, Santa letters, high scores,
              and printable card drafts save privately into{" "}
              <code className="rounded bg-[var(--color-surface-warm)] px-1.5 py-0.5 font-mono text-xs text-[var(--color-green)]">
                localStorage
              </code>{" "}
              and never leave your device.
            </p>
            <p className="prose-measure text-base leading-relaxed text-[var(--color-muted)]">
              Simulated views—such as our six-stop North Pole to Chicago route
              preview on Track Santa—are clearly labeled as previews alongside
              real live local-timezone countdowns to December 25, 2026.
            </p>
          </div>

          <aside className="wonder-card bg-[var(--color-surface-warm)] p-6 lg:col-span-5">
            <h2 className="font-display text-3xl text-[var(--color-green)]">
              Explore Every Route
            </h2>
            <ul className="mt-4 divide-y divide-[var(--color-border)] text-sm">
              {[
                { label: "Home — Beliefs, Arcade & Midwinter", href: "/" },
                { label: "Santa's Village — Interactive Map", href: "/village" },
                { label: "Wish List — Category Gift Manager", href: "/wish-list" },
                { label: "Good Deeds — Kindness Badges", href: "/good-deeds" },
                { label: "Letters to Santa — Stationery Studio", href: "/letters" },
                { label: "Track Santa — Demo Route Globe", href: "/track-santa" },
                { label: "Card Studio — 4:5 PNG Export", href: "/experiences/card-studio" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex min-h-11 items-center font-semibold text-[var(--color-green)] hover:text-[var(--color-red)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </div>
  );
}
