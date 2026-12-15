"use client";

import React from "react";

export function HeroSection() {
  return (
    <section
      id="home"
      className="border-b border-[var(--line)] bg-[var(--ground)] pt-10 pb-12 text-[var(--ink)] md:pt-14 md:pb-16"
    >
      <div className="atlas-container">
        <div className="grid grid-cols-1 gap-x-6 gap-y-8 lg:grid-cols-12">
          {/* Left-aligned Display Headline (One color, one style, no eyebrow badge) */}
          <div className="lg:col-span-11">
            <h1
              className="font-display font-extrabold text-[var(--ink)]"
              style={{
                fontSize: "var(--type-hero)",
                lineHeight: 0.92,
                letterSpacing: 0,
              }}
            >
              North Pole Gift Catcher
            </h1>
          </div>

          {/* Lead Summary & Primary Action */}
          <div className="space-y-6 lg:col-span-7">
            <p className="prose-measure text-[17px] leading-[1.55] text-[var(--muted)]">
              Play a 20-second round inside the North Pole workshop, earn 10
              points for each falling gift caught before it fades, explore six
              regional winter traditions, and bake Warm &amp; Spicy drinks in 10
              min or Crisp &amp; Delicate macarons in 45 min.
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <a
                href="#pillars"
                className="np-btn-accent inline-flex min-h-11 items-center justify-center px-6 py-3 text-[14px] font-semibold"
              >
                Explore the North Pole
              </a>

              <a
                href="#arcade"
                className="inline-flex min-h-11 items-center text-[17px] font-semibold text-[var(--ink)] underline decoration-[var(--line)] underline-offset-4 transition-[color] duration-150 hover:decoration-[var(--ink)]"
              >
                Play Mini-Games
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 lg:flex lg:flex-col lg:justify-end">
            <p className="border-l border-[var(--line)] pl-4 text-[14px] leading-[1.55] text-[var(--muted)]">
              66°33&apos;N, Workshop Open. Everything runs locally in your
              browser with zero accounts or tracking.
            </p>
          </div>

          {/* Uncut Full-Width Frame of the Game (The One Idea on Screen 1, single --field surface) */}
          <div className="first-screen-idea lg:col-span-12">
            <div className="rounded-[4px] border border-[var(--line)] bg-[var(--field)] p-4 text-[var(--on-field)] sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-4">
                <div>
                  <p className="text-[14px] font-semibold text-[var(--ink)]">
                    Starlight Gift Catcher live frame
                  </p>
                  <p className="text-[14px] text-[var(--muted)]">
                    Tap Open Arcade Board to launch the 20-second game, or
                    review the round rules below.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-[14px]">
                  <span className="tabular-nums text-[var(--muted)]">
                    20s round, +10 pts per gift
                  </span>
                  <a
                    href="#arcade"
                    className="np-btn-outline inline-flex min-h-11 shrink-0 whitespace-nowrap items-center px-4 text-[14px] font-semibold"
                  >
                    Open Arcade Board
                  </a>
                </div>
              </div>

              {/* Plain Proportional Capture Frame Until Real Owner Screen Capture Arrives */}
              <div className="mt-4 flex min-h-[240px] flex-col items-start justify-between rounded-[4px] border border-[var(--line)] bg-[var(--ground)] p-6 sm:min-h-[300px]">
                <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-12">
                  <div className="space-y-2 md:col-span-7">
                    <p className="text-[14px] font-semibold text-[var(--ink)]">
                      Gap: Full-width uncut capture of an active round
                    </p>
                    <p className="max-w-prose text-[14px] leading-[1.55] text-[var(--muted)]">
                      Awaiting your desktop or phone screenshot of Starlight Gift
                      Catcher mid-round with the board, live score, and 20s
                      clock in one uncut frame. Use Open Arcade Board to run the
                      live round in your browser now.
                    </p>
                  </div>

                  <div className="space-y-1 border-t border-[var(--line)] pt-4 text-[14px] text-[var(--muted)] md:col-span-5 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                    <p className="font-semibold text-[var(--ink)]">
                      Confirmed mechanics from the page
                    </p>
                    <p>1. Tap Play Round to start the 20s clock</p>
                    <p>2. Catch glowing gifts within 1,500ms (+10 pts each)</p>
                    <p>3. Answer Christmas Lore Trivia (+5 bonus pts)</p>
                  </div>
                </div>

                <div className="mt-6 flex w-full flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-4 text-[14px]">
                  <span className="text-[var(--muted)]">
                    Unconfirmed details marked as gaps: round-to-round variety,
                    multiplayer/seat count, target hardware.
                  </span>
                  <a
                    href="#arcade"
                    className="font-semibold text-[var(--ink)] underline decoration-[var(--line)] underline-offset-4 hover:decoration-[var(--ink)]"
                  >
                    Play the live board now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
