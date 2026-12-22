import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Lock, ShieldCheck, Sparkles } from "lucide-react";
import { PageHero } from "@/components/christmas/PageHero";
import { SectionHeading } from "@/components/christmas/SectionHeading";
import { RevealOnScroll } from "@/components/christmas/MotionPrimitives";

export const metadata: Metadata = {
  title: "About North Pole Wonderland",
  description:
    "Learn about the local-first craft, visual design principles, and complete destination map behind Winter Wonder 2026.",
};

const ALL_WONDERLAND_ROUTES = [
  { label: "Home — The Christmas Wonderland", href: "/" },
  { label: "Santa's Village — Interactive Map & Crew", href: "/village" },
  { label: "Christmas Arcade — 5 Interactive Games", href: "/arcade" },
  { label: "Christmas History — Timeline & Almanac", href: "/history" },
  { label: "Around the World — Atlas & Hearth Kitchen", href: "/around-the-world" },
  { label: "Creative Studio — Snow Globes & Memories", href: "/create" },
  { label: "My Christmas Journey — XP, Badges & Deeds", href: "/journey" },
  { label: "Wish List — Searchable Gift Manager", href: "/wish-list" },
  { label: "Good Deeds — Kindness Badges & Log", href: "/good-deeds" },
  { label: "Letters to Santa — Wax-Seal Stationery", href: "/letters" },
  { label: "Track Santa — Demo Route Globe", href: "/track-santa" },
  { label: "Card Studio — 1200×1500 PNG Export", href: "/experiences/card-studio" },
] as const;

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
          <div className="flex flex-wrap gap-3">
            <Link
              href="/village"
              className="btn-wonder-primary inline-flex min-h-12 items-center gap-2 px-6 py-3 text-sm font-semibold"
            >
              <span>Visit Santa&apos;s Village</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/journey"
              className="btn-wonder-secondary inline-flex min-h-12 items-center px-5 py-3 text-sm font-semibold"
            >
              View Explorer Journey
            </Link>
          </div>
        }
      />

      <section className="py-16">
        <div className="atlas-container grid grid-cols-1 gap-12 lg:grid-cols-12">
          <RevealOnScroll className="space-y-8 lg:col-span-7">
            <SectionHeading
              eyebrow="Principles"
              title="Honest Play & Device-Private Keepsakes"
            />
            <p className="prose-measure text-base leading-relaxed text-[var(--color-muted)]">
              Every interactive corner of Winter Wonder runs right inside your
              browser. Wish list items, good deeds, Santa letters, snow globes,
              Explorer XP, high scores, and printable card drafts save privately
              into{" "}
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

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                {
                  icon: ShieldCheck,
                  title: "Zero Tracking",
                  body: "No logins, analytics beacons, or email servers.",
                },
                {
                  icon: Lock,
                  title: "Device-Local",
                  body: "Lists, notes, letters, and badges live solely in your browser.",
                },
                {
                  icon: Sparkles,
                  title: "White-First Craft",
                  body: "Warm ivory canvas paired with evergreen, crimson, and gold.",
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <article key={card.title} className="wonder-card p-5">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-green-soft)] text-[var(--color-green)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-3 font-display text-2xl text-[var(--color-green)]">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--color-muted)]">
                      {card.body}
                    </p>
                  </article>
                );
              })}
            </div>

            <div className="relative h-28 w-full overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface-warm)]/60 sm:h-36">
              <Image
                src="/assets/village/santa-and-elves-strip.webp"
                alt="Santa Claus and cheerful workshop elves carrying wrapped gifts beside a glowing lamppost"
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-contain object-bottom px-4 pt-2"
              />
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.08} className="lg:col-span-5">
            <aside className="wonder-card bg-[var(--color-surface-warm)] p-6">
              <h2 className="font-display text-3xl text-[var(--color-green)]">
                Explore Every Route
              </h2>
              <p className="mt-1 text-xs text-[var(--color-muted)]">
                12 interactive destinations across the North Pole universe.
              </p>
              <ul className="mt-4 divide-y divide-[var(--color-border)] text-sm">
                {ALL_WONDERLAND_ROUTES.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="flex min-h-11 items-center justify-between font-semibold text-[var(--color-green)] transition-colors hover:text-[var(--color-red)]"
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="h-4 w-4 shrink-0 opacity-60" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
}
