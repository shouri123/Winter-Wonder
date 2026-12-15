import React from "react";
import Image from "next/image";

export function PillarsSection() {
  return (
    <section
      id="pillars"
      className="border-b border-[var(--line)] bg-[var(--ground)] pt-20 pb-16 text-[var(--ink)] md:pt-28 md:pb-24"
    >
      <div className="atlas-container space-y-14">
        {/* Heading Band: Gives "6 Global Traditions & 2 Mini-Games Live" primary prominence */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <h2
              className="font-display font-extrabold text-[var(--ink)]"
              style={{
                fontSize: "var(--type-section)",
                lineHeight: 0.92,
                letterSpacing: 0,
              }}
            >
              Three Ways to Celebrate
            </h2>
          </div>

          <div className="lg:col-span-6">
            <p
              role="status"
              className="font-display text-4xl font-extrabold leading-[0.95] text-[var(--ink)] sm:text-5xl"
            >
              6 Global Traditions &amp; 2 Mini-Games Live
            </p>
            <p className="mt-3 max-w-prose text-[17px] leading-[1.55] text-[var(--muted)]">
              Read documented winter customs across six regions, play workshop
              arcade rounds right in the browser, or save a seasonal memory on
              this device.
            </p>
          </div>
        </div>

        {/* Pair 1: 7 columns (Traditions & Lore) + 5 columns (Workshop Dash & Trivia), unboxed */}
        <div className="grid grid-cols-1 gap-10 border-t border-[var(--line)] pt-10 lg:grid-cols-12">
          <article className="space-y-4 lg:col-span-7">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[4px] border border-[var(--line)]">
              <Image
                src="/images/pillars/cottage.webp"
                alt="Timber winter cabin glowing under spruce trees at dusk"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
            <p className="text-[14px] text-[var(--muted)]">
              Learn Christmas History
            </p>
            <h3 className="font-display text-4xl font-extrabold leading-[0.95] text-[var(--ink)] sm:text-5xl">
              Traditions &amp; Lore
            </h3>
            <p className="max-w-prose text-[17px] leading-[1.55] text-[var(--muted)]">
              Explore how evergreen firs, St. Lucia saffron buns, Las Posadas
              processions, and Icelandic book-giving took shape across six
              countries.
            </p>
            <div>
              <a
                href="#almanac"
                className="inline-flex min-h-11 items-center text-[17px] font-semibold text-[var(--ink)] underline decoration-[var(--line)] underline-offset-4 hover:decoration-[var(--ink)]"
              >
                Explore Stories
              </a>
            </div>
          </article>

          <article className="space-y-4 lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-[var(--line)]">
              <Image
                src="/images/pillars/gifts.webp"
                alt="Crimson gift parcel tied with gold ribbon on a dark workshop bench"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
            <p className="text-[14px] text-[var(--muted)]">Mini-Game Arcade</p>
            <h3 className="font-display text-4xl font-extrabold leading-[0.95] text-[var(--ink)] sm:text-5xl">
              Workshop Dash &amp; Trivia
            </h3>
            <p className="max-w-prose text-[17px] leading-[1.55] text-[var(--muted)]">
              Score 10 points per gift during 20-second Starlight Gift Catcher
              rounds, match Nordic ornament pairs, and answer winter trivia.
            </p>
            <div>
              <a
                href="#arcade"
                className="inline-flex min-h-11 items-center text-[17px] font-semibold text-[var(--ink)] underline decoration-[var(--line)] underline-offset-4 hover:decoration-[var(--ink)]"
              >
                Play Now
              </a>
            </div>
          </article>
        </div>

        {/* Pair 2: Reversed 5 columns (Share Your Experience) + 7 columns (Verified Facts Ledger), unboxed */}
        <div className="grid grid-cols-1 gap-10 border-t border-[var(--line)] pt-10 lg:grid-cols-12">
          <article className="space-y-4 lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-[var(--line)]">
              <Image
                src="/images/pillars/snowglobe.webp"
                alt="Glass globe containing a small snow-dusted evergreen tree"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
            <p className="text-[14px] text-[var(--muted)]">Community &amp; Map</p>
            <h3 className="font-display text-4xl font-extrabold leading-[0.95] text-[var(--ink)] sm:text-5xl">
              Share Your Experience
            </h3>
            <p className="max-w-prose text-[17px] leading-[1.55] text-[var(--muted)]">
              Pin a seasonal memory or write a North Pole wish saved privately in
              your browser, or export a custom greeting card as a 4:5 PNG.
            </p>
            <div>
              <a
                href="#memories"
                className="inline-flex min-h-11 items-center text-[17px] font-semibold text-[var(--ink)] underline decoration-[var(--line)] underline-offset-4 hover:decoration-[var(--ink)]"
              >
                Open Story Wall
              </a>
            </div>
          </article>

          <div className="flex flex-col justify-between gap-6 border-t border-[var(--line)] pt-6 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <div className="space-y-4">
              <p className="text-[14px] text-[var(--muted)]">
                Workshop Kitchen &amp; Stationery Facts
              </p>
              <h3 className="font-display text-4xl font-extrabold leading-[0.95] text-[var(--ink)] sm:text-5xl">
                Warm &amp; Spicy in 10 Min, Crisp &amp; Delicate in 45 Min
              </h3>
              <p className="max-w-prose text-[17px] leading-[1.55] text-[var(--muted)]">
                Every interactive panel works without accounts: high scores,
                good deeds toward 25 acts, seasonal recipes, and 1200x1500 px
                keepsake print downloads stay locally on your device.
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-6 border-t border-[var(--line)] pt-6 text-[14px] sm:grid-cols-3">
              <div>
                <dt className="text-[var(--muted)]">Spiced Latte Prep</dt>
                <dd className="mt-1 text-[17px] font-bold tabular-nums text-[var(--ink)]">
                  Warm &amp; Spicy, 10 min
                </dd>
              </div>
              <div>
                <dt className="text-[var(--muted)]">Peppermint Macarons</dt>
                <dd className="mt-1 text-[17px] font-bold tabular-nums text-[var(--ink)]">
                  Crisp &amp; Delicate, 45 min
                </dd>
              </div>
              <div>
                <dt className="text-[var(--muted)]">Workshop Location</dt>
                <dd className="mt-1 text-[17px] font-bold tabular-nums text-[var(--ink)]">
                  66°33&apos;N, Open
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
