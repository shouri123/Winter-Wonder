"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Award,
  CheckCircle2,
  Clock,
  CloudSnow,
  Gift,
  Play,
  RotateCcw,
  Shield,
  Sparkles,
} from "lucide-react";
import { useAudio } from "@/features/audio/AudioProvider";
import { useWonderlandProgress } from "@/features/progress/WonderlandProgressProvider";
import { useMotionPreferences } from "@/lib/preferences";
import { playArcadeChime } from "@/features/arcade/arcadeAudio";

type MissionStatus = "idle" | "playing" | "ended";
type AltitudeLane = 0 | 1 | 2;

interface ChimneyTarget {
  id: number;
  x: number;
  delivered: boolean;
}

interface FallingParcel {
  id: number;
  x: number;
  y: number;
}

interface StormGust {
  id: number;
  x: number;
  lane: AltitudeLane;
  hit: boolean;
}

interface SimulationState {
  lane: AltitudeLane;
  score: number;
  giftsDelivered: number;
  shields: number;
  timeLeft: number;
  elapsedMs: number;
  invulnerableMs: number;
  nextId: number;
  chimneyCooldownMs: number;
  gustCooldownMs: number;
  chimneys: ChimneyTarget[];
  parcels: FallingParcel[];
  gusts: StormGust[];
  statusText: string;
}

const MISSION_SECONDS = 45;
const INITIAL_SHIELDS = 3;
const SLEIGH_X = 0.22;
const LANE_Y: Record<AltitudeLane, number> = {
  0: 0.22,
  1: 0.42,
  2: 0.6,
};
const LANE_LABEL: Record<AltitudeLane, string> = {
  0: "High",
  1: "Mid",
  2: "Low",
};

function createInitialSimulation(): SimulationState {
  return {
    lane: 1,
    score: 0,
    giftsDelivered: 0,
    shields: INITIAL_SHIELDS,
    timeLeft: MISSION_SECONDS,
    elapsedMs: 0,
    invulnerableMs: 0,
    nextId: 10,
    chimneyCooldownMs: 1100,
    gustCooldownMs: 2200,
    chimneys: [
      { id: 1, x: 0.44, delivered: false },
      { id: 2, x: 0.78, delivered: false },
    ],
    parcels: [],
    gusts: [],
    statusText: "Steer between gusts and drop presents over glowing chimneys.",
  };
}

function readThemePalette() {
  if (typeof window === "undefined") {
    return {
      page: "#fffefa",
      warm: "#fff8ed",
      green: "#145334",
      greenSoft: "#eaf3ec",
      red: "#c62828",
      gold: "#d9a441",
      ink: "#181818",
      muted: "#5f5b53",
      border: "#d8cfc0",
    };
  }
  const styles = window.getComputedStyle(document.documentElement);
  const pick = (token: string, fallback: string) =>
    styles.getPropertyValue(token).trim() || fallback;

  return {
    page: pick("--color-page", "#fffefa"),
    warm: pick("--color-surface-warm", "#fff8ed"),
    green: pick("--color-green", "#145334"),
    greenSoft: pick("--color-green-soft", "#eaf3ec"),
    red: pick("--color-red", "#c62828"),
    gold: pick("--color-gold", "#d9a441"),
    ink: pick("--color-ink", "#181818"),
    muted: pick("--color-muted", "#5f5b53"),
    border: pick("--color-border-strong", "#d8cfc0"),
  };
}

type ThemePalette = ReturnType<typeof readThemePalette>;

