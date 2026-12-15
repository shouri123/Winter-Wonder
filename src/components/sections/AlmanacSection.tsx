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
      className="bg-[var(--color-page)] py-16 text-[var(--color-ink)] md:py-24"
    >
      <div className="atlas-container space-y-14">
        <div className="grid grid-cols-1 items-start gap-8 border-b border-[var(--color-border)] pb-10 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
              The Winter Almanac
            </p>
            <h2
              className="font-display text-[var(--color-green)]"
              style={{ fontSize: "var(--type-section)" }}
            >
              How the World Keeps Midwinter
            </h2>
            <p className="text-sm text-[var(--color-muted)]">
              Global holiday customs, historical notes, reindeer crew, and warm
              kitchen staples.
            </p>
          </div>

          <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface-warm)] p-6 lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-green)]">
              Quick Fact Check
            </p>
            <p className="mt-2 font-display text-2xl text-[var(--color-ink)]">
              What Icelandic word means &ldquo;Christmas Book Flood&rdquo; — the
              custom of gifting books on December 24?
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setFactStatus("correct")}
                className={`min-h-11 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                  factStatus === "correct"
                    ? "border-[var(--color-green)] bg-[var(--color-green)] text-white"
                    : "border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink)] hover:border-[var(--color-green)]"
                }`}
              >
                Jolabokaflod
              </button>
              <button
                type="button"
                onClick={() => setFactStatus("wrong")}
                className="min-h-11 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-4 py-2 text-sm font-semibold text-[var(--color-ink)] hover:border-[var(--color-green)]"
              >
                Fika Winter
              </button>
            </div>
            <p className="mt-3 text-xs font-medium text-[var(--color-muted)]">
              {factStatus === "correct"
                ? "Correct! Jolabokaflod means Christmas Book Flood."
                : factStatus === "wrong"
                ? "Not quite, Jolabokaflod is the Icelandic book tradition."
                : "Tap an answer to verify."}
            </p>
          </div>
        </div>

        {/* Regional Traditions + Midwinter Notes & Reindeer Roster */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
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
                    className={`min-h-11 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                      selected
                        ? "border-[var(--color-green)] bg-[var(--color-green)] text-white"
                        : "border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink)] hover:border-[var(--color-green)]"
                    }`}
                  >
                    {item.regionLabel}
                  </button>
                );
              })}
            </div>

            <article role="tabpanel" className="wonder-card space-y-5 p-6 md:p-8">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[var(--radius-input)] border border-[var(--color-border)]">
                <Image
                  src="/images/gallery/hearth-study.webp"
                  alt="Candlelit wooden cabin study overlooking evergreen pines in winter dusk"
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
              </div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
                {activeTradition.origin}
              </p>
              <h3 className="font-display text-3xl text-[var(--color-green)] md:text-4xl">
                {activeTradition.title}
              </h3>
              <p className="prose-measure text-base leading-relaxed text-[var(--color-muted)]">
                {activeTradition.body}
              </p>
              <p className="border-t border-[var(--color-border)] pt-4 text-sm text-[var(--color-ink)]">
                <strong className="font-semibold text-[var(--color-green)]">
                  Festive Note:
                </strong>{" "}
                {activeTradition.fact}
              </p>
            </article>
          </div>

          <aside className="space-y-6 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface-warm)] p-6 lg:col-span-4">
            <h3 className="font-display text-3xl text-[var(--color-green)]">
              Midwinter Notes &amp; Flight Crew
            </h3>

            <dl className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {stories.map((story) => (
                <div key={story.id} className="py-4">
                  <dt className="font-display text-xl text-[var(--color-ink)]">
                    {story.title}
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-[var(--color-muted)]">
                    {story.excerpt} ({story.sourceNote})
                  </dd>
                </div>
              ))}

              <div className="py-4">
                <dt className="font-display text-xl text-[var(--color-red)]">
                  The North Pole Flight Crew
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-[var(--color-muted)]">
                  Lead reindeer roster: {reindeer.map((r) => r.name).join(", ")}.
                </dd>
              </div>

              {reindeer.map((member) => (
                <div key={member.id} className="py-3">
                  <dt className="text-sm font-semibold text-[var(--color-green)]">
                    {member.name} — {member.role}
                  </dt>
                  <dd className="mt-0.5 text-xs text-[var(--color-muted)]">
                    {member.quote}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>

        {/* Hearth Kitchen */}
        <div className="grid grid-cols-1 gap-8 border-t border-[var(--color-border)] pt-12 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
              Seasonal Kitchen
            </p>
            <h3 className="font-display text-3xl text-[var(--color-green)]">
              Hearth Kitchen
            </h3>
            <p className="text-sm text-[var(--color-muted)]">
              Two verified workshop kitchen recipes with prep times and full
              method dialogs.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:col-span-8">
            {recipes.map((recipe) => (
              <article
                key={recipe.id}
                className="wonder-card flex flex-col justify-between gap-4 p-5"
              >
                <div className="flex items-start gap-4">
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-[var(--radius-input)] border border-[var(--color-border)]">
                    <Image
                      src={recipe.image}
                      alt={recipe.alt}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-[var(--color-red)]">
                      {recipe.note}
                    </p>
                    <h4 className="font-display text-2xl text-[var(--color-green)]">
                      {recipe.title}
                    </h4>
                    <p className="text-xs leading-relaxed text-[var(--color-muted)]">
                      {recipe.summary}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedRecipe(recipe)}
                  className="btn-wonder-secondary min-h-11 self-start px-4 py-2 text-xs font-semibold"
                >
                  Open Recipe
                </button>
              </article>
            ))}
          </div>
        </div>

        <div className="border-t border-[var(--color-border)] pt-12">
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
