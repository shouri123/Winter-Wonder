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
} from "lucide-react";

const DESTINATIONS = [
  {
    id: "village",
    title: "Santa's Village",
    description:
      "Tour Elf Quarters, the Toy Workshop, Reindeer Barn, and Santa's Office on our interactive village map.",
    href: "/village",
    image: "/images/wonderland/village-panorama.webp",
    alt: "Sunlit snowy North Pole village with cozy wooden workshops and evergreen pines",
    accentBg: "bg-[var(--color-green)] text-white",
  },
  {
    id: "letters",
    title: "Write a Letter to Santa",
    description:
      "Compose on warm cream stationery with Christmas wax seals, preview your note, and seal your envelope.",
    href: "/letters",
    image: "/images/wonderland/letters-stationery.webp",
    alt: "Red North Pole cast-iron mailbox holding cream parchment letters with red wax seals",
    accentBg: "bg-[var(--color-red)] text-white",
  },
  {
    id: "wishlist",
    title: "Christmas Wish List",
    description:
      "Organise toys, books, clothes, and keepsakes by category with instant local saving on your device.",
    href: "/wish-list",
    image: "/images/wonderland/wishlist-santa.webp",
    alt: "Cheerful Santa Claus reading an evergreen leather-bound wishlist beside a lit Christmas tree",
    accentBg: "bg-[var(--color-green)] text-white",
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
    label: "Fun & Games",
    hint: "2 mini-games live",
    href: "#arcade",
    icon: Gamepad2,
    badge: "bg-[var(--color-red-soft)] text-[var(--color-red)]",
  },
  {
    label: "Letters Studio",
    hint: "Stationery preview",
    href: "/letters",
    icon: Mail,
    badge: "bg-[var(--color-green-soft)] text-[var(--color-green)]",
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
        {/* Three Quick Destinations */}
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
                Three Places to Visit First
              </h2>
            </div>
            <p className="max-w-md text-sm text-[var(--color-muted)]">
              Every route opens an illustrated corner of the wonderland built
              on shared tokens and device-private storage.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {DESTINATIONS.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="wonder-card wonder-card-interactive group flex flex-col justify-between p-5"
              >
                <div className="space-y-4">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-surface-warm)]">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl text-[var(--color-green)]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-muted)]">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[var(--color-border)] pt-4">
                  <span className="text-sm font-semibold text-[var(--color-green)]">
                    Explore destination
                  </span>
                  <span
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5 ${item.accentBg}`}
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
                acts, write keepsake cards, or challenge the parlour arcade.
              </p>
              <div className="pt-1">
                <Link
                  href="/about"
                  className="btn-wonder-secondary inline-flex min-h-11 items-center gap-2 px-5 text-sm font-semibold"
                >
                  <Gift className="h-4 w-4" aria-hidden="true" />
                  About This Wonderland
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-5 lg:col-span-8">
              {MAGIC_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="group flex flex-col items-center rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-green)]"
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
