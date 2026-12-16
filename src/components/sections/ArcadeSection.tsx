"use client";

import React, { useCallback, useRef, useState } from "react";
import { Gamepad2, Play } from "lucide-react";
import { useStoredState } from "@/lib/useStoredState";
import { useToast } from "@/components/ui/ToastProvider";
import {
  GiftCatcherArena,
  OrnamentMemoryMatch,
  useGiftCatcher,
} from "@/features/arcade/ClassicParlourGames";

const isPositiveNumber = (v: unknown): v is number =>
  typeof v === "number" && Number.isFinite(v) && v >= 0;

export function ArcadeSection() {
  const [score, setScore] = useState(0);
  const scoreRef = useRef(0);
  const [bestScore, setBestScore] = useStoredState<number>(
    "ww:arcade-best",
    0,
    isPositiveNumber
  );
  const { showToast } = useToast();
  const [triviaStatus, setTriviaStatus] = useState<"idle" | "correct" | "wrong">(
    "idle"
  );

  const addScore = useCallback(
    (delta: number) => {
      const nextScore = scoreRef.current + delta;
      scoreRef.current = nextScore;
      setScore(nextScore);
      if (nextScore > bestScore) {
        setBestScore(nextScore);
      }
    },
    [bestScore, setBestScore]
  );

  const { gameActive, timeLeft, gifts, startGiftRound, catchGift } =
    useGiftCatcher({
      onScoreAwarded: addScore,
    });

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
          <GiftCatcherArena
            gameActive={gameActive}
            timeLeft={timeLeft}
            gifts={gifts}
            onCatchGift={catchGift}
            className="lg:col-span-7"
          />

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
        <OrnamentMemoryMatch onScoreAwarded={addScore} />
      </div>
    </section>
  );
}
