import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ArcadeHub } from "@/features/arcade/ArcadeHub";

export const metadata: Metadata = {
  title: "Christmas Games Arcade",
  description:
    "Play Santa's Delivery Mission, solve the 3-chapter Santa's Mystery, enjoy classic parlour games, and test your knowledge in Christmas History Trivia.",
};

function ArcadeHubFallback() {
  return (
    <div className="atlas-container py-16">
      <div className="wonder-card p-8 text-center">
        <p className="font-display text-2xl text-[var(--color-green)]">
          Opening North Pole Games Parlour...
        </p>
      </div>
    </div>
  );
}

export default function ArcadePage() {
  return (
    <Suspense fallback={<ArcadeHubFallback />}>
      <ArcadeHub />
    </Suspense>
  );
}
