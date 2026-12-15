"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ArrowRight, PlayCircle } from "lucide-react";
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
  const heroRef = useRef<HTMLElement>(null);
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

  useEffect(() => {
    if (reducedMotion || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-animate", {
        y: 14,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, heroRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const showStaticScene = effectivePhase !== "playing";
  const showSnow = showStaticScene && !reducedMotion && snowEnabled;

  return (
    <section
      id="home"
      ref={heroRef}
      data-hero-phase={effectivePhase}
      className="relative w-full overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-page)] lg:h-[min(56.25vw,760px)] lg:min-h-[580px]"
    >
      {/* Visual Hero Stage: full-width 16:9 on mobile/tablet, full-bleed stage on desktop */}
      <div className="relative aspect-video w-full overflow-hidden border-b border-[var(--color-border)] bg-[#f7f3ea] lg:absolute lg:inset-0 lg:aspect-auto lg:h-full lg:border-b-0">
        <Image
          src={HERO_IMAGE_SRC}
          alt="Crystal Christmas snowglobe holding a snowy timber North Pole village with glowing cottages, Santa's sleigh flying overhead, evergreen pine boughs, a gingerbread cottage, and wrapped gifts"
          fill
          priority
          sizes="100vw"
          className={`object-cover object-center transition-opacity duration-300 ${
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
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-300 ${
              effectivePhase === "fading" ? "opacity-0" : "opacity-100"
            }`}
          />
        ) : null}

        <HeroSnowOverlay active={showSnow} />
      </div>

      {/* Editorial Hero Content: stacked below visual on < lg, left-aligned over open winter sky on lg+ */}
      <div className="relative z-20 py-8 sm:py-10 lg:flex lg:h-full lg:items-center lg:py-10">
        <div className="atlas-container">
          <div className="max-w-[520px] space-y-5 lg:max-w-[460px] lg:rounded-[var(--radius-feature)] lg:border lg:border-[var(--color-border)]/70 lg:bg-[var(--color-page)]/80 lg:p-6 lg:shadow-[var(--shadow-soft)] lg:backdrop-blur-[8px] xl:max-w-[520px] xl:p-7">
            <span className="hero-animate inline-flex items-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface-warm)] px-4 py-1.5 text-xs font-semibold text-[var(--color-green)]">
              Welcome to the North Pole
            </span>

            <h1
              className="hero-animate font-display text-[var(--color-green)]"
              style={{ fontSize: "var(--type-hero)" }}
            >
              Believe in the{" "}
              <span className="text-[var(--color-red)]">Magic</span>
            </h1>

            <p className="hero-animate prose-measure text-base leading-relaxed text-[var(--color-ink-warm)] md:text-lg">
              Where every snowfall tells a story, Santa&apos;s village lanterns
              glow bright, and families explore traditions, keep a personal Wish
              List, track Good Deeds, and play workshop games together.
            </p>

            <div className="hero-animate flex flex-wrap items-center gap-3 pt-1 sm:gap-4">
              <Link
                href="/village"
                className="btn-wonder-primary inline-flex min-h-12 items-center gap-2 px-6 py-3 text-sm font-semibold"
              >
                <span>Explore the Wonderland</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href="#arcade"
                className="btn-wonder-secondary inline-flex min-h-12 items-center gap-2 px-5 py-3 text-sm font-semibold"
              >
                <PlayCircle className="h-4 w-4" aria-hidden="true" />
                <span>Play Mini-Games</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
