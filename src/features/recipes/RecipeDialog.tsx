"use client";

import React from "react";
import Image from "next/image";
import { Dialog } from "@/components/ui/Dialog";
import type { RecipeItem } from "@/types/content";

interface RecipeDialogProps {
  recipe: RecipeItem | null;
  onClose: () => void;
}

export function RecipeDialog({ recipe, onClose }: RecipeDialogProps) {
  return (
    <Dialog
      open={Boolean(recipe)}
      onClose={onClose}
      title={recipe?.title ?? "Recipe"}
      description={recipe ? `${recipe.note}, ${recipe.summary}` : undefined}
    >
      {recipe ? (
        <div className="space-y-6">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-[var(--line)] bg-[var(--ground)]">
            <Image
              src={recipe.image}
              alt={recipe.alt}
              fill
              sizes="(max-width: 768px) 92vw, 640px"
              className="object-cover"
            />
          </div>

          <p className="text-[14px] font-semibold tabular-nums text-[var(--muted)]">
            Prep time: {recipe.prepTime}
          </p>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div>
              <h3 className="border-b border-[var(--line)] pb-2 font-sans text-[14px] font-bold text-[var(--ink)]">
                Ingredients
              </h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-[14px] text-[var(--muted)]">
                {recipe.ingredients.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="border-b border-[var(--line)] pb-2 font-sans text-[14px] font-bold text-[var(--ink)]">
                Method
              </h3>
              <ol className="mt-3 list-decimal space-y-2.5 pl-5 text-[14px] text-[var(--muted)]">
                {recipe.instructions.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      ) : null}
    </Dialog>
  );
}
