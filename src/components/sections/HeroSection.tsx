"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ArrowRight, Play } from "lucide-react";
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
  const heroContentRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const hasAnimatedTextRef = useRef(false);
  const { reducedMotion, snowEnabled } = useMotionPreferences();

  const [phase, setPhase] = useState<HeroMediaPhase>(() =>
    reducedMotion || hasCompletedIntroThisLoad ? "static" : "playing"
  );
  const [videoReady, setVideoReady] = useState<boolean>(
    () => reducedMotion || hasCompletedIntroThisLoad
  );

  const effectivePhase: HeroMediaPhase = reducedMotion ? "static" : phase;
  const effectiveVideoReady = reducedMotion ? true : videoReady;

  const transitionToStatic = useCallback((immediate = false) => {
    hasCompletedIntroThisLoad = true;
    setVideoReady(true);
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
    if (effectivePhase !== "playing") return undefined;

    const video = videoRef.current;
    if (video) {
      if (video.readyState >= 2) {
        setVideoReady(true);
      }
      video.muted = true;
      video.defaultMuted = true;
      const playResult = video.play?.();
      if (playResult && typeof playResult.catch === "function") {
        playResult.catch(() => {
          transitionToStatic(true);
        });
      }
    }

    // Safety fallback so hero copy never stalls if video metadata is delayed.
    const fallbackTimer = window.setTimeout(() => {
      setVideoReady(true);
    }, 1200);

    return () => window.clearTimeout(fallbackTimer);
  }, [effectivePhase, transitionToStatic]);

  // GSAP entrance once the hero video has loaded (or immediately in static mode).
  useEffect(() => {
    if (!effectiveVideoReady || !heroContentRef.current) return undefined;

    const container = heroContentRef.current;
    const targets = container.querySelectorAll(".hero-stagger");

    if (reducedMotion) {
      gsap.set(targets, { opacity: 1, y: 0, clearProps: "transform,opacity" });
      hasAnimatedTextRef.current = true;
      return undefined;
    }

    if (hasAnimatedTextRef.current) return undefined;
    hasAnimatedTextRef.current = true;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    }, heroContentRef);

    return () => ctx.revert();
  }, [effectiveVideoReady, reducedMotion]);

  const handleWatchStory = useCallback(() => {
    if (reducedMotion) {
      document.getElementById("almanac")?.scrollIntoView({ behavior: "auto" });
      return;
    }

    if (fadeTimerRef.current !== null) {
      window.clearTimeout(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }

    hasCompletedIntroThisLoad = false;
    hasAnimatedTextRef.current = false;
    setVideoReady(false);
    setPhase("playing");

    window.requestAnimationFrame(() => {
      const video = videoRef.current;
      if (!video) return;
      video.currentTime = 0;
      video.muted = true;
      const playResult = video.play?.();
      if (playResult && typeof playResult.catch === "function") {
        playResult.catch(() => transitionToStatic(true));
      }
    });
  }, [reducedMotion, transitionToStatic]);

  const showStaticScene = effectivePhase !== "playing";
  const showSnow = showStaticScene && !reducedMotion && snowEnabled;

  return (
    <section
      id="home"
      aria-label="North Pole Snowglobe Hero"
      data-hero-phase={effectivePhase}
      data-video-ready={effectiveVideoReady ? "true" : "false"}
      className="relative w-full overflow-hidden bg-[#f7f3ea]"
    >
      {/* Full-screen visual stage on desktop, unstretched 16:9 frame on mobile/tablet */}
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
            onLoadedData={() => setVideoReady(true)}
            onCanPlay={() => setVideoReady(true)}
            onEnded={() => transitionToStatic(false)}
            onError={() => transitionToStatic(true)}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-300 lg:object-[64%_center] xl:object-center ${
              effectivePhase === "fading" ? "opacity-0" : "opacity-100"
            }`}
          />
        ) : null}

        <HeroSnowOverlay active={showSnow} />
      </div>

      {/* Hero typography: below visual stage on < lg, floating cleanly in left winter sky on lg+ */}
      <div className="relative z-20 bg-[#f7f3ea] py-8 sm:py-10 lg:pointer-events-none lg:absolute lg:inset-0 lg:flex lg:items-center lg:bg-transparent lg:py-0 lg:pt-10">
        <div className="atlas-container">
          <div
            ref={heroContentRef}
            className="max-w-[430px] space-y-5 lg:pointer-events-auto lg:ml-0 lg:max-w-[395px] xl:ml-[5%] xl:max-w-[460px]"
          >
            <div
              className={`hero-stagger inline-flex items-center gap-2 rounded-full border border-[#d9a441]/60 bg-[#fffefa]/88 px-3.5 py-1.5 shadow-[0_4px_14px_-8px_rgba(41,39,33,0.18)] backdrop-blur-xs ${
                effectiveVideoReady ? "opacity-100" : "opacity-0"
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0 text-[#c48b28]"
              >
                <path d="M18.2 4.2c-.3-.2-.7-.1-.9.2l-1 1.7-1.4-1.2c-.3-.2-.7-.2-.9.1-.2.3-.2.7.1.9l1.4 1.2-.5.8c-.7-.3-1.5-.3-2.2.1L11.5 9c-.6.4-1.3.6-2 .6H6.2c-.5 0-1 .2-1.4.6l-1.5 1.5c-.2.2-.2.6 0 .8s.6.2.8 0l1.1-1.1v3.3l-1.3 4.3c-.1.4.1.7.5.8h.2c.3 0 .6-.2.7-.5l1.2-4h3.9l1.2 4c.1.3.4.5.7.5h.2c.4-.1.6-.5.5-.8l-1.2-4.1v-3.2l2.1-1.4c.5-.3.9-.8 1-1.4l.4-1.5 1.1-.8c.3-.2.4-.6.2-.9-.1-.3-.5-.4-.8-.2l-.5.3.7-1.2c.2-.3.1-.7-.2-.9z" />
              </svg>
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5f5b53]">
                Welcome to the{" "}
                <span className="text-[#b97e1d]">North Pole</span>
              </span>
            </div>

            <h1
              className={`hero-stagger font-hero-display font-medium leading-[0.98] tracking-[-0.02em] text-[var(--color-green-deep)] ${
                effectiveVideoReady ? "opacity-100" : "opacity-0"
              }`}
              style={{ fontSize: "clamp(2.85rem, 5vw, 4.75rem)" }}
            >
              Believe in{" "}
              <br />
              the{" "}
              <span className="relative inline-block text-[var(--color-red)]">
                Magic
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1.5 -right-6 h-5 w-5 text-[#d9a441]"
                >
                  <path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2L12 2z" />
                </svg>
              </span>
            </h1>

            <p
              className={`hero-stagger max-w-[335px] text-[15px] leading-[1.6] text-[var(--color-ink-warm)] sm:text-base ${
                effectiveVideoReady ? "opacity-100" : "opacity-0"
              }`}
            >
              Where every snowfall tells a story, every star holds a wish, and
              Christmas magic never ends.
            </p>

            <div
              className={`hero-stagger flex flex-wrap items-center gap-3 pt-1 xl:gap-4 ${
                effectiveVideoReady ? "opacity-100" : "opacity-0"
              }`}
            >
              <Link
                href="/village"
                className="btn-wonder-primary inline-flex min-h-12 items-center gap-2.5 px-5 py-3 text-sm font-semibold xl:px-6"
              >
                <span>Explore the Wonderland</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={handleWatchStory}
                className="group inline-flex min-h-12 cursor-pointer items-center gap-2.5 text-sm font-semibold text-[var(--color-ink-warm)] transition-colors hover:text-[var(--color-red)]"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-red)]/35 bg-[var(--color-surface)]/90 text-[var(--color-ink)] shadow-xs transition-transform duration-200 group-hover:scale-105 group-hover:border-[var(--color-red)]">
                  <Play className="ml-0.5 h-3.5 w-3.5 fill-current" aria-hidden="true" />
                </span>
                <span>Watch the Story</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
