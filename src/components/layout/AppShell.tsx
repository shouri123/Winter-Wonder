"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { MotionPreferenceProvider } from "@/lib/preferences";
import { ToastProvider } from "@/components/ui/ToastProvider";
import { WonderlandProgressProvider } from "@/features/progress/WonderlandProgressProvider";
import { AudioProvider } from "@/features/audio/AudioProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingRadioPlayer } from "@/components/layout/FloatingRadioPlayer";
import { SnowfallCanvas } from "@/features/snowfall/SnowfallCanvas";
import { WinterWonderPreloader } from "@/components/layout/WinterWonderPreloader";

const FULL_BLEED_HERO_ROUTES = new Set(["/", "/village", "/good-deeds"]);

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const hasFullBleedHero = FULL_BLEED_HERO_ROUTES.has(pathname);

  return (
    <MotionPreferenceProvider>
      <ToastProvider>
        <WonderlandProgressProvider>
          <AudioProvider>
            <WinterWonderPreloader />
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[var(--radius-tight)] focus:bg-[var(--np-gold)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--np-gold-ink)]"
            >
              Skip to main content
            </a>
            <SnowfallCanvas />
            <div className="relative z-20 flex min-h-screen flex-col">
              <SiteHeader />
              <main
                id="main-content"
                className={hasFullBleedHero ? "flex-1" : "flex-1 pt-14 md:pt-20"}
              >
                {children}
              </main>
              <SiteFooter />
              <FloatingRadioPlayer />
            </div>
          </AudioProvider>
        </WonderlandProgressProvider>
      </ToastProvider>
    </MotionPreferenceProvider>
  );
}
