import React from "react";
import Link from "next/link";
import { Snowflake } from "lucide-react";
import { NAV_LINKS } from "@/components/layout/navLinks";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--np-midnight-deep)] py-14 text-[var(--np-snow)]">
      <div className="atlas-container">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--np-crimson)] text-white">
                <Snowflake className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-display text-2xl text-[var(--np-gold)]">
                North Pole · Winter Wonder 2026
              </span>
            </div>
            <p className="prose-measure mt-4 text-sm leading-relaxed text-[var(--np-snow-muted)]">
              An all-ages winter wonderland uniting North Pole storytelling,
              playable holiday mini-games, global Almanac traditions, and a
              keepsake Card Studio.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[var(--np-gold)]">
              Wonderland Stations
            </h2>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[var(--np-snow-muted)] transition-colors hover:text-[var(--np-gold)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/experiences"
                  className="text-sm text-[var(--np-snow-muted)] transition-colors hover:text-[var(--np-gold)]"
                >
                  All Experiences
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[var(--np-gold)]">
              Local-First Promise
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--np-snow-muted)]">
              No user accounts, no cloud wish transmission, and no fake checkout.
              Good deeds, arcade high scores, saved wishes, postcards, and card
              drafts remain privately on your device.
            </p>
            <p className="mt-4 font-mono text-xs text-[var(--np-evergreen-bright)]">
              66°33&apos;N · North Pole Midnight &amp; Almanac Parchment
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-[var(--color-border)] pt-6 text-xs text-[var(--np-snow-muted)] sm:flex-row sm:items-center">
          <p>© 2026 Winter Wonder Atlas. Crafted for warm winter nights.</p>
          <p>Target milestone: December 25, 2026 · Local timezones respected</p>
        </div>
      </div>
    </footer>
  );
}
