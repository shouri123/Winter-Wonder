"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, MapPin } from "lucide-react";
import { PageHero } from "@/components/christmas/PageHero";
import { SectionHeading } from "@/components/christmas/SectionHeading";
import { VILLAGE_LOCATIONS, type VillageLocation } from "@/data/wonderland";

export function VillageExperience() {
  const [selectedId, setSelectedId] = useState<string>(VILLAGE_LOCATIONS[1].id);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeLocation: VillageLocation =
    VILLAGE_LOCATIONS.find((loc) => loc.id === selectedId) ?? VILLAGE_LOCATIONS[0];
  const hoveredLocation = hoveredId
    ? VILLAGE_LOCATIONS.find((loc) => loc.id === hoveredId) ?? null
    : null;

  return (
    <div className="bg-[var(--color-page)] text-[var(--color-ink)]">
      <PageHero
        eyebrow="Explore the North Pole"
        title="Welcome to"
        accentWord="Santa's Village"
        description="Step inside our snow-covered timber neighborhood. Hover over any landmark on the illustrated map or choose a building below to see daily workshop craft and open its interactive experience."
        imageSrc="/images/wonderland/village-panorama.webp"
        imageAlt="Wide illustrated sunlit Santa's Village surrounded by snowy pines and glowing cottages"
        imageAspectClass="aspect-[16/9]"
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

      {/* Interactive Illustrated Map + Selected Location Inspector */}
      <section id="village-map" className="py-16 md:py-20">
        <div className="atlas-container space-y-10">
          <SectionHeading
            eyebrow="Interactive Landmark Map"
            title="Five Corners of the Village"
            description="Select Elf Quarters, Santa's Workshop, Reindeer Barn, Gift Factory, or Santa's House & Office."
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Desktop Interactive Hotspot Board + Mobile Friendly Summary */}
            <div className="lg:col-span-7">
              <div className="wonder-card relative hidden overflow-hidden p-3 md:block">
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[var(--radius-input)]">
                  <Image
                    src="/images/wonderland/village-panorama.webp"
                    alt="Interactive North Pole village map with clickable workshops and cabins"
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
                        onClick={() => setSelectedId(loc.id)}
                        onMouseEnter={() => setHoveredId(loc.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        onFocus={() => setHoveredId(loc.id)}
                        onBlur={() => setHoveredId(null)}
                        aria-pressed={isSelected}
                        aria-label={`Select ${loc.title}`}
                        style={{ left: `${loc.mapX}%`, top: `${loc.mapY}%` }}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 px-3.5 py-1.5 text-xs font-semibold shadow-lg transition-transform duration-150 ${
                          isSelected
                            ? "z-20 scale-105 border-white bg-[var(--color-red)] text-white"
                            : "z-10 border-[var(--color-border)] bg-white/95 text-[var(--color-green)] hover:scale-105 hover:border-[var(--color-red)]"
                        }`}
                      >
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-black/10 text-[11px]">
                          {index + 1}
                        </span>
                        <span>{loc.title}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Hover Live Detail Strip */}
                <div className="mt-3 flex min-h-11 items-center justify-between rounded-[var(--radius-tight)] bg-[var(--color-surface-warm)] px-4 py-2 text-xs text-[var(--color-ink)]">
                  {hoveredLocation ? (
                    <span>
                      <strong className="text-[var(--color-green)]">
                        {hoveredLocation.title}:
                      </strong>{" "}
                      {hoveredLocation.activity}
                    </span>
                  ) : (
                    <span className="text-[var(--color-muted)]">
                      Hover or click any numbered marker above to inspect its
                      workshop station.
                    </span>
                  )}
                  <span className="font-semibold text-[var(--color-red)]">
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
                      onClick={() => setSelectedId(loc.id)}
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

              <div className="border-t border-[var(--color-border)] pt-4">
                <Link
                  href={activeLocation.actionHref}
                  className="btn-wonder-primary inline-flex min-h-11 w-full items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold"
                >
                  <span>{activeLocation.actionLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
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
            title="All Five Village Stops"
            description="Jump directly to any building or craft bench from our village directory."
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {VILLAGE_LOCATIONS.map((loc) => {
              const selected = loc.id === activeLocation.id;
              return (
                <article
                  key={loc.id}
                  className={`wonder-card flex flex-col justify-between p-5 ${
                    selected ? "border-[var(--color-red)]" : ""
                  }`}
                >
                  <div>
                    <p className="text-xs font-semibold text-[var(--color-red)]">
                      {loc.subtitle}
                    </p>
                    <h3 className="mt-1 font-display text-2xl text-[var(--color-green)]">
                      {loc.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--color-muted)]">
                      {loc.description}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2 pt-3 border-t border-[var(--color-border)]">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedId(loc.id);
                        document
                          .getElementById("village-map")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="text-xs font-semibold text-[var(--color-green)] underline underline-offset-4 hover:text-[var(--color-red)]"
                    >
                      Inspect stop
                    </button>
                    <Link
                      href={loc.actionHref}
                      className="ml-auto text-xs font-semibold text-[var(--color-red)] hover:underline"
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
    </div>
  );
}
