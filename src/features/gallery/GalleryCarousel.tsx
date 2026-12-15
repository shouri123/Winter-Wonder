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
        <p className="text-sm text-[var(--np-pine-muted)]">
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
      className="focus-visible:outline-2"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--np-crimson)]">
            Visual Plates · Curated Winter Scenes
          </p>
          <h3 className="mt-1 font-editorial text-3xl text-[var(--np-pine-ink)] md:text-4xl">
            Scenes along the ridge
          </h3>
        </div>

        <div className="flex items-center gap-3">
          <span className="mr-1 font-mono text-sm text-[var(--np-pine-muted)]">
            {activeIndex + 1} / {items.length}
          </span>
          <button
            type="button"
            onClick={() => goToIndex(activeIndex - 1)}
            aria-label="Previous image"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--np-pine-ink)]/25 bg-white text-[var(--np-pine-ink)] transition-colors hover:bg-[var(--np-pine-ink)] hover:text-white"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => goToIndex(activeIndex + 1)}
            aria-label="Next image"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--np-pine-ink)]/25 bg-white text-[var(--np-pine-ink)] transition-colors hover:bg-[var(--np-pine-ink)] hover:text-white"
          >
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-t border-[var(--np-rule)] pt-3">
        <p className="font-editorial text-2xl text-[var(--np-crimson)]">
          {current.title}
        </p>
        <p className="font-mono text-xs text-[var(--np-pine-muted)]">
          {current.coordinates} · {current.credit}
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
              className={`w-[80vw] shrink-0 snap-start cursor-pointer overflow-hidden rounded-[var(--radius-card)] border transition-colors sm:w-[420px] lg:w-[480px] ${
                isSelected
                  ? "border-[var(--np-crimson)] bg-white shadow-md"
                  : "border-[var(--np-rule)] bg-white/80 opacity-85 hover:opacity-100"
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
                  <span className="font-editorial text-xl text-[var(--np-pine-ink)]">
                    {item.title}
                  </span>
                  <span className="font-mono text-xs text-[var(--np-crimson)]">
                    {item.subtitle}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-[var(--np-pine-muted)]">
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
