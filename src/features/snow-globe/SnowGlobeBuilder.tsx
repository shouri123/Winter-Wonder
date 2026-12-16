"use client";

import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import {
  BookmarkPlus,
  Download,
  RotateCcw,
  Sparkles,
  Trash2,
  Wind,
} from "lucide-react";
import { useToast } from "@/components/ui/ToastProvider";
import { useMotionPreferences } from "@/lib/preferences";
import { useStoredState } from "@/lib/useStoredState";
import { useWonderlandProgress } from "@/features/progress/WonderlandProgressProvider";
import {
  DEFAULT_SNOW_GLOBE_CONFIG,
  MAX_SAVED_SNOW_GLOBES,
  SNOW_GLOBE_BASE_STYLES,
  SNOW_GLOBE_CENTERPIECES,
  SNOW_GLOBE_COMPANIONS,
  SNOW_GLOBE_MODES,
  SNOW_GLOBE_PLAQUE_MAX_LENGTH,
  SNOW_GLOBE_STORAGE_KEY,
  exportSnowGlobePng,
  isSavedSnowGlobeList,
  renderSnowGlobeToCanvas,
  sanitizeSnowGlobeConfig,
  type SavedSnowGlobe,
  type SnowGlobeBaseStyle,
  type SnowGlobeCenterpiece,
  type SnowGlobeCompanion,
  type SnowGlobeConfig,
  type SnowGlobeMode,
} from "@/features/snow-globe/snowGlobeRenderer";

const EMPTY_SAVED_GLOBES: SavedSnowGlobe[] = [];

const BASE_SURFACE_CLASS: Record<SnowGlobeBaseStyle, string> = {
  evergreen: "border-[var(--color-gold)] bg-[var(--color-green)] text-white",
  crimson: "border-[var(--color-gold)] bg-[var(--color-red)] text-white",
  ivory:
    "border-[var(--color-border-strong)] bg-[var(--color-surface-warm)] text-[var(--color-green)]",
};

function labelFor<T extends string>(
  items: ReadonlyArray<{ id: T; label: string }>,
  id: T
): string {
  return items.find((item) => item.id === id)?.label ?? id;
}

