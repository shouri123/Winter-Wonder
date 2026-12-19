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
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface-warm)] py-16 text-[var(--color-ink)]">
      <div className="atlas-container">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center gap-2.5 text-[var(--color-green)]"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-green)] text-white">
                <TreePine className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-display text-2xl text-[var(--color-green)]">
                North Pole · Winter Wonder
              </span>
            </Link>
            <p className="prose-measure text-sm leading-relaxed text-[var(--color-muted)]">
              An interactive Christmas world of stories, traditions, parlour
              games, and personal keepsakes—built cleanly with zero accounts and
              private browser storage.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-sans text-sm font-semibold text-[var(--color-green)]">
              Explore Destinations
            </h2>
            <ul className="mt-3 space-y-0.5">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center pr-3 text-sm text-[var(--color-muted)] transition-colors hover:text-[var(--color-red)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-sans text-sm font-semibold text-[var(--color-green)]">
              Keepsakes &amp; Rituals
            </h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-0.5">
              {KEEPSAKE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center pr-2 text-sm text-[var(--color-muted)] transition-colors hover:text-[var(--color-red)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-[var(--color-muted)]">
              Wish Lists, Good Deeds, Letters, Explorer XP, and Snow Globes stay
              privately on this device. Route preview markers denote
              demonstration stops.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-[var(--color-border)] pt-6 text-xs text-[var(--color-muted)] sm:flex-row sm:items-center">
          <p>© 2026 North Pole — Winter Wonder. White-First Seasonal Edition.</p>
          <p>Christmas 2026 countdown anchored to your local timezone</p>
        </div>
      </div>
    </footer>
  );
}
