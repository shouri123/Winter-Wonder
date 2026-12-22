"use client";

import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturedCardsSection } from "@/components/sections/FeaturedCardsSection";
import { MagicStripSection } from "@/components/sections/MagicStripSection";
import { SplitFeaturesSection } from "@/components/sections/SplitFeaturesSection";
import { StatsBannerSection } from "@/components/sections/StatsBannerSection";
import { useStoredState } from "@/lib/useStoredState";
import {
  DEFAULT_DEEDS_COUNT,
  MAX_DEEDS_GOAL,
  incrementDeeds,
} from "@/lib/deeds";
import { useToast } from "@/components/ui/ToastProvider";

const isDeedNumber = (v: unknown): v is number =>
  typeof v === "number" && Number.isFinite(v) && v >= 0 && v <= MAX_DEEDS_GOAL;

export function HomeExperience() {
  const [deeds, setDeeds] = useStoredState<number>(
    "ww:good-deeds",
    DEFAULT_DEEDS_COUNT,
    isDeedNumber
  );
  const { showToast } = useToast();

  const handleLogDeed = () => {
    const next = incrementDeeds(deeds);
    setDeeds(next);
    showToast({
      title:
        next >= MAX_DEEDS_GOAL
          ? "Personal goal of 25 deeds reached!"
          : "Good deed logged!",
      message: `${next} / ${MAX_DEEDS_GOAL} acts saved on this device.`,
      tone: "success",
    });
  };

  return (
    <>
      <HeroSection />
      <FeaturedCardsSection />
      <MagicStripSection />
      <SplitFeaturesSection deeds={deeds} onLogDeed={handleLogDeed} />
      <StatsBannerSection deeds={deeds} />
    </>
  );
}
