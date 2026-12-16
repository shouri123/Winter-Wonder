import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Gamepad2,
  Gift,
  HeartHandshake,
  Mail,
  Palette,
  Sparkles,
} from "lucide-react";

const DESTINATIONS = [
  {
    id: "village",
    eyebrow: "7 Landmarks · 5 Presents",
    title: "Santa's Village",
    description:
      "Tour Elf Quarters, the Toy Workshop, Reindeer Barn, Christmas Museum, and Elf Academy on our interactive map.",
    href: "/village",
    image: "/images/wonderland/village-panorama.webp",
    alt: "Sunlit snowy North Pole village with cozy wooden workshops and evergreen pines",
    accentBg: "bg-[var(--color-green)] text-white",
  },
  {
    id: "arcade",
    eyebrow: "5 Interactive Challenges",
    title: "Christmas Arcade",
    description:
      "Fly Santa's Delivery Mission, crack the 3-chapter Santa's Mystery, play parlour classics, and test Christmas trivia.",
    href: "/arcade",
    image: "/images/pillars/gifts.webp",
    alt: "Festive wrapped Christmas gifts tucked beside warm evergreen garlands",
    accentBg: "bg-[var(--color-red)] text-white",
  },
  {
    id: "history",
    eyebrow: "Time Machine · 5 Eras",
    title: "Christmas History",
    description:
      "Journey from 4th-century Myra through 1823 and 1843 in the Time Machine and trace the Evolution of Santa Claus.",
    href: "/history",
    image: "/images/gallery/hearth-study.webp",
    alt: "Warm winter study with historic books, brass lamp, and evergreen hearthside details",
    accentBg: "bg-[var(--color-green)] text-white",
  },
  {
    id: "around-the-world",
    eyebrow: "World Atlas · 6 Stamps",
    title: "Around the World",
    description:
      "Explore winter traditions, dishes, and customs across Germany, Japan, Mexico, Sweden, the Philippines, and India.",
    href: "/around-the-world",
    image: "/images/wonderland/track-globe.webp",
    alt: "Illustrated winter globe charting Christmas traditions and destinations across continents",
    accentBg: "bg-[var(--color-red)] text-white",
  },
  {
    id: "create",
    eyebrow: "Snow Globes & Hearth",
    title: "Create Studio",
    description:
      "Build and shake a custom glass snow globe, unwind by the Cozy Fireplace, or jump to cards and Santa letters.",
    href: "/create",
    image: "/images/pillars/snowglobe.webp",
    alt: "Handcrafted glass snow globe resting on a snowy evergreen workshop table",
    accentBg: "bg-[var(--color-green)] text-white",
  },
  {
    id: "journey",
    eyebrow: "Elf Rank & 8 Badges",
    title: "My Christmas Journey",
    description:
      "Track your Wonderland XP, Explorer Passport stamps, achievement badges, and Today's Christmas Challenge.",
    href: "/journey",
    image: "/images/wonderland/hero-snowglobe.webp",
    alt: "Gleaming crystal snow globe holding a cozy North Pole winter village",
    accentBg: "bg-[var(--color-red)] text-white",
  },
] as const;

const MAGIC_LINKS = [
  {
    label: "Track Santa",
    hint: "Interactive demo route",
    href: "/track-santa",
    icon: Compass,
    badge: "bg-[var(--color-red-soft)] text-[var(--color-red)]",
  },
  {
    label: "Good Deeds",
    hint: "Small deeds, big magic",
    href: "/good-deeds",
    icon: HeartHandshake,
    badge: "bg-[var(--color-green-soft)] text-[var(--color-green)]",
  },
  {
    label: "Wish List",
    hint: "Device-saved gift list",
    href: "/wish-list",
    icon: Gift,
    badge: "bg-[var(--color-red-soft)] text-[var(--color-red)]",
  },
  {
    label: "Fun & Games",
    hint: "Parlour arcade below",
    href: "#arcade",
    icon: Gamepad2,
    badge: "bg-[var(--color-green-soft)] text-[var(--color-green)]",
  },
  {
    label: "Letters Studio",
    hint: "Stationery preview",
    href: "/letters",
    icon: Mail,
    badge: "bg-[var(--color-red-soft)] text-[var(--color-red)]",
  },
  {
    label: "Card Studio",
    hint: "Download 4:5 PNG",
    href: "/experiences/card-studio",
    icon: Palette,
    badge: "bg-[var(--color-surface)] text-[var(--color-gold)] border border-[var(--color-border-strong)]",
  },
] as const;

export function PillarsSection() {
  return (
    <section
      id="pillars"
      className="bg-[var(--color-page)] pt-10 pb-16 text-[var(--color-ink)] md:pt-14 md:pb-20"
    >
      <div className="atlas-container space-y-14">
        {/* Six Wonderland Destinations */}
        <div>
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
                Explore Destinations
              </p>
              <h2
                className="mt-1 font-display text-[var(--color-green)]"
                style={{ fontSize: "var(--type-section)" }}
              >
                Six Corners of the Wonderland
              </h2>
            </div>
            <p className="max-w-md text-sm text-[var(--color-muted)]">
              Every route opens an illustrated wing of the North Pole built on
              shared tokens, honest local storage, and device-private progress.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {DESTINATIONS.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="wonder-card wonder-card-interactive group flex min-h-11 flex-col justify-between p-5"
              >
                <div className="space-y-4">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-surface-warm)]">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
                      {item.eyebrow}
                    </p>
                    <h3 className="mt-1 font-display text-2xl text-[var(--color-green)]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-muted)]">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex min-h-11 items-center justify-between border-t border-[var(--color-border)] pt-4">
                  <span className="text-sm font-semibold text-[var(--color-green)]">
                    Explore destination
                  </span>
                  <span
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5 ${item.accentBg}`}
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* The Magic of Christmas Activity Strip */}
        <div className="rounded-[var(--radius-feature)] border border-[var(--color-border)] bg-[var(--color-surface-warm)] p-6 shadow-[var(--shadow-soft)] md:p-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
                Experience the Joy
              </p>
              <h2 className="font-display text-3xl text-[var(--color-green)] md:text-4xl">
                The Magic of Christmas
              </h2>
              <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                Jump straight to Santa&apos;s demo flight route, log kindness
                acts, organize your wish list, write keepsake cards, or
                challenge the parlour arcade.
              </p>
              <div className="pt-1">
                <Link
                  href="/about"
                  className="btn-wonder-secondary inline-flex min-h-11 items-center gap-2 px-5 text-sm font-semibold"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  About This Wonderland
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:col-span-8">
              {MAGIC_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="group flex min-h-11 flex-col items-center justify-center rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-green)]"
                  >
                    <span
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-full ${item.badge}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="mt-3 text-sm font-semibold text-[var(--color-green)] group-hover:text-[var(--color-red)]">
                      {item.label}
                    </span>
                    <span className="mt-0.5 text-xs text-[var(--color-muted)]">
                      {item.hint}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
