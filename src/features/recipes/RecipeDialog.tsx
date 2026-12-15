"use client";

import React from "react";
import Image from "next/image";
import { Clock } from "lucide-react";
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
      description={recipe ? `${recipe.note} · ${recipe.summary}` : undefined}
    >
      {recipe ? (
        <div className="space-y-6">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--ww-pine)]">
            <Image
              src={recipe.image}
              alt={recipe.alt}
              fill
              sizes="(max-width: 768px) 92vw, 640px"
              className="object-cover"
            />
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-[var(--ww-glacier)]">
            <Clock className="h-4 w-4" aria-hidden="true" />
            Prep time: {recipe.prepTime}
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div>
              <h3 className="border-b border-[var(--color-border)] pb-2 text-xs font-medium uppercase tracking-widest text-[var(--ww-hearth)]">
                Ingredients
              </h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[var(--ww-frost)]">
                {recipe.ingredients.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="border-b border-[var(--color-border)] pb-2 text-xs font-medium uppercase tracking-widest text-[var(--ww-hearth)]">
                Method
              </h3>
              <ol className="mt-3 list-decimal space-y-2.5 pl-5 text-sm text-[var(--ww-frost)]">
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
