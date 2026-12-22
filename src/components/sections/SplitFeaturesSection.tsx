"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useStoredState } from "@/lib/useStoredState";
import {
  DEFAULT_DEEDS_COUNT,
  MAX_DEEDS_GOAL,
  incrementDeeds,
} from "@/lib/deeds";
import { useToast } from "@/components/ui/ToastProvider";
import {
  FloatingIllustration,
  GentleSway,
  RevealOnScroll,
} from "@/components/christmas/MotionPrimitives";

const isDeedNumber = (v: unknown): v is number =>
  typeof v === "number" && Number.isFinite(v) && v >= 0 && v <= MAX_DEEDS_GOAL;

interface SplitFeaturesSectionProps {
  deeds?: number;
  onLogDeed?: () => void;
}

export function SplitFeaturesSection({
  deeds: controlledDeeds,
  onLogDeed: controlledOnLogDeed,
}: SplitFeaturesSectionProps = {}) {
  const [localDeeds, setLocalDeeds] = useStoredState<number>(
    "ww:good-deeds",
    DEFAULT_DEEDS_COUNT,
    isDeedNumber
  );
  const [justLogged, setJustLogged] = useState(false);
  const { showToast } = useToast();

  const deeds = controlledDeeds ?? localDeeds;

  const handleLogDeed = () => {
    if (controlledOnLogDeed) {
      controlledOnLogDeed();
      setJustLogged(true);
      return;
    }
    const next = incrementDeeds(localDeeds);
    setLocalDeeds(next);
    setJustLogged(true);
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
    <section
      id="split-features"
      aria-label="Wish List and Kindness"
      className="bg-[var(--color-page)] pb-12 text-[var(--color-ink)] md:pb-14"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-6 px-5 sm:px-6 md:px-8 lg:grid-cols-2 lg:px-10">
        {/* Left: Crimson Wish List Card */}
        <article className="relative grid grid-cols-1 items-center gap-6 overflow-hidden rounded-[var(--radius-feature)] bg-[var(--color-red)] p-6 text-white shadow-sm sm:grid-cols-12 md:p-9">
          <div className="relative z-10 flex flex-col items-start gap-4 sm:col-span-7">
            <h2 className="font-hero-display text-[28px] font-semibold leading-[34px] tracking-[-0.015em] text-white">
              Create Your Christmas Wish List
            </h2>
            <p className="text-[15px] leading-[24px] text-white/90">
              Add your wishes and dreams to your personal list. Keep everything
              organised privately on this device.
            </p>
            <Link
              href="/wish-list"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--color-surface)] px-6 py-2.5 text-sm font-semibold text-[var(--color-ink)] transition-colors duration-150 hover:bg-[var(--color-surface-warm)]"
            >
              <span>Create Your Wish List</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <RevealOnScroll className="relative mx-auto h-48 w-full max-w-[230px] sm:col-span-5 sm:h-52">
            <FloatingIllustration
              distance={6}
              duration={4.2}
              rotate={1.5}
              className="relative h-full w-full"
            >
              <Image
                src="/images/home-reference/wish-gift-sack.webp"
                alt="Red Santa gift sack tied with a gold ribbon beside wrapped presents and a teddy bear"
                fill
                sizes="240px"
                className="object-contain object-center drop-shadow-[0_14px_24px_rgba(0,0,0,0.22)]"
              />
            </FloatingIllustration>
          </RevealOnScroll>
        </article>

        {/* Right: Warm Cream Kindness Card */}
        <article className="relative grid grid-cols-1 items-center gap-6 overflow-hidden rounded-[var(--radius-feature)] border border-[var(--color-border)] bg-[var(--color-surface-warm)] p-6 text-[var(--color-ink-warm)] shadow-sm sm:grid-cols-12 md:p-9">
          <div className="relative z-10 flex flex-col items-start gap-4 sm:col-span-7">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[var(--color-red)]">
              Spread the Joy
            </span>
            <h2 className="font-hero-display text-[28px] font-semibold leading-[34px] tracking-[-0.015em] text-[var(--color-green-deep)]">
              Give the Gift{" "}
              <span className="text-[var(--color-red)]">of Kindness</span>
            </h2>
            <p className="text-[15px] leading-[24px] text-[var(--color-muted)]">
              Make this Christmas special by helping others and spreading
              happiness ({deeds} / {MAX_DEEDS_GOAL} logged locally).
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleLogDeed}
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-[var(--color-green)] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-green-deep)]"
              >
                <span>{justLogged ? "Good Deed Logged!" : "Do a Good Deed"}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <Link
                href="/good-deeds"
                className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--color-green)] underline underline-offset-4 hover:text-[var(--color-red)]"
              >
                Open Kindness Page
              </Link>
            </div>
          </div>
          <RevealOnScroll
            delay={0.1}
            className="relative mx-auto h-48 w-full max-w-[230px] sm:col-span-5 sm:h-52"
          >
            <GentleSway
              degrees={1.8}
              duration={4.8}
              origin="50% 95%"
              className="relative h-full w-full"
            >
              <Image
                src="/images/home-reference/kindness-tree.webp"
                alt="Decorated evergreen Christmas tree with golden ornaments and wrapped red gifts"
                fill
                sizes="240px"
                className="object-contain object-center drop-shadow-[0_12px_20px_rgba(41,39,33,0.14)]"
              />
            </GentleSway>
          </RevealOnScroll>
        </article>
      </div>
    </section>
  );
}
