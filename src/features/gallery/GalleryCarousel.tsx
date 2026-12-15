"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { GalleryItem } from "@/types/content";

interface GalleryCarouselProps {
  items: GalleryItem[];
}

export function GalleryCarousel({ items }: GalleryCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  if (items.length === 0) {
    return (
      <div id="gallery" className="py-8">
        <p className="text-sm text-[var(--color-muted)]">
          No gallery plates are currently available.
        </p>
      </div>
    );
  }

  const goToIndex = (nextIndex: number) => {
    const bounded = (nextIndex + items.length) % items.length;
    setActiveIndex(bounded);

    const track = trackRef.current;
    const card = track?.children.item(bounded) as HTMLElement | null;
    if (card && typeof card.scrollIntoView === "function") {
      card.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "start",
      });
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goToIndex(activeIndex + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToIndex(activeIndex - 1);
    }
  };

  const current = items[activeIndex];

  return (
    <section
      id="gallery"
      aria-label="Winter Atlas gallery"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
            Visual Plates
          </p>
          <h3 className="mt-1 font-display text-3xl text-[var(--color-green)]">
            Scenes along the ridge
          </h3>
        </div>

        <div className="flex items-center gap-3">
          <span className="mr-1 text-sm font-medium tabular-nums text-[var(--color-muted)]">
            {activeIndex + 1} / {items.length}
          </span>
          <button
            type="button"
            onClick={() => goToIndex(activeIndex - 1)}
            aria-label="Previous image"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-green)] transition-colors hover:border-[var(--color-green)] hover:bg-[var(--color-green)] hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => goToIndex(activeIndex + 1)}
            aria-label="Next image"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-green)] transition-colors hover:border-[var(--color-green)] hover:bg-[var(--color-green)] hover:text-white"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-t border-[var(--color-border)] pt-3">
        <p className="font-display text-2xl text-[var(--color-red)]">
          {current.title}
        </p>
        <p className="text-xs tabular-nums text-[var(--color-muted)]">
          {current.coordinates}, {current.credit}
        </p>
      </div>

      <div
        ref={trackRef}
        className="scrollbar-hide mt-5 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3"
      >
        {items.map((item, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <figure
              key={item.id}
              onClick={() => goToIndex(idx)}
              className={`w-[80vw] shrink-0 snap-start cursor-pointer overflow-hidden rounded-[var(--radius-card)] border bg-[var(--color-surface)] transition-all sm:w-[400px] lg:w-[440px] ${
                isSelected
                  ? "border-[var(--color-green)] shadow-[var(--shadow-soft)]"
                  : "border-[var(--color-border)] opacity-85 hover:opacity-100"
              }`}
            >
              <div className="relative aspect-[3/2] w-full overflow-hidden">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 80vw, 440px"
                  className="object-cover"
                />
              </div>
              <figcaption className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-xl text-[var(--color-green)]">
                    {item.title}
                  </span>
                  <span className="text-xs font-medium text-[var(--color-red)]">
                    {item.subtitle}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-[var(--color-muted)]">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
