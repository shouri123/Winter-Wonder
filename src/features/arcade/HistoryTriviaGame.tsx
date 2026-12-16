"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  RotateCcw,
  Trophy,
  XCircle,
} from "lucide-react";
import { HISTORY_TRIVIA_QUESTIONS } from "@/data/mystery";
import { useAudio } from "@/features/audio/AudioProvider";
import { useWonderlandProgress } from "@/features/progress/WonderlandProgressProvider";
import { playArcadeChime } from "@/features/arcade/arcadeAudio";

export function HistoryTriviaGame() {
  const { progress, completeActivity, unlockBadge } = useWonderlandProgress();
  const { isPlaying } = useAudio();

  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const totalQuestions = HISTORY_TRIVIA_QUESTIONS.length;
  const currentQuestion =
    HISTORY_TRIVIA_QUESTIONS[questionIndex] ?? HISTORY_TRIVIA_QUESTIONS[0];
  const hasAnswered = selectedOption !== null;
  const isCorrect =
    hasAnswered && selectedOption === currentQuestion.correctIndex;

  const badgeUnlocked =
    progress.unlockedBadges.includes("history-detective") ||
    (completed && score >= 4);

  const handleSelectOption = (optionIndex: number) => {
    if (hasAnswered) return;
    setSelectedOption(optionIndex);
    if (optionIndex === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
      playArcadeChime(isPlaying, "catch");
    } else {
      playArcadeChime(isPlaying, "alert");
    }
  };

  const handleNext = () => {
    if (questionIndex + 1 < totalQuestions) {
      setQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setCompleted(true);
      if (score >= 4) {
        completeActivity("trivia-pass", 25);
        unlockBadge("history-detective");
        playArcadeChime(isPlaying, "success");
      }
    }
  };

  const handleRestart = () => {
    setQuestionIndex(0);
    setSelectedOption(null);
    setScore(0);
    setCompleted(false);
  };

  return (
    <div className="wonder-card space-y-6 p-6 md:p-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            5-Question History &amp; Customs Quiz
          </span>
          <h3 className="font-display text-3xl text-[var(--color-green)]">
            Christmas History Trivia
          </h3>
          <p className="max-w-2xl text-sm text-[var(--color-muted)]">
            Answer 5 questions from Christmas history and global holiday
            customs. Score 4 / 5 or higher to earn +25 XP and the History
            Detective badge.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface-warm)] px-3.5 py-1.5 font-mono text-xs font-semibold tabular-nums text-[var(--color-green)]">
            Score: {score} / {totalQuestions}
          </span>
          {badgeUnlocked ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-green)] bg-[var(--color-green-soft)] px-3.5 py-1.5 text-xs font-semibold text-[var(--color-green)]">
              <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
              History Detective Unlocked
            </span>
          ) : null}
        </div>
      </div>

      {!completed ? (
        <div className="space-y-5 rounded-[var(--radius-feature)] border border-[var(--color-border)] bg-[var(--color-surface-warm)] p-5 md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
            <span>
              Question {questionIndex + 1} of {totalQuestions}
            </span>
            <span className="text-[var(--color-green)]">
              {currentQuestion.topic}
            </span>
          </div>

          <h4 className="font-display text-2xl text-[var(--color-ink)]">
            {currentQuestion.question}
          </h4>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = selectedOption === idx;
              const isOptionCorrect = idx === currentQuestion.correctIndex;

              let buttonClasses =
                "border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink)] hover:border-[var(--color-green)]";

              if (hasAnswered) {
                if (isOptionCorrect) {
                  buttonClasses =
                    "border-[var(--color-green)] bg-[var(--color-green-soft)] text-[var(--color-green)]";
                } else if (isSelected) {
                  buttonClasses =
                    "border-[var(--color-danger)] bg-[var(--color-red-soft)] text-[var(--color-danger)]";
                } else {
                  buttonClasses =
                    "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-muted)] opacity-75";
                }
              }

              return (
                <button
                  key={option}
                  type="button"
                  disabled={hasAnswered}
                  onClick={() => handleSelectOption(idx)}
                  className={`flex min-h-11 items-center justify-between gap-2 rounded-[var(--radius-input)] border px-4 py-3 text-left text-sm font-semibold transition-colors ${buttonClasses}`}
                >
                  <span>{option}</span>
                  {hasAnswered && isOptionCorrect ? (
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[var(--color-green)]"
                      aria-hidden="true"
                    />
                  ) : null}
                  {hasAnswered && isSelected && !isOptionCorrect ? (
                    <XCircle
                      className="h-4 w-4 shrink-0 text-[var(--color-danger)]"
                      aria-hidden="true"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>

          {hasAnswered ? (
            <div className="space-y-4">
              <div
                role="status"
                className={`rounded-[var(--radius-input)] border px-4 py-3 text-sm ${
                  isCorrect
                    ? "border-[var(--color-green)] bg-[var(--color-green-soft)] text-[var(--color-green)]"
                    : "border-[var(--color-danger)] bg-[var(--color-red-soft)] text-[var(--color-ink)]"
                }`}
              >
                <p className="font-semibold">
                  {isCorrect
                    ? "Correct!"
                    : `Not quite — the answer is ${currentQuestion.options[currentQuestion.correctIndex]}.`}
                </p>
                <p className="mt-1 text-xs text-[var(--color-ink)]">
                  {currentQuestion.explanation}
                </p>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="btn-wonder-primary inline-flex min-h-11 items-center gap-2 px-5 py-2.5 text-sm font-semibold"
                >
                  <span>
                    {questionIndex + 1 < totalQuestions
                      ? "Next Question"
                      : "See Final Score"}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : null}
        </div>
      ) : (
        <div className="space-y-4 rounded-[var(--radius-feature)] border border-[var(--color-border)] bg-[var(--color-surface-warm)] p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
                Quiz Summary
              </p>
              <h4 className="font-display text-3xl text-[var(--color-green)]">
                Final Score: {score} / {totalQuestions}
              </h4>
              <p className="text-sm text-[var(--color-ink)]">
                {score >= 4
                  ? "Splendid work! You earned +25 XP and unlocked the History Detective badge."
                  : "Score at least 4 / 5 to unlock the History Detective badge. Try another round!"}
              </p>
            </div>

            <button
              type="button"
              onClick={handleRestart}
              className="btn-wonder-primary inline-flex min-h-11 shrink-0 items-center gap-2 px-5 py-2.5 text-sm font-semibold"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Play Trivia Again</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
