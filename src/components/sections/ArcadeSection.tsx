"use client";

import React, { useEffect, useRef, useState } from "react";
import { Gamepad2, Gift, Play, RotateCcw, Sparkles, Trees } from "lucide-react";
import { useStoredState } from "@/lib/useStoredState";
import { useToast } from "@/components/ui/ToastProvider";

interface SpawnedGift {
  id: number;
  leftPct: number;
  topPct: number;
}

type OrnamentKind = "tree" | "snowflake" | "star" | "gift";

interface OrnamentTile {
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

export function ArcadeSection() {
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useStoredState<number>(
    "ww:arcade-best",
    0,
    isPositiveNumber
  );
  const { showToast } = useToast();

  const [gameActive, setGameActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(20);
  const [gifts, setGifts] = useState<SpawnedGift[]>([]);
  const giftIdRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  const spawnRef = useRef<number | null>(null);
  const cleanupTimersRef = useRef<number[]>([]);

  const [triviaStatus, setTriviaStatus] = useState<"idle" | "correct" | "wrong">(
    "idle"
  );

  const [tiles, setTiles] = useState<OrnamentTile[]>(() =>
    buildInitialTiles(false)
  );
  const [flippedIds, setFlippedIds] = useState<number[]>([]);
  const [pairsFound, setPairsFound] = useState(0);
  const matchLockRef = useRef(false);

  const addScore = (delta: number) => {
    const nextScore = score + delta;
    setScore(nextScore);
    if (nextScore > bestScore) {
      setBestScore(nextScore);
    }
  };

  useEffect(() => {
    const cleanupTimers = cleanupTimersRef.current;
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
      if (spawnRef.current !== null) window.clearInterval(spawnRef.current);
      for (const tid of cleanupTimers) {
        window.clearTimeout(tid);
      }
    };
  }, []);

  const stopGiftRound = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (spawnRef.current !== null) {
      window.clearInterval(spawnRef.current);
      spawnRef.current = null;
    }
    setGameActive(false);
    setGifts([]);
  };

  const spawnOneGift = () => {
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
  };

  const startGiftRound = () => {
    stopGiftRound();
    setGameActive(true);
    setTimeLeft(20);
    spawnOneGift();

    spawnRef.current = window.setInterval(spawnOneGift, 800);
    timerRef.current = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          stopGiftRound();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const catchGift = (id: number) => {
    setGifts((prev) => prev.filter((g) => g.id !== id));
    addScore(10);
  };

  const answerTrivia = (isCorrect: boolean) => {
    if (triviaStatus === "correct") return;
    if (isCorrect) {
      setTriviaStatus("correct");
      addScore(5);
      showToast({
        title: "Trivia bonus (+5 pts)",
        message: "16th-century German families popularized indoor Christmas trees.",
        tone: "success",
      });
    } else {
      setTriviaStatus("wrong");
    }
  };

  const resetMemoryMatch = () => {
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
        if (nextPairs === 4) {
          addScore(15);
          showToast({
            title: "All ornaments matched (+15 pts)",
            tone: "success",
          });
        }
      } else {
        matchLockRef.current = true;
        window.setTimeout(() => {
          setFlippedIds([]);
          matchLockRef.current = false;
        }, 600);
      }
    }
  };

  return (
    <section
      id="arcade"
      className="border-y border-[var(--color-border)] bg-[var(--color-surface-warm)] py-16 text-[var(--color-ink)] md:py-24"
    >
      <div className="atlas-container space-y-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-2">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
              <Gamepad2 className="h-4 w-4" aria-hidden="true" />
              Workshop Parlour Arcade
            </span>
            <h2
              className="font-display text-[var(--color-green)]"
              style={{ fontSize: "var(--type-section)" }}
            >
              Starlight Gift Catcher &amp; Winter Parlour Games
            </h2>
            <p className="text-base text-[var(--color-muted)]">
              Press Play Round and tap glowing gifts (+10 pts each) before they
              fade, or test your eye at Nordic Ornament Memory Match.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 tabular-nums">
            <div className="flex items-center gap-2 rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-sm shadow-xs">
              <span className="text-[var(--color-muted)]">Score</span>
              <span
                data-testid="arcade-score"
                className="font-mono text-xl font-bold text-[var(--color-green)]"
              >
                {score}
              </span>
            </div>

            <div className="flex items-center gap-2 rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-sm shadow-xs">
              <span className="text-[var(--color-muted)]">Best:</span>
              <span className="font-mono font-bold text-[var(--color-red)]">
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

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div
            aria-label="Starlight Gift Catcher Arena"
            className="relative flex h-72 items-center justify-center overflow-hidden rounded-[var(--radius-feature)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-soft)] lg:col-span-7"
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
                onClick={() => catchGift(gift.id)}
                style={{ left: `${gift.leftPct}%`, top: `${gift.topPct}%` }}
                className="btn-wonder-primary absolute inline-flex h-12 min-w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-1 px-3 text-sm font-bold"
              >
                <Gift className="h-4 w-4" aria-hidden="true" />
                +10
              </button>
            ))}
          </div>

          <div className="wonder-card flex flex-col justify-between gap-4 p-6 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-green)]">
                Christmas Trivia
              </p>
              <h3 className="mt-1.5 font-display text-2xl text-[var(--color-ink)]">
                Which country started decorating evergreen Christmas trees
                indoors?
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              {[
                { label: "Germany (16th century)", correct: true },
                { label: "Norway (19th century)", correct: false },
                { label: "Scotland (18th century)", correct: false },
              ].map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => answerTrivia(opt.correct)}
                  className={`min-h-11 rounded-[var(--radius-input)] border px-4 py-2 text-left text-sm font-semibold transition-colors ${
                    triviaStatus === "correct" && opt.correct
                      ? "border-[var(--color-green)] bg-[var(--color-green-soft)] text-[var(--color-green)]"
                      : "border-[var(--color-border-strong)] bg-[var(--color-page)] text-[var(--color-ink)] hover:border-[var(--color-green)]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <p className="text-xs font-medium text-[var(--color-muted)]">
              {triviaStatus === "correct"
                ? "Correct! 16th-century German families brought decorated fir trees indoors (+5 pts)."
                : triviaStatus === "wrong"
                ? "Close! That tradition began in 16th-century Germany."
                : "Pick an answer to earn +5 bonus points."}
            </p>
          </div>
        </div>

        {/* Memory Match */}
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
                  className={`flex h-20 items-center justify-center gap-1.5 rounded-[var(--radius-input)] border text-sm font-semibold transition-colors sm:h-24 ${
                    tile.matched
                      ? "border-[var(--color-green)] bg-[var(--color-green-soft)] text-[var(--color-green)]"
                      : isRevealed
                      ? "border-[var(--color-red)] bg-[var(--color-red-soft)] text-[var(--color-red)]"
                      : "border-[var(--color-border-strong)] bg-[var(--color-surface-warm)] text-[var(--color-muted)] hover:border-[var(--color-green)] hover:text-[var(--color-green)]"
                  }`}
                >
                  {isRevealed ? (
                    <>
                      <Trees className="h-4 w-4" aria-hidden="true" />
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
      </div>
    </section>
  );
}
