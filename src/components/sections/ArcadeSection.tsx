"use client";

import React, { useEffect, useRef, useState } from "react";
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

  return (
    <section
      id="arcade"
      className="border-b border-[var(--line)] bg-[var(--ground)] pt-20 pb-16 text-[var(--ink)] md:pt-28 md:pb-24"
    >
      <div className="atlas-container space-y-12">
        {/* Heading in left 4 cols, 60-70ch rules and strongest line in right 7 cols */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2
              className="font-display font-extrabold text-[var(--ink)]"
              style={{
                fontSize: "var(--type-section)",
                lineHeight: 0.92,
                letterSpacing: 0,
              }}
            >
              Starlight Gift Catcher &amp; Winter Parlour Games
            </h2>
          </div>

          <div className="space-y-5 lg:col-span-7 lg:col-start-6">
            <p className="max-w-[65ch] text-3xl font-bold leading-snug text-[var(--ink)] sm:text-4xl">
              Press and tap glowing gifts (+10 pts each) before they fade!
            </p>
            <p className="max-w-[65ch] text-[17px] leading-[1.55] text-[var(--muted)]">
              Every 20-second workshop round drops parcel buttons for 1,500 ms.
              Pair the timed board with Christmas lore trivia and four-pair
              ornament matching, saved locally on this device.
            </p>
            <p className="max-w-[65ch] text-[14px] text-[var(--muted)]">
              Gap: Owner confirmation pending on what varies between rounds,
              player count support, and primary play devices.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2 tabular-nums">
              <div className="flex items-center gap-2 rounded-[4px] border border-[var(--line)] px-4 py-2 text-[14px]">
                <span className="text-[var(--muted)]">Score</span>
                <span
                  data-testid="arcade-score"
                  className="font-sans text-xl font-bold tabular-nums text-[var(--ink)]"
                >
                  {score}
                </span>
              </div>

              <div className="flex items-center gap-2 rounded-[4px] border border-[var(--line)] px-4 py-2 text-[14px]">
                <span className="text-[var(--muted)]">Best:</span>
                <span className="font-sans font-bold tabular-nums text-[var(--ink)]">
                  {bestScore}
                </span>
              </div>

              <button
                type="button"
                onClick={startGiftRound}
                disabled={gameActive}
                className="np-btn-outline inline-flex min-h-11 items-center px-5 py-2 text-[14px] font-semibold disabled:cursor-not-allowed disabled:opacity-50"
              >
                {gameActive ? `Playing (${timeLeft}s)` : "Play Round"}
              </button>
            </div>
          </div>
        </div>

        {/* Live Play Arena (8 cols) + Trivia (4 cols) */}
        <div className="grid grid-cols-1 gap-8 border-t border-[var(--line)] pt-10 lg:grid-cols-12">
          <div
            aria-label="Starlight Gift Catcher Arena"
            className="relative flex h-72 items-center justify-center overflow-hidden rounded-[4px] border border-[var(--line)] bg-[var(--ground)] lg:col-span-8"
          >
            {!gameActive ? (
              <div className="max-w-md space-y-2 px-6 text-left">
                <p className="text-[17px] font-semibold text-[var(--ink)]">
                  Starlight Gift Catcher Arena ready
                </p>
                <p className="text-[14px] leading-[1.55] text-[var(--muted)]">
                  Press Play Round to launch the 20s timer and tap falling
                  targets before they clear at 1.5s.
                </p>
              </div>
            ) : null}

            {gameActive ? (
              <span className="absolute right-3 top-3 rounded-[4px] border border-[var(--line)] bg-[var(--ground)] px-3 py-1 text-[14px] font-medium tabular-nums text-[var(--ink)]">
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
                className="absolute inline-flex h-12 min-w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[4px] border border-[var(--ink)] bg-[var(--accent)] px-2.5 text-[14px] font-bold text-white transition-[transform] duration-150 active:scale-95"
              >
                +10
              </button>
            ))}
          </div>

          <div className="flex flex-col justify-between gap-4 border-t border-[var(--line)] pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div>
              <p className="text-[14px] text-[var(--muted)]">
                Learn &amp; Play Trivia
              </p>
              <h3 className="mt-2 font-display text-3xl font-extrabold leading-[0.98] text-[var(--ink)]">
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
                  className={`min-h-11 rounded-[4px] border px-4 py-2 text-left text-[14px] font-semibold transition-[border-color,background-color] duration-150 ${
                    triviaStatus === "correct" && opt.correct
                      ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--ground)]"
                      : "border-[var(--line)] bg-[var(--ground)] text-[var(--ink)] hover:border-[var(--ink)]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <p className="text-[14px] text-[var(--muted)]">
              {triviaStatus === "correct"
                ? "Correct! 16th-century German families brought decorated fir trees indoors (+5 pts)."
                : triviaStatus === "wrong"
                ? "Close! That tradition began in 16th-century Germany."
                : "Pick an answer to earn +5 bonus starlight points."}
            </p>
          </div>
        </div>

        {/* Row 2: Nordic Ornament Memory Match (4 col instructions + 8 col board) */}
        <div className="grid grid-cols-1 gap-8 border-t border-[var(--line)] pt-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <p className="text-[14px] text-[var(--muted)]">Parlour Mini-Game</p>
            <h3 className="font-display text-4xl font-extrabold leading-[0.95] text-[var(--ink)]">
              Nordic Ornament Memory Match
            </h3>
            <p className="text-[14px] tabular-nums text-[var(--ink)]">
              Pairs Found: <strong>{pairsFound} / 4</strong>
            </p>
            <button
              type="button"
              onClick={resetMemoryMatch}
              className="np-btn-outline inline-flex min-h-11 items-center px-4 py-2 text-[14px] font-semibold"
            >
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
                  className={`flex h-20 items-center justify-center rounded-[4px] border text-[14px] font-semibold transition-[border-color,background-color] duration-150 sm:h-24 ${
                    tile.matched
                      ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--ground)]"
                      : isRevealed
                      ? "border-[var(--ink)] bg-[var(--ground)] text-[var(--ink)]"
                      : "border-[var(--line)] bg-[var(--ground)] text-[var(--muted)] hover:border-[var(--ink)] hover:text-[var(--ink)]"
                  }`}
                >
                  {isRevealed ? ORNAMENT_LABEL[tile.kind] : "?"}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
