"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ArrowRight, PlayCircle, Sparkles } from "lucide-react";
import { useMotionPreferences } from "@/lib/preferences";

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const { reducedMotion } = useMotionPreferences();

  useEffect(() => {
    if (reducedMotion || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-animate", {
        y: 16,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, heroRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative overflow-hidden border-b border-[var(--color-border)] bg-[var(--np-midnight)] py-6 md:py-10"
    >
      <div className="atlas-container">
        <div className="relative flex min-h-[520px] items-end justify-between overflow-hidden rounded-[var(--radius-feature)] border border-[var(--color-gold-border)] shadow-2xl md:min-h-[580px] md:items-center">
          {/* Desktop Moonlit Sleigh & Village Illustration */}
          <div className="pointer-events-none absolute inset-0 hidden md:block">
            <Image
              src="/images/hero/north-pole-hero.webp"
              alt="Santa's sleigh flying across a luminous full moon above a glowing snow-covered North Pole village"
              fill
              priority
              sizes="(max-width: 1360px) 95vw, 1360px"
              className="object-cover object-center"
            />
          </div>

          {/* Mobile Crop Focusing Village & Moon */}
          <div className="pointer-events-none absolute inset-0 block md:hidden">
            <Image
              src="/images/hero/north-pole-hero-mobile.webp"
              alt="Moonlit North Pole village and sleigh trailing golden stardust"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>

          {/* Atmospheric Left Scrim for Crisp Text Contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050E1F]/95 via-[#0A1324]/75 to-[#0A1324]/15"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050E1F]/80 via-transparent to-transparent md:hidden"
          />

          {/* Left Hero Story & CTAs */}
          <div className="relative z-10 flex max-w-2xl flex-col gap-5 p-6 sm:p-10 md:p-12">
            <div className="hero-animate inline-flex items-center gap-2 self-start rounded-full border border-[var(--np-gold)]/45 bg-[var(--np-surface)]/90 px-3.5 py-1.5 backdrop-blur-sm">
              <Sparkles
                className="h-3.5 w-3.5 text-[var(--np-gold)]"
                aria-hidden="true"
              />
              <span className="text-xs font-medium tracking-wide text-[var(--np-gold)]">
                All-Ages Christmas Wonderland · 2026
              </span>
            </div>

            <h1
              className="hero-animate font-display leading-[1.04] tracking-tight text-[var(--np-gold)]"
              style={{
                fontSize: "var(--type-display-xl)",
                textWrap: "balance",
              }}
            >
              Believe in the Magic
            </h1>

            <p className="hero-animate max-w-prose text-base leading-relaxed text-[var(--np-snow)] md:text-lg">
              Explore centuries of global Christmas traditions, play workshop
              mini-games, log a winter good deed, and mail your family&apos;s
              holiday memories.
            </p>

            <div className="hero-animate flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#pillars"
                className="snow-cta inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--np-crimson)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--np-crimson-hover)]"
              >
                Explore the North Pole
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#arcade"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[var(--np-gold)]/60 bg-[var(--np-surface)]/80 px-5 py-3 text-sm font-semibold text-[var(--np-gold)] backdrop-blur-md transition-colors hover:bg-[var(--np-surface-high)]"
              >
                <PlayCircle className="h-4 w-4" aria-hidden="true" />
                Play Mini-Games
              </a>

              <Link
                href="/experiences/card-studio"
                className="inline-flex min-h-12 items-center px-3 text-sm font-medium text-[var(--np-snow)] underline decoration-[var(--np-gold)]/60 underline-offset-4 hover:text-[var(--np-gold)]"
              >
                Card Studio
              </Link>
            </div>
          </div>

          {/* Welcome Timber Signpost Badge (Desktop) */}
          <div className="relative z-10 m-10 hidden flex-col items-center rounded-[var(--radius-card)] border border-[var(--np-gold)]/45 bg-[var(--np-midnight-deep)]/85 px-6 py-4 text-center shadow-2xl backdrop-blur-md lg:flex">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--np-gold)]">
              Welcome to the
            </span>
            <span className="mt-1 font-display text-2xl text-[var(--np-snow)]">
              North Pole
            </span>
            <span className="mt-1 font-mono text-xs text-[var(--np-evergreen-bright)]">
              66°33&apos;N · Workshop Open
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
