"use client";

import React, { useState } from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { PillarsSection } from "@/components/sections/PillarsSection";
import { BentoHighlightsSection } from "@/components/sections/BentoHighlightsSection";
import { ArcadeSection } from "@/components/sections/ArcadeSection";
import { AlmanacSection } from "@/components/sections/AlmanacSection";
import { MemoriesWall } from "@/features/memories/MemoriesWall";
import type {
  FieldStory,
  GalleryItem,
  GlobalTradition,
  MemoryPostcard,
  RecipeItem,
  ReindeerProfile,
} from "@/types/content";

interface HomeExperienceProps {
  traditions: GlobalTradition[];
  stories: FieldStory[];
  reindeer: ReindeerProfile[];
  recipes: RecipeItem[];
  gallery: GalleryItem[];
  initialMemories: MemoryPostcard[];
}

export function HomeExperience({
  traditions,
  stories,
  reindeer,
  recipes,
  gallery,
  initialMemories,
}: HomeExperienceProps) {
  const [wishModalOpen, setWishModalOpen] = useState(false);

  return (
    <>
      <HeroSection />
      <PillarsSection />
      <BentoHighlightsSection
        onOpenWishModal={() => setWishModalOpen(true)}
      />
      <ArcadeSection />
      <AlmanacSection
        traditions={traditions}
        stories={stories}
        reindeer={reindeer}
        recipes={recipes}
        gallery={gallery}
      />
      <MemoriesWall
        initialMemories={initialMemories}
        externalModalOpen={wishModalOpen}
        onExternalModalClose={() => setWishModalOpen(false)}
      />
    </>
  );
}
