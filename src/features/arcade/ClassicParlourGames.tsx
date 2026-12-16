"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Gift, Play, RotateCcw, Sparkles, Star, Trees } from "lucide-react";
import { useToast } from "@/components/ui/ToastProvider";
import { useAudio } from "@/features/audio/AudioProvider";
import { useWonderlandProgress } from "@/features/progress/WonderlandProgressProvider";
import { useStoredState } from "@/lib/useStoredState";
import { playArcadeChime } from "@/features/arcade/arcadeAudio";

export interface SpawnedGift {
  id: number;
  leftPct: number;
  topPct: number;
}

export type OrnamentKind = "tree" | "snowflake" | "star" | "gift";

export interface OrnamentTile {
  id: number;
  kind: OrnamentKind;
  matched: boolean;
}

const ORNAMENT_LABEL: Record<OrnamentKind, string> = {
  tree: "Tree",
  snowflake: "Flake",
  star: "Star",
  gift: "Gift",
};

const BASE_ORNAMENTS: OrnamentKind[] = [
  "tree",
  "snowflake",
  "star",
  "gift",
  "tree",
  "snowflake",
  "star",
  "gift",
];

function buildInitialTiles(shuffled: boolean): OrnamentTile[] {
  const list = [...BASE_ORNAMENTS];
  if (shuffled) {
    for (let i = list.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
  }
  return list.map((kind, id) => ({ id, kind, matched: false }));
}

const isPositiveNumber = (v: unknown): v is number =>
  typeof v === "number" && Number.isFinite(v) && v >= 0;

export interface UseGiftCatcherOptions {
  onScoreAwarded?: (delta: number) => void;
  onRoundFinished?: (roundScore: number) => void;
}

export function useGiftCatcher({
  onScoreAwarded,
  onRoundFinished,
}: UseGiftCatcherOptions = {}) {
  const [gameActive, setGameActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(20);
  const [gifts, setGifts] = useState<SpawnedGift[]>([]);
  const [roundScore, setRoundScore] = useState(0);

  const giftIdRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  const spawnRef = useRef<number | null>(null);
  const cleanupTimersRef = useRef<number[]>([]);
  const roundScoreRef = useRef(0);
  const timeLeftRef = useRef(20);
  const onScoreAwardedRef = useRef(onScoreAwarded);
  const onRoundFinishedRef = useRef(onRoundFinished);

  const { isPlaying } = useAudio();
  const isPlayingRef = useRef(isPlaying);

  useEffect(() => {
    onScoreAwardedRef.current = onScoreAwarded;
    onRoundFinishedRef.current = onRoundFinished;
    isPlayingRef.current = isPlaying;
  }, [onScoreAwarded, onRoundFinished, isPlaying]);

  const clearTimers = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (spawnRef.current !== null) {
      window.clearInterval(spawnRef.current);
      spawnRef.current = null;
    }
  }, []);

  useEffect(() => {
    const cleanupTimers = cleanupTimersRef.current;
    return () => {
      clearTimers();
      for (const tid of cleanupTimers) {
        window.clearTimeout(tid);
      }
    };
  }, [clearTimers]);

  const stopGiftRound = useCallback(
    (notifyFinished = false) => {
      clearTimers();
      setGameActive(false);
      setGifts([]);
      if (notifyFinished) {
        onRoundFinishedRef.current?.(roundScoreRef.current);
      }
    },
    [clearTimers]
  );

  const spawnOneGift = useCallback(() => {
    giftIdRef.current += 1;
    const id = giftIdRef.current;
    const newGift: SpawnedGift = {
      id,
      leftPct: 12 + Math.floor(Math.random() * 72),
      topPct: 16 + Math.floor(Math.random() * 62),
    };
    setGifts((prev) => [...prev.slice(-4), newGift]);

    const removeTimer = window.setTimeout(() => {
      setGifts((prev) => prev.filter((g) => g.id !== id));
    }, 1500);
    cleanupTimersRef.current.push(removeTimer);
  }, []);

  const startGiftRound = useCallback(() => {
    stopGiftRound(false);
    roundScoreRef.current = 0;
    timeLeftRef.current = 20;
    setRoundScore(0);
    setGameActive(true);
    setTimeLeft(20);
    spawnOneGift();

    spawnRef.current = window.setInterval(spawnOneGift, 800);
    timerRef.current = window.setInterval(() => {
      const nextTime = timeLeftRef.current - 1;
      timeLeftRef.current = nextTime;
      setTimeLeft(Math.max(0, nextTime));
      if (nextTime <= 0) {
        stopGiftRound(true);
      }
    }, 1000);
  }, [spawnOneGift, stopGiftRound]);

  const catchGift = useCallback((id: number) => {
    setGifts((prev) => prev.filter((g) => g.id !== id));
    roundScoreRef.current += 10;
    setRoundScore(roundScoreRef.current);
    playArcadeChime(isPlayingRef.current, "catch");
    onScoreAwardedRef.current?.(10);
  }, []);

  return {
    gameActive,
    timeLeft,
    gifts,
    roundScore,
    startGiftRound,
    stopGiftRound,
    catchGift,
  };
}

