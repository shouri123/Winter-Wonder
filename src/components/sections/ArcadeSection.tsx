"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Gamepad2,
  Gift,
  HelpCircle,
  Play,
  RotateCcw,
  Snowflake,
  Star,
  Trees,
  Trophy,
} from "lucide-react";
import { useStoredState } from "@/lib/useStoredState";
import { useToast } from "@/components/ui/ToastProvider";

type OrnamentKind = "tree" | "snowflake" | "star" | "gift";

interface OrnamentTile {
  id: number;
  kind: OrnamentKind;
  matched: boolean;
}

interface SpawnedGift {
  id: number;
  leftPct: number;
  topPct: number;
}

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

  // --- Starlight Gift Catcher ---
  const [gameActive, setGameActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(20);
  const [gifts, setGifts] = useState<SpawnedGift[]>([]);
  const giftIdRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  const spawnRef = useRef<number | null>(null);
  const cleanupTimersRef = useRef<number[]>([]);

  // --- Lore Trivia ---
  const [triviaStatus, setTriviaStatus] = useState<"idle" | "correct" | "wrong">(
    "idle"
  );

  // --- Nordic Ornament Memory Match ---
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

  const renderOrnamentIcon = (kind: OrnamentKind) => {
    if (kind === "tree") return <Trees className="h-6 w-6 text-[var(--np-evergreen-bright)]" aria-hidden="true" />;
    if (kind === "snowflake") return <Snowflake className="h-6 w-6 text-[var(--np-snow)]" aria-hidden="true" />;
    if (kind === "star") return <Star className="h-6 w-6 text-[var(--np-gold)]" aria-hidden="true" />;
    return <Gift className="h-6 w-6 text-[#FFB3AD]" aria-hidden="true" />;
  };

  return (
    <section
      id="arcade"
      className="border-t border-[var(--color-border)] bg-[var(--np-midnight)] py-16 text-[var(--np-snow)] md:py-24"
    >
      <div className="atlas-container">
        <div className="rounded-[var(--radius-feature)] border border-[var(--color-gold-border)] bg-[var(--np-surface)]/85 p-6 shadow-2xl backdrop-blur-md md:p-10">
          {/* Header & Score Readout */}
          <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--np-crimson)]/60 bg-[var(--np-crimson)]/20 px-3 py-1">
                <Gamepad2
                  className="h-4 w-4 text-[var(--np-gold)]"
                  aria-hidden="true"
                />
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--np-gold)]">
                  Playable Workshop Arcade
                </span>
              </div>
              <h2
                className="mt-3 font-display leading-tight text-[var(--np-snow)]"
                style={{ fontSize: "var(--type-display-md)" }}
              >
                Starlight Gift Catcher &amp; Winter Parlour Games
              </h2>
              <p className="mt-2 max-w-prose text-sm text-[var(--np-snow-muted)]">
                Catch glowing workshop gifts, match Nordic ornaments, and answer
                holiday lore trivia to build your sleigh score.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-3 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--np-midnight-deep)] px-4 py-2.5">
                <span className="text-xs font-medium text-[var(--np-snow-muted)]">
                  Score
                </span>
                <span
                  data-testid="arcade-score"
                  className="font-mono text-2xl font-bold tabular-nums text-[var(--np-gold)]"
                >
                  {score}
                </span>
              </div>

              <div className="flex items-center gap-2 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--np-midnight-deep)] px-3.5 py-2.5">
                <Trophy
                  className="h-4 w-4 text-[var(--np-gold)]"
                  aria-hidden="true"
                />
                <span className="font-mono text-xs tabular-nums text-[var(--np-snow-muted)]">
                  Best: {bestScore}
                </span>
              </div>

              <button
                type="button"
                onClick={startGiftRound}
                disabled={gameActive}
                className="snow-cta inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--np-crimson)] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--np-crimson-hover)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                {gameActive ? `Playing (${timeLeft}s)` : "Play Round"}
              </button>
            </div>
          </div>

          {/* Row 1: Gift Catcher Arena + Lore Trivia */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div
              aria-label="Starlight Gift Catcher Arena"
              className="relative flex h-64 items-center justify-center overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--np-midnight-deep)] lg:col-span-7"
            >
              {!gameActive ? (
                <div className="flex flex-col items-center gap-2 px-6 text-center">
                  <Gift
                    className="h-10 w-10 text-[var(--np-gold)]"
                    aria-hidden="true"
                  />
                  <p className="text-sm text-[var(--np-snow-muted)]">
                    Press <strong className="text-[var(--np-gold)]">Play Round</strong>{" "}
                    and tap glowing gifts (+10 pts each) before they fade!
                  </p>
                </div>
              ) : null}

              {gameActive ? (
                <span className="absolute right-3 top-3 rounded-full border border-[var(--np-gold)]/45 bg-[var(--np-surface)] px-3 py-1 font-mono text-xs font-semibold tabular-nums text-[var(--np-gold)]">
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
                  className="absolute inline-flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[var(--np-gold)] bg-[var(--np-crimson)] text-[var(--np-gold)] shadow-lg transition-transform hover:scale-110"
                >
                  <Gift className="h-5 w-5" aria-hidden="true" />
                </button>
              ))}
            </div>

            {/* Lore Trivia */}
            <div className="flex flex-col justify-between gap-4 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--np-midnight-deep)]/75 p-5 lg:col-span-5">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--np-evergreen-bright)]">
                  Learn &amp; Play Trivia
                </span>
                <h3 className="mt-1.5 text-base font-semibold text-[var(--np-snow)]">
                  Which country started the tradition of decorating evergreen
                  Christmas trees indoors?
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-2">
                {[
                  { label: "Germany (16th century)", correct: true },
                  { label: "Norway (19th century)", correct: false },
                  { label: "Scotland (18th century)", correct: false },
                ].map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => answerTrivia(opt.correct)}
                    className={`min-h-11 rounded-[var(--radius-tight)] border px-4 py-2 text-left text-sm transition-colors ${
                      triviaStatus === "correct" && opt.correct
                        ? "border-[var(--np-evergreen-bright)] bg-[var(--np-evergreen)] text-white"
                        : "border-[var(--color-border)] bg-[var(--np-surface)] text-[var(--np-snow)] hover:border-[var(--np-gold)]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <p className="text-xs font-medium text-[var(--np-snow-muted)]">
                {triviaStatus === "correct"
                  ? "Correct! 16th-century German families brought decorated fir trees indoors (+5 pts)."
                  : triviaStatus === "wrong"
                  ? "Close! That tradition began in 16th-century Germany."
                  : "Pick an answer to earn +5 bonus starlight points."}
              </p>
            </div>
          </div>

          {/* Row 2: Nordic Ornament Memory Match (from Reference #2) */}
          <div className="mt-8 border-t border-[var(--color-border)] pt-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--np-gold)]">
                  Parlour Mini-Game
                </span>
                <h3 className="mt-1 font-display text-2xl text-[var(--np-snow)]">
                  Nordic Ornament Memory Match
                </h3>
              </div>

              <div className="flex items-center gap-4">
                <span className="font-mono text-sm tabular-nums text-[var(--np-snow)]">
                  Pairs Found: <strong>{pairsFound} / 4</strong>
                </span>
                <button
                  type="button"
                  onClick={resetMemoryMatch}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--color-border)] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--np-snow)] hover:border-[var(--np-gold)] hover:text-[var(--np-gold)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Shuffle Tiles
                </button>
              </div>
            </div>

            <div className="grid max-w-2xl grid-cols-4 gap-3">
              {tiles.map((tile, idx) => {
                const isRevealed =
                  tile.matched || flippedIds.includes(tile.id);
                return (
                  <button
                    key={tile.id}
                    type="button"
                    data-ornament={tile.kind}
                    aria-label={`Ornament tile ${idx + 1}`}
                    aria-pressed={isRevealed}
                    onClick={() => handleTileClick(tile)}
                    className={`flex h-20 items-center justify-center rounded-[var(--radius-card)] border transition-colors sm:h-24 ${
                      tile.matched
                        ? "border-[var(--np-evergreen-bright)] bg-[var(--np-evergreen)]/60"
                        : isRevealed
                        ? "border-[var(--np-gold)] bg-[var(--np-surface-high)]"
                        : "border-[var(--color-border)] bg-[var(--np-midnight-deep)] hover:border-[var(--np-gold)]/70"
                    }`}
                  >
                    {isRevealed ? (
                      <span className="flex items-center gap-1">
                        {renderOrnamentIcon(tile.kind)}
                        {tile.matched ? (
                          <CheckCircle2
                            className="h-3.5 w-3.5 text-[var(--np-evergreen-bright)]"
                            aria-hidden="true"
                          />
                        ) : null}
                      </span>
                    ) : (
                      <HelpCircle
                        className="h-5 w-5 text-[var(--np-snow-muted)]"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