function drawMissionCanvas(
  canvas: HTMLCanvasElement | null,
  sim: SimulationState,
  status: MissionStatus,
  palette: ThemePalette
): void {
  if (!canvas) return;
  let ctx: CanvasRenderingContext2D | null = null;
  try {
    ctx = canvas.getContext("2d");
  } catch {
    ctx = null;
  }
  if (!ctx) return;

  const width = canvas.width;
  const height = canvas.height;

  ctx.clearRect(0, 0, width, height);

  // Crisp daylight winter sky background (White-First canvas)
  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, palette.warm);
  sky.addColorStop(1, palette.page);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  // Subtle altitude guide lines
  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 6]);
  for (const laneKey of [0, 1, 2] as const) {
    const y = LANE_Y[laneKey] * height;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }
  ctx.setLineDash([]);

  // Snow-dusted rooftop horizon
  const roofY = height * 0.82;
  ctx.fillStyle = palette.greenSoft;
  ctx.fillRect(0, roofY, width, height - roofY);
  ctx.strokeStyle = palette.green;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, roofY);
  ctx.lineTo(width, roofY);
  ctx.stroke();

  // Chimneys
  for (const chimney of sim.chimneys) {
    const cx = chimney.x * width;
    const cw = 36;
    const ch = 28;
    ctx.fillStyle = chimney.delivered ? palette.green : palette.red;
    ctx.fillRect(cx - cw / 2, roofY - ch + 4, cw, ch);
    ctx.fillStyle = palette.gold;
    ctx.fillRect(cx - cw / 2 - 4, roofY - ch, cw + 8, 6);
  }

  // Storm gusts
  for (const gust of sim.gusts) {
    const gx = gust.x * width;
    const gy = LANE_Y[gust.lane] * height;
    ctx.fillStyle = gust.hit ? palette.border : palette.muted;
    ctx.beginPath();
    ctx.arc(gx, gy, 13, 0, Math.PI * 2);
    ctx.arc(gx - 12, gy + 4, 9, 0, Math.PI * 2);
    ctx.arc(gx + 12, gy + 4, 9, 0, Math.PI * 2);
    ctx.fill();
  }

  // Falling parcels
  for (const parcel of sim.parcels) {
    const px = parcel.x * width;
    const py = parcel.y * height;
    ctx.fillStyle = palette.red;
    ctx.fillRect(px - 8, py - 8, 16, 16);
    ctx.fillStyle = palette.gold;
    ctx.fillRect(px - 2, py - 8, 4, 16);
    ctx.fillRect(px - 8, py - 2, 16, 4);
  }

  // Santa's Sleigh
  const sx = SLEIGH_X * width;
  const sy = LANE_Y[sim.lane] * height;
  ctx.save();
  if (sim.invulnerableMs > 0 && Math.floor(sim.invulnerableMs / 150) % 2 === 0) {
    ctx.globalAlpha = 0.55;
  }
  ctx.fillStyle = palette.red;
  if (typeof ctx.roundRect === "function") {
    ctx.beginPath();
    ctx.roundRect(sx - 24, sy - 11, 44, 18, 6);
    ctx.fill();
  } else {
    ctx.fillRect(sx - 24, sy - 11, 44, 18);
  }

  ctx.strokeStyle = palette.gold;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(sx - 26, sy + 11);
  ctx.lineTo(sx + 24, sy + 11);
  ctx.quadraticCurveTo(sx + 32, sy + 11, sx + 30, sy + 4);
  ctx.stroke();

  // Lead reindeer dot
  ctx.fillStyle = palette.green;
  ctx.beginPath();
  ctx.arc(sx + 36, sy - 4, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = palette.red;
  ctx.beginPath();
  ctx.arc(sx + 43, sy - 4, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  if (status === "idle") {
    ctx.fillStyle = palette.ink;
    ctx.font = "600 14px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(
      "Press Start Mission to launch the rooftop sleigh run",
      width / 2,
      height * 0.12
    );
  }
}

