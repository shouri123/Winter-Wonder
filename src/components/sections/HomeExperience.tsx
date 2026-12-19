"use client";

import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { ExploreWonderlandSection } from "@/components/sections/ExploreWonderlandSection";
import { CountdownSection } from "@/components/sections/CountdownSection";
import { LittleMagicSection } from "@/components/sections/LittleMagicSection";

export function HomeExperience() {
  return (
    <>
      <HeroSection />
      <ExploreWonderlandSection />
      <CountdownSection />
      <LittleMagicSection />
    </>
  );
}
