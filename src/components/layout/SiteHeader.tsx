"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Snowflake, Sparkles, TreePine, X } from "lucide-react";
import { NAV_LINKS } from "@/components/layout/navLinks";
import { AudioController } from "@/features/audio/AudioController";
import { useWonderlandProgress } from "@/features/progress/WonderlandProgressProvider";
import { useMotionPreferences } from "@/lib/preferences";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);
  const { reducedMotion, snowEnabled, toggleSnow } = useMotionPreferences();
  const { progress, rank } = useWonderlandProgress();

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

  const isHome = pathname === "/";
  const isTransparent = isHome && !scrolled;

  const checkActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      data-transparent={isTransparent ? "true" : "false"}
      className={`${
        isHome ? "fixed inset-x-0 top-0" : "sticky top-0"
      } z-40 border-b transition-all duration-200 ${
        isTransparent
          ? "border-transparent bg-transparent"
          : `border-[var(--color-border)] bg-[var(--color-surface)]/95 backdrop-blur-md ${
              scrolled ? "shadow-[var(--shadow-soft)]" : ""
            }`
      }`}
    >
      <div className="atlas-container flex h-14 items-center justify-between gap-3 md:h-20">
        <Link
          href="/"
          className={`inline-flex min-h-11 shrink-0 items-center gap-2.5 text-[var(--color-green)] transition-all duration-200 ${
            isTransparent
              ? "rounded-full border border-[var(--color-border)]/75 bg-[var(--color-page)]/90 px-3 py-1 shadow-[var(--shadow-soft)] backdrop-blur-sm lg:px-3.5"
              : ""
          }`}
        >
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-red)] text-white">
            <TreePine className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="whitespace-nowrap font-display text-2xl text-[var(--color-green)] sm:text-[26px]">
              North Pole
            </span>
            <span className="hidden text-[11px] font-medium text-[var(--color-muted)] sm:block">
              Christmas Wonderland
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex xl:gap-4">
          {NAV_LINKS.map((item) => {
            const isActive = checkActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex min-h-11 min-w-11 items-center justify-center whitespace-nowrap border-b-2 px-1.5 text-[13px] font-medium transition-colors xl:text-sm ${
                  isActive
                    ? "border-[var(--color-red)] text-[var(--color-red)]"
                    : "border-transparent text-[var(--color-ink)] hover:text-[var(--color-green)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/journey"
            aria-label={`My Christmas Journey: ${rank.title}, ${progress.xp} XP`}
            className={`hidden min-h-11 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors md:inline-flex lg:hidden xl:inline-flex ${
              isTransparent
                ? "border-[var(--color-border-strong)] bg-[var(--color-surface)]/95 text-[var(--color-green)] shadow-[var(--shadow-soft)] backdrop-blur-sm hover:border-[var(--color-red)]"
                : "border-[var(--color-border-strong)] bg-[var(--color-surface-warm)] text-[var(--color-green)] hover:border-[var(--color-red)]"
            }`}
          >
            <Sparkles
              className="h-3.5 w-3.5 shrink-0 text-[var(--color-gold)]"
              aria-hidden="true"
            />
            <span className="whitespace-nowrap font-mono tabular-nums">
              {progress.xp} XP
            </span>
            <span className="hidden whitespace-nowrap text-[var(--color-muted)] xl:inline">
              · {rank.title}
            </span>
          </Link>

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
            className={`hidden min-h-11 min-w-11 items-center justify-center rounded-full border px-3 text-sm transition-colors sm:inline-flex ${
              snowEnabled
                ? "border-[var(--color-green)] bg-[var(--color-green-soft)] text-[var(--color-green)]"
                : "border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-muted)] hover:border-[var(--color-green)]"
            } disabled:cursor-not-allowed disabled:opacity-50`}
          >
            <Snowflake className="h-4 w-4" aria-hidden="true" />
          </button>

          <AudioController />

          <Link
            href="/track-santa"
            className="btn-wonder-primary hidden min-h-11 items-center whitespace-nowrap px-4 text-sm font-semibold sm:inline-flex xl:px-5"
          >
            Track Santa
          </Link>

          <button
            ref={menuTriggerRef}
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink)] lg:hidden"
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
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-[var(--color-page)] px-6 py-6 text-[var(--color-ink)] lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-4">
            <span className="font-display text-2xl text-[var(--color-green)]">
              North Pole
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink)]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Mobile primary" className="mt-6 flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = checkActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex min-h-11 items-center border-b border-[var(--color-border)] px-2 py-2 font-display text-2xl sm:text-3xl ${
                    isActive
                      ? "text-[var(--color-red)]"
                      : "text-[var(--color-green)] hover:text-[var(--color-red)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-auto space-y-3 border-t border-[var(--color-border)] pt-6">
            <Link
              href="/journey"
              onClick={() => setMenuOpen(false)}
              aria-label={`My Christmas Journey: ${rank.title}, ${progress.xp} XP`}
              className="flex min-h-11 w-full items-center justify-between rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface-warm)] px-4 py-2 text-sm font-semibold text-[var(--color-green)] transition-colors hover:border-[var(--color-red)]"
            >
              <span className="inline-flex items-center gap-2">
                <Sparkles
                  className="h-4 w-4 shrink-0 text-[var(--color-gold)]"
                  aria-hidden="true"
                />
                <span>{rank.title}</span>
              </span>
              <span className="font-mono text-xs tabular-nums text-[var(--color-ink)]">
                {progress.xp} XP
              </span>
            </Link>
            <Link
              href="/track-santa"
              onClick={() => setMenuOpen(false)}
              className="btn-wonder-primary flex min-h-12 w-full items-center justify-center px-5 text-sm font-semibold"
            >
              Track Santa
            </Link>
            <Link
              href="/experiences/card-studio"
              onClick={() => setMenuOpen(false)}
              className="btn-wonder-secondary flex min-h-12 w-full items-center justify-center px-5 text-sm font-semibold"
            >
              Card Studio
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
