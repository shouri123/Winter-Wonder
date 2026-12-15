"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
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
      setScrolled(window.scrollY > 24);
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
      className={`sticky top-0 z-40 border-b border-[var(--line)] transition-[background-color] duration-150 ${
        scrolled || pathname !== "/"
          ? "bg-[var(--ground)]/95 backdrop-blur-md"
          : "bg-[var(--ground)]/90 backdrop-blur-md"
      }`}
    >
      <div className="atlas-container flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap font-display text-2xl font-extrabold leading-none text-[var(--ink)]"
        >
          North Pole
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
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
                className={`inline-flex min-h-11 items-center border-b-2 text-sm font-semibold transition-[color] duration-150 ${
                  isActive
                    ? "border-[var(--accent)] text-[var(--ink)]"
                    : "border-transparent text-[var(--muted)] hover:text-[var(--ink)]"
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
            className={`np-btn-outline hidden min-h-11 items-center justify-center px-3.5 text-sm font-semibold sm:inline-flex ${
              snowEnabled ? "text-[var(--ink)]" : "text-[var(--muted)]"
            } disabled:cursor-not-allowed disabled:opacity-50`}
          >
            {snowEnabled ? "Snow On" : "Snow Off"}
          </button>

          <AudioController />

          <Link
            href="/experiences/card-studio"
            className="np-btn-outline hidden min-h-11 items-center px-3.5 text-sm font-semibold sm:inline-flex"
          >
            Create a Card
          </Link>

          <button
            ref={menuTriggerRef}
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="np-btn-outline inline-flex min-h-11 min-w-11 items-center justify-center lg:hidden"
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
          className="fixed inset-0 z-50 flex flex-col bg-[var(--ground)] px-6 py-6 text-[var(--ink)] lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-[var(--line)] pb-4">
            <span className="font-display text-2xl font-extrabold text-[var(--ink)]">
              North Pole
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="np-btn-outline inline-flex min-h-11 min-w-11 items-center justify-center"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Mobile primary" className="mt-6 flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-12 items-center border-b border-[var(--line)] font-display text-3xl font-extrabold text-[var(--ink)] transition-[color] duration-150 hover:text-[var(--muted)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto border-t border-[var(--line)] pt-6">
            <Link
              href="/experiences/card-studio"
              onClick={() => setMenuOpen(false)}
              className="np-btn-accent flex min-h-12 w-full items-center justify-center px-5 text-sm font-semibold"
            >
              Create a Card
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