export function DeliveryMissionGame() {
  const { progress, recordDeliveryScore, completeActivity } =
    useWonderlandProgress();
  const { reducedMotion } = useMotionPreferences();
  const { isPlaying } = useAudio();

  const [status, setStatus] = useState<MissionStatus>("idle");
  const [lastRunSummary, setLastRunSummary] = useState<{
    firstCompletion: boolean;
    totalXpAwarded: number;
    newlyUnlockedBadges: string[];
  }>({
    firstCompletion: false,
    totalXpAwarded: 0,
    newlyUnlockedBadges: [],
  });
  const [hud, setHud] = useState({
    lane: 1 as AltitudeLane,
    score: 0,
    giftsDelivered: 0,
    shields: INITIAL_SHIELDS,
    timeLeft: MISSION_SECONDS,
    statusText:
      "Steer Santa's sleigh above snowy rooftops and drop presents onto glowing chimneys.",
    activeChimneyCount: 2,
  });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const canvasUnsupportedRef = useRef(false);
  const paletteRef = useRef<ThemePalette | null>(null);
  const simRef = useRef<SimulationState>(createInitialSimulation());
  const statusRef = useRef<MissionStatus>("idle");
  const endedHandledRef = useRef(false);
  const isPlayingAudioRef = useRef(isPlaying);

  useEffect(() => {
    isPlayingAudioRef.current = isPlaying;
  }, [isPlaying]);

  const drawSafeCanvas = useCallback(() => {
    if (canvasUnsupportedRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext("2d");
    } catch {
      ctx = null;
    }
    if (!ctx) {
      canvasUnsupportedRef.current = true;
      return;
    }
    if (!paletteRef.current) {
      paletteRef.current = readThemePalette();
    }
    drawMissionCanvas(
      canvas,
      simRef.current,
      statusRef.current,
      paletteRef.current
    );
  }, []);

  const syncHudFromSim = useCallback(() => {
    const sim = simRef.current;
    setHud({
      lane: sim.lane,
      score: sim.score,
      giftsDelivered: sim.giftsDelivered,
      shields: sim.shields,
      timeLeft: sim.timeLeft,
      statusText: sim.statusText,
      activeChimneyCount: sim.chimneys.filter((c) => !c.delivered).length,
    });
    drawSafeCanvas();
  }, [drawSafeCanvas]);

  const finishMission = useCallback(() => {
    if (endedHandledRef.current) return;
    endedHandledRef.current = true;
    statusRef.current = "ended";
    setStatus("ended");

    const sim = simRef.current;
    const scoreResult = recordDeliveryScore(sim.score, sim.giftsDelivered, 0);
    const activityResult =
      sim.giftsDelivered > 0
        ? completeActivity("game-delivery-mission", 40)
        : { next: scoreResult.next, addedXp: 0, newlyUnlocked: [] };

    const newlyUnlockedBadges = [
      ...scoreResult.newlyUnlocked.map((badge) => badge.title),
      ...activityResult.newlyUnlocked.map((badge) => badge.title),
    ];

    setLastRunSummary({
      firstCompletion: activityResult.addedXp > 0,
      totalXpAwarded: scoreResult.addedXp + activityResult.addedXp,
      newlyUnlockedBadges,
    });
    syncHudFromSim();
  }, [completeActivity, recordDeliveryScore, syncHudFromSim]);

  const startMission = useCallback(() => {
    endedHandledRef.current = false;
    paletteRef.current = readThemePalette();
    simRef.current = createInitialSimulation();
    statusRef.current = "playing";
    setStatus("playing");
    setLastRunSummary({
      firstCompletion: false,
      totalXpAwarded: 0,
      newlyUnlockedBadges: [],
    });
    syncHudFromSim();
  }, [syncHudFromSim]);

  const moveLane = useCallback(
    (delta: -1 | 1) => {
      if (statusRef.current !== "playing") return;
      const current = simRef.current.lane;
      const next = Math.max(0, Math.min(2, current + delta)) as AltitudeLane;
      if (next !== current) {
        simRef.current.lane = next;
        simRef.current.statusText = `Sleigh altitude adjusted to ${LANE_LABEL[next]}.`;
        syncHudFromSim();
      }
    },
    [syncHudFromSim]
  );

  const dropPresent = useCallback(() => {
    if (statusRef.current !== "playing") return;
    const sim = simRef.current;
    sim.nextId += 1;
    sim.parcels.push({
      id: sim.nextId,
      x: SLEIGH_X + 0.02,
      y: LANE_Y[sim.lane] + 0.04,
    });
    sim.statusText = "Parcel released toward rooftop chimneys!";
    playArcadeChime(isPlayingAudioRef.current, "success");
    syncHudFromSim();
  }, [syncHudFromSim]);

  // Initial canvas draw on mount
  useEffect(() => {
    drawSafeCanvas();
  }, [drawSafeCanvas]);

  // Main simulation tick (calm 250ms step pacing under reducedMotion, 50ms normal)
  useEffect(() => {
    if (status !== "playing") return undefined;

    const tickMs = reducedMotion ? 250 : 50;
    const stepSeconds = tickMs / 1000;
    const scrollSpeed = reducedMotion ? 0.11 : 0.16;
    const dropSpeed = reducedMotion ? 0.42 : 0.55;

    const interval = window.setInterval(() => {
      if (statusRef.current !== "playing") return;
      const sim = simRef.current;

      sim.elapsedMs += tickMs;
      sim.timeLeft = Math.max(
        0,
        MISSION_SECONDS - Math.floor(sim.elapsedMs / 1000)
      );

      if (sim.invulnerableMs > 0) {
        sim.invulnerableMs = Math.max(0, sim.invulnerableMs - tickMs);
      }

      // Advance chimneys
      sim.chimneys = sim.chimneys
        .map((c) => ({ ...c, x: c.x - scrollSpeed * stepSeconds }))
        .filter((c) => c.x > -0.1);

      sim.chimneyCooldownMs -= tickMs;
      if (sim.chimneyCooldownMs <= 0) {
        sim.nextId += 1;
        sim.chimneys.push({ id: sim.nextId, x: 1.06, delivered: false });
        sim.chimneyCooldownMs = reducedMotion ? 2300 : 1700;
      }

      // Advance storm gusts
      sim.gusts = sim.gusts
        .map((g) => ({ ...g, x: g.x - (scrollSpeed + 0.04) * stepSeconds }))
        .filter((g) => g.x > -0.1);

      sim.gustCooldownMs -= tickMs;
      if (sim.gustCooldownMs <= 0) {
        sim.nextId += 1;
        const laneOptions: AltitudeLane[] = [0, 1, 2];
        const nextLane =
          laneOptions[sim.nextId % laneOptions.length] ?? 1;
        sim.gusts.push({
          id: sim.nextId,
          x: 1.08,
          lane: nextLane,
          hit: false,
        });
        sim.gustCooldownMs = reducedMotion ? 3400 : 2500;
      }

      // Check gust collisions
      if (sim.invulnerableMs <= 0) {
        for (const gust of sim.gusts) {
          if (
            !gust.hit &&
            gust.lane === sim.lane &&
            Math.abs(gust.x - SLEIGH_X) < 0.06
          ) {
            gust.hit = true;
            sim.shields = Math.max(0, sim.shields - 1);
            sim.invulnerableMs = 1500;
            sim.statusText = `Crosswind gust hit! ${sim.shields} shield(s) left.`;
            playArcadeChime(isPlayingAudioRef.current, "alert");
            break;
          }
        }
      }

      // Advance parcels and check chimney deliveries
      const nextParcels: FallingParcel[] = [];
      for (const parcel of sim.parcels) {
        const nextY = parcel.y + dropSpeed * stepSeconds;
        if (nextY >= 0.78) {
          const hitChimney = sim.chimneys.find(
            (c) => !c.delivered && Math.abs(c.x - parcel.x) <= 0.09
          );
          if (hitChimney) {
            hitChimney.delivered = true;
            sim.giftsDelivered += 1;
            sim.score += 25;
            sim.statusText = `Gift delivered! (${sim.giftsDelivered} total, +25 pts)`;
            playArcadeChime(isPlayingAudioRef.current, "catch");
          } else {
            sim.statusText = "Parcel landed in snowdrift—aim over a chimney!";
          }
        } else {
          nextParcels.push({ ...parcel, y: nextY });
        }
      }
      sim.parcels = nextParcels;

      if (sim.timeLeft <= 0 || sim.shields <= 0) {
        finishMission();
        return;
      }

      syncHudFromSim();
    }, tickMs);

    return () => {
      window.clearInterval(interval);
    };
  }, [finishMission, reducedMotion, status, syncHudFromSim]);

  // Keyboard navigation while playing
  useEffect(() => {
    if (status !== "playing") return undefined;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowUp") {
        event.preventDefault();
        moveLane(-1);
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        moveLane(1);
      } else if (event.code === "Space" || event.key === " ") {
        if (event.target instanceof HTMLButtonElement) {
          return;
        }
        event.preventDefault();
        dropPresent();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [dropPresent, moveLane, status]);

  const badgeEarned =
    progress.unlockedBadges.includes("santas-helper") ||
    (status === "ended" && hud.giftsDelivered >= 8);

  return (
    <div className="wonder-card space-y-6 p-6 md:p-8">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Santa&apos;s Missions
          </span>
          <h3 className="font-display text-3xl text-[var(--color-green)]">
            Santa&apos;s Delivery Mission
          </h3>
          <p className="max-w-2xl text-sm text-[var(--color-muted)]">
            Steer Santa&apos;s sleigh across snowy rooftops with{" "}
            <span className="font-semibold text-[var(--color-ink)]">
              ArrowUp / ArrowDown
            </span>{" "}
            and release gifts with{" "}
            <span className="font-semibold text-[var(--color-ink)]">Space</span>{" "}
            or{" "}
            <span className="font-semibold text-[var(--color-ink)]">
              Drop Present
            </span>
            . Deliver 8+ gifts in one 45-second flight to earn the Santa&apos;s
            Helper badge.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {reducedMotion ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-warm)] px-3 py-1.5 text-xs font-semibold text-[var(--color-green)]">
              <CloudSnow className="h-3.5 w-3.5" aria-hidden="true" />
              Calm Step Mode
            </span>
          ) : null}

          {status !== "playing" ? (
            <button
              key="start-mission"
              type="button"
              onClick={startMission}
              className="btn-wonder-primary inline-flex min-h-11 items-center gap-2 px-5 py-2.5 text-sm font-semibold"
            >
              {status === "ended" ? (
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Play className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{status === "ended" ? "Fly Again" : "Start Mission"}</span>
            </button>
          ) : (
            <button
              key="finish-run"
              type="button"
              onClick={finishMission}
              className="btn-wonder-secondary inline-flex min-h-11 items-center gap-2 px-4 py-2 text-sm font-semibold"
            >
              Finish Run
            </button>
          )}
        </div>
      </div>

      {/* Telemetry HUD */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        <div className="rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-surface-warm)] px-3.5 py-2.5">
          <span className="block text-xs text-[var(--color-muted)]">Score</span>
          <span
            data-testid="delivery-score"
            className="font-mono text-xl font-bold tabular-nums text-[var(--color-green)]"
          >
            {hud.score}
          </span>
        </div>

        <div className="rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-surface-warm)] px-3.5 py-2.5">
          <span className="flex items-center gap-1 text-xs text-[var(--color-muted)]">
            <Gift className="h-3.5 w-3.5 text-[var(--color-red)]" aria-hidden="true" />
            Gifts Delivered
          </span>
          <span
            data-testid="delivery-gifts"
            className="font-mono text-xl font-bold tabular-nums text-[var(--color-ink)]"
          >
            {hud.giftsDelivered}
          </span>
        </div>

        <div className="rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-surface-warm)] px-3.5 py-2.5">
          <span className="flex items-center gap-1 text-xs text-[var(--color-muted)]">
            <Shield className="h-3.5 w-3.5 text-[var(--color-green)]" aria-hidden="true" />
            Shields
          </span>
          <span
            data-testid="delivery-shields"
            className="font-mono text-xl font-bold tabular-nums text-[var(--color-ink)]"
          >
            {hud.shields}
          </span>
        </div>

        <div className="rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-surface-warm)] px-3.5 py-2.5">
          <span className="flex items-center gap-1 text-xs text-[var(--color-muted)]">
            <Clock className="h-3.5 w-3.5 text-[var(--color-red)]" aria-hidden="true" />
            Time Left
          </span>
          <span
            data-testid="delivery-timer"
            className="font-mono text-xl font-bold tabular-nums text-[var(--color-red)]"
          >
            {hud.timeLeft}s
          </span>
        </div>

        <div className="col-span-2 rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-surface-warm)] px-3.5 py-2.5 sm:col-span-1">
          <span className="block text-xs text-[var(--color-muted)]">
            Altitude
          </span>
          <span
            data-testid="delivery-altitude"
            className="font-mono text-lg font-bold text-[var(--color-green)]"
          >
            {LANE_LABEL[hud.lane]}
          </span>
        </div>
      </div>

      {/* Canvas 2D Sleigh Stage */}
      <div className="relative overflow-hidden rounded-[var(--radius-feature)] border border-[var(--color-border)] bg-[var(--color-surface)]">
        <canvas
          ref={canvasRef}
          width={760}
          height={280}
          aria-label="Santa's Delivery Mission rooftop flight canvas"
          className="block h-56 w-full sm:h-72"
        />

        <div
          aria-live="polite"
          className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border)] bg-[var(--color-surface-warm)] px-4 py-2.5 text-xs font-medium text-[var(--color-ink)]"
        >
          <span>{hud.statusText}</span>
          <span className="font-mono tabular-nums text-[var(--color-muted)]">
            Best Score: {Math.max(progress.deliveryBestScore, hud.score)} ·
            Targets: {hud.activeChimneyCount}
          </span>
        </div>
      </div>

      {/* Touch & Keyboard Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => moveLane(-1)}
            disabled={status !== "playing" || hud.lane === 0}
            className="btn-wonder-secondary inline-flex min-h-11 items-center gap-2 px-4 py-2 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            <span>Move Up</span>
          </button>
          <button
            type="button"
            onClick={() => moveLane(1)}
            disabled={status !== "playing" || hud.lane === 2}
            className="btn-wonder-secondary inline-flex min-h-11 items-center gap-2 px-4 py-2 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
            <span>Move Down</span>
          </button>
        </div>

        <button
          type="button"
          onClick={dropPresent}
          disabled={status !== "playing"}
          className="btn-wonder-primary inline-flex min-h-11 items-center gap-2 px-6 py-2.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Gift className="h-4 w-4" aria-hidden="true" />
          <span>Drop Present</span>
        </button>
      </div>

      {status === "ended" ? (
        <div className="rounded-[var(--radius-card)] border border-[var(--color-green)] bg-[var(--color-green-soft)] p-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-green)]">
                {badgeEarned ? (
                  <Award className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                )}
                <span>
                  {hud.giftsDelivered >= 8
                    ? "Santa's Helper Badge Earned!"
                    : "Delivery Flight Complete"}
                </span>
              </p>
              <p className="text-sm text-[var(--color-ink)]">
                {hud.giftsDelivered === 0 ? (
                  <>
                    No gifts were delivered on this run (0 XP awarded). Fly
                    again and drop presents over glowing chimneys.
                  </>
                ) : (
                  <>
                    Delivered <strong>{hud.giftsDelivered}</strong> gift(s) for{" "}
                    <strong className="font-mono tabular-nums">
                      {hud.score} pts
                    </strong>{" "}
                    {lastRunSummary.firstCompletion
                      ? "(+40 XP)."
                      : "— Mission complete — replay score saved."}{" "}
                    {lastRunSummary.newlyUnlockedBadges.length > 0
                      ? `Badge unlocked: ${lastRunSummary.newlyUnlockedBadges.join(" & ")} (+${lastRunSummary.totalXpAwarded} total XP earned). `
                      : null}
                    {hud.giftsDelivered < 8
                      ? `Deliver ${8 - hud.giftsDelivered} more in a single run to unlock Santa's Helper.`
                      : "Your sleigh run has been recorded in My Christmas Journey."}
                  </>
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={startMission}
              className="btn-wonder-primary inline-flex min-h-11 shrink-0 items-center gap-2 px-5 py-2.5 text-sm font-semibold"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Play Again</span>
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
