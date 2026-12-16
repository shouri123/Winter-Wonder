"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Compass,
  KeyRound,
  Lightbulb,
  Lock,
  RotateCcw,
  Sparkles,
  Trophy,
} from "lucide-react";
import { MYSTERY_CHAPTERS } from "@/data/mystery";
import { useAudio } from "@/features/audio/AudioProvider";
import { useWonderlandProgress } from "@/features/progress/WonderlandProgressProvider";
import { playArcadeChime } from "@/features/arcade/arcadeAudio";

const BRASS_TUMBLER_OPTIONS = [
  { label: "First Notch", choices: ["10", "12", "18"], initial: "10" },
  { label: "Second Notch", choices: ["20", "24", "31"], initial: "20" },
  { label: "Third Notch", choices: ["24", "25", "26"], initial: "24" },
] as const;

const REINDEER_DIAL_CHOICES = [
  "Dasher",
  "Dancer",
  "Prancer",
  "Rudolph",
] as const;

const CLOCKTOWER_CHIMES = [
  "Bell",
  "Star",
  "Lantern",
  "Snowflake",
] as const;

export function SantasMysteryGame() {
  const { progress, solveMysteryChapter } = useWonderlandProgress();
  const { isPlaying } = useAudio();

  // Standalone fallback state when rendered outside WonderlandProgressProvider
  const [fallbackSolvedChapter, setFallbackSolvedChapter] = useState(0);
  const solvedChapter = Math.max(
    progress.mysteryChapterSolved,
    fallbackSolvedChapter
  );

  const [activeChapterIdx, setActiveChapterIdx] = useState<number>(() =>
    Math.min(2, solvedChapter)
  );
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState<{
    tone: "neutral" | "error" | "success";
    text: string;
  } | null>(null);

  // Chapter 1 state
  const [brassNotches, setBrassNotches] = useState<[string, string, string]>([
    BRASS_TUMBLER_OPTIONS[0].initial,
    BRASS_TUMBLER_OPTIONS[1].initial,
    BRASS_TUMBLER_OPTIONS[2].initial,
  ]);

  // Chapter 2 state
  const [flightDial, setFlightDial] = useState<string[]>([]);

  // Chapter 3 state
  const [chimeSequence, setChimeSequence] = useState<string[]>([]);

  const activeChapter =
    MYSTERY_CHAPTERS[activeChapterIdx] ?? MYSTERY_CHAPTERS[0];
  const allSolved = solvedChapter >= 3;
  const mysteryBadgeUnlocked =
    allSolved || progress.unlockedBadges.includes("mystery-solver");

  const completeCurrentChapter = (chapterNumber: 1 | 2 | 3) => {
    const result = solveMysteryChapter(chapterNumber, 20);
    if (result.next.mysteryChapterSolved < chapterNumber) {
      setFallbackSolvedChapter((prev) => Math.max(prev, chapterNumber));
    }
    playArcadeChime(isPlaying, "success");
    setShowHint(false);

    if (chapterNumber < 3) {
      setFeedback({
        tone: "success",
        text: activeChapter.solvedNote,
      });
      setActiveChapterIdx(chapterNumber);
    } else {
      setFeedback({
        tone: "success",
        text: `${activeChapter.solvedNote} Mystery Solver badge unlocked (+60 XP)!`,
      });
    }
  };

  const handleSubmitChapter1 = () => {
    const expected = MYSTERY_CHAPTERS[0].solution;
    const isMatch = expected.every((val, idx) => brassNotches[idx] === val);
    if (isMatch) {
      completeCurrentChapter(1);
    } else {
      playArcadeChime(isPlaying, "alert");
      setFeedback({
        tone: "error",
        text: "The brass notches remain locked. Check the three workshop clue cards for the exact numbers.",
      });
    }
  };

  const handlePickReindeer = (name: string) => {
    if (flightDial.includes(name) || flightDial.length >= 3) return;
    setFlightDial((prev) => [...prev, name]);
    setFeedback(null);
  };

  const handleSubmitChapter2 = () => {
    const expected = MYSTERY_CHAPTERS[1].solution;
    const isMatch =
      flightDial.length === 3 &&
      expected.every((val, idx) => flightDial[idx] === val);
    if (isMatch) {
      completeCurrentChapter(2);
    } else {
      playArcadeChime(isPlaying, "alert");
      setFeedback({
        tone: "error",
        text: "The starlight dial did not align. Clear the cipher and place the three reindeer in logbook order.",
      });
    }
  };

  const handlePickChime = (chime: string) => {
    if (chimeSequence.includes(chime) || chimeSequence.length >= 3) return;
    setChimeSequence((prev) => [...prev, chime]);
    setFeedback(null);
  };

  const handleSubmitChapter3 = () => {
    const expected = MYSTERY_CHAPTERS[2].solution;
    const isMatch =
      chimeSequence.length === 3 &&
      expected.every((val, idx) => chimeSequence[idx] === val);
    if (isMatch) {
      completeCurrentChapter(3);
    } else {
      playArcadeChime(isPlaying, "alert");
      setFeedback({
        tone: "error",
        text: "The clocktower oak door stays shut. Clear the sequence and check the three belfry clues.",
      });
    }
  };

  const handleReplay = () => {
    setActiveChapterIdx(0);
    setBrassNotches(["10", "20", "24"]);
    setFlightDial([]);
    setChimeSequence([]);
    setShowHint(false);
    setFeedback(null);
  };

  return (
    <div className="wonder-card space-y-6 p-6 md:p-8">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
            <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
            3-Chapter Story Puzzle
          </span>
          <h3 className="font-display text-3xl text-[var(--color-green)]">
            Santa&apos;s Mystery
          </h3>
          <p className="max-w-2xl text-sm text-[var(--color-muted)]">
            Solve all three North Pole chapters using the clue cards to open
            Santa&apos;s Secret Map Room and earn the Mystery Solver badge (+60
            XP).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-warm)] px-3.5 py-1.5 font-mono text-xs font-semibold tabular-nums text-[var(--color-green)]">
            Chapters Solved: {Math.min(3, solvedChapter)} / 3
          </span>

          {mysteryBadgeUnlocked ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-green)] bg-[var(--color-green-soft)] px-3.5 py-1.5 text-xs font-semibold text-[var(--color-green)]">
              <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
              Mystery Solver Unlocked
            </span>
          ) : null}
        </div>
      </div>

      {/* Chapter Progress Stepper */}
      <div
        role="group"
        aria-label="Mystery chapters"
        className="grid grid-cols-1 gap-3 md:grid-cols-3"
      >
        {MYSTERY_CHAPTERS.map((chapter, idx) => {
          const isUnlocked = idx === 0 || solvedChapter >= idx;
          const isSolved = solvedChapter >= chapter.chapterNumber;
          const isActive = activeChapterIdx === idx;

          return (
            <button
              key={chapter.id}
              type="button"
              disabled={!isUnlocked}
              onClick={() => {
                setActiveChapterIdx(idx);
                setShowHint(false);
                setFeedback(null);
              }}
              aria-current={isActive ? "step" : undefined}
              className={`flex min-h-11 items-center justify-between gap-2 rounded-[var(--radius-input)] border px-4 py-3 text-left text-sm font-semibold transition-colors ${
                isActive
                  ? "border-[var(--color-red)] bg-[var(--color-red-soft)] text-[var(--color-ink)]"
                  : isSolved
                  ? "border-[var(--color-green)] bg-[var(--color-green-soft)] text-[var(--color-green)]"
                  : isUnlocked
                  ? "border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink)] hover:border-[var(--color-green)]"
                  : "cursor-not-allowed border-[var(--color-border)] bg-[var(--color-surface-warm)] text-[var(--color-muted)] opacity-60"
              }`}
            >
              <span className="flex items-center gap-2">
                {isSolved ? (
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[var(--color-green)]"
                    aria-hidden="true"
                  />
                ) : isUnlocked ? (
                  <Compass
                    className="h-4 w-4 shrink-0 text-[var(--color-red)]"
                    aria-hidden="true"
                  />
                ) : (
                  <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span>{chapter.title}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Chapter Panel */}
      <div className="space-y-6 rounded-[var(--radius-feature)] border border-[var(--color-border)] bg-[var(--color-surface-warm)] p-5 md:p-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
              {activeChapter.setting} · {activeChapter.subtitle}
            </p>
            <h4 className="font-display text-2xl text-[var(--color-green)]">
              {activeChapter.title}
            </h4>
            <p className="max-w-3xl text-sm leading-relaxed text-[var(--color-ink)]">
              {activeChapter.narrative}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowHint((prev) => !prev)}
            className="btn-wonder-secondary inline-flex min-h-11 shrink-0 items-center gap-2 px-4 py-2 text-xs font-semibold"
          >
            <Lightbulb className="h-4 w-4 text-[var(--color-gold)]" aria-hidden="true" />
            <span>{showHint ? "Hide Hint" : "Show Hint"}</span>
          </button>
        </div>

        {showHint ? (
          <div className="rounded-[var(--radius-input)] border border-[var(--color-gold)] bg-[var(--color-surface)] px-4 py-3 text-sm text-[var(--color-ink)]">
            <strong className="text-[var(--color-green)]">Elf Hint:</strong>{" "}
            {activeChapter.hint}
          </div>
        ) : null}

        {/* Clue Cards */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {activeChapter.clues.map((clue) => (
            <div
              key={clue.id}
              className="rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-green)]">
                {clue.source}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink)]">
                {clue.text}
              </p>
            </div>
          ))}
        </div>

        {/* Chapter-Specific Interactive Lock */}
        {activeChapter.chapterNumber === 1 ? (
          <div className="space-y-4 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {BRASS_TUMBLER_OPTIONS.map((tumbler, tIdx) => (
                <div
                  key={tumbler.label}
                  role="group"
                  aria-label={tumbler.label}
                  className="space-y-2"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                    {tumbler.label}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {tumbler.choices.map((choice) => {
                      const selected = brassNotches[tIdx] === choice;
                      return (
                        <button
                          key={choice}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => {
                            setBrassNotches((prev) => {
                              const copy: [string, string, string] = [...prev];
                              copy[tIdx] = choice;
                              return copy;
                            });
                            setFeedback(null);
                          }}
                          className={`min-h-11 min-w-12 rounded-[var(--radius-input)] border px-3.5 py-2 font-mono text-sm font-bold transition-colors ${
                            selected
                              ? "border-[var(--color-red)] bg-[var(--color-red)] text-white"
                              : "border-[var(--color-border-strong)] bg-[var(--color-page)] text-[var(--color-ink)] hover:border-[var(--color-green)]"
                          }`}
                        >
                          {choice}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <p className="font-mono text-sm text-[var(--color-muted)]">
                Selected Lock:{" "}
                <strong className="text-[var(--color-ink)]">
                  {brassNotches.join(" – ")}
                </strong>
              </p>
              <button
                type="button"
                onClick={handleSubmitChapter1}
                className="btn-wonder-primary inline-flex min-h-11 items-center gap-2 px-5 py-2.5 text-sm font-semibold"
              >
                <KeyRound className="h-4 w-4" aria-hidden="true" />
                <span>Unlock Brass Lock</span>
              </button>
            </div>
          </div>
        ) : null}

        {activeChapter.chapterNumber === 2 ? (
          <div className="space-y-4 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                Select 3 Reindeer in Flight Order
              </p>
              <div
                role="group"
                aria-label="Reindeer flight dial"
                className="flex flex-wrap gap-2.5"
              >
                {REINDEER_DIAL_CHOICES.map((name) => {
                  const chosen = flightDial.includes(name);
                  return (
                    <button
                      key={name}
                      type="button"
                      disabled={chosen}
                      onClick={() => handlePickReindeer(name)}
                      className={`min-h-11 rounded-[var(--radius-input)] border px-4 py-2 text-sm font-semibold transition-colors ${
                        chosen
                          ? "border-[var(--color-green)] bg-[var(--color-green-soft)] text-[var(--color-green)]"
                          : "border-[var(--color-border-strong)] bg-[var(--color-page)] text-[var(--color-ink)] hover:border-[var(--color-red)]"
                      }`}
                    >
                      {name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-[var(--color-muted)]">
                Formation:{" "}
                <strong className="font-mono text-[var(--color-ink)]">
                  {flightDial.length > 0 ? flightDial.join(" -> ") : "Empty"}
                </strong>
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setFlightDial([]);
                    setFeedback(null);
                  }}
                  className="btn-wonder-secondary inline-flex min-h-11 items-center gap-2 px-4 py-2 text-sm font-semibold"
                >
                  Clear Cipher
                </button>
                <button
                  type="button"
                  onClick={handleSubmitChapter2}
                  className="btn-wonder-primary inline-flex min-h-11 items-center gap-2 px-5 py-2.5 text-sm font-semibold"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>Verify Flight Cipher</span>
                </button>
              </div>
            </div>
          </div>
        ) : null}

        {activeChapter.chapterNumber === 3 ? (
          <div className="space-y-4 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                Select 3 Midnight Chimes in Sequence
              </p>
              <div
                role="group"
                aria-label="Clocktower midnight sequence"
                className="flex flex-wrap gap-2.5"
              >
                {CLOCKTOWER_CHIMES.map((chime) => {
                  const chosen = chimeSequence.includes(chime);
                  return (
                    <button
                      key={chime}
                      type="button"
                      disabled={chosen}
                      onClick={() => handlePickChime(chime)}
                      className={`min-h-11 rounded-[var(--radius-input)] border px-4 py-2 text-sm font-semibold transition-colors ${
                        chosen
                          ? "border-[var(--color-green)] bg-[var(--color-green-soft)] text-[var(--color-green)]"
                          : "border-[var(--color-border-strong)] bg-[var(--color-page)] text-[var(--color-ink)] hover:border-[var(--color-red)]"
                      }`}
                    >
                      {chime}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-[var(--color-muted)]">
                Chime Sequence:{" "}
                <strong className="font-mono text-[var(--color-ink)]">
                  {chimeSequence.length > 0
                    ? chimeSequence.join(" -> ")
                    : "Empty"}
                </strong>
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setChimeSequence([]);
                    setFeedback(null);
                  }}
                  className="btn-wonder-secondary inline-flex min-h-11 items-center gap-2 px-4 py-2 text-sm font-semibold"
                >
                  Clear Sequence
                </button>
                <button
                  type="button"
                  onClick={handleSubmitChapter3}
                  className="btn-wonder-primary inline-flex min-h-11 items-center gap-2 px-5 py-2.5 text-sm font-semibold"
                >
                  <KeyRound className="h-4 w-4" aria-hidden="true" />
                  <span>Open Secret Room</span>
                </button>
              </div>
            </div>
          </div>
        ) : null}

        {feedback ? (
          <div
            role="status"
            className={`rounded-[var(--radius-input)] border px-4 py-3 text-sm font-medium ${
              feedback.tone === "success"
                ? "border-[var(--color-green)] bg-[var(--color-green-soft)] text-[var(--color-green)]"
                : "border-[var(--color-danger)] bg-[var(--color-red-soft)] text-[var(--color-danger)]"
            }`}
          >
            {feedback.text}
          </div>
        ) : null}

        {allSolved ? (
          <div className="flex flex-col justify-between gap-3 rounded-[var(--radius-input)] border border-[var(--color-green)] bg-[var(--color-surface)] px-4 py-3 sm:flex-row sm:items-center">
            <p className="text-sm font-semibold text-[var(--color-green)]">
              All 3 mystery chapters solved! Santa&apos;s Secret Map Room is
              open.
            </p>
            <button
              type="button"
              onClick={handleReplay}
              className="btn-wonder-secondary inline-flex min-h-11 items-center gap-2 px-4 py-2 text-xs font-semibold"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Replay Chapters</span>
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
