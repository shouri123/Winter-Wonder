"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";
import { useStoredState } from "@/lib/useStoredState";

interface MotionPreferencesValue {
  reducedMotion: boolean;
  snowEnabled: boolean;
  toggleSnow: () => void;
}

const MotionPreferencesContext = createContext<MotionPreferencesValue>({
  reducedMotion: false,
  snowEnabled: true,
  toggleSnow: () => {},
});

const isBoolean = (v: unknown): v is boolean => typeof v === "boolean";

function subscribeReducedMotion(onChange: () => void): () => void {
  if (typeof window === "undefined" || !window.matchMedia) {
    return () => {};
  }
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function MotionPreferenceProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  const [snowPreference, setSnowPreference] = useStoredState<boolean>(
    "ww:snow-enabled",
    true,
    isBoolean
  );

  useEffect(() => {
    document.documentElement.dataset.reducedMotion = reducedMotion
      ? "true"
      : "false";
  }, [reducedMotion]);

  const toggleSnow = useCallback(() => {
    setSnowPreference((prev) => !prev);
  }, [setSnowPreference]);

  return (
    <MotionPreferencesContext.Provider
      value={{
        reducedMotion,
        snowEnabled: reducedMotion ? false : snowPreference,
        toggleSnow,
      }}
    >
      {children}
    </MotionPreferencesContext.Provider>
  );
}

export function useMotionPreferences() {
  return useContext(MotionPreferencesContext);
}
