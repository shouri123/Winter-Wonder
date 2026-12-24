"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { Calendar, Globe, Heart, Sparkles } from "lucide-react";
import { WORLD_COUNTRIES } from "@/data/worldTraditions";
import { DEFAULT_DEEDS_COUNT, MAX_DEEDS_GOAL } from "@/lib/deeds";
import { useStoredState } from "@/lib/useStoredState";
import {
  createChristmas2026Target,
  getCountdownSnapshot,
  type CountdownSnapshot,
} from "@/lib/countdown";
import {
  FloatingIllustration,
  GentleSway,
} from "@/components/christmas/MotionPrimitives";

const isDeedNumber = (v: unknown): v is number =>
  typeof v === "number" && Number.isFinite(v) && v >= 0 && v <= MAX_DEEDS_GOAL;

const subscribeNoop = () => () => {};

interface StatsBannerSectionProps {
  deeds?: number;
}

export function StatsBannerSection({
  deeds: controlledDeeds,
}: StatsBannerSectionProps = {}) {
  const [localDeeds] = useStoredState<number>(
    "ww:good-deeds",
    DEFAULT_DEEDS_COUNT,
    isDeedNumber
  );
  const deeds = controlledDeeds ?? localDeeds;
  const isClient = useSyncExternalStore(subscribeNoop, () => true, () => false);
  const [tickSnapshot, setTickSnapshot] = useState<CountdownSnapshot | null>(null);
  const snapshot = isClient
    ? (tickSnapshot ?? getCountdownSnapshot(new Date(), createChristmas2026Target()))
    : null;

  useEffect(() => {
    const target = createChristmas2026Target();
    const timer = window.setInterval(() => {
      setTickSnapshot(getCountdownSnapshot(new Date(), target));
    }, 60000);
    return () => window.clearInterval(timer);
  }, []);

  const daysDisplay = !snapshot
    ? "--"
    : snapshot.status === "celebrating"
    ? "0"
    : String(snapshot.days);

  return (
    <section
      id="stats-banner"
      aria-label="Wonderland Highlights and Countdown"
      className="relative bg-[var(--color-page)] pt-0 text-white"
    >
      {/* Crisp snow-wave horizon edge matching reference banner */}
      <svg
        viewBox="0 0 1440 52"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="block h-10 w-full md:h-12"
      >
        <path
          d="M0 24 C220 4, 420 40, 700 22 C980 4, 1220 38, 1440 16 L1440 52 L0 52 Z"
          fill="#FFFFFF"
        />
        <path
          d="M0 32 C220 12, 420 48, 700 30 C980 12, 1220 46, 1440 24 L1440 52 L0 52 Z"
          fill="#123B2A"
        />
      </svg>

      <div className="relative bg-[var(--color-green-deep)] py-12 md:py-14">
        <div className="atlas-container relative flex items-center justify-center gap-6 lg:gap-8">
          {/* Left Decorative Mini Snowglobe */}
          <FloatingIllustration
            distance={6}
            duration={4.4}
            rotate={2}
            className="pointer-events-none relative hidden h-28 w-28 shrink-0 lg:block xl:h-32 xl:w-32"
          >
            <Image
              src="/images/home-reference/mini-snowglobe.webp"
              alt=""
              fill
              sizes="128px"
              className="object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.3)]"
            />
          </FloatingIllustration>

          <div className="grid flex-1 grid-cols-2 gap-8 text-center lg:grid-cols-4">
            <div className="flex flex-col items-center gap-1.5">
              <Sparkles
                className="h-7 w-7 text-[var(--color-gold)]"
                aria-hidden="true"
              />
              <span className="font-hero-display text-[32px] font-semibold leading-[38px] tabular-nums text-white md:text-[44px] md:leading-[50px]">
                6
              </span>
              <span className="text-[15px] text-white/85">Wonderland Wings</span>
            </div>

            <div className="flex flex-col items-center gap-1.5">
              <Heart
                className="h-7 w-7 text-[var(--color-red)]"
                aria-hidden="true"
              />
              <span
                data-testid="stats-deed-count"
                className="font-hero-display text-[32px] font-semibold leading-[38px] tabular-nums text-white md:text-[44px] md:leading-[50px]"
              >
                {deeds}
              </span>
              <span className="text-[15px] text-white/85">
                Good Deeds (This Device)
              </span>
            </div>

            <div className="flex flex-col items-center gap-1.5">
              <Globe
                className="h-7 w-7 text-[var(--color-gold)]"
                aria-hidden="true"
              />
              <span className="font-hero-display text-[32px] font-semibold leading-[38px] tabular-nums text-white md:text-[44px] md:leading-[50px]">
                {WORLD_COUNTRIES.length}
              </span>
              <span className="text-[15px] text-white/85">World Traditions</span>
            </div>

            <div className="flex flex-col items-center gap-1.5">
              <Calendar
                className="h-7 w-7 text-[var(--color-gold)]"
                aria-hidden="true"
              />
              <span
                suppressHydrationWarning
                data-testid="stats-days-count"
                className="font-hero-display text-[32px] font-semibold leading-[38px] tabular-nums text-white md:text-[44px] md:leading-[50px]"
              >
                {daysDisplay}
              </span>
              <span className="text-[15px] text-white/85">
                {snapshot?.status === "celebrating"
                  ? "Christmas Day 2026"
                  : "Days to Christmas"}
              </span>
            </div>
          </div>

          {/* Right Decorative North Pole Sign */}
          <GentleSway
            degrees={2.4}
            duration={4.6}
            origin="50% 95%"
            className="pointer-events-none relative hidden h-32 w-32 shrink-0 lg:block xl:h-36 xl:w-36"
          >
            <Image
              src="/images/home-reference/north-pole-sign.webp"
              alt=""
              fill
              sizes="144px"
              className="object-contain drop-shadow-[0_12px_18px_rgba(0,0,0,0.3)]"
            />
          </GentleSway>
        </div>
      </div>
    </section>
  );
}
