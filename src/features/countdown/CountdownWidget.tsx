"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import {
  createChristmas2026Target,
  getCountdownSnapshot,
  type CountdownSnapshot,
} from "@/lib/countdown";

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

const subscribeNoop = () => () => {};

export function CountdownWidget() {
  const isClient = useSyncExternalStore(subscribeNoop, () => true, () => false);
  const [tickSnapshot, setTickSnapshot] = useState<CountdownSnapshot | null>(null);
  const snapshot = isClient
    ? (tickSnapshot ?? getCountdownSnapshot(new Date(), createChristmas2026Target()))
    : null;

  useEffect(() => {
    const target = createChristmas2026Target();
    const interval = window.setInterval(() => {
      setTickSnapshot(getCountdownSnapshot(new Date(), target));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="rounded-[var(--radius-feature)] border border-[var(--color-border)] bg-[var(--ww-night-raised)] p-6 md:p-10">
      <div className="flex flex-col justify-between gap-3 border-b border-[var(--color-border)] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--ww-glacier)]">
            Christmas Target
          </p>
          <h3 className="mt-2 font-display text-3xl text-[var(--ww-snow)] md:text-4xl">
            {snapshot ? snapshot.targetLabel : "December 25, 2026"}
          </h3>
        </div>
        <p className="font-mono text-xs text-[var(--ww-muted-light)]">
          Timezone: {snapshot ? snapshot.timezoneLabel : "Local"}
        </p>
      </div>

      {snapshot?.status === "celebrating" ? (
        <div
          role="status"
          className="mt-6 rounded-[var(--radius-card)] border border-[var(--ww-hearth)]/40 bg-[var(--ww-pine)] p-6 text-center"
        >
          <p className="font-display text-3xl text-[var(--ww-hearth)]">
            Merry Christmas 2026
          </p>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[var(--ww-snow)]">
            {snapshot.celebrationMessage}
          </p>
        </div>
      ) : snapshot?.status === "invalid" ? (
        <p className="mt-6 text-sm text-[var(--color-danger)]">
          {snapshot.celebrationMessage}
        </p>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { label: "Days", value: snapshot ? pad(snapshot.days) : "--" },
            { label: "Hours", value: snapshot ? pad(snapshot.hours) : "--" },
            { label: "Minutes", value: snapshot ? pad(snapshot.minutes) : "--" },
            { label: "Seconds", value: snapshot ? pad(snapshot.seconds) : "--" },
          ].map((unit) => (
            <div
              key={unit.label}
              className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--ww-night)]/70 p-4 text-center md:p-6"
            >
              <span className="block font-mono text-3xl font-medium tabular-nums text-[var(--ww-snow)] md:text-5xl">
                {unit.value}
              </span>
              <span className="mt-2 block text-xs uppercase tracking-widest text-[var(--ww-muted-light)]">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
