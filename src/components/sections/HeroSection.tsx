"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ArrowRight, PlayCircle } from "lucide-react";
import { useMotionPreferences } from "@/lib/preferences";

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const { reducedMotion } = useMotionPreferences();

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

  return (
    <section
      id="home"
      ref={heroRef}
      className="border-b border-[var(--color-border)] bg-[var(--color-page)] py-10 md:py-16"
    >
      <div className="atlas-container">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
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

            <p className="hero-animate prose-measure text-base leading-relaxed text-[var(--color-muted)] md:text-lg">
              Where every snowfall tells a story, Santa&apos;s village lanterns
              glow bright, and families explore traditions, keep a personal Wish
              List, track Good Deeds, and play workshop games together.
            </p>

            <div className="hero-animate flex flex-wrap items-center gap-4 pt-1">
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

          <div className="lg:col-span-6">
            <div className="hero-animate relative mx-auto aspect-square w-full max-w-[540px] overflow-hidden rounded-[var(--radius-feature)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-soft)]">
              <Image
                src="/images/wonderland/hero-snowglobe.webp"
                alt="Crystal Christmas snowglobe holding a snowy timber North Pole village with glowing cottages and Santa's sleigh above"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 540px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
