"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  Snowflake,
  Sparkles,
  TreePine,
  X,
} from "lucide-react";
import { NAV_GROUPS } from "@/components/layout/navLinks";
import { AudioController } from "@/features/audio/AudioController";
import { useWonderlandProgress } from "@/features/progress/WonderlandProgressProvider";
import { useMotionPreferences } from "@/lib/preferences";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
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
    if (!openGroup) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) {
        setOpenGroup(null);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        const prev = openGroup;
        setOpenGroup(null);
        triggerRefs.current[prev]?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openGroup]);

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

  const isTransparent = !scrolled;

  const checkActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const isGroupActive = (groupId: string) => {
    const group = NAV_GROUPS.find((g) => g.id === groupId);
    return group ? group.items.some((item) => checkActive(item.href)) : false;
  };

  return (
    <header
      data-transparent={isTransparent ? "true" : "false"}
      className={`fixed inset-x-0 top-0 border-b transition-all duration-200 ${
        menuOpen ? "z-50" : "z-40"
      } ${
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
              Winter Wonder
            </span>
            <span className="hidden text-[11px] font-medium text-[var(--color-muted)] sm:block">
              Christmas Wonderland
            </span>
          </span>
        </Link>

        <nav
          ref={navRef}
          aria-label="Primary"
          className="hidden items-center gap-1 lg:flex xl:gap-2"
        >
          <Link
            href="/"
            aria-current={checkActive("/") ? "page" : undefined}
            className={`inline-flex min-h-11 items-center whitespace-nowrap border-b-2 px-2.5 text-[13px] font-medium transition-colors xl:text-sm ${
              checkActive("/")
                ? "border-[var(--color-red)] text-[var(--color-red)]"
                : "border-transparent text-[var(--color-ink)] hover:text-[var(--color-green)]"
            }`}
          >
            Home
          </Link>

          <Link
            href="/arcade"
            aria-current={checkActive("/arcade") ? "page" : undefined}
            className={`inline-flex min-h-11 items-center whitespace-nowrap border-b-2 px-2.5 text-[13px] font-medium transition-colors xl:text-sm ${
              checkActive("/arcade")
                ? "border-[var(--color-red)] text-[var(--color-red)]"
                : "border-transparent text-[var(--color-ink)] hover:text-[var(--color-green)]"
            }`}
          >
            Arcade
          </Link>

          {NAV_GROUPS.map((group) => {
            const expanded = openGroup === group.id;
            const active = isGroupActive(group.id);
            const panelId = `nav-group-panel-${group.id}`;
            return (
              <div key={group.id} className="relative">
                <button
                  ref={(el) => {
                    triggerRefs.current[group.id] = el;
                  }}
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  onClick={() =>
                    setOpenGroup((prev) => (prev === group.id ? null : group.id))
                  }
                  className={`inline-flex min-h-11 cursor-pointer items-center gap-1 whitespace-nowrap border-b-2 px-2.5 text-[13px] font-medium transition-colors xl:text-sm ${
                    active || expanded
                      ? "border-[var(--color-red)] text-[var(--color-red)]"
                      : "border-transparent text-[var(--color-ink)] hover:text-[var(--color-green)]"
                  }`}
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-3.5 w-3.5 transition-transform duration-150 ${
                      expanded ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  id={panelId}
                  hidden={!expanded}
                  className="absolute left-0 top-full mt-2 w-72 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-2 shadow-[var(--shadow-card)]"
                >
                  <ul className="space-y-0.5">
                    {group.items.map((item) => {
                      const itemActive = checkActive(item.href);
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            aria-current={itemActive ? "page" : undefined}
                            onClick={() => setOpenGroup(null)}
                            className={`flex min-h-11 flex-col justify-center rounded-[var(--radius-tight)] px-3 py-2 transition-colors ${
                              itemActive
                                ? "bg-[var(--color-red-soft)] text-[var(--color-red)]"
                                : "text-[var(--color-ink)] hover:bg-[var(--color-surface-warm)]"
                            }`}
                          >
                            <span className="text-sm font-semibold">
                              {item.label}
                            </span>
                            {item.description ? (
                              <span className="text-xs text-[var(--color-muted)]">
                                {item.description}
                              </span>
                            ) : null}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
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
              Winter Wonder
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

          <nav aria-label="Mobile primary" className="mt-5 space-y-6 pb-8">
            <div className="flex flex-col gap-1 border-b border-[var(--color-border)] pb-4">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className={`flex min-h-11 items-center rounded-[var(--radius-tight)] px-2 font-display text-2xl ${
                  checkActive("/")
                    ? "text-[var(--color-red)]"
                    : "text-[var(--color-green)] hover:text-[var(--color-red)]"
                }`}
              >
                Home
              </Link>
              <Link
                href="/arcade"
                onClick={() => setMenuOpen(false)}
                className={`flex min-h-11 items-center rounded-[var(--radius-tight)] px-2 font-display text-2xl ${
                  checkActive("/arcade")
                    ? "text-[var(--color-red)]"
                    : "text-[var(--color-green)] hover:text-[var(--color-red)]"
                }`}
              >
                Arcade
              </Link>
            </div>

            {NAV_GROUPS.map((group) => (
              <div key={group.id} className="space-y-1.5">
                <p className="px-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-muted)]">
                  {group.label}
                </p>
                <div className="flex flex-col gap-0.5">
                  {group.items.map((item) => {
                    const isActive = checkActive(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className={`flex min-h-11 items-center justify-between rounded-[var(--radius-tight)] px-2 py-2 text-base font-medium transition-colors ${
                          isActive
                            ? "bg-[var(--color-red-soft)] text-[var(--color-red)]"
                            : "text-[var(--color-green-deep)] hover:bg-[var(--color-surface-warm)]"
                        }`}
                      >
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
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
