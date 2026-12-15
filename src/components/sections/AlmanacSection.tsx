"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, BookOpen, Utensils } from "lucide-react";
import type {
  FieldStory,
  GalleryItem,
  GlobalTradition,
  RecipeItem,
  ReindeerProfile,
} from "@/types/content";
import { RecipeDialog } from "@/features/recipes/RecipeDialog";
import { GalleryCarousel } from "@/features/gallery/GalleryCarousel";

interface AlmanacSectionProps {
  traditions: GlobalTradition[];
  stories: FieldStory[];
  reindeer: ReindeerProfile[];
  recipes: RecipeItem[];
  gallery: GalleryItem[];
}

export function AlmanacSection({
  traditions,
  stories,
  reindeer,
  recipes,
  gallery,
}: AlmanacSectionProps) {
  const [activeTraditionId, setActiveTraditionId] = useState(
    traditions[0]?.id ?? "germany"
  );
  const [factStatus, setFactStatus] = useState<"idle" | "correct" | "wrong">(
    "idle"
  );
  const [selectedRecipe, setSelectedRecipe] = useState<RecipeItem | null>(null);

  const activeTradition =
    traditions.find((t) => t.id === activeTraditionId) ?? traditions[0];

  return (
    <section
      id="almanac"
      className="surface-almanac bg-[var(--np-paper)] py-16 text-[var(--np-pine-ink)] md:py-24"
    >
      <div className="atlas-container space-y-16">
        {/* Gazette Masthead Divider */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-y-2 border-[var(--np-pine-ink)] py-4">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--np-crimson)]">
            The Winter Almanac · Nordic Daylight Gazette
          </span>
          <h2 className="font-editorial text-3xl text-[var(--np-pine-ink)] md:text-4xl">
            How the World Keeps Midwinter
          </h2>
          <span className="font-mono text-xs text-[var(--np-pine-muted)]">
            Vol. 24 · December 2026
          </span>
        </div>

        {/* 01: Interactive Global Traditions Storybook + Quick Fact Check */}
        <div className="space-y-6">
          <div
            role="tablist"
            aria-label="Global Christmas traditions by region"
            className="flex flex-wrap gap-2"
          >
            {traditions.map((item) => {
              const selected = item.id === activeTradition.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTraditionId(item.id)}
                  className={`min-h-11 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    selected
                      ? "bg-[var(--np-pine-ink)] text-[var(--np-paper)]"
                      : "border border-[var(--np-rule)] bg-[var(--np-paper-alt)] text-[var(--np-pine-muted)] hover:border-[var(--np-pine-ink)] hover:text-[var(--np-pine-ink)]"
                  }`}
                >
                  {item.regionLabel}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <article
              role="tabpanel"
              className="flex flex-col justify-between gap-5 rounded-[var(--radius-card)] border border-[var(--np-rule)] bg-[var(--np-paper-alt)] p-7 lg:col-span-8"
            >
              <div className="space-y-3">
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--np-crimson)]">
                  {activeTradition.origin}
                </span>
                <h3 className="font-editorial text-3xl text-[var(--np-pine-ink)] md:text-4xl">
                  {activeTradition.title}
                </h3>
                <p className="prose-measure text-base leading-relaxed text-[var(--np-pine-muted)]">
                  {activeTradition.body}
                </p>
              </div>
              <div className="border-t border-[var(--np-rule)] pt-4">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--np-parchment-muted)]">
                  Festive Note:
                </span>{" "}
                <span className="text-sm text-[var(--np-pine-ink)]">
                  {activeTradition.fact}
                </span>
              </div>
            </article>

            {/* Quick Fact Check Sidebar */}
            <aside className="flex flex-col justify-between gap-4 rounded-[var(--radius-card)] border border-[var(--np-pine-ink)]/20 bg-[var(--np-sage)] p-6 lg:col-span-4">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--np-pine-ink)]">
                  Quick Fact Check
                </span>
                <p className="mt-2 font-editorial text-2xl leading-snug text-[var(--np-pine-ink)]">
                  What Icelandic word means &ldquo;Christmas Book Flood&rdquo; —
                  the custom of gifting books on December 24?
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => setFactStatus("correct")}
                  className="min-h-11 rounded-[var(--radius-tight)] border border-[var(--np-pine-ink)]/25 bg-[var(--np-paper)] px-4 py-2 text-left font-mono text-xs font-semibold text-[var(--np-pine-ink)] hover:border-[var(--np-pine-ink)]"
                >
                  Jolabokaflod
                </button>
                <button
                  type="button"
                  onClick={() => setFactStatus("wrong")}
                  className="min-h-11 rounded-[var(--radius-tight)] border border-[var(--np-pine-ink)]/25 bg-[var(--np-paper)] px-4 py-2 text-left font-mono text-xs font-semibold text-[var(--np-pine-ink)] hover:border-[var(--np-pine-ink)]"
                >
                  Fika Winter
                </button>
              </div>

              <p className="font-mono text-xs text-[var(--np-pine-muted)]">
                {factStatus === "correct"
                  ? "Correct! Jolabokaflod means Christmas Book Flood."
                  : factStatus === "wrong"
                  ? "Not quite — Jolabokaflod is the Icelandic book tradition."
                  : "Tap an answer to verify."}
              </p>
            </aside>
          </div>
        </div>

        {/* 02: Historical Stories & Flight Crew */}
        <div className="space-y-10 border-t border-[var(--np-rule)] pt-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {stories.map((story) => (
              <article
                key={story.id}
                className="flex flex-col justify-between gap-4 rounded-[var(--radius-card)] border border-[var(--np-rule)] bg-white p-6"
              >
                <div className="space-y-3">
                  <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--np-crimson)]">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    {story.category}
                  </span>
                  <h3 className="font-editorial text-3xl text-[var(--np-pine-ink)]">
                    {story.title}
                  </h3>
                  <p className="text-sm font-medium text-[var(--np-pine-ink)]">
                    {story.excerpt}
                  </p>
                  {story.body.map((p) => (
                    <p
                      key={p.slice(0, 20)}
                      className="text-sm leading-relaxed text-[var(--np-pine-muted)]"
                    >
                      {p}
                    </p>
                  ))}
                </div>
                <p className="border-t border-[var(--np-rule)] pt-3 text-xs text-[var(--np-pine-muted)]">
                  {story.sourceNote}
                </p>
              </article>
            ))}
          </div>

          {/* Flight Crew Profiles */}
          <div>
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-editorial text-3xl text-[var(--np-pine-ink)]">
                The North Pole Flight Crew
              </h3>
              <span className="font-mono text-xs text-[var(--np-pine-muted)]">
                December 24 Dispatch Roster
              </span>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {reindeer.map((member) => (
                <figure
                  key={member.id}
                  className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--np-rule)] bg-white"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden">
                    <Image
                      src={member.image}
                      alt={member.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="p-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-editorial text-2xl text-[var(--np-pine-ink)]">
                        {member.name}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--np-crimson)]">
                        {member.role}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-[var(--np-pine-muted)]">
                      &ldquo;{member.quote}&rdquo;
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>

        {/* 03: Hearth Kitchen Recipes */}
        <div className="border-t border-[var(--np-rule)] pt-12">
          <div className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--np-crimson)]">
            <Utensils className="h-3.5 w-3.5" aria-hidden="true" />
            Hearth Kitchen
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {recipes.map((recipe) => (
              <article
                key={recipe.id}
                className="flex flex-col gap-5 rounded-[var(--radius-card)] border border-[var(--np-rule)] bg-[var(--np-paper-alt)] p-5 sm:flex-row sm:items-center"
              >
                <div className="relative aspect-square w-full shrink-0 overflow-hidden rounded-[var(--radius-tight)] sm:w-32">
                  <Image
                    src={recipe.image}
                    alt={recipe.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 140px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1">
                  <p className="font-mono text-xs text-[var(--np-parchment-muted)]">
                    {recipe.note}
                  </p>
                  <h4 className="mt-1 font-editorial text-2xl text-[var(--np-pine-ink)]">
                    {recipe.title}
                  </h4>
                  <p className="mt-1.5 text-sm text-[var(--np-pine-muted)]">
                    {recipe.summary}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedRecipe(recipe)}
                    className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--np-pine-ink)] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--np-paper)] hover:bg-[var(--np-crimson)]"
                  >
                    Open Recipe
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* 04: Visual Plates Gallery inside Almanac frame */}
        <div className="border-t border-[var(--np-rule)] pt-12">
          <GalleryCarousel items={gallery} />
        </div>
      </div>

      <RecipeDialog
        recipe={selectedRecipe}
        onClose={() => setSelectedRecipe(null)}
      />
    </section>
  );
}
