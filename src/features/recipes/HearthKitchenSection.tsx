"use client";

import React, { useState } from "react";
import Image from "next/image";
import { SectionHeading } from "@/components/christmas/SectionHeading";
import { RecipeDialog } from "@/features/recipes/RecipeDialog";
import type { RecipeItem } from "@/types/content";

interface HearthKitchenSectionProps {
  recipes: RecipeItem[];
}

export function HearthKitchenSection({ recipes }: HearthKitchenSectionProps) {
  const [selectedRecipe, setSelectedRecipe] = useState<RecipeItem | null>(null);

  return (
    <section
      id="hearth-kitchen"
      className="border-t border-[var(--color-border)] bg-[var(--color-page)] py-16 md:py-20"
    >
      <div className="atlas-container space-y-10">
        <SectionHeading
          eyebrow="Seasonal Kitchen"
          title="Hearth Kitchen Recipes"
          description="Two verified workshop winter recipes with preparation timings, ingredient measurements, and step-by-step method dialogs."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {recipes.map((recipe) => (
            <article
              key={recipe.id}
              className="wonder-card flex flex-col justify-between gap-5 p-6"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-surface-warm)]">
                  <Image
                    src={recipe.image}
                    alt={recipe.alt}
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                </div>
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-[var(--color-red)]">
                    {recipe.note}
                  </p>
                  <h3 className="font-display text-2xl text-[var(--color-green)] md:text-3xl">
                    {recipe.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                    {recipe.summary}
                  </p>
                </div>
              </div>

              <div className="border-t border-[var(--color-border)] pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedRecipe(recipe)}
                  className="btn-wonder-secondary min-h-11 px-5 py-2 text-sm font-semibold"
                >
                  Open Recipe
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <RecipeDialog
        recipe={selectedRecipe}
        onClose={() => setSelectedRecipe(null)}
      />
    </section>
  );
}