interface GiftCatcherArenaProps {
  gameActive: boolean;
  timeLeft: number;
  gifts: readonly SpawnedGift[];
  onCatchGift: (id: number) => void;
  className?: string;
}

export function GiftCatcherArena({
  gameActive,
  timeLeft,
  gifts,
  onCatchGift,
  className = "",
}: GiftCatcherArenaProps) {
  return (
    <div
      aria-label="Starlight Gift Catcher Arena"
      className={`relative flex h-72 items-center justify-center overflow-hidden rounded-[var(--radius-feature)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-soft)] ${className}`}
    >
      {!gameActive ? (
        <div className="max-w-md space-y-2 px-6 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-red-soft)] text-[var(--color-red)]">
            <Gift className="h-6 w-6" aria-hidden="true" />
          </div>
          <p className="font-display text-2xl text-[var(--color-green)]">
            Gift Catcher Ready
          </p>
          <p className="text-sm text-[var(--color-muted)]">
            Press Play Round to launch the 20s clock and catch each parcel
            within 1.5 seconds.
          </p>
        </div>
      ) : null}

      {gameActive ? (
        <span className="absolute right-4 top-4 rounded-full border border-[var(--color-red)] bg-[var(--color-red-soft)] px-3.5 py-1 font-mono text-sm font-bold tabular-nums text-[var(--color-red)]">
          {timeLeft}s
        </span>
      ) : null}

      {gifts.map((gift) => (
        <button
          key={gift.id}
          type="button"
          aria-label="Catch gift"
          onClick={() => onCatchGift(gift.id)}
          style={{ left: `${gift.leftPct}%`, top: `${gift.topPct}%` }}
          className="btn-wonder-primary absolute inline-flex h-12 min-w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-1 px-3 text-sm font-bold"
        >
          <Gift className="h-4 w-4" aria-hidden="true" />
          +10
        </button>
      ))}
    </div>
  );
}

export function StarlightGiftCatcher() {
  const [score, setScore] = useState(0);
  const scoreRef = useRef(0);
  const [bestScore, setBestScore] = useStoredState<number>(
    "ww:arcade-best",
    0,
    isPositiveNumber
  );
  const { completeActivity } = useWonderlandProgress();
  const { showToast } = useToast();

  const handleScoreAwarded = useCallback(
    (delta: number) => {
      const next = scoreRef.current + delta;
      scoreRef.current = next;
      setScore(next);
      if (next > bestScore) {
        setBestScore(next);
      }
    },
    [bestScore, setBestScore]
  );

  const handleRoundFinished = useCallback(
    (roundScore: number) => {
      if (roundScore > 0) {
        completeActivity("game-gift-catcher", 15);
        showToast({
          title: `Round complete (${roundScore} pts)`,
          message: "Keep catching starlight gifts to beat your personal best.",
          tone: "success",
        });
      }
    },
    [completeActivity, showToast]
  );

  const { gameActive, timeLeft, gifts, startGiftRound, catchGift } =
    useGiftCatcher({
      onScoreAwarded: handleScoreAwarded,
      onRoundFinished: handleRoundFinished,
    });

  return (
    <div className="wonder-card space-y-6 p-6 md:p-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
            <Gift className="h-3.5 w-3.5" aria-hidden="true" />
            Classic Parlour Game
          </span>
          <h3 className="font-display text-3xl text-[var(--color-green)]">
            Starlight Gift Catcher
          </h3>
          <p className="max-w-xl text-sm text-[var(--color-muted)]">
            Press Play Round and tap glowing parcels (+10 pts each) before they
            fade during the 20-second clock.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 tabular-nums">
          <div className="flex items-center gap-2 rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-surface-warm)] px-4 py-2 text-sm">
            <span className="text-[var(--color-muted)]">Score</span>
            <span className="font-mono text-lg font-bold text-[var(--color-green)]">
              {score}
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-surface-warm)] px-4 py-2 text-sm">
            <span className="text-[var(--color-muted)]">Best</span>
            <span className="font-mono text-lg font-bold text-[var(--color-red)]">
              {bestScore}
            </span>
          </div>
          <button
            type="button"
            onClick={startGiftRound}
            disabled={gameActive}
            className="btn-wonder-primary inline-flex min-h-11 items-center gap-2 px-5 py-2.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-55"
          >
            <Play className="h-4 w-4" aria-hidden="true" />
            <span>{gameActive ? `Playing (${timeLeft}s)` : "Play Round"}</span>
          </button>
        </div>
      </div>

      <GiftCatcherArena
        gameActive={gameActive}
        timeLeft={timeLeft}
        gifts={gifts}
        onCatchGift={catchGift}
      />
    </div>
  );
}

