"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Snowflake, Sparkles, X } from "lucide-react";
import { NAV_LINKS } from "@/components/layout/navLinks";
import { AudioController } from "@/features/audio/AudioController";
import { useMotionPreferences } from "@/lib/preferences";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);
  const { reducedMotion, snowEnabled, toggleSnow } = useMotionPreferences();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      wasOpenRef.current = true;
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      const firstLink = drawerRef.current?.querySelector<HTMLElement>("a, button");
      firstLink?.focus();

      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          event.preventDefault();
          setMenuOpen(false);
        }
      };

      document.addEventListener("keydown", onKeyDown);
      return () => {
        document.removeEventListener("keydown", onKeyDown);
        document.body.style.overflow = prevOverflow;
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      menuTriggerRef.current?.focus();
    }
    return undefined;
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
        scrolled || pathname !== "/"
          ? "border-[var(--color-border)] bg-[var(--np-midnight)]/92 backdrop-blur-md"
          : "border-[var(--color-border)]/60 bg-[var(--np-midnight)]/85 backdrop-blur-md"
      }`}
    >
      <div className="atlas-container flex h-16 items-center justify-between gap-3 md:h-20">
        <Link
          href="/"
          className="inline-flex min-h-11 shrink-0 items-center gap-2.5 text-[var(--np-snow)] transition-opacity hover:opacity-90"
        >
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--np-crimson)] text-white shadow-md">
            <Snowflake className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="whitespace-nowrap font-display text-lg text-[var(--np-gold)] sm:text-xl">
              North Pole
            </span>
            <span className="hidden text-[10px] font-medium uppercase tracking-widest text-[var(--np-snow-muted)] sm:block">
              Winter Wonder 2026
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/experiences/card-studio"
                ? pathname.startsWith("/experiences")
                : pathname === "/" && item.href === "/#home";
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`border-b-2 pb-1 text-sm font-semibold transition-colors ${
                  isActive
                    ? "border-[var(--np-crimson)] text-[var(--np-gold)]"
                    : "border-transparent text-[var(--np-snow-muted)] hover:text-[var(--np-gold)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleSnow}
            disabled={reducedMotion}
            aria-pressed={snowEnabled}
            aria-label={
              reducedMotion
                ? "Snowfall disabled by reduced motion setting"
                : snowEnabled
                ? "Pause ambient snowfall"
                : "Enable ambient snowfall"
            }
            className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border px-3 text-sm transition-colors ${
              snowEnabled
                ? "border-[var(--color-gold-border)] bg-[var(--np-surface)] text-[var(--np-gold)]"
                : "border-[var(--color-border)] text-[var(--np-snow-muted)] hover:border-[var(--np-gold)]/50"
            } disabled:cursor-not-allowed disabled:opacity-50`}
          >
            <Snowflake className="h-4 w-4" aria-hidden="true" />
          </button>

          <AudioController />

          <Link
            href="/experiences/card-studio"
            className="hidden min-h-11 items-center gap-2 rounded-full border border-[var(--np-gold)]/55 bg-[var(--np-surface)] px-4 text-xs font-semibold text-[var(--np-gold)] transition-colors hover:bg-[var(--np-gold)] hover:text-[var(--np-gold-ink)] sm:inline-flex"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Create a Card
          </Link>

          <button
            ref={menuTriggerRef}
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--np-snow)] transition-colors hover:border-[var(--np-gold)] lg:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div
          id="mobile-nav-drawer"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex flex-col bg-[var(--np-midnight-deep)] px-6 py-6 text-[var(--np-snow)] lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-4">
            <span className="font-display text-2xl text-[var(--np-gold)]">
              North Pole Atlas
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--np-snow)] hover:border-[var(--np-gold)]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Mobile primary" className="mt-8 flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-12 items-center rounded-[var(--radius-card)] px-3 font-display text-2xl text-[var(--np-snow)] transition-colors hover:bg-[var(--np-surface)] hover:text-[var(--np-gold)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto border-t border-[var(--color-border)] pt-6">
            <Link
              href="/experiences/card-studio"
              onClick={() => setMenuOpen(false)}
              className="snow-cta flex min-h-12 w-full items-center justify-center rounded-full bg-[var(--np-crimson)] px-5 font-semibold text-white"
            >
              Create a Keepsake Card
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
