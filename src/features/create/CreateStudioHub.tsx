"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Flame,
  Gift,
  Mail,
  Palette,
  Sparkles,
} from "lucide-react";
import { PageHero } from "@/components/christmas/PageHero";
import { SectionHeading } from "@/components/christmas/SectionHeading";
import { RevealOnScroll } from "@/components/christmas/MotionPrimitives";
import { SnowGlobeBuilder } from "@/features/snow-globe/SnowGlobeBuilder";
import { FireplaceRoom } from "@/features/create/FireplaceRoom";
import { MemoriesWall } from "@/features/memories/MemoriesWall";
import { INITIAL_MEMORIES } from "@/data/memories";

const COMPANION_STUDIOS = [
  {
    id: "card-studio",
    title: "Christmas Card Studio",
    subtitle: "Station 01 · Print Room",
    description:
      "Compose a custom seasonal greeting on Northlight or Hearthlight paper and export a crisp 4:5 PNG keepsake.",
    href: "/experiences/card-studio",
    cta: "Open Card Studio",
    icon: Palette,
  },
  {
    id: "letters",
    title: "Write to Santa",
    subtitle: "North Pole Post Office",
    description:
      "Draft a personal winter letter on cream stationery with a live envelope preview sealed privately on this device.",
    href: "/letters",
    cta: "Write to Santa",
    icon: Mail,
  },
  {
    id: "wish-list",
    title: "Christmas Wish List",
    subtitle: "Device-Saved Ledger",
    description:
      "Curate thoughtful holiday gifts, books, and winter staples organized by category right in your browser.",
    href: "/wish-list",
    cta: "Open Wish List",
    icon: Gift,
  },
] as const;

export function CreateStudioHub() {
  return (
    <div className="bg-[var(--color-page)] text-[var(--color-ink)]">
      <PageHero
        eyebrow="Elf Academy · North Pole Atelier"
        title="Winter"
        accentWord="Create Studio"
        description="Build your own interactive glass snow globe, warm up beside the Cozy Christmas Fireplace, and open our printable card, Santa letter, and wish list studios."
        imageSrc="/images/pillars/snowglobe.webp"
        imageAlt="Handcrafted glass snow globe resting on an evergreen winter bench"
        imageAspectClass="aspect-square"
        actions={
          <>
            <a
              href="#snow-globe-studio"
              className="btn-wonder-primary inline-flex min-h-12 items-center gap-2 px-6 py-3 text-sm font-semibold"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Build a Snow Globe</span>
            </a>
            <a
              href="#cozy-fireplace"
              className="btn-wonder-secondary inline-flex min-h-12 items-center gap-2 px-5 py-3 text-sm font-semibold"
            >
              <Flame className="h-4 w-4" aria-hidden="true" />
              <span>Cozy Fireplace</span>
            </a>
          </>
        }
      />

      {/* Interactive Snow Globe Studio */}
      <section
        id="snow-globe-studio"
        className="border-b border-[var(--color-border)] bg-[var(--color-page)] py-16"
      >
        <div className="atlas-container space-y-10">
          <SectionHeading
            eyebrow="Station 03 · Observatory Craft"
            title="Build Your Snow Globe"
            description="Choose a winter centerpiece, companion accent, pedestal base, and snowfall atmosphere. Shake or swirl the glass and save up to 6 keepsakes locally."
            action={
              <Link
                href="/experiences/snow-globe"
                className="btn-wonder-secondary inline-flex min-h-11 items-center gap-2 px-4 py-2 text-xs font-semibold"
              >
                <span>Open Standalone Studio</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            }
          />

          <SnowGlobeBuilder />
        </div>
      </section>

      {/* Cozy Fireplace & Music Room */}
      <section
        id="cozy-fireplace"
        className="border-b border-[var(--color-border)] bg-[var(--color-surface-warm)] py-16"
      >
        <div className="atlas-container space-y-8">
          <SectionHeading
            eyebrow="Hearth & Music"
            title="Warm Up by the Hearth"
            description="Switch between hearthside ember moods and listen to Christmas Magic Radio while you craft."
          />
          <FireplaceRoom />
        </div>
      </section>

      {/* Companion Creative Studios */}
      <section className="bg-[var(--color-page)] py-16">
        <div className="atlas-container space-y-10">
          <SectionHeading
            eyebrow="More North Pole Studios"
            title="Cards, Letters & Wish Lists"
            description="Continue crafting keepsakes across the rest of the Winter Wonder atelier."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {COMPANION_STUDIOS.map((studio) => {
              const Icon = studio.icon;
              return (
                <article
                  key={studio.id}
                  className="wonder-card flex flex-col justify-between p-6"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-green-soft)] text-[var(--color-green)]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-semibold text-[var(--color-red)]">
                        {studio.subtitle}
                      </span>
                    </div>
                    <h3 className="font-display text-3xl text-[var(--color-green)]">
                      {studio.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                      {studio.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[var(--color-border)] pt-4">
                    <Link
                      href={studio.href}
                      className="btn-wonder-primary inline-flex min-h-11 w-full items-center justify-center gap-2 whitespace-nowrap px-4 py-2.5 text-sm font-semibold"
                    >
                      <span>{studio.cta}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <RevealOnScroll>
        <MemoriesWall initialMemories={INITIAL_MEMORIES} />
      </RevealOnScroll>
    </div>
  );
}
