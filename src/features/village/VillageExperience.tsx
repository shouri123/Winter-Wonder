"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Gift,
  MapPin,
  Sparkles,
} from "lucide-react";
import { PageHero } from "@/components/christmas/PageHero";
import { SectionHeading } from "@/components/christmas/SectionHeading";
import {
  VILLAGE_CHALLENGE_PRESENTS,
  VILLAGE_LOCATIONS,
  type VillageChallengePresent,
  type VillageLocation,
} from "@/data/wonderland";
import { REINDEER_CREW } from "@/data/reindeer";
import { useWonderlandProgress } from "@/features/progress/WonderlandProgressProvider";
import { RevealOnScroll } from "@/components/christmas/MotionPrimitives";

const VILLAGE_ICONS: Record<string, string> = {
  "elf-quarters": "/assets/village/icon-elf.webp",
  "santa-workshop": "/assets/village/icon-gift-green.webp",
  "reindeer-barn": "/assets/village/icon-reindeer.webp",
  "gift-factory": "/assets/village/icon-gift-red.webp",
  "santa-house": "/assets/village/icon-gift-white.webp",
  "christmas-museum": "/assets/village/icon-elf.webp",
  "elf-academy": "/assets/village/icon-gift-green.webp",
};

const VILLAGE_SCENES: Record<string, string> = {
  "elf-quarters": "/assets/village/scene-elf-quarters.webp",
  "santa-workshop": "/assets/village/scene-santa-workshop.webp",
  "reindeer-barn": "/assets/village/scene-reindeer-barn.webp",
  "gift-factory": "/assets/village/scene-gift-factory.webp",
};

