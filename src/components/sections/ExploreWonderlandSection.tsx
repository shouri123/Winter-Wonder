import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface DestinationCard {
  id: string;
  label: string;
  title: string;
  description: string;
  href: string;
  image: string;
  alt: string;
  surfaceClass: string;
  imageFrameClass: string;
  pillClass: string;
}

const FLAGSHIP_DESTINATIONS: readonly DestinationCard[] = [
  {
    id: "village",
    label: "North Pole Map",
    title: "Santa's Village",
    description:
      "Wander seven sunlit timber buildings, meet the Reindeer Barn flight crew, and uncover five hidden presents.",
    href: "/village",
    image: "/images/wonderland/village-panorama.webp",
    alt: "Wide sunlit snowy North Pole village surrounded by wooden workshops and evergreen pines",
    surfaceClass:
      "border border-[var(--color-border-strong)] bg-[var(--color-surface-warm)]",
    imageFrameClass: "aspect-[16/9]",
    pillClass: "bg-[var(--color-green)] text-white",
  },
  {
    id: "arcade",
    label: "Workshop Games",
    title: "Christmas Arcade",
    description:
      "Pilot Santa's sleigh across midnight rooftops, solve the three-chapter mystery, and play classic parlour games.",
    href: "/arcade",
    image: "/images/pillars/gifts.webp",
    alt: "Wrapped red and gold Christmas parcels arranged beside evergreen boughs",
    surfaceClass:
      "border border-[var(--color-border-strong)] bg-[var(--color-surface)]",
    imageFrameClass: "aspect-[16/9]",
    pillClass: "bg-[var(--color-red)] text-white",
  },
];

const WING_DESTINATIONS: readonly DestinationCard[] = [
  {
    id: "history",
    label: "Time Machine",
    title: "Christmas History",
    description:
      "Step across five midwinter eras, trace Santa's evolution, and browse the Winter Almanac.",
    href: "/history",
    image: "/images/gallery/hearth-study.webp",
    alt: "Candlelit winter study desk overlooking evergreen trees at dusk",
    surfaceClass:
      "border border-[var(--color-border)] bg-[var(--color-surface)] border-t-4 border-t-[var(--color-green)]",
    imageFrameClass: "aspect-[4/3]",
    pillClass: "bg-[var(--color-green-soft)] text-[var(--color-green)]",
  },
  {
    id: "around-the-world",
    label: "World Atlas",
    title: "World Traditions",
    description:
      "Collect passport stamps across six countries and open Hearth Kitchen seasonal recipes.",
    href: "/around-the-world",
    image: "/images/wonderland/track-globe.webp",
    alt: "Illustrated winter globe charting Christmas customs and festive dishes across continents",
    surfaceClass:
      "border border-[var(--color-border)] bg-[var(--color-surface)] border-t-4 border-t-[var(--color-red)]",
    imageFrameClass: "aspect-[4/3]",
    pillClass: "bg-[var(--color-red-soft)] text-[var(--color-red)]",
  },
  {
    id: "create",
    label: "North Pole Atelier",
    title: "Creative Studio",
    description:
      "Craft a swirling glass snow globe, warm up by the hearth, and pin community postcards.",
    href: "/create",
    image: "/images/pillars/snowglobe.webp",
    alt: "Handcrafted crystal snow globe resting beside pine sprigs",
    surfaceClass:
      "border border-[var(--color-border)] bg-[var(--color-surface-warm)] border-t-4 border-t-[var(--color-gold)]",
    imageFrameClass: "aspect-[4/3]",
    pillClass:
      "border border-[var(--color-gold)]/50 bg-[var(--color-surface)] text-[var(--color-green)]",
  },
  {
    id: "journey",
    label: "Explorer Passport",
    title: "My Christmas Journey",
    description:
      "Follow your Elf Rank, achievement badges, Today's Challenge, and winter kindness milestones.",
    href: "/journey",
    image: "/images/wonderland/hero-snowglobe.webp",
    alt: "Crystal snow globe cradling an illuminated North Pole timber village",
    surfaceClass:
      "border border-[var(--color-border)] bg-[var(--color-green-soft)]/55 border-t-4 border-t-[var(--color-green-deep)]",
    imageFrameClass: "aspect-[4/3]",
    pillClass: "bg-[var(--color-green)] text-white",
  },
];

export function ExploreWonderlandSection() {
  return (
    <section
      id="destinations"
      aria-labelledby="explore-wonderland-heading"
      className="bg-[var(--color-page)] py-20 text-[var(--color-ink)] md:py-28"
    >
      <div className="atlas-container space-y-12">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--color-border)] pb-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[var(--color-red)]">
              Explore the Wonderland
            </p>
            <h2
              id="explore-wonderland-heading"
              className="mt-1 font-display text-[var(--color-green)]"
              style={{ fontSize: "var(--type-section)" }}
            >
              Six Doors Into the North Pole
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--color-muted)] md:text-base">
            Every destination opens its own wing of the Christmas world—step
            inside to explore stories, games, traditions, and keepsakes at your
            own pace.
          </p>
        </div>

        {/* Tier 1: Flagship Interactive Worlds */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
          {FLAGSHIP_DESTINATIONS.map((dest, idx) => (
            <Link
              key={dest.id}
              href={dest.href}
              className={`group flex min-h-11 flex-col justify-between rounded-[var(--radius-feature)] p-6 shadow-[var(--shadow-soft)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-hover)] focus-visible:outline-none ${
                idx === 0 ? "lg:col-span-7" : "lg:col-span-5"
              } ${dest.surfaceClass}`}
            >
              <div className="space-y-5">
                <div
                  className={`relative w-full overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-page)] ${dest.imageFrameClass}`}
                >
                  <Image
                    src={dest.image}
                    alt={dest.alt}
                    fill
                    sizes={
                      idx === 0
                        ? "(max-width: 1024px) 100vw, 58vw"
                        : "(max-width: 1024px) 100vw, 42vw"
                    }
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="space-y-2">
                  <span className="inline-block text-xs font-semibold text-[var(--color-red)]">
                    {dest.label}
                  </span>
                  <h3 className="font-display text-3xl text-[var(--color-green)] md:text-[2.15rem]">
                    {dest.title}
                  </h3>
                  <p className="max-w-lg text-sm leading-relaxed text-[var(--color-muted)] md:text-base">
                    {dest.description}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[var(--color-border)] pt-4">
                <span className="text-sm font-semibold text-[var(--color-green)] group-hover:text-[var(--color-red)]">
                  Step inside {dest.title}
                </span>
                <span
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5 ${dest.pillClass}`}
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Tier 2: Four Exploratory Destinations */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WING_DESTINATIONS.map((dest) => (
            <Link
              key={dest.id}
              href={dest.href}
              className={`group flex min-h-11 flex-col justify-between rounded-[var(--radius-card)] p-5 shadow-[var(--shadow-soft)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-hover)] ${dest.surfaceClass}`}
            >
              <div className="space-y-4">
                <div
                  className={`relative w-full overflow-hidden rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-page)] ${dest.imageFrameClass}`}
                >
                  <Image
                    src={dest.image}
                    alt={dest.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="space-y-1.5">
                  <span className="inline-block text-xs font-medium text-[var(--color-muted)]">
                    {dest.label}
                  </span>
                  <h3 className="font-display text-2xl text-[var(--color-green)]">
                    {dest.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                    {dest.description}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between pt-3">
                <span className="text-xs font-semibold text-[var(--color-green)] group-hover:text-[var(--color-red)]">
                  Explore
                </span>
                <span
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5 ${dest.pillClass}`}
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

