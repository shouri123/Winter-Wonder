export type CountdownStatus = "counting" | "celebrating" | "invalid";

export interface CountdownSnapshot {
  status: CountdownStatus;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  targetLabel: string;
  timezoneLabel: string;
  celebrationMessage: string;
}

export const CHRISTMAS_2026_TARGET = {
  year: 2026,
  monthIndex: 11, // December (0-indexed)
  day: 25,
  hour: 0,
  minute: 0,
  second: 0,
  label: "December 25, 2026",
} as const;

export function createChristmas2026Target(): Date {
  return new Date(
    CHRISTMAS_2026_TARGET.year,
    CHRISTMAS_2026_TARGET.monthIndex,
    CHRISTMAS_2026_TARGET.day,
    CHRISTMAS_2026_TARGET.hour,
    CHRISTMAS_2026_TARGET.minute,
    CHRISTMAS_2026_TARGET.second,
    0
  );
}

export function getLocalTimezoneLabel(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "Local Time";
  } catch {
    return "Local Time";
  }
}

export function getCountdownSnapshot(
  now: Date,
  targetDate: Date = createChristmas2026Target()
): CountdownSnapshot {
  const timezoneLabel = getLocalTimezoneLabel();
  const targetLabel = CHRISTMAS_2026_TARGET.label;

  if (
    !(now instanceof Date) ||
    Number.isNaN(now.getTime()) ||
    !(targetDate instanceof Date) ||
    Number.isNaN(targetDate.getTime())
  ) {
    return {
      status: "invalid",
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      targetLabel,
      timezoneLabel,
      celebrationMessage: "Christmas 2026 schedule unavailable.",
    };
  }

  const diffMs = targetDate.getTime() - now.getTime();
  if (diffMs <= 0) {
    return {
      status: "celebrating",
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      targetLabel,
      timezoneLabel,
      celebrationMessage:
        "Merry Christmas 2026 — Winter Wonder 2026 is here. Wishing warmth and quiet wonder across every home.",
    };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    status: "counting",
    days,
    hours,
    minutes,
    seconds,
    targetLabel,
    timezoneLabel,
    celebrationMessage: "",
  };
}
