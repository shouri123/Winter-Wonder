"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FloatingIllustration, StaggerChildren } from "@/components/christmas/MotionPrimitives";

const FEATURED_CARDS = [
  {
    id: "santas-village",
    titleStart: "Santa's ",
    titleAccent: "Village",
    accentRed: false,
    description:
      "Explore Santa's magical village and meet the elves preparing for Christmas!",
    href: "/village",
    image: "/images/home-reference/village-cottage.webp",
    alt: "Snowy North Pole gingerbread cottage framed by evergreen trees",
    arrowClass: "bg-[var(--color-green)] text-white",
  },
  {
    id: "write-letter",
    titleStart: "Write a Letter ",
    titleAccent: "to Santa",
    accentRed: true,
    description: "Share your wishes and dreams. Santa is reading!",
    href: "/letters",
    image: "/images/home-reference/santa-mailbox.webp",
    alt: "Red North Pole Santa mailbox holding a wax-sealed parchment letter",
    arrowClass: "bg-[var(--color-red)] text-white",
  },
  {
    id: "nice-list",
    titleStart: "Check Your ",
    titleAccent: "Nice List",
    accentRed: true,
    description:
      "Track your seasonal kindness deeds and brighten your personal list!",
    href: "/good-deeds",
    image: "/images/home-reference/nice-list-clipboard.webp",
    alt: "Nice List wooden clipboard topped with a Santa hat and gold wax seal",
    arrowClass: "bg-[var(--color-green)] text-white",
  },
] as const;

export function FeaturedCardsSection() {
  return (
    <section
      id="featured-cards"
      aria-label="Featured Wonderland Destinations"
      className="bg-[var(--color-page)] pt-10 pb-12 text-[var(--color-ink)] md:pt-12 md:pb-14"
    >
      <StaggerChildren className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-6 px-5 sm:px-6 md:grid-cols-3 md:px-8 lg:px-10">
        {FEATURED_CARDS.map((card, idx) => (
          <Link
            key={card.id}
            href={card.href}
            className="group flex h-full min-h-11 flex-col-reverse items-center justify-between gap-5 rounded-[var(--radius-feature)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-border-strong)] hover:shadow-[var(--shadow-soft)] md:p-7 xl:flex-row xl:items-center"
          >
            <div className="flex h-full w-full flex-1 flex-col justify-between gap-4">
              <div className="space-y-1.5">
                <h2 className="font-hero-display text-[24px] font-semibold leading-[30px] tracking-[-0.015em] text-[var(--color-green-deep)] xl:text-[28px] xl:leading-[34px]">
                  {card.titleStart}
                  <span
                    className={
                      card.accentRed ? "text-[var(--color-red)]" : undefined
                    }
                  >
                    {card.titleAccent}
                  </span>
                </h2>
                <p className="text-[15px] leading-[24px] text-[var(--color-muted)]">
                  {card.description}
                </p>
              </div>
              <div>
                <span
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5 ${card.arrowClass}`}
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </div>

            <FloatingIllustration
              distance={5}
              duration={3.8 + idx * 0.45}
              delay={idx * 0.35}
              rotate={idx === 1 ? -1.8 : 1.6}
              className="relative h-36 w-36 shrink-0 xl:h-36 xl:w-32"
            >
              <Image
                src={card.image}
                alt={card.alt}
                fill
                sizes="144px"
                className="object-contain drop-shadow-[0_10px_16px_rgba(41,39,33,0.12)] transition-transform duration-300 group-hover:scale-[1.08] group-hover:-rotate-2"
              />
            </FloatingIllustration>
          </Link>
        ))}
      </StaggerChildren>
    </section>
  );
}
