"use client";

import React, { useState } from "react";
import Image from "next/image";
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
      className="border-b border-[var(--line)] bg-[var(--ground)] pt-20 pb-16 text-[var(--ink)] md:pt-28 md:pb-24"
    >
      <div className="atlas-container space-y-16">
        {/* Heading + Prominence for the Strongest Question */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2
              className="font-display font-extrabold text-[var(--ink)]"
              style={{
                fontSize: "var(--type-section)",
                lineHeight: 0.92,
                letterSpacing: 0,
              }}
            >
              How the World Keeps Midwinter
            </h2>
            <p className="mt-3 text-[14px] text-[var(--muted)]">
              The Winter Almanac, Vol. 24, December 2026
            </p>
          </div>

          <div className="space-y-4 border-t border-[var(--line)] pt-5 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="text-[14px] text-[var(--muted)]">Quick Fact Check</p>
            <p className="text-2xl font-bold leading-snug text-[var(--ink)] sm:text-3xl">
              What Icelandic word means &ldquo;Christmas Book Flood&rdquo; — the
              custom of gifting books on December 24?
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setFactStatus("correct")}
                className={`np-btn-outline min-h-11 px-4 py-2 text-[14px] font-semibold ${
                  factStatus === "correct"
                    ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--ground)]"
                    : ""
                }`}
              >
                Jolabokaflod
              </button>
              <button
                type="button"
                onClick={() => setFactStatus("wrong")}
                className="np-btn-outline min-h-11 px-4 py-2 text-[14px] font-semibold"
              >
                Fika Winter
              </button>
            </div>
            <p className="text-[14px] text-[var(--muted)]">
              {factStatus === "correct"
                ? "Correct! Jolabokaflod means Christmas Book Flood."
                : factStatus === "wrong"
                ? "Not quite, Jolabokaflod is the Icelandic book tradition."
                : "Tap an answer to verify."}
            </p>
          </div>
        </div>

        {/* 2/3 Featured Tradition (16th-Century Tannenbaum) + 1/3 Plain Factual List */}
        <div className="grid grid-cols-1 gap-10 border-t border-[var(--line)] pt-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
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
                    className={`min-h-11 rounded-[4px] border px-3.5 py-2 text-[14px] font-semibold transition-[border-color,background-color,color] duration-150 ${
                      selected
                        ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--ground)]"
                        : "border-[var(--line)] bg-[var(--ground)] text-[var(--muted)] hover:border-[var(--ink)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {item.regionLabel}
                  </button>
                );
              })}
            </div>

            <article role="tabpanel" className="space-y-5">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[4px] border border-[var(--line)]">
                <Image
                  src="/images/gallery/hearth-study.webp"
                  alt="Candlelit wooden cabin study overlooking evergreen pines in winter dusk"
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
              </div>
              <p className="text-[14px] text-[var(--muted)]">
                {activeTradition.origin}
              </p>
              <h3 className="font-display text-4xl font-extrabold leading-[0.95] text-[var(--ink)] sm:text-5xl">
                {activeTradition.title}
              </h3>
              <p className="prose-measure text-[17px] leading-[1.55] text-[var(--muted)]">
                {activeTradition.body}
              </p>
              <p className="border-t border-[var(--line)] pt-4 text-[14px] text-[var(--ink)]">
                <strong className="font-semibold">Festive Note:</strong>{" "}
                {activeTradition.fact}
              </p>
            </article>
          </div>

          {/* 1/3 Plain List: One Line and One Fact Each (Stories + Flight Crew) */}
          <aside className="space-y-6 lg:col-span-4 lg:border-l lg:border-[var(--line)] lg:pl-8">
            <h3 className="font-display text-3xl font-extrabold text-[var(--ink)]">
              Midwinter Notes &amp; Flight Crew
            </h3>

            <dl className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {stories.map((story) => (
                <div key={story.id} className="py-4">
                  <dt className="text-[17px] font-bold text-[var(--ink)]">
                    {story.title}
                  </dt>
                  <dd className="mt-1 text-[14px] leading-[1.55] text-[var(--muted)]">
                    {story.excerpt} ({story.sourceNote})
                  </dd>
                </div>
              ))}

              <div className="py-4">
                <dt className="text-[17px] font-bold text-[var(--ink)]">
                  The North Pole Flight Crew
                </dt>
                <dd className="mt-1 text-[14px] leading-[1.55] text-[var(--muted)]">
                  December 24 dispatch roster led by {reindeer.map((r) => r.name).join(", ")}.
                </dd>
              </div>

              {reindeer.map((member) => (
                <div key={member.id} className="py-3">
                  <dt className="text-[14px] font-semibold text-[var(--ink)]">
                    {member.name}, {member.role}
                  </dt>
                  <dd className="mt-0.5 text-[14px] text-[var(--muted)]">
                    {member.quote}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>

        {/* Hearth Kitchen: Asymmetric Ledger Row without Generated Recipe Clutter */}
        <div className="grid grid-cols-1 gap-8 border-t border-[var(--line)] pt-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className="font-display text-4xl font-extrabold leading-[0.95] text-[var(--ink)]">
              Hearth Kitchen
            </h3>
            <p className="mt-3 text-[17px] leading-[1.55] text-[var(--muted)]">
              Two verified workshop kitchen recipes with exact prep times and
              complete ingredients.
            </p>
          </div>

          <div className="divide-y divide-[var(--line)] border-y border-[var(--line)] lg:col-span-8">
            {recipes.map((recipe) => (
              <article
                key={recipe.id}
                className="flex flex-col justify-between gap-4 py-6 sm:flex-row sm:items-center"
              >
                <div className="space-y-1.5">
                  <p className="text-[14px] tabular-nums text-[var(--muted)]">
                    {recipe.note}
                  </p>
                  <h4 className="font-display text-3xl font-extrabold text-[var(--ink)]">
                    {recipe.title}
                  </h4>
                  <p className="max-w-prose text-[17px] leading-[1.55] text-[var(--muted)]">
                    {recipe.summary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedRecipe(recipe)}
                  className="np-btn-outline min-h-11 shrink-0 whitespace-nowrap px-4 py-2 text-[14px] font-semibold"
                >
                  Open Recipe
                </button>
              </article>
            ))}
          </div>
        </div>

        {/* Visual Plates Gallery */}
        <div className="border-t border-[var(--line)] pt-12">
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