export function VillageExperience() {
  const { progress, findVillagePresent, completeActivity } =
    useWonderlandProgress();
  const [selectedId, setSelectedId] = useState<string>(VILLAGE_LOCATIONS[1].id);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [hoveredPresentId, setHoveredPresentId] = useState<string | null>(null);
  // Standalone fallback state so Vitest renders without WonderlandProgressProvider still reflect present finds.
  const [fallbackFoundIds, setFallbackFoundIds] = useState<string[]>([]);

  const foundIdSet = new Set<string>([
    ...progress.villagePresentsFound,
    ...fallbackFoundIds,
  ]);
  const foundCount = VILLAGE_CHALLENGE_PRESENTS.filter((present) =>
    foundIdSet.has(present.id)
  ).length;
  const totalPresents = VILLAGE_CHALLENGE_PRESENTS.length;
  const challengeComplete = foundCount === totalPresents;

  const activeLocation: VillageLocation =
    VILLAGE_LOCATIONS.find((loc) => loc.id === selectedId) ??
    VILLAGE_LOCATIONS[0];
  const hoveredLocation = hoveredId
    ? VILLAGE_LOCATIONS.find((loc) => loc.id === hoveredId) ?? null
    : null;
  const hoveredPresent: VillageChallengePresent | null = hoveredPresentId
    ? VILLAGE_CHALLENGE_PRESENTS.find((p) => p.id === hoveredPresentId) ?? null
    : null;

  const handleSelectLocation = (locationId: string) => {
    setSelectedId(locationId);
    completeActivity("visit-village", 10);
  };

  const handleVisitActivity = () => {
    completeActivity("visit-village", 10);
  };

  const handleFindPresent = (presentId: string) => {
    if (foundIdSet.has(presentId)) return;
    const result = findVillagePresent(presentId);
    if (!result.next.villagePresentsFound.includes(presentId)) {
      setFallbackFoundIds((prev) =>
        prev.includes(presentId) ? prev : [...prev, presentId]
      );
    }
  };

  const progressPercent = Math.round((foundCount / totalPresents) * 100);

  return (
    <div className="bg-[var(--color-page)] text-[var(--color-ink)]">
      <PageHero
        eyebrow="Explore the North Pole"
        title="Welcome to"
        accentWord="Santa's Village"
        description="Step inside our seven-building timber neighborhood. Click any landmark on the illustrated map to open its activity and spot all five hidden presents for Today's Christmas Challenge."
        imageSrc="/assets/village/workshop-house.webp"
        imageAlt="Snowy glowing North Pole workshop house framed by frosted evergreen pines"
        imageAspectClass="aspect-[16/9]"
        imageClassName="object-contain bg-[var(--color-surface-warm)] p-2 drop-shadow-[0_12px_20px_rgba(41,39,33,0.12)]"
        actions={
          <>
            <a
              href="#village-map"
              className="btn-wonder-primary inline-flex min-h-12 items-center gap-2 px-6 py-3 text-sm font-semibold"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Open Interactive Map
            </a>
            <Link
              href="/track-santa"
              className="btn-wonder-secondary inline-flex min-h-12 items-center gap-2 px-5 py-3 text-sm font-semibold"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              Follow Route Preview
            </Link>
          </>
        }
      />

      {/* Layered Character Parade Strip */}
      <div className="border-b border-[var(--color-border)] bg-[var(--color-surface-warm)]/65 py-6">
        <div className="atlas-container">
          <RevealOnScroll className="flex flex-col items-center gap-4 text-center md:flex-row md:justify-between md:text-left">
            <div className="max-w-sm space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
                Live Workshop Crew
              </p>
              <p className="font-display text-2xl text-[var(--color-green)]">
                Santa &amp; the Elves Are Ready
              </p>
              <p className="text-xs leading-relaxed text-[var(--color-muted)]">
                Select any numbered stop below to peek inside each timber hall.
              </p>
            </div>
            <div className="relative h-28 w-full max-w-[680px] sm:h-36">
              <Image
                src="/assets/village/santa-and-elves-strip.webp"
                alt="Santa Claus, cheerful workshop elves with wrapped gifts, a tiny sleigh, and a glowing North Pole lamppost"
                fill
                sizes="(max-width: 768px) 100vw, 680px"
                className="object-contain object-bottom"
              />
            </div>
          </RevealOnScroll>
        </div>
      </div>

      {/* Interactive Illustrated Map + Selected Location Inspector */}
      <section id="village-map" className="py-16 md:py-20">
        <div className="atlas-container space-y-8">
          <SectionHeading
            eyebrow="Interactive Landmark Map"
            title="Seven Corners of the Village"
            description="Select Elf Quarters, Santa's Workshop, Reindeer Barn, Gift Factory, Santa's House & Office, Christmas Museum, or Elf Academy."
          />

          {/* Today's Christmas Challenge Live Strip */}
          <div className="wonder-card border-[var(--color-border-strong)] bg-[var(--color-surface-warm)] p-5">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-3">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-red-soft)] text-[var(--color-red)]">
                  <Gift className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
                    Today&apos;s Christmas Challenge
                  </p>
                  <p className="mt-0.5 text-sm text-[var(--color-ink)]">
                    Find all 5 hidden presents tucked across Santa&apos;s
                    Village to unlock the Golden Bell badge.
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-start gap-2 md:items-end">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    aria-live="polite"
                    className="inline-flex min-h-8 items-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-1 text-xs font-semibold text-[var(--color-green)]"
                  >
                    {foundCount} / {totalPresents} hidden presents found
                  </span>
                  {challengeComplete ? (
                    <span className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-[var(--color-green-soft)] px-3.5 py-1 text-xs font-semibold text-[var(--color-green)]">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      Golden Bell unlocked
                    </span>
                  ) : null}
                </div>
                <div
                  role="progressbar"
                  aria-label="Hidden presents found"
                  aria-valuenow={foundCount}
                  aria-valuemin={0}
                  aria-valuemax={totalPresents}
                  className="h-2 w-full overflow-hidden rounded-full bg-[var(--color-border)] md:w-56"
                >
                  <div
                    className="h-full rounded-full bg-[var(--color-green)] transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Desktop Interactive Hotspot Board + Mobile Friendly Summary + Present Checklist */}
            <div className="space-y-5 lg:col-span-7">
              <div className="wonder-card relative hidden overflow-hidden p-3 md:block">
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[var(--radius-input)]">
                  <Image
                    src="/images/wonderland/village-panorama.webp"
                    alt="Interactive North Pole village map with seven clickable buildings and five hidden presents"
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />

                  {VILLAGE_LOCATIONS.map((loc, index) => {
                    const isSelected = loc.id === activeLocation.id;
                    return (
                      <button
                        key={loc.id}
                        type="button"
                        onClick={() => handleSelectLocation(loc.id)}
                        onMouseEnter={() => setHoveredId(loc.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        onFocus={() => setHoveredId(loc.id)}
                        onBlur={() => setHoveredId(null)}
                        aria-pressed={isSelected}
                        aria-label={`Select ${loc.title}`}
                        style={{ left: `${loc.mapX}%`, top: `${loc.mapY}%` }}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 px-3 py-1.5 text-xs font-semibold shadow-lg transition-transform duration-150 ${
                          isSelected
                            ? "z-20 scale-105 border-[var(--color-surface)] bg-[var(--color-red)] text-[var(--on-accent)]"
                            : "z-10 border-[var(--color-border)] bg-[var(--color-surface)]/95 text-[var(--color-green)] hover:scale-105 hover:border-[var(--color-red)]"
                        }`}
                      >
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-surface-warm)] text-[11px] font-bold text-[var(--color-green)]">
                          {index + 1}
                        </span>
                        <span className="whitespace-nowrap">{loc.title}</span>
                      </button>
                    );
                  })}

                  {VILLAGE_CHALLENGE_PRESENTS.map((present) => {
                    const isFound = foundIdSet.has(present.id);
                    return (
                      <button
                        key={present.id}
                        type="button"
                        onClick={() => handleFindPresent(present.id)}
                        onMouseEnter={() => setHoveredPresentId(present.id)}
                        onMouseLeave={() => setHoveredPresentId(null)}
                        onFocus={() => setHoveredPresentId(present.id)}
                        onBlur={() => setHoveredPresentId(null)}
                        aria-pressed={isFound}
                        aria-label={`Find hidden present: ${present.label}`}
                        title={present.label}
                        style={{
                          left: `${present.mapX}%`,
                          top: `${present.mapY}%`,
                        }}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border-2 shadow-md transition-transform duration-150 ${
                          isFound
                            ? "z-20 border-[var(--color-green)] bg-[var(--color-green-soft)] text-[var(--color-green)]"
                            : "z-10 border-[var(--color-gold)] bg-[var(--color-surface)]/95 text-[var(--color-red)] hover:scale-110"
                        }`}
                      >
                        {isFound ? (
                          <CheckCircle2
                            className="h-5 w-5"
                            aria-hidden="true"
                          />
                        ) : (
                          <Gift className="h-5 w-5" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Hover Live Detail Strip */}
                <div className="mt-3 flex min-h-11 items-center justify-between gap-3 rounded-[var(--radius-tight)] bg-[var(--color-surface-warm)] px-4 py-2 text-xs text-[var(--color-ink)]">
                  {hoveredPresent ? (
                    <span>
                      <strong className="text-[var(--color-red)]">
                        {hoveredPresent.label}:
                      </strong>{" "}
                      {hoveredPresent.hint}
                    </span>
                  ) : hoveredLocation ? (
                    <span>
                      <strong className="text-[var(--color-green)]">
                        {hoveredLocation.title}:
                      </strong>{" "}
                      {hoveredLocation.activity}
                    </span>
                  ) : (
                    <span className="text-[var(--color-muted)]">
                      Click any numbered building to inspect its station, or tap
                      the gift markers to collect hidden presents.
                    </span>
                  )}
                  <span className="shrink-0 font-semibold text-[var(--color-red)]">
                    Active: {activeLocation.title}
                  </span>
                </div>
              </div>

              {/* Mobile Destination Buttons */}
              <div className="grid grid-cols-1 gap-3 md:hidden">
                {VILLAGE_LOCATIONS.map((loc, idx) => {
                  const isSelected = loc.id === activeLocation.id;
                  return (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() => handleSelectLocation(loc.id)}
                      aria-pressed={isSelected}
                      className={`flex min-h-12 items-center justify-between rounded-[var(--radius-card)] border px-4 py-3 text-left transition-colors ${
                        isSelected
                          ? "border-[var(--color-red)] bg-[var(--color-red-soft)] text-[var(--color-red)]"
                          : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink)]"
                      }`}
                    >
                      <div>
                        <span className="text-xs font-semibold text-[var(--color-muted)]">
                          Stop 0{idx + 1}
                        </span>
                        <p className="font-display text-2xl text-[var(--color-green)]">
                          {loc.title}
                        </p>
                      </div>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>

              {/* Accessible Keyboard & Mobile Checklist for All 5 Hidden Presents */}
              <div className="wonder-card p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border)] pb-3">
                  <div>
                    <h3 className="font-display text-2xl text-[var(--color-green)]">
                      Village Present Hunt Checklist
                    </h3>
                    <p className="text-xs text-[var(--color-muted)]">
                      Follow each clue below or tap the gift markers on the
                      illustrated map.
                    </p>
                  </div>
                  <span className="font-mono text-xs font-medium text-[var(--color-green)]">
                    {foundCount}/{totalPresents} found
                  </span>
                </div>

                <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {VILLAGE_CHALLENGE_PRESENTS.map((present) => {
                    const isFound = foundIdSet.has(present.id);
                    return (
                      <li key={present.id}>
                        <button
                          type="button"
                          onClick={() => handleFindPresent(present.id)}
                          aria-pressed={isFound}
                          aria-label={`${isFound ? "Found" : "Collect"} ${present.label} in challenge checklist`}
                          className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-[var(--radius-input)] border px-3.5 py-2.5 text-left transition-colors ${
                            isFound
                              ? "border-[var(--color-green)] bg-[var(--color-green-soft)] text-[var(--color-green)]"
                              : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink)] hover:border-[var(--color-red)]"
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold">
                              {present.label}
                            </p>
                            <p className="text-xs text-[var(--color-muted)]">
                              {present.hint}
                            </p>
                          </div>
                          <span
                            className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                              isFound
                                ? "bg-[var(--color-surface)] text-[var(--color-green)]"
                                : "bg-[var(--color-red-soft)] text-[var(--color-red)]"
                            }`}
                          >
                            {isFound ? (
                              <>
                                <CheckCircle2
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                Found
                              </>
                            ) : (
                              <>
                                <Gift
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                Collect
                              </>
                            )}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            {/* Selected Landmark Detail Panel */}
            <aside
              aria-live="polite"
              className="wonder-card flex flex-col justify-between gap-6 p-6 md:p-7 lg:col-span-5"
            >
              <div className="space-y-4">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-surface-warm)]">
                  <Image
                    src={activeLocation.image}
                    alt={activeLocation.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
                    {activeLocation.subtitle}
                  </span>
                  <span className="rounded-full bg-[var(--color-green-soft)] px-3 py-1 text-xs font-semibold text-[var(--color-green)]">
                    Open today
                  </span>
                </div>

                <h3 className="font-display text-3xl text-[var(--color-green)]">
                  {activeLocation.title}
                </h3>

                <p className="text-sm leading-relaxed text-[var(--color-muted)] md:text-base">
                  {activeLocation.description}
                </p>

                <div className="rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-surface-warm)] p-4 text-xs text-[var(--color-ink)]">
                  <strong className="block font-semibold text-[var(--color-green)]">
                    Featured Activity
                  </strong>
                  <span className="mt-1 block text-[var(--color-muted)]">
                    {activeLocation.activity}
                  </span>
                </div>
              </div>

              <div className="space-y-2.5 border-t border-[var(--color-border)] pt-4">
                <Link
                  href={activeLocation.actionHref}
                  onClick={handleVisitActivity}
                  className="btn-wonder-primary inline-flex min-h-11 w-full items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold"
                >
                  <span>{activeLocation.actionLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                {activeLocation.secondaryHref &&
                activeLocation.secondaryLabel ? (
                  <Link
                    href={activeLocation.secondaryHref}
                    onClick={handleVisitActivity}
                    className="btn-wonder-secondary inline-flex min-h-11 w-full items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold"
                  >
                    <span>{activeLocation.secondaryLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                ) : null}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Quick Village Cards Grid */}
      <section className="border-t border-[var(--color-border)] bg-[var(--color-surface-warm)] py-16">
        <div className="atlas-container space-y-8">
          <SectionHeading
            eyebrow="Explore Every Landmark"
            title="All Seven Village Stops"
            description="Jump directly to any building, game bench, or craft studio from our village directory."
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {VILLAGE_LOCATIONS.map((loc) => {
              const selected = loc.id === activeLocation.id;
              const iconSrc = VILLAGE_ICONS[loc.id];
              const sceneSrc = VILLAGE_SCENES[loc.id];
              return (
                <article
                  key={loc.id}
                  className={`wonder-card flex flex-col justify-between p-5 transition-all duration-200 hover:-translate-y-0.5 ${
                    selected ? "border-[var(--color-red)] ring-2 ring-[var(--color-red)]/15" : ""
                  }`}
                >
                  <div className="space-y-3">
                    {sceneSrc ? (
                      <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-surface-warm)]">
                        <Image
                          src={sceneSrc}
                          alt={`Warm interior scene of ${loc.title}`}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-cover"
                        />
                      </div>
                    ) : null}
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-semibold text-[var(--color-red)]">
                          {loc.subtitle}
                        </p>
                        <h3 className="mt-1 font-display text-2xl text-[var(--color-green)]">
                          {loc.title}
                        </h3>
                      </div>
                      {iconSrc ? (
                        <span className="relative h-11 w-11 shrink-0">
                          <Image
                            src={iconSrc}
                            alt=""
                            fill
                            sizes="44px"
                            className="object-contain"
                          />
                        </span>
                      ) : null}
                    </div>
                    <p className="text-xs leading-relaxed text-[var(--color-muted)]">
                      {loc.description}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--color-border)] pt-3">
                    <button
                      type="button"
                      onClick={() => {
                        handleSelectLocation(loc.id);
                        document
                          .getElementById("village-map")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="inline-flex min-h-11 items-center text-xs font-semibold text-[var(--color-green)] underline underline-offset-4 hover:text-[var(--color-red)]"
                    >
                      Inspect stop
                    </button>
                    <Link
                      href={loc.actionHref}
                      onClick={handleVisitActivity}
                      className="ml-auto inline-flex min-h-11 min-w-11 items-center justify-center px-3 text-xs font-semibold text-[var(--color-red)] hover:underline"
                    >
                      Visit
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Reindeer Barn Flight Crew */}
      <section
        id="reindeer-barn"
        className="border-t border-[var(--color-border)] bg-[var(--color-page)] py-16 md:py-20"
      >
        <div className="atlas-container space-y-10">
          <SectionHeading
            eyebrow="Reindeer Barn Roster"
            title="Meet the North Pole Flight Crew"
            description="Step inside the red timber Reindeer Barn to meet the four lead navigators keeping every sleigh route steady through December storms."
            action={
              <Link
                href="/track-santa"
                className="btn-wonder-secondary inline-flex min-h-11 items-center gap-2 px-4 py-2 text-xs font-semibold"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Preview Sleigh Route</span>
              </Link>
            }
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {REINDEER_CREW.map((member) => (
              <article
                key={member.id}
                className="wonder-card flex flex-col justify-between p-5"
              >
                <div className="space-y-4">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-surface-warm)]">
                    <Image
                      src={member.image}
                      alt={member.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-[var(--color-red)]">
                      {member.role}
                    </p>
                    <h3 className="font-display text-2xl text-[var(--color-green)]">
                      {member.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                      {member.quote}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
