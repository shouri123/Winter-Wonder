"use client";

import React from "react";
import { MotionPreferenceProvider } from "@/lib/preferences";
import { ToastProvider } from "@/components/ui/ToastProvider";
import { WonderlandProgressProvider } from "@/features/progress/WonderlandProgressProvider";
import { AudioProvider } from "@/features/audio/AudioProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingRadioPlayer } from "@/components/layout/FloatingRadioPlayer";
import { SnowfallCanvas } from "@/features/snowfall/SnowfallCanvas";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <MotionPreferenceProvider>
      <ToastProvider>
        <WonderlandProgressProvider>
          <AudioProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[var(--radius-tight)] focus:bg-[var(--np-gold)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--np-gold-ink)]"
            >
              Skip to main content
            </a>
            <SnowfallCanvas />
            <div className="relative z-20 flex min-h-screen flex-col">
              <SiteHeader />
              <main id="main-content" className="flex-1">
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
