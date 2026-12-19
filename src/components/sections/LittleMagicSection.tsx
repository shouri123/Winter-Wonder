import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const MAGIC_EXPERIENCES = [
  {
    id: "letters",
    title: "Write a Letter to Santa",
    description:
      "Compose a thoughtful note on warm North Pole stationery and seal it cleanly inside an illustrated crimson envelope.",
    cta: "Open Stationery Desk",
    href: "/letters",
    image: "/images/wonderland/letters-stationery.webp",
    alt: "Red cast-iron North Pole postbox with wax-sealed cream letters and holly",
    imageClass: "object-contain p-3",
    surfaceClass: "bg-[var(--color-surface-warm)] border-[var(--color-border)]",
  },
  {
    id: "wish-list",
    title: "Create Your Christmas Wish List",
    description:
      "Keep a private gift ledger across books, crafts, and seasonal surprises organised cleanly right in your browser.",
    cta: "Open Wish List",
    href: "/wish-list",
    image: "/images/wonderland/wishlist-santa.webp",
    alt: "Father Christmas reading a green ledger beside an illuminated evergreen tree",
    imageClass: "object-contain p-2",
    surfaceClass: "bg-[var(--color-surface)] border-[var(--color-border-strong)]",
  },
  {
    id: "good-deeds",
    title: "Spread Some Kindness",
    description:
      "Discover gentle winter kindness prompts, record daily acts of care, and light ornaments across your tree.",
    cta: "Open Kindness Tracker",
    href: "/good-deeds",
    image: "/images/wonderland/good-deeds-tree.webp",
    alt: "Two children hanging golden and crimson ornaments onto a snowy pine tree",
    imageClass: "object-contain p-2",
    surfaceClass: "bg-[var(--color-green-soft)]/50 border-[var(--color-border)]",
  },
] as const;

export function LittleMagicSection() {
  return (
    <section
      id="little-magic"
      aria-labelledby="little-magic-heading"
      className="bg-[var(--color-page)] py-20 text-[var(--color-ink)] md:py-28"
    >
      <div className="atlas-container space-y-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-[var(--color-red)]">
            Quiet Seasonal Rituals
          </p>
          <h2
            id="little-magic-heading"
            className="mt-1 font-display text-[var(--color-green)]"
            style={{ fontSize: "var(--type-section)" }}
          >
            A Little Christmas Magic
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--color-muted)]">
            Three personal keepsakes to craft this winter—each stored privately
            on your own device without sign-ups or noise.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {MAGIC_EXPERIENCES.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={`group flex min-h-11 flex-col justify-between rounded-[var(--radius-feature)] border p-6 shadow-[var(--shadow-soft)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-hover)] ${item.surfaceClass}`}
            >
              <div className="space-y-5">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className={`transition-transform duration-300 group-hover:scale-[1.03] ${item.imageClass}`}
                  />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display text-2xl text-[var(--color-green)] md:text-[1.75rem]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[var(--color-border)] pt-4">
                <span className="text-sm font-semibold text-[var(--color-green)] group-hover:text-[var(--color-red)]">
                  {item.cta}
                </span>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-surface)] text-[var(--color-green)] shadow-xs transition-colors group-hover:bg-[var(--color-red)] group-hover:text-white">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

