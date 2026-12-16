import React from "react";
import Link from "next/link";
import { TreePine } from "lucide-react";
import { NAV_LINKS } from "@/components/layout/navLinks";

const KEEPSAKE_LINKS = [
  { label: "Wish List", href: "/wish-list" },
  { label: "Good Deeds", href: "/good-deeds" },
  { label: "Letters to Santa", href: "/letters" },
  { label: "Track Santa", href: "/track-santa" },
  { label: "Card Studio", href: "/experiences/card-studio" },
  { label: "About", href: "/about" },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface-warm)] py-14 text-[var(--color-ink)]">
      <div className="atlas-container">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-green)] text-white">
                <TreePine className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-display text-2xl text-[var(--color-green)]">
                North Pole, Winter Wonder 2026
              </span>
            </div>
            <p className="prose-measure mt-4 text-sm leading-relaxed text-[var(--color-muted)]">
              Explore Santa&apos;s Village, curate a personal Christmas Wish List,
              celebrate Good Deeds, compose stationery Letters to Santa, and
              explore interactive holiday traditions.
            </p>
          </div>

          <div className="md:col-span-2">
            <h2 className="font-sans text-sm font-semibold text-[var(--color-green)]">
              Wonderland
            </h2>
            <ul className="mt-3 space-y-1">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 min-w-11 items-center pr-2 text-sm text-[var(--color-muted)] transition-colors hover:text-[var(--color-red)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-sans text-sm font-semibold text-[var(--color-green)]">
              Keepsakes &amp; Routes
            </h2>
            <ul className="mt-3 space-y-1">
              {KEEPSAKE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 min-w-11 items-center pr-2 text-sm text-[var(--color-muted)] transition-colors hover:text-[var(--color-red)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-sans text-sm font-semibold text-[var(--color-green)]">
              Privacy &amp; Local Storage
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
              Designed cleanly with no accounts, no email collection, and no
              hidden tracking. Your Wish List, Good Deeds, Letters, Explorer XP,
              and Card Studio drafts remain privately on this device.
            </p>
            <p className="mt-3 text-xs font-medium text-[var(--color-green)]">
              Route map features clearly label demonstration stops separately from
              live telemetry.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-[var(--color-border)] pt-6 text-xs text-[var(--color-muted)] sm:flex-row sm:items-center">
          <p>© 2026 North Pole — Winter Wonder. White-First Seasonal Edition.</p>
          <p>Target milestone: December 25, 2026 in your local timezone</p>
        </div>
      </div>
    </footer>
  );
}