export function SnowGlobeBuilder() {
  const plaqueId = useId();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const swirlRef = useRef({ phase: 0, burst: 0, pointerDown: false });
  const rafRef = useRef<number | null>(null);

  const [rawConfig, setRawConfig] = useState<SnowGlobeConfig>(
    DEFAULT_SNOW_GLOBE_CONFIG
  );
  const config = sanitizeSnowGlobeConfig(rawConfig);

  const [savedGlobes, setSavedGlobes] = useStoredState<SavedSnowGlobe[]>(
    SNOW_GLOBE_STORAGE_KEY,
    EMPTY_SAVED_GLOBES,
    isSavedSnowGlobeList
  );

  const [canvasAvailable, setCanvasAvailable] = useState(true);
  const [shakeCount, setShakeCount] = useState(0);
  const [exporting, setExporting] = useState(false);
  const [liveMessage, setLiveMessage] = useState<string>(
    "Snow globe ready. Customize the scene or press Shake Snow Globe."
  );

  const { reducedMotion } = useMotionPreferences();
  const { markSnowGlobeSaved } = useWonderlandProgress();
  const { showToast } = useToast();

  const updateConfig = (patch: Partial<SnowGlobeConfig>) => {
    setRawConfig((prev) => sanitizeSnowGlobeConfig({ ...prev, ...patch }));
  };

  const startAnimationLoop = useCallback(() => {
    if (reducedMotion || rafRef.current !== null || !canvasRef.current) {
      return;
    }

    let lastTime = performance.now();
    const tick = (now: number) => {
      const dt = Math.max(0, Math.min(0.05, (now - lastTime) / 1000));
      lastTime = now;

      const speed =
        config.snowMode === "blizzard"
          ? 2.2
          : config.snowMode === "gold"
            ? 1.35
            : 0.9;
      swirlRef.current.phase +=
        dt * (speed + swirlRef.current.burst * 3.2);
      swirlRef.current.burst = Math.max(
        0,
        swirlRef.current.burst - dt * 0.42
      );

      if (canvasRef.current) {
        renderSnowGlobeToCanvas(canvasRef.current, config, {
          size: 640,
          swirlPhase: swirlRef.current.phase,
          burstIntensity: swirlRef.current.burst,
          reducedMotion: false,
        });
      }

      if (swirlRef.current.burst > 0.01) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);
  }, [config, reducedMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rendered = renderSnowGlobeToCanvas(canvas, config, {
      size: 640,
      swirlPhase: swirlRef.current.phase,
      burstIntensity: swirlRef.current.burst,
      reducedMotion,
    });
    setCanvasAvailable(rendered);

    if (rendered && !reducedMotion && swirlRef.current.burst > 0.01) {
      startAnimationLoop();
    }

    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [config, reducedMotion, shakeCount, startAnimationLoop]);

  const triggerShake = (source: "button" | "swirl") => {
    const modeLabel = labelFor(SNOW_GLOBE_MODES, config.snowMode);
    if (reducedMotion) {
      swirlRef.current.phase += 0.65;
      swirlRef.current.burst = 0;
      setShakeCount((prev) => prev + 1);
      setLiveMessage(
        `Snow globe refreshed in ${modeLabel} mode with gentle reduced-motion settle.`
      );
      return;
    }

    swirlRef.current.burst = 1;
    swirlRef.current.phase += 0.4;
    setShakeCount((prev) => prev + 1);
    if (canvasAvailable) {
      startAnimationLoop();
    }
    setLiveMessage(
      source === "swirl"
        ? `Swirled snow inside the glass (${modeLabel}) — flurries settling.`
        : `Snow globe shaken (${modeLabel}) — fresh flurries swirling inside the glass.`
    );
  };

  const handleGlobePointerDown = () => {
    swirlRef.current.pointerDown = true;
    triggerShake("swirl");
  };

  const handleGlobePointerMove = () => {
    if (!swirlRef.current.pointerDown || reducedMotion) return;
    swirlRef.current.burst = Math.min(1, swirlRef.current.burst + 0.12);
    swirlRef.current.phase += 0.12;
    if (canvasAvailable) {
      startAnimationLoop();
    }
  };

  const handleGlobePointerUp = () => {
    swirlRef.current.pointerDown = false;
  };

  const handleSaveToGallery = () => {
    const plaque = config.plaqueText.trim() || "Winter Wonder 2026";
    const entry: SavedSnowGlobe = {
      ...config,
      plaqueText: plaque,
      id: `globe-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setSavedGlobes((prev) => [entry, ...prev].slice(0, MAX_SAVED_SNOW_GLOBES));
    markSnowGlobeSaved(40);
    setLiveMessage(`Saved "${plaque}" to your local Snow Globe gallery.`);
    showToast({
      title: "Snow globe saved to gallery",
      message: `"${plaque}" stored privately on this device.`,
      tone: "success",
    });
  };

  const handleExportPng = async () => {
    setExporting(true);
    try {
      const result = await exportSnowGlobePng(config, {
        reducedMotion,
        swirlPhase: swirlRef.current.phase,
      });
      if (!result.ok) {
        setLiveMessage(
          "PNG preview prepared locally (direct image encoding is unavailable in this environment)."
        );
        return;
      }

      const fileLabel = (config.plaqueText.trim() || "winter-wonder-globe")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      const filename = `${fileLabel || "winter-wonder-globe"}.png`;

      if ("blob" in result) {
        const url = URL.createObjectURL(result.blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      } else {
        const link = document.createElement("a");
        link.href = result.dataUrl;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        link.remove();
      }

      markSnowGlobeSaved(40);
      setLiveMessage("Snow globe exported as a 1:1 PNG keepsake.");
      showToast({
        title: "Snow globe PNG exported",
        message: "Downloaded 960×960 PNG directly to your device.",
        tone: "success",
      });
    } catch {
      setLiveMessage("Could not export PNG on this browser.");
    } finally {
      setExporting(false);
    }
  };

  const handleLoadGlobe = (globe: SavedSnowGlobe) => {
    setRawConfig(sanitizeSnowGlobeConfig(globe));
    setLiveMessage(`Loaded "${globe.plaqueText}" into the snow globe studio.`);
    showToast({
      title: "Snow globe loaded",
      message: `"${globe.plaqueText}" is active in the preview.`,
      tone: "info",
    });
  };

  const handleDeleteGlobe = (globe: SavedSnowGlobe) => {
    setSavedGlobes((prev) => prev.filter((item) => item.id !== globe.id));
    setLiveMessage(`Removed "${globe.plaqueText}" from Saved Snow Globes.`);
    showToast({
      title: "Snow globe removed",
      tone: "info",
    });
  };

  const handleReset = () => {
    setRawConfig(DEFAULT_SNOW_GLOBE_CONFIG);
    setLiveMessage("Reset snow globe builder to default Winter Wonder preset.");
  };

  const centerpieceLabel = labelFor(
    SNOW_GLOBE_CENTERPIECES,
    config.centerpiece
  );
  const companionLabel = labelFor(SNOW_GLOBE_COMPANIONS, config.companion);
  const baseLabel = labelFor(SNOW_GLOBE_BASE_STYLES, config.baseStyle);
  const snowLabel = labelFor(SNOW_GLOBE_MODES, config.snowMode);

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left Interactive Glass Globe Stage */}
        <section
          aria-label="Snow Globe Preview"
          data-centerpiece={config.centerpiece}
          data-companion={config.companion}
          data-base={config.baseStyle}
          data-snow-mode={config.snowMode}
          className="wonder-card space-y-5 bg-[var(--color-surface-warm)] p-5 sm:p-8 lg:col-span-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
            <span className="uppercase tracking-wider text-[var(--color-green)]">
              Interactive Glass Globe · 1:1 Keepsake
            </span>
            <span className="font-mono tabular-nums text-[var(--color-muted)]">
              {snowLabel}
            </span>
          </div>

          {/* Interactive Stage */}
          <div
            onPointerDown={handleGlobePointerDown}
            onPointerMove={handleGlobePointerMove}
            onPointerUp={handleGlobePointerUp}
            onPointerLeave={handleGlobePointerUp}
            onPointerCancel={handleGlobePointerUp}
            className="relative mx-auto aspect-square w-full max-w-[440px] cursor-grab select-none overflow-hidden rounded-[var(--radius-feature)] border border-[var(--color-border-strong)] bg-[var(--color-page)] active:cursor-grabbing"
          >
            <canvas
              ref={canvasRef}
              aria-label={`Snow globe preview featuring ${centerpieceLabel} and ${companionLabel} on a ${baseLabel} base`}
              className={`h-full w-full ${canvasAvailable ? "block" : "hidden"}`}
            />

            {/* Crisp SVG + Semantic Fallback when Canvas 2D context is unavailable (e.g. JSDOM or restricted headless) */}
            {!canvasAvailable ? (
              <div className="flex h-full w-full flex-col items-center justify-between p-6">
                <div className="relative flex aspect-square w-64 items-center justify-center rounded-full border-2 border-[var(--color-border-strong)] bg-[var(--color-green-deep)] p-5 text-center shadow-inner">
                  <svg
                    viewBox="0 0 200 200"
                    className="h-full w-full"
                    aria-hidden="true"
                  >
                    <circle
                      cx="100"
                      cy="100"
                      r="92"
                      fill="var(--color-green-deep)"
                    />
                    <path
                      d="M16 140 Q100 120 184 140 A92 92 0 0 1 16 140 Z"
                      fill="var(--color-page)"
                    />
                    <circle
                      cx="56"
                      cy="54"
                      r="3"
                      fill="var(--color-gold-bright)"
                    />
                    <circle
                      cx="144"
                      cy="48"
                      r="3"
                      fill="var(--color-page)"
                    />
                    <circle
                      cx="116"
                      cy="38"
                      r="2.5"
                      fill="var(--color-gold-bright)"
                    />
                  </svg>
                  <div className="pointer-events-none absolute inset-x-6 bottom-12 rounded-[var(--radius-tight)] bg-[var(--color-page)]/90 px-3 py-1.5 text-xs font-semibold text-[var(--color-green)]">
                    <span>{centerpieceLabel}</span>
                    <span> · </span>
                    <span>{companionLabel}</span>
                  </div>
                </div>

                <div
                  className={`w-56 rounded-[var(--radius-input)] border-2 px-4 py-2.5 text-center ${BASE_SURFACE_CLASS[config.baseStyle]}`}
                >
                  <span className="block font-display text-xl">
                    {config.plaqueText.trim() || "Winter Wonder 2026"}
                  </span>
                </div>
              </div>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => triggerShake("button")}
              className="btn-wonder-primary inline-flex min-h-11 items-center gap-2 px-5 py-2.5 text-sm font-semibold"
            >
              <Wind className="h-4 w-4" aria-hidden="true" />
              <span>Shake Snow Globe</span>
            </button>

            <span className="text-xs text-[var(--color-muted)]">
              Tap or drag inside the globe to swirl the snow
            </span>
          </div>

          <p
            role="status"
            aria-live="polite"
            className="rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-page)] px-3.5 py-2.5 text-xs font-medium text-[var(--color-green)]"
          >
            {liveMessage}
          </p>
        </section>

        {/* Right Customization Controls */}
        <div className="wonder-card space-y-6 p-6 lg:col-span-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
              1. Centerpiece Scene
            </p>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {SNOW_GLOBE_CENTERPIECES.map((item) => {
                const active = config.centerpiece === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      updateConfig({
                        centerpiece: item.id as SnowGlobeCenterpiece,
                      })
                    }
                    className={`flex min-h-11 flex-col items-start justify-center rounded-[var(--radius-input)] border px-3.5 py-2.5 text-left transition-colors ${
                      active
                        ? "border-[var(--color-green)] bg-[var(--color-green-soft)] text-[var(--color-green)]"
                        : "border-[var(--color-border-strong)] bg-[var(--color-page)] text-[var(--color-ink)] hover:border-[var(--color-green)]"
                    }`}
                  >
                    <span className="text-sm font-semibold">{item.label}</span>
                    <span className="text-xs text-[var(--color-muted)]">
                      {item.caption}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
              2. Companion Accent
            </p>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {SNOW_GLOBE_COMPANIONS.map((item) => {
                const active = config.companion === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      updateConfig({ companion: item.id as SnowGlobeCompanion })
                    }
                    className={`flex min-h-11 flex-col items-start justify-center rounded-[var(--radius-input)] border px-3.5 py-2.5 text-left transition-colors ${
                      active
                        ? "border-[var(--color-green)] bg-[var(--color-green-soft)] text-[var(--color-green)]"
                        : "border-[var(--color-border-strong)] bg-[var(--color-page)] text-[var(--color-ink)] hover:border-[var(--color-green)]"
                    }`}
                  >
                    <span className="text-sm font-semibold">{item.label}</span>
                    <span className="text-xs text-[var(--color-muted)]">
                      {item.caption}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
              3. Pedestal Base
            </p>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {SNOW_GLOBE_BASE_STYLES.map((item) => {
                const active = config.baseStyle === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      updateConfig({ baseStyle: item.id as SnowGlobeBaseStyle })
                    }
                    className={`flex min-h-11 items-center justify-between gap-2 rounded-[var(--radius-input)] border px-3 py-2 text-left transition-colors ${
                      active
                        ? "border-[var(--color-green)] bg-[var(--color-green-soft)] text-[var(--color-green)]"
                        : "border-[var(--color-border-strong)] bg-[var(--color-page)] text-[var(--color-ink)] hover:border-[var(--color-green)]"
                    }`}
                  >
                    <span className="text-xs font-semibold">{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={`h-4 w-4 shrink-0 rounded-full border border-[var(--color-border-strong)] ${item.tokenBg}`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
              4. Snowfall Atmosphere
            </p>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {SNOW_GLOBE_MODES.map((item) => {
                const active = config.snowMode === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      updateConfig({ snowMode: item.id as SnowGlobeMode })
                    }
                    className={`flex min-h-11 flex-col items-start justify-center rounded-[var(--radius-input)] border px-3 py-2 text-left transition-colors ${
                      active
                        ? "border-[var(--color-green)] bg-[var(--color-green-soft)] text-[var(--color-green)]"
                        : "border-[var(--color-border-strong)] bg-[var(--color-page)] text-[var(--color-ink)] hover:border-[var(--color-green)]"
                    }`}
                  >
                    <span className="text-xs font-semibold">{item.label}</span>
                    <span className="text-[11px] text-[var(--color-muted)]">
                      {item.caption}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label
                htmlFor={plaqueId}
                className="font-semibold uppercase tracking-wider text-[var(--color-red)]"
              >
                5. Plaque Inscription
              </label>
              <span className="font-mono tabular-nums text-[var(--color-muted)]">
                {config.plaqueText.length} / {SNOW_GLOBE_PLAQUE_MAX_LENGTH}
              </span>
            </div>
            <input
              id={plaqueId}
              type="text"
              maxLength={SNOW_GLOBE_PLAQUE_MAX_LENGTH}
              value={config.plaqueText}
              onChange={(e) => updateConfig({ plaqueText: e.target.value })}
              placeholder="Winter Wonder 2026"
              className="mt-1.5 min-h-11 w-full rounded-[var(--radius-input)] border border-[var(--color-border-strong)] bg-[var(--color-page)] px-3.5 py-2 text-base text-[var(--color-ink)]"
            />
          </div>

          {/* Save & Export Actions */}
          <div className="space-y-3 border-t border-[var(--color-border)] pt-5">
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleSaveToGallery}
                className="btn-wonder-primary inline-flex min-h-12 flex-1 items-center justify-center gap-2 px-5 py-3 text-sm font-semibold"
              >
                <BookmarkPlus className="h-4 w-4" aria-hidden="true" />
                <span>Save to Gallery</span>
              </button>

              <button
                type="button"
                onClick={handleExportPng}
                disabled={exporting}
                className="btn-wonder-secondary inline-flex min-h-12 items-center justify-center gap-2 px-5 py-3 text-sm font-semibold disabled:opacity-60"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{exporting ? "Exporting PNG..." : "Export PNG"}</span>
              </button>
            </div>

            <div className="flex items-center justify-between gap-2">
              <p className="text-xs text-[var(--color-muted)]">
                Stores up to {MAX_SAVED_SNOW_GLOBES} globes locally on this
                device and unlocks the Christmas Creator badge.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-11 shrink-0 items-center gap-1 text-xs font-semibold text-[var(--color-green)] hover:text-[var(--color-red)]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Saved Snow Globes Shelf */}
      <section
        aria-label="Saved Snow Globes"
        className="wonder-card bg-[var(--color-surface)] p-6 md:p-8"
      >
        <div className="flex flex-col justify-between gap-2 border-b border-[var(--color-border)] pb-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
              Local Keepsake Shelf
            </p>
            <h3 className="mt-1 font-display text-3xl text-[var(--color-green)]">
              Saved Snow Globes ({savedGlobes.length} / {MAX_SAVED_SNOW_GLOBES})
            </h3>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-green-soft)] px-3 py-1 text-xs font-semibold text-[var(--color-green)]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Device-Local Storage
          </span>
        </div>

        {savedGlobes.length === 0 ? (
          <p className="mt-5 text-sm text-[var(--color-muted)]">
            No snow globes saved yet. Customize your glass keepsake above and
            press Save to Gallery to keep up to {MAX_SAVED_SNOW_GLOBES} presets
            on this device.
          </p>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {savedGlobes.map((globe) => (
              <article
                key={globe.id}
                className="flex flex-col justify-between gap-4 rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-surface-warm)] p-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs text-[var(--color-muted)]">
                    <span>{globe.createdAt}</span>
                    <span>{labelFor(SNOW_GLOBE_MODES, globe.snowMode)}</span>
                  </div>
                  <h4 className="font-display text-2xl text-[var(--color-green)]">
                    {globe.plaqueText}
                  </h4>
                  <p className="text-xs text-[var(--color-muted)]">
                    {labelFor(SNOW_GLOBE_CENTERPIECES, globe.centerpiece)} ·{" "}
                    {labelFor(SNOW_GLOBE_COMPANIONS, globe.companion)} ·{" "}
                    {labelFor(SNOW_GLOBE_BASE_STYLES, globe.baseStyle)}
                  </p>
                </div>

                <div className="flex items-center gap-2 border-t border-[var(--color-border)] pt-3">
                  <button
                    type="button"
                    onClick={() => handleLoadGlobe(globe)}
                    aria-label={`Load ${globe.plaqueText}`}
                    className="btn-wonder-secondary inline-flex min-h-11 flex-1 items-center justify-center px-3 py-2 text-xs font-semibold"
                  >
                    <span>Load</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteGlobe(globe)}
                    aria-label={`Delete ${globe.plaqueText}`}
                    className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--color-border-strong)] px-3 text-xs font-semibold text-[var(--color-danger)] hover:border-[var(--color-danger)] hover:bg-[var(--color-red-soft)]"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only">Delete</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
