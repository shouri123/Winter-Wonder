"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Bookmark, Camera, Compass, Play, Send } from "lucide-react";
import { NAV_LINKS } from "@/components/layout/navLinks";
import { useStoredState } from "@/lib/useStoredState";
import { useToast } from "@/components/ui/ToastProvider";
import { GentleSway } from "@/components/christmas/MotionPrimitives";

const KEEPSAKE_LINKS = [
  { label: "Wish List", href: "/wish-list" },
  { label: "Good Deeds", href: "/good-deeds" },
  { label: "Letters to Santa", href: "/letters" },
  { label: "Track Santa", href: "/track-santa" },
  { label: "Card Studio", href: "/experiences/card-studio" },
  { label: "About", href: "/about" },
] as const;

const isString = (v: unknown): v is string => typeof v === "string";

export function SiteFooter() {
  const [savedReminder, setSavedReminder] = useStoredState<string>(
    "ww:holiday-reminder",
    "",
    isString
  );
  const [inputValue, setInputValue] = useState("");
  const [savedNow, setSavedNow] = useState(false);
  const { showToast } = useToast();

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const cleaned = inputValue.trim();
    if (!cleaned) {
      showToast({
        title: "Write a short holiday note",
        message: "Notes are saved privately on this device (no emails sent).",
        tone: "info",
      });
      return;
    }
    setSavedReminder(cleaned.slice(0, 120));
    setInputValue("");
    setSavedNow(true);
    showToast({
      title: "Saved on this device",
      message: "Your holiday reminder note stays private in your browser.",
      tone: "success",
    });
  };

  return (
    <footer
      id="newsletter-footer"
      className="border-t border-[var(--color-border)] bg-[var(--color-surface-warm)] text-[var(--color-ink)]"
    >
      <div className="mx-auto max-w-7xl space-y-7 px-5 pt-10 pb-20 sm:px-6 md:px-8 lg:px-10 lg:pb-14">
        {/* Main Row: Waving Santa Cutout, Local Note Form, and Quick Icon Shortcuts */}
        <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">
          <div className="flex items-center gap-4">
            <GentleSway
              degrees={3}
              duration={3.6}
              origin="50% 90%"
              className="relative h-20 w-24 shrink-0"
            >
              <Image
                src="/images/home-reference/footer-santa.webp"
                alt="Santa Claus smiling and waving beside a tiny globe"
                fill
                sizes="96px"
                className="object-contain object-bottom drop-shadow-[0_6px_12px_rgba(41,39,33,0.12)]"
              />
            </GentleSway>
            <div className="space-y-0.5">
              <h2 className="font-hero-display text-[24px] font-semibold leading-[30px] tracking-[-0.015em] text-[var(--color-green-deep)] md:text-[28px] md:leading-[34px]">
                Stay Updated with Santa!
              </h2>
              <p className="text-sm leading-snug text-[var(--color-muted)]">
                {savedReminder
                  ? `Saved locally: “${savedReminder}”`
                  : "Save a holiday reminder note privately on this device."}
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex w-full items-center gap-1 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] p-1 shadow-xs lg:w-auto lg:min-w-[390px]"
          >
            <label htmlFor="holiday-note-input" className="sr-only">
              Holiday reminder note (saved locally)
            </label>
            <input
              id="holiday-note-input"
              type="text"
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                if (savedNow) setSavedNow(false);
              }}
              placeholder="Write a holiday note..."
              className="min-w-0 flex-1 border-0 bg-transparent px-4 py-2 text-[15px] text-[var(--color-ink)] placeholder:text-[var(--color-muted)] focus:outline-none focus:ring-0"
            />
            <button
              type="submit"
              className="inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-[var(--color-red)] px-5 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-red-deep)]"
            >
              <span>{savedNow ? "Saved!" : "Save Note"}</span>
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/about"
              aria-label="About Winter Wonder"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-green-deep)] text-white transition-colors duration-150 hover:bg-[var(--color-red)]"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/create"
              aria-label="Open Creative Studio"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-green-deep)] text-white transition-colors duration-150 hover:bg-[var(--color-red)]"
            >
              <Camera className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/arcade"
              aria-label="Open Christmas Arcade"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-green-deep)] text-white transition-colors duration-150 hover:bg-[var(--color-red)]"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/journey"
              aria-label="Open My Christmas Journey"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-red)] text-white transition-colors duration-150 hover:bg-[var(--color-red-deep)]"
            >
              <Bookmark className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Inline Links & Honest Local-Storage Line inside the Same Footer Surface */}
        <div className="flex flex-col items-center justify-between gap-2 border-t border-[var(--color-border)] pt-5 text-xs text-[var(--color-muted)] xl:flex-row">
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-x-3.5 gap-y-0.5 xl:justify-start"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-11 items-center whitespace-nowrap font-medium text-[var(--color-green-deep)] transition-colors hover:text-[var(--color-red)]"
              >
                {item.label}
              </Link>
            ))}
            <span aria-hidden="true" className="hidden text-[var(--color-border-strong)] sm:inline">
              ·
            </span>
            {KEEPSAKE_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-11 items-center whitespace-nowrap transition-colors hover:text-[var(--color-red)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <p className="shrink-0 whitespace-nowrap text-center xl:text-right">
            © 2026 Winter Wonder · Private device-local storage
          </p>
        </div>
      </div>
    </footer>
  );
}
