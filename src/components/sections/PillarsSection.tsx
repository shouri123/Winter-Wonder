import React from "react";
import Image from "next/image";
import { ArrowRight, Compass } from "lucide-react";

const PILLARS = [
  {
    id: "traditions",
    eyebrow: "Learn Christmas History",
    title: "Traditions & Lore",
    description:
      "Explore how evergreen trees, lantern walks, and winter feasts became cherished rituals across six cultures.",
    cta: "Explore Stories",
    href: "#almanac",
    image: "/images/pillars/cottage.webp",
    alt: "Cozy snow-covered Christmas timber cottage glowing with amber windows among evergreen pines",
    cardClass:
      "bg-[#1A4331] border-[#A1D1B7]/35 text-[#E6F4EC] hover:border-[var(--np-gold)]",
    eyebrowClass: "text-[#A1D1B7]",
    descClass: "text-[#E6F4EC]/90",
  },
  {
    id: "arcade",
    eyebrow: "Mini-Game Arcade",
    title: "Workshop Dash & Trivia",
    description:
      "Catch falling starlight gifts, match Nordic ornaments, and earn bonus points in Christmas lore trivia.",
    cta: "Play Now",
    href: "#arcade",
    image: "/images/pillars/gifts.webp",
    alt: "Plush crimson velvet Christmas gift box tied with a warm satin gold ribbon in Santa's workshop",
    cardClass:
      "bg-[#A41E22] border-[#FFB3AD]/35 text-white hover:border-[var(--np-gold)]",
    eyebrowClass: "text-[var(--np-gold)]",
    descClass: "text-white/90",
  },
  {
    id: "memories",
    eyebrow: "Community & Map",
    title: "Share Your Experience",
    description:
      "Pin a winter memory from your city onto the community wall or seal a seasonal wish for Santa's postbox.",
    cta: "Open Story Wall",
    href: "#memories",
    image: "/images/pillars/snowglobe.webp",
    alt: "Crystal snowglobe holding a glowing miniature evergreen tree and cottage against deep midnight blue",
    cardClass:
      "bg-[#172031]/90 backdrop-blur-md border-[var(--color-border)] text-[var(--np-snow)] hover:border-[var(--np-gold)]",
    eyebrowClass: "text-[var(--np-gold)]",
    descClass: "text-[var(--np-snow-muted)]",
  },
] as const;

export function PillarsSection() {
  return (
    <section
      id="pillars"
      className="bg-[var(--np-midnight)] py-16 text-[var(--np-snow)] md:py-20"
    >
      <div className="atlas-container">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2
              className="font-display leading-tight text-[var(--np-snow)]"
              style={{ fontSize: "var(--type-display-md)" }}
            >
              Three Ways to Celebrate
            </h2>
            <p className="mt-2 max-w-prose text-sm text-[var(--np-snow-muted)] md:text-base">
              Learn global holiday lore, jump into a playable workshop
              mini-game, or share your family&apos;s winter story.
            </p>
          </div>
          <span
            role="status"
            className="inline-flex items-center gap-2 self-start rounded-full border border-[var(--np-gold)]/35 bg-[#724D00]/70 px-3.5 py-1.5 text-xs font-semibold text-[#FFEEDA] md:self-auto"
          >
            <Compass className="h-3.5 w-3.5 text-[var(--np-gold)]" aria-hidden="true" />
            6 Global Traditions &amp; 2 Mini-Games Live
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PILLARS.map((pillar) => (
            <a
              key={pillar.id}
              href={pillar.href}
              className={`group flex flex-col justify-between gap-5 rounded-[var(--radius-feature)] border p-6 shadow-xl transition-all duration-200 hover:-translate-y-1 ${pillar.cardClass}`}
            >
              <div className="flex flex-col gap-4">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-card)] border border-white/15">
                  <Image
                    src={pillar.image}
                    alt={pillar.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div>
                  <span
                    className={`font-mono text-xs uppercase tracking-wider ${pillar.eyebrowClass}`}
                  >
                    {pillar.eyebrow}
                  </span>
                  <h3 className="mt-1 font-display text-2xl">{pillar.title}</h3>
                </div>
                <p className={`text-sm leading-relaxed ${pillar.descClass}`}>
                  {pillar.description}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-white/15 pt-4">
                <span className="text-sm font-semibold text-[var(--np-gold)]">
                  {pillar.cta}
                </span>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--np-gold)]/50 text-[var(--np-gold)] transition-colors group-hover:bg-[var(--np-gold)] group-hover:text-[var(--np-gold-ink)]">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
