"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useMotionPreferences } from "@/lib/preferences";
import { HeroSnowOverlay } from "@/features/snowfall/HeroSnowOverlay";

type HeroMediaPhase = "playing" | "fading" | "static";

const HERO_VIDEO_SRC = "/video/hero-snowglobe.mp4";
const HERO_IMAGE_SRC = "/images/hero/hero-snowglobe-scene.webp";

// Plays the hero intro animation once per page load, then rests on the static image.
let hasCompletedIntroThisLoad = false;

export function resetHeroIntroForTest() {
  hasCompletedIntroThisLoad = false;
}

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const { reducedMotion, snowEnabled } = useMotionPreferences();

  const [phase, setPhase] = useState<HeroMediaPhase>(() =>
    reducedMotion || hasCompletedIntroThisLoad ? "static" : "playing"
  );

  const effectivePhase: HeroMediaPhase = reducedMotion ? "static" : phase;

  const transitionToStatic = useCallback((immediate = false) => {
    hasCompletedIntroThisLoad = true;
    if (fadeTimerRef.current !== null) {
      window.clearTimeout(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }

    if (immediate) {
      setPhase("static");
      return;
    }

    setPhase((prev) => {
      if (prev === "static") return "static";
      return "fading";
    });

    fadeTimerRef.current = window.setTimeout(() => {
      setPhase("static");
      fadeTimerRef.current = null;
    }, 360);
  }, []);

  useEffect(() => {
    return () => {
      if (fadeTimerRef.current !== null) {
        window.clearTimeout(fadeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (effectivePhase !== "playing") return;
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    const playResult = video.play?.();
    if (playResult && typeof playResult.catch === "function") {
      playResult.catch(() => {
        transitionToStatic(true);
      });
    }
  }, [effectivePhase, transitionToStatic]);

  const showStaticScene = effectivePhase !== "playing";
  const showSnow = showStaticScene && !reducedMotion && snowEnabled;

  return (
    <section
      id="home"
      aria-label="North Pole Snowglobe Hero"
      data-hero-phase={effectivePhase}
      className="relative w-full overflow-hidden bg-[#f7f3ea]"
    >
      <h1 className="sr-only">
        Believe in the Magic — North Pole Christmas Wonderland
      </h1>

      <div className="relative aspect-video w-full overflow-hidden bg-[#f7f3ea] lg:aspect-auto lg:h-[100svh] lg:min-h-[600px]">
        <Image
          src={HERO_IMAGE_SRC}
          alt="Crystal Christmas snowglobe holding a snowy timber North Pole village with glowing cottages, Santa's sleigh flying overhead, evergreen pine boughs, a gingerbread cottage, and wrapped gifts"
          fill
          priority
          sizes="100vw"
          className={`object-cover object-center transition-opacity duration-300 lg:object-[64%_center] xl:object-center ${
            showStaticScene ? "opacity-100" : "opacity-0"
          }`}
        />

        {effectivePhase !== "static" ? (
          <video
            ref={videoRef}
            src={HERO_VIDEO_SRC}
            autoPlay
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            onEnded={() => transitionToStatic(false)}
            onError={() => transitionToStatic(true)}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-300 lg:object-[64%_center] xl:object-center ${
              effectivePhase === "fading" ? "opacity-0" : "opacity-100"
            }`}
          />
        ) : null}

        <HeroSnowOverlay active={showSnow} />
      </div>
    </section>
  );
}
