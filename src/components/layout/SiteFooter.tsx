import React from "react";
import Link from "next/link";
import { NAV_LINKS } from "@/components/layout/navLinks";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--ground)] py-14 text-[var(--ink)]">
      <div className="atlas-container">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-3xl font-extrabold text-[var(--ink)]">
              North Pole, Winter Wonder 2026
            </p>
            <p className="prose-measure mt-4 text-[17px] leading-[1.55] text-[var(--muted)]">
              Workshop mini-games, global Almanac winter customs, and a
              keepsake Card Studio running locally in your browser.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-sans text-[14px] font-bold text-[var(--ink)]">
              Wonderland Stations
            </h2>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center text-[14px] text-[var(--muted)] transition-[color] duration-150 hover:text-[var(--ink)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/experiences"
                  className="inline-flex min-h-11 items-center text-[14px] text-[var(--muted)] transition-[color] duration-150 hover:text-[var(--ink)]"
                >
                  All Experiences
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-sans text-[14px] font-bold text-[var(--ink)]">
              Local-First Promise
            </h2>
            <p className="mt-4 text-[14px] leading-[1.55] text-[var(--muted)]">
              No user accounts, no cloud wish transmission, and no fake checkout.
              Good deeds, arcade high scores, saved wishes, postcards, and card
              drafts remain privately on your device.
            </p>
            <p className="mt-4 text-[14px] text-[var(--muted)]">
              66°33&apos;N, Workshop Open
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-[var(--line)] pt-6 text-[14px] text-[var(--muted)] sm:flex-row sm:items-center">
          <p>© 2026 Winter Wonder Atlas. Crafted for warm winter nights.</p>
          <p>Target milestone: December 25, 2026, local timezones respected</p>
        </div>
      </div>
    </footer>
  );
}
