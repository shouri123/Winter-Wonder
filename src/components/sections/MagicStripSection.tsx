"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useAudio } from "@/features/audio/AudioProvider";
import { StaggerChildren } from "@/components/christmas/MotionPrimitives";

export function MagicStripSection() {
  const { isPlaying, toggleAudio } = useAudio();

  return (
    <section
      id="magic-strip"
      aria-labelledby="magic-strip-heading"
      className="bg-[var(--color-page)] pb-12 text-[var(--color-ink)] md:pb-14"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-8 rounded-[var(--radius-feature)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm md:p-9 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col items-start gap-4 lg:col-span-4">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[var(--color-red)]">
              Experience the Joy
            </span>
            <h2
              id="magic-strip-heading"
              className="font-hero-display text-[30px] font-semibold leading-[36px] tracking-[-0.02em] text-[var(--color-green-deep)] md:text-[42px] md:leading-[48px]"
            >
              The Magic of{" "}
              <span className="text-[var(--color-red)]">Christmas</span>
            </h2>
            <p className="text-[15px] leading-[24px] text-[var(--color-muted)]">
              Discover the most wonderful time of the year with magical
              experiences and heartwarming surprises.
            </p>
            <Link
              href="/create"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--color-green)] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-green-deep)]"
            >
              <span>Discover More</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <StaggerChildren
            stagger={0.07}
            className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5 lg:col-span-8"
          >
            <Link
              href="/track-santa"
              className="group flex min-h-11 flex-col items-center gap-2 rounded-[var(--radius-card)] p-2 text-center transition-colors hover:bg-[var(--color-surface-warm)]"
            >
              <span className="relative h-20 w-20 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110 group-hover:rotate-3">
                <Image
                  src="/images/home-reference/medallion-track-santa.webp"
                  alt=""
                  fill
                  sizes="80px"
                  className="object-contain drop-shadow-[0_6px_12px_rgba(41,39,33,0.16)]"
                />
              </span>
              <span className="text-base font-semibold leading-snug text-[var(--color-green-deep)]">
                Track Santa
              </span>
              <span className="text-xs leading-relaxed text-[var(--color-muted)]">
                Follow Santa&apos;s journey around the world
              </span>
            </Link>

            <a
              href="#stats-banner"
              className="group flex min-h-11 flex-col items-center gap-2 rounded-[var(--radius-card)] p-2 text-center transition-colors hover:bg-[var(--color-surface-warm)]"
            >
              <span className="relative h-20 w-20 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110 group-hover:-rotate-3">
                <Image
                  src="/images/home-reference/medallion-countdown.webp"
                  alt=""
                  fill
                  sizes="80px"
                  className="object-contain drop-shadow-[0_6px_12px_rgba(41,39,33,0.16)]"
                />
              </span>
              <span className="text-base font-semibold leading-snug text-[var(--color-green-deep)]">
                Christmas Countdown
              </span>
              <span className="text-xs leading-relaxed text-[var(--color-muted)]">
                See how many days are left for Christmas
              </span>
            </a>

            <Link
              href="/arcade"
              className="group flex min-h-11 flex-col items-center gap-2 rounded-[var(--radius-card)] p-2 text-center transition-colors hover:bg-[var(--color-surface-warm)]"
            >
              <span className="relative h-20 w-20 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110 group-hover:rotate-3">
                <Image
                  src="/images/home-reference/medallion-arcade.webp"
                  alt=""
                  fill
                  sizes="80px"
                  className="object-contain drop-shadow-[0_6px_12px_rgba(41,39,33,0.16)]"
                />
              </span>
              <span className="text-base font-semibold leading-snug text-[var(--color-green-deep)]">
                Fun &amp; Games
              </span>
              <span className="text-xs leading-relaxed text-[var(--color-muted)]">
                Play exciting games and win badges
              </span>
            </Link>

            <button
              type="button"
              onClick={toggleAudio}
              aria-pressed={isPlaying}
              className="group flex min-h-11 cursor-pointer flex-col items-center gap-2 rounded-[var(--radius-card)] p-2 text-center transition-colors hover:bg-[var(--color-surface-warm)]"
            >
              <span
                className={`relative h-20 w-20 shrink-0 rounded-full transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110 group-hover:-rotate-3 ${
                  isPlaying
                    ? "animate-medallion-pulse ring-4 ring-[var(--color-gold)]"
                    : ""
                }`}
              >
                <Image
                  src="/images/home-reference/medallion-music.webp"
                  alt=""
                  fill
                  sizes="80px"
                  className="object-contain drop-shadow-[0_6px_12px_rgba(41,39,33,0.16)]"
                />
              </span>
              <span className="text-base font-semibold leading-snug text-[var(--color-green-deep)]">
                Holiday Music
              </span>
              <span className="text-xs leading-relaxed text-[var(--color-muted)]">
                {isPlaying
                  ? "Playing Jingle Bells (1850)"
                  : "Listen to the best Christmas songs"}
              </span>
            </button>

            <Link
              href="/experiences/card-studio"
              className="group col-span-2 flex min-h-11 flex-col items-center gap-2 rounded-[var(--radius-card)] p-2 text-center transition-colors hover:bg-[var(--color-surface-warm)] sm:col-span-1"
            >
              <span className="relative h-20 w-20 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110 group-hover:rotate-3">
                <Image
                  src="/images/home-reference/medallion-ecards.webp"
                  alt=""
                  fill
                  sizes="80px"
                  className="object-contain drop-shadow-[0_6px_12px_rgba(41,39,33,0.16)]"
                />
              </span>
              <span className="text-base font-semibold leading-snug text-[var(--color-green-deep)]">
                E-Cards
              </span>
              <span className="text-xs leading-relaxed text-[var(--color-muted)]">
                Send love with beautiful Christmas e-cards
              </span>
            </Link>
          </StaggerChildren>
        </div>
      </div>
    </section>
  );
}