interface OrnamentMemoryMatchProps {
  onScoreAwarded?: (delta: number) => void;
  onAllMatched?: () => void;
}

export function OrnamentMemoryMatch({
  onScoreAwarded,
  onAllMatched,
}: OrnamentMemoryMatchProps = {}) {
  const { showToast } = useToast();
  const { isPlaying } = useAudio();

  const [tiles, setTiles] = useState<OrnamentTile[]>(() =>
    buildInitialTiles(false)
  );
  const [flippedIds, setFlippedIds] = useState<number[]>([]);
  const [pairsFound, setPairsFound] = useState(0);
  const matchLockRef = useRef(false);
  const mismatchTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (mismatchTimerRef.current !== null) {
        window.clearTimeout(mismatchTimerRef.current);
      }
    };
  }, []);

  const resetMemoryMatch = () => {
    if (mismatchTimerRef.current !== null) {
      window.clearTimeout(mismatchTimerRef.current);
      mismatchTimerRef.current = null;
    }
    matchLockRef.current = false;
    setTiles(buildInitialTiles(true));
    setFlippedIds([]);
    setPairsFound(0);
  };

  const handleTileClick = (tile: OrnamentTile) => {
    if (matchLockRef.current || tile.matched || flippedIds.includes(tile.id)) {
      return;
    }

    const nextFlipped = [...flippedIds, tile.id];
    setFlippedIds(nextFlipped);

    if (nextFlipped.length === 2) {
      const [firstId, secondId] = nextFlipped;
      const firstTile = tiles.find((t) => t.id === firstId);
      const secondTile = tiles.find((t) => t.id === secondId);

      if (firstTile && secondTile && firstTile.kind === secondTile.kind) {
        setTiles((prev) =>
          prev.map((t) =>
            t.id === firstId || t.id === secondId ? { ...t, matched: true } : t
          )
        );
        setFlippedIds([]);
        const nextPairs = pairsFound + 1;
        setPairsFound(nextPairs);
        playArcadeChime(isPlaying, "catch");

        if (nextPairs === 4) {
          onScoreAwarded?.(15);
          onAllMatched?.();
          showToast({
            title: "All ornaments matched (+15 pts)",
            tone: "success",
          });
        }
      } else {
        matchLockRef.current = true;
        mismatchTimerRef.current = window.setTimeout(() => {
          setFlippedIds([]);
          matchLockRef.current = false;
          mismatchTimerRef.current = null;
        }, 600);
      }
    }
  };

  const renderTileIcon = (kind: OrnamentKind) => {
    if (kind === "star") return <Star className="h-4 w-4" aria-hidden="true" />;
    if (kind === "gift") return <Gift className="h-4 w-4" aria-hidden="true" />;
    if (kind === "snowflake")
      return <Sparkles className="h-4 w-4" aria-hidden="true" />;
    return <Trees className="h-4 w-4" aria-hidden="true" />;
  };

  return (
    <div className="wonder-card grid grid-cols-1 gap-8 p-6 lg:grid-cols-12 md:p-8">
      <div className="space-y-4 lg:col-span-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          Parlour Match
        </span>
        <h3 className="font-display text-3xl text-[var(--color-green)]">
          Nordic Ornament Memory Match
        </h3>
        <p className="text-sm font-medium tabular-nums text-[var(--color-ink)]">
          Pairs Found: <strong>{pairsFound} / 4</strong>
        </p>
        <button
          type="button"
          onClick={resetMemoryMatch}
          className="btn-wonder-secondary inline-flex min-h-11 items-center gap-2 px-4 py-2 text-sm font-semibold"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Shuffle Tiles
        </button>
      </div>

      <div className="grid grid-cols-4 gap-3 lg:col-span-8">
        {tiles.map((tile, idx) => {
          const isRevealed = tile.matched || flippedIds.includes(tile.id);
          return (
            <button
              key={tile.id}
              type="button"
              data-ornament={tile.kind}
              aria-label={`Ornament tile ${idx + 1}`}
              aria-pressed={isRevealed}
              onClick={() => handleTileClick(tile)}
              className={`flex min-h-20 items-center justify-center gap-1.5 rounded-[var(--radius-input)] border text-sm font-semibold transition-colors sm:min-h-24 ${
                tile.matched
                  ? "border-[var(--color-green)] bg-[var(--color-green-soft)] text-[var(--color-green)]"
                  : isRevealed
                  ? "border-[var(--color-red)] bg-[var(--color-red-soft)] text-[var(--color-red)]"
                  : "border-[var(--color-border-strong)] bg-[var(--color-surface-warm)] text-[var(--color-muted)] hover:border-[var(--color-green)] hover:text-[var(--color-green)]"
              }`}
            >
              {isRevealed ? (
                <>
                  {renderTileIcon(tile.kind)}
                  <span>{ORNAMENT_LABEL[tile.kind]}</span>
                </>
              ) : (
                "?"
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
