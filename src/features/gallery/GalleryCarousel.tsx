"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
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
        <p className="text-[14px] text-[var(--muted)]">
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
          <p className="text-[14px] text-[var(--muted)]">
            Visual Plates, Curated Winter Scenes
          </p>
          <h3 className="mt-1 font-display text-4xl font-extrabold text-[var(--ink)]">
            Scenes along the ridge
          </h3>
        </div>

        <div className="flex items-center gap-3">
          <span className="mr-1 text-[14px] tabular-nums text-[var(--muted)]">
            {activeIndex + 1} / {items.length}
          </span>
          <button
            type="button"
            onClick={() => goToIndex(activeIndex - 1)}
            aria-label="Previous image"
            className="np-btn-outline inline-flex min-h-11 min-w-11 items-center justify-center px-3 text-[14px] font-semibold"
          >
            Prev
          </button>
          <button
            type="button"
            onClick={() => goToIndex(activeIndex + 1)}
            aria-label="Next image"
            className="np-btn-outline inline-flex min-h-11 min-w-11 items-center justify-center px-3 text-[14px] font-semibold"
          >
            Next
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-t border-[var(--line)] pt-3">
        <p className="font-display text-3xl font-extrabold text-[var(--ink)]">
          {current.title}
        </p>
        <p className="text-[14px] tabular-nums text-[var(--muted)]">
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
              className={`w-[80vw] shrink-0 snap-start cursor-pointer overflow-hidden rounded-[4px] border transition-[border-color] duration-150 sm:w-[420px] lg:w-[480px] ${
                isSelected
                  ? "border-[var(--ink)] bg-[var(--ground)]"
                  : "border-[var(--line)] bg-[var(--ground)] opacity-85 hover:opacity-100"
              }`}
            >
              <div className="relative aspect-[3/2] w-full overflow-hidden">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 80vw, 480px"
                  className="object-cover"
                />
              </div>
              <figcaption className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-2xl font-extrabold text-[var(--ink)]">
                    {item.title}
                  </span>
                  <span className="text-[14px] text-[var(--muted)]">
                    {item.subtitle}
                  </span>
                </div>
                <p className="mt-1.5 text-[14px] text-[var(--muted)]">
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
