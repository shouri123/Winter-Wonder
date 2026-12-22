"use client";

import React, { useCallback, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CalendarHeart,
  CheckCircle2,
  Compass,
  Globe2,
  MapPin,
  Sparkles,
  Stamp,
  UtensilsCrossed,
} from "lucide-react";
import { PageHero } from "@/components/christmas/PageHero";
import { SectionHeading } from "@/components/christmas/SectionHeading";
import { RevealOnScroll } from "@/components/christmas/MotionPrimitives";
import {
  WORLD_COUNTRIES,
  type WorldCountry,
  type WorldCountryId,
} from "@/data/worldTraditions";
import { RECIPES } from "@/data/recipes";
import { HearthKitchenSection } from "@/features/recipes/HearthKitchenSection";
import { useWonderlandProgress } from "@/features/progress/WonderlandProgressProvider";
import { useMotionPreferences } from "@/lib/preferences";

function buildRoutePath(countries: readonly WorldCountry[]): string {
  const orderedIds: WorldCountryId[] = [
    "mexico",
    "germany",
    "sweden",
    "india",
    "philippines",
    "japan",
  ];
  const byId = new Map(countries.map((country) => [country.id, country]));
  return orderedIds
    .map((id, idx) => {
      const country = byId.get(id);
      if (!country) return "";
      const x = country.mapX * 10;
      const y = country.mapY * 5;
      return `${idx === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .filter(Boolean)
    .join(" ");
}

const TRAVEL_ARC_PATH = buildRoutePath(WORLD_COUNTRIES);

export function AroundWorldExperience() {
  const { progress, visitCountry } = useWonderlandProgress();
  const { reducedMotion } = useMotionPreferences();

  const [selectedCountryId, setSelectedCountryId] = useState<WorldCountryId>(
    WORLD_COUNTRIES[0].id
  );
  // Standalone fallback state so renders outside WonderlandProgressProvider stay fully interactive.
  const [fallbackVisitedIds, setFallbackVisitedIds] = useState<string[]>([]);

  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const visitedIdSet = new Set<string>([
    ...progress.visitedCountries,
    ...fallbackVisitedIds,
  ]);
  const stampedCount = WORLD_COUNTRIES.filter((country) =>
    visitedIdSet.has(country.id)
  ).length;
  const totalCountries = WORLD_COUNTRIES.length;
  const allStamped = stampedCount === totalCountries;
  const progressPercent = Math.round((stampedCount / totalCountries) * 100);

  const activeCountryIndex = Math.max(
    0,
    WORLD_COUNTRIES.findIndex((country) => country.id === selectedCountryId)
  );
  const activeCountry =
    WORLD_COUNTRIES[activeCountryIndex] ?? WORLD_COUNTRIES[0];
  const isActiveCountryStamped = visitedIdSet.has(activeCountry.id);

  const stampCountry = useCallback(
    (countryId: WorldCountryId) => {
      const result = visitCountry(countryId);
      if (!result.next.visitedCountries.includes(countryId)) {
        setFallbackVisitedIds((prev) =>
          prev.includes(countryId) ? prev : [...prev, countryId]
        );
      }
    },
    [visitCountry]
  );

  const selectAndStampCountry = useCallback(
    (countryId: WorldCountryId) => {
      setSelectedCountryId(countryId);
      stampCountry(countryId);
    },
    [stampCountry]
  );

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let targetIndex: number | null = null;
    if (event.key === "ArrowRight") {
      targetIndex = (index + 1) % WORLD_COUNTRIES.length;
    } else if (event.key === "ArrowLeft") {
      targetIndex =
        (index - 1 + WORLD_COUNTRIES.length) % WORLD_COUNTRIES.length;
    } else if (event.key === "Home") {
      targetIndex = 0;
    } else if (event.key === "End") {
      targetIndex = WORLD_COUNTRIES.length - 1;
    }

    if (targetIndex === null) return;
    event.preventDefault();
    const targetCountry = WORLD_COUNTRIES[targetIndex];
    if (!targetCountry) return;
    selectAndStampCountry(targetCountry.id);
    tabRefs.current[targetIndex]?.focus();
  };

  const handleStepCountry = (delta: -1 | 1) => {
    const nextIndex = activeCountryIndex + delta;
    if (nextIndex < 0 || nextIndex >= WORLD_COUNTRIES.length) return;
    const nextCountry = WORLD_COUNTRIES[nextIndex];
    if (nextCountry) {
      selectAndStampCountry(nextCountry.id);
    }
  };

  const transitionClass = reducedMotion ? "" : "transition-colors duration-200";

  return (
    <div className="bg-[var(--color-page)] text-[var(--color-ink)]">
      <PageHero
        eyebrow="Global Winter Traditions & Atlas"
        title="Christmas Around"
        accentWord="the World"
        description="Trace winter lanterns, markets, and festive tables across six countries. Click pins on the Winter World Atlas or browse the country selector to fill every stamp in your Explorer Passport."
        imageSrc="/assets/track-santa/earth-globe.webp"
        imageAlt="Illustrated earth globe showing continents and golden winter travel routes"
        imageAspectClass="aspect-[4/3]"
        imageClassName="object-contain bg-[var(--color-surface-warm)] p-4 drop-shadow-[0_14px_22px_rgba(18,59,42,0.16)]"
        badge={
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-gold)]/50 bg-[var(--color-surface)] px-3 py-1 text-xs font-semibold text-[var(--color-green)]">
            <Globe2
              className="h-3.5 w-3.5 text-[var(--color-gold)]"
              aria-hidden="true"
            />
            <span className="font-mono tabular-nums">
              {stampedCount} / {totalCountries} stamps collected
            </span>
          </span>
        }
        actions={
          <>
            <a
              href="#world-atlas"
              className="btn-wonder-primary inline-flex min-h-12 items-center gap-2 px-6 py-3 text-sm font-semibold"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Explore World Atlas
            </a>
            <a
              href="#explorer-passport"
              className="btn-wonder-secondary inline-flex min-h-12 items-center gap-2 px-5 py-3 text-sm font-semibold"
            >
              <Stamp className="h-4 w-4" aria-hidden="true" />
              Explorer Passport
            </a>
          </>
        }
      />

      {/* Section 1: Interactive Vector SVG World Atlas + Country Selector & Dossier */}
      <section id="world-atlas" className="py-16 md:py-20">
        <div className="atlas-container space-y-8">
          <SectionHeading
            eyebrow="Interactive Winter Atlas"
            title="Six Festive Traditions Across the Globe"
            description="Choose any destination pin on the atlas or navigate by country tab to discover local traditions, holiday dishes, celebrations, and historical roots."
            action={
              <div className="wonder-card min-w-[250px] border-[var(--color-border-strong)] bg-[var(--color-surface-warm)] p-4">
                <div className="flex items-center justify-between gap-3 text-xs font-semibold">
                  <span
                    aria-live="polite"
                    className="font-mono text-[var(--color-green)]"
                  >
                    {stampedCount} / {totalCountries} stamps collected
                  </span>
                  {allStamped ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-green-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--color-green)]">
                      <Award className="h-3 w-3" aria-hidden="true" />
                      World Traveler unlocked
                    </span>
                  ) : (
                    <span className="text-[var(--color-muted)]">
                      +15 XP per stamp
                    </span>
                  )}
                </div>
                <div
                  role="progressbar"
                  aria-label="Explorer Passport stamps collected"
                  aria-valuenow={stampedCount}
                  aria-valuemin={0}
                  aria-valuemax={totalCountries}
                  className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[var(--color-border)]"
                >
                  <div
                    className={`h-full rounded-full bg-[var(--color-green)] ${
                      reducedMotion ? "" : "transition-all duration-300"
                    }`}
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            }
          />

          {/* Interactive Vector SVG World Atlas */}
          <div
            role="region"
            aria-label="Interactive Winter World Atlas"
            className="wonder-card overflow-hidden border-[var(--color-border-strong)] bg-[var(--color-surface-warm)] p-4 md:p-6"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border)] pb-3 text-xs">
              <div className="flex items-center gap-2 font-semibold text-[var(--color-green)]">
                <Compass
                  className="h-4 w-4 text-[var(--color-gold)]"
                  aria-hidden="true"
                />
                <span>Winter Wonder World Atlas · 6 Featured Destinations</span>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-[var(--color-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="h-2.5 w-2.5 rounded-full bg-[var(--color-red)]"
                    aria-hidden="true"
                  />
                  Selected
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="h-2.5 w-2.5 rounded-full bg-[var(--color-green)]"
                    aria-hidden="true"
                  />
                  Stamped
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-[var(--color-green)] bg-[var(--color-surface)]"
                    aria-hidden="true"
                  />
                  Unvisited
                </span>
              </div>
            </div>

            <div className="relative mx-auto aspect-[2/1] w-full overflow-hidden rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-surface-warm)]">
              <svg
                viewBox="0 0 1000 500"
                className="h-full w-full"
                aria-hidden="true"
              >
                {/* Warm Ivory Ocean Backdrop */}
                <rect
                  x="0"
                  y="0"
                  width="1000"
                  height="500"
                  fill="var(--color-surface-warm)"
                />

                {/* Graticule Lines */}
                <g
                  stroke="var(--color-gold)"
                  strokeOpacity="0.28"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                >
                  <line x1="0" y1="125" x2="1000" y2="125" />
                  <line x1="0" y1="250" x2="1000" y2="250" />
                  <line x1="0" y1="375" x2="1000" y2="375" />
                  <line x1="200" y1="0" x2="200" y2="500" />
                  <line x1="400" y1="0" x2="400" y2="500" />
                  <line x1="600" y1="0" x2="600" y2="500" />
                  <line x1="800" y1="0" x2="800" y2="500" />
                </g>

                {/* Stylized Vector Continents (Soft Sage Fill + Evergreen Stroke) */}
                <g
                  fill="var(--color-green-soft)"
                  stroke="var(--color-green)"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                >
                  {/* North & Central America */}
                  <path d="M 18 66 L 86 44 L 154 48 L 210 66 L 236 74 L 270 64 L 315 96 L 288 142 L 256 202 L 236 186 L 210 202 L 234 218 L 230 236 L 258 262 L 246 270 L 214 242 L 184 222 L 164 190 L 136 150 L 110 96 L 76 74 Z" />
                  {/* Greenland */}
                  <path d="M 294 20 L 348 8 L 418 14 L 428 38 L 382 64 L 338 80 L 312 62 Z" />
                  {/* Caribbean Islands */}
                  <path d="M 252 214 L 274 218 L 270 226 L 248 222 Z" />
                  {/* South America */}
                  <path d="M 262 260 L 308 258 L 352 284 L 386 316 L 372 360 L 340 404 L 306 444 L 292 486 L 278 468 L 276 422 L 268 358 L 254 312 Z" />
                  {/* Great Britain & Ireland */}
                  <path d="M 468 98 L 482 94 L 486 116 L 472 122 Z" />
                  <path d="M 456 106 L 464 106 L 464 118 L 456 116 Z" />
                  {/* Scandinavia (Sweden & Norway) */}
                  <path d="M 498 76 L 520 52 L 542 42 L 568 44 L 562 66 L 546 86 L 524 94 L 512 84 Z" />
                  {/* Mainland Europe */}
                  <path d="M 460 158 L 462 138 L 478 120 L 502 102 L 536 96 L 568 80 L 574 128 L 552 160 L 536 146 L 526 158 L 516 140 L 496 146 L 472 164 Z" />
                  {/* Africa */}
                  <path d="M 466 170 L 514 162 L 574 182 L 604 226 L 632 250 L 602 318 L 578 368 L 544 414 L 522 362 L 510 282 L 476 276 L 438 240 L 444 202 Z" />
                  {/* Madagascar */}
                  <path d="M 612 344 L 626 340 L 622 374 L 608 370 Z" />
                  {/* Asia (Arabian Peninsula, Indian Subcontinent, Indochina, East Asia, Siberia) */}
                  <path d="M 568 80 L 622 52 L 664 44 L 742 36 L 814 28 L 902 44 L 976 58 L 946 92 L 900 106 L 866 138 L 852 168 L 836 184 L 814 214 L 798 248 L 782 282 L 770 280 L 764 242 L 738 216 L 708 266 L 682 212 L 656 214 L 614 246 L 586 182 L 564 152 Z" />
                  {/* Sri Lanka */}
                  <path d="M 714 268 L 722 268 L 720 278 L 712 276 Z" />
                  {/* Japan Archipelago */}
                  <path d="M 868 178 L 880 162 L 896 150 L 904 134 L 912 138 L 900 164 L 882 184 Z" />
                  {/* Philippines Archipelago */}
                  <path d="M 824 224 L 836 224 L 840 242 L 836 260 L 826 256 L 826 238 Z" />
                  {/* Sumatra / Java / Borneo */}
                  <path d="M 768 292 L 792 310 L 786 318 L 762 300 Z" />
                  <path d="M 804 284 L 824 282 L 822 304 L 802 302 Z" />
                  {/* Australia */}
                  <path d="M 814 406 L 832 366 L 864 336 L 892 332 L 920 374 L 916 416 L 884 432 L 848 414 Z" />
                  {/* New Zealand */}
                  <path d="M 948 424 L 962 414 L 954 444 L 942 440 Z" />
                </g>

                {/* Golden Travel Arc Connecting Featured Destinations */}
                <path
                  d={TRAVEL_ARC_PATH}
                  fill="none"
                  stroke="var(--color-gold)"
                  strokeWidth="2"
                  strokeDasharray="6 5"
                  strokeOpacity="0.8"
                />

                {/* Minimal Compass Rose in Bottom-Left Ocean */}
                <g transform="translate(72, 430)" opacity="0.85">
                  <circle
                    cx="0"
                    cy="0"
                    r="22"
                    fill="var(--color-surface-warm)"
                    stroke="var(--color-green)"
                    strokeWidth="1.2"
                  />
                  <polygon points="0,-16 4,-4 -4,-4" fill="var(--color-red)" />
                  <polygon points="0,16 4,4 -4,4" fill="var(--color-green)" />
                  <polygon points="-16,0 -4,4 -4,-4" fill="var(--color-gold)" />
                  <polygon points="16,0 4,4 4,-4" fill="var(--color-gold)" />
                </g>
              </svg>

              {/* Accessible 44x44px Map Pins */}
              {WORLD_COUNTRIES.map((country) => {
                const isSelected = country.id === activeCountry.id;
                const isStamped = visitedIdSet.has(country.id);
                const labelAbove = country.id === "sweden";

                return (
                  <button
                    key={country.id}
                    type="button"
                    aria-label={`Explore ${country.name}: ${country.celebrationTitle}`}
                    aria-pressed={isSelected}
                    onClick={() => selectAndStampCountry(country.id)}
                    style={{
                      left: `${country.mapX}%`,
                      top: `${country.mapY}%`,
                    }}
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full focus-visible:ring-2 focus-visible:ring-[var(--color-red)] ${transitionClass}`}
                  >
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-full border-2 shadow-sm ${transitionClass} ${
                        isSelected
                          ? "scale-110 border-[var(--color-surface)] bg-[var(--color-red)] text-[var(--on-accent)]"
                          : isStamped
                            ? "border-[var(--color-gold)] bg-[var(--color-green)] text-[var(--color-accent-ink)]"
                            : "border-[var(--color-green)] bg-[var(--color-surface)] text-[var(--color-red)] group-hover:scale-105 group-hover:bg-[var(--color-surface-warm)]"
                      }`}
                    >
                      {isStamped && !isSelected ? (
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <MapPin className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>

                    <span
                      className={`pointer-events-none hidden whitespace-nowrap rounded-full border px-2 py-0.5 text-[11px] font-semibold shadow-xs sm:inline-block sm:absolute ${
                        labelAbove ? "-top-5" : "-bottom-5"
                      } ${
                        isSelected
                          ? "border-[var(--color-red)] bg-[var(--color-red)] text-[var(--on-accent)]"
                          : "border-[var(--color-border-strong)] bg-[var(--color-surface)]/95 text-[var(--color-ink)]"
                      }`}
                    >
                      {country.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Accessible Keyboard Country Selector Bar */}
          <div className="wonder-card border-[var(--color-border-strong)] bg-[var(--color-surface-warm)] p-4 md:p-5">
            <div className="flex flex-col gap-3 border-b border-[var(--color-border)] pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-red-soft)] text-[var(--color-red)]">
                  <Globe2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
                    Country Selector
                  </p>
                  <p className="text-xs text-[var(--color-muted)]">
                    Use arrow keys, country tabs, or Previous / Next Destination
                    controls.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleStepCountry(-1)}
                  disabled={activeCountryIndex === 0}
                  aria-label="Previous destination"
                  className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-4 py-2 text-xs font-semibold text-[var(--color-green)] disabled:cursor-not-allowed disabled:opacity-45 hover:border-[var(--color-green)] ${transitionClass}`}
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => handleStepCountry(1)}
                  disabled={activeCountryIndex === WORLD_COUNTRIES.length - 1}
                  aria-label="Next destination"
                  className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-4 py-2 text-xs font-semibold text-[var(--color-green)] disabled:cursor-not-allowed disabled:opacity-45 hover:border-[var(--color-green)] ${transitionClass}`}
                >
                  Next
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              role="tablist"
              aria-label="Christmas World countries"
              className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6"
            >
              {WORLD_COUNTRIES.map((country, index) => {
                const isSelected = country.id === activeCountry.id;
                const isStamped = visitedIdSet.has(country.id);
                return (
                  <button
                    key={country.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    id={`country-tab-${country.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls="country-traditions-panel"
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => selectAndStampCountry(country.id)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                    className={`flex min-h-11 flex-col items-start justify-between gap-1 rounded-[var(--radius-input)] border px-3.5 py-2.5 text-left ${transitionClass} ${
                      isSelected
                        ? "border-[var(--color-red)] bg-[var(--color-red)] text-[var(--on-accent)] shadow-sm"
                        : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink)] hover:border-[var(--color-red)]"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="text-sm font-semibold">
                        {country.name}
                      </span>
                      {isStamped ? (
                        <CheckCircle2
                          className={`h-3.5 w-3.5 shrink-0 ${
                            isSelected
                              ? "text-[var(--on-accent)]"
                              : "text-[var(--color-green)]"
                          }`}
                          aria-hidden="true"
                        />
                      ) : null}
                    </div>
                    <span
                      className={`text-[11px] font-medium leading-snug ${
                        isSelected
                          ? "text-[var(--on-accent)]/90"
                          : "text-[var(--color-muted)]"
                      }`}
                    >
                      {country.region}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Country Traditions Dossier */}
          <article
            id="country-traditions-panel"
            role="tabpanel"
            aria-labelledby={`country-tab-${activeCountry.id}`}
            aria-live="polite"
            className="wonder-card overflow-hidden p-5 md:p-8"
          >
            <div className="flex flex-col gap-4 border-b border-[var(--color-border)] pb-6 md:flex-row md:items-center md:justify-between">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                  <span className="rounded-full bg-[var(--color-red-soft)] px-3 py-1 text-[var(--color-red)]">
                    {activeCountry.region}
                  </span>
                  <span className="rounded-full bg-[var(--color-surface-warm)] px-3 py-1 font-mono text-[var(--color-muted)]">
                    Destination {String(activeCountryIndex + 1).padStart(2, "0")}{" "}
                    of {String(totalCountries).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-display text-3xl text-[var(--color-green)] md:text-4xl">
                  {activeCountry.name}
                </h3>
                <p className="text-base font-medium text-[var(--color-red)]">
                  {activeCountry.celebrationTitle}
                </p>
              </div>

              <button
                type="button"
                onClick={() => stampCountry(activeCountry.id)}
                disabled={isActiveCountryStamped}
                className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold ${transitionClass} ${
                  isActiveCountryStamped
                    ? "border border-[var(--color-green)]/30 bg-[var(--color-green-soft)] text-[var(--color-green)]"
                    : "btn-wonder-primary"
                }`}
              >
                {isActiveCountryStamped ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    Passport Stamped
                  </>
                ) : (
                  <>
                    <Stamp className="h-4 w-4" aria-hidden="true" />
                    Collect Passport Stamp
                  </>
                )}
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-surface-warm)] p-5">
                <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-green)]">
                  <Sparkles
                    className="h-4 w-4 text-[var(--color-gold)]"
                    aria-hidden="true"
                  />
                  Traditions
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink)] md:text-base">
                  {activeCountry.traditions}
                </p>
              </div>

              <div className="rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-surface-warm)] p-5">
                <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-green)]">
                  <UtensilsCrossed
                    className="h-4 w-4 text-[var(--color-red)]"
                    aria-hidden="true"
                  />
                  Traditional Food
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink)] md:text-base">
                  {activeCountry.traditionalFood}
                </p>
              </div>

              <div className="rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-page)] p-5">
                <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-green)]">
                  <CalendarHeart
                    className="h-4 w-4 text-[var(--color-red)]"
                    aria-hidden="true"
                  />
                  Local Celebrations
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink)] md:text-base">
                  {activeCountry.localCelebrations}
                </p>
              </div>

              <div className="rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-page)] p-5">
                <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-green)]">
                  <Compass
                    className="h-4 w-4 text-[var(--color-gold)]"
                    aria-hidden="true"
                  />
                  Unique Customs
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink)] md:text-base">
                  {activeCountry.uniqueCustoms}
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-[var(--radius-input)] border-l-2 border-[var(--color-green)] bg-[var(--color-surface-warm)] p-5">
              <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-green)]">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Historical Background
              </h4>
              <p className="prose-measure mt-2 text-sm leading-relaxed text-[var(--color-muted)] md:text-base">
                {activeCountry.historicalBackground}
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* Section 2: Explorer Passport Stamp Grid */}
      <section
        id="explorer-passport"
        className="border-t border-[var(--color-border)] bg-[var(--color-surface-warm)] py-16 md:py-20"
      >
        <div className="atlas-container space-y-8">
          <SectionHeading
            eyebrow="North Pole Explorer Passport"
            title="Collect All Six Holiday Stamps"
            description="Every country you inspect adds a regional ink seal to your Explorer Passport. Gather all six stamps to unlock the World Traveler badge (+40 XP)."
            action={
              <span className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-4 py-2 font-mono text-xs font-semibold text-[var(--color-green)]">
                <Stamp
                  className="h-4 w-4 text-[var(--color-red)]"
                  aria-hidden="true"
                />
                {stampedCount} / {totalCountries} stamps collected
              </span>
            }
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WORLD_COUNTRIES.map((country) => {
              const isStamped = visitedIdSet.has(country.id);
              const isCurrent = country.id === activeCountry.id;

              return (
                <button
                  key={country.id}
                  type="button"
                  onClick={() => selectAndStampCountry(country.id)}
                  aria-label={`Passport stamp for ${country.name}: ${
                    isStamped ? "Collected" : "Click to visit and stamp"
                  }`}
                  className={`wonder-card flex min-h-11 flex-col justify-between gap-4 p-5 text-left ${transitionClass} ${
                    isCurrent
                      ? "border-[var(--color-red)] ring-1 ring-[var(--color-red)]/30"
                      : isStamped
                        ? "border-[var(--color-green)]/40 bg-[var(--color-surface)]"
                        : "border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface)]/80 hover:border-[var(--color-green)]"
                  }`}
                >
                  <span className="flex w-full items-start justify-between gap-3">
                    <span className="block">
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                        {country.region}
                      </span>
                      <span className="mt-0.5 block font-display text-2xl text-[var(--color-green)]">
                        {country.name}
                      </span>
                      <span className="mt-1 block text-xs font-medium text-[var(--color-muted)]">
                        {country.stampLabel}
                      </span>
                    </span>

                    <span
                      className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 ${
                        isStamped
                          ? "border-[var(--color-gold)] bg-[var(--color-green-soft)] text-[var(--color-green)]"
                          : "border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface-warm)] text-[var(--color-muted)]"
                      }`}
                    >
                      {isStamped ? (
                        <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <Stamp className="h-5 w-5" aria-hidden="true" />
                      )}
                    </span>
                  </span>

                  <span className="flex w-full items-center justify-between border-t border-[var(--color-border)] pt-3 text-xs font-semibold">
                    <span
                      className={
                        isStamped
                          ? "text-[var(--color-green)]"
                          : "text-[var(--color-red)]"
                      }
                    >
                      {isStamped ? "Stamped in Passport" : "Tap to Stamp"}
                    </span>
                    <span className="font-mono text-[var(--color-muted)]">
                      +15 XP
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="wonder-card flex flex-col items-start justify-between gap-5 border-[var(--color-border-strong)] bg-[var(--color-surface)] p-6 md:flex-row md:items-center">
            <div className="space-y-1.5">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-green)]">
                <Award
                  className="h-4 w-4 text-[var(--color-gold)]"
                  aria-hidden="true"
                />
                {allStamped
                  ? "World Traveler unlocked"
                  : "Passport Badge Goal"}
              </p>
              <p className="text-sm text-[var(--color-muted)] md:text-base">
                {allStamped
                  ? "Every winter destination has been stamped into your Explorer Passport. Visit your Christmas Journey to inspect your Elf Rank and badge shelf."
                  : `Collect ${
                      totalCountries - stampedCount
                    } more destination stamp${
                      totalCountries - stampedCount === 1 ? "" : "s"
                    } to unlock the World Traveler achievement badge.`}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/journey"
                className="btn-wonder-primary inline-flex min-h-12 items-center gap-2 px-6 py-3 text-sm font-semibold"
              >
                View Explorer Journey
              </Link>
              <Link
                href="/history"
                className="btn-wonder-secondary inline-flex min-h-12 items-center gap-2 px-5 py-3 text-sm font-semibold"
              >
                Explore Christmas History
              </Link>
            </div>
          </div>
        </div>
      </section>

      <RevealOnScroll>
        <HearthKitchenSection recipes={RECIPES} />
      </RevealOnScroll>
    </div>
  );
}
