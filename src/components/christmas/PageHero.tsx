import React from "react";
import Image from "next/image";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  accentWord?: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  imageAspectClass?: string;
  imageClassName?: string;
  actions?: React.ReactNode;
  badge?: React.ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  accentWord,
  description,
  imageSrc,
  imageAlt,
  imageAspectClass = "aspect-[4/3]",
  imageClassName = "object-cover",
  actions,
  badge,
}: PageHeroProps) {
  return (
    <section className="border-b border-[var(--color-border)] bg-[var(--color-page)] py-12 md:py-16">
      <div className="atlas-container">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface-warm)] px-3.5 py-1 text-xs font-semibold text-[var(--color-green)]">
                {eyebrow}
              </span>
              {badge}
            </div>

            <h1
              className="font-display text-[var(--color-green)]"
              style={{ fontSize: "var(--type-hero)" }}
            >
              {title}{" "}
              {accentWord ? (
                <span className="text-[var(--color-red)]">{accentWord}</span>
              ) : null}
            </h1>

            <p className="prose-measure text-base leading-relaxed text-[var(--color-muted)] md:text-lg">
              {description}
            </p>

            {actions ? (
              <div className="flex flex-wrap items-center gap-3 pt-1">
                {actions}
              </div>
            ) : null}
          </div>

          <div className="lg:col-span-6">
            <div
              className={`relative w-full overflow-hidden rounded-[var(--radius-feature)] border border-[var(--color-border)] bg-[var(--color-surface)] ${imageAspectClass}`}
            >
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className={imageClassName}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
