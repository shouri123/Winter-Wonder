import React from "react";
import { HomeExperience } from "@/components/sections/HomeExperience";
import { TRADITIONS } from "@/data/traditions";
import { FIELD_STORIES } from "@/data/stories";
import { REINDEER_CREW } from "@/data/reindeer";
import { RECIPES } from "@/data/recipes";
import { GALLERY_ITEMS } from "@/data/gallery";
import { INITIAL_MEMORIES } from "@/data/memories";

export default function HomePage() {
  return (
    <HomeExperience
      traditions={TRADITIONS}
      stories={FIELD_STORIES}
      reindeer={REINDEER_CREW}
      recipes={RECIPES}
      gallery={GALLERY_ITEMS}
      initialMemories={INITIAL_MEMORIES}
    />
  );
}
