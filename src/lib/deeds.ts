export const DEFAULT_DEEDS_COUNT = 12;
export const MAX_DEEDS_GOAL = 25;

export function clampDeeds(value: number): number {
  if (!Number.isFinite(value)) return DEFAULT_DEEDS_COUNT;
  return Math.max(0, Math.min(MAX_DEEDS_GOAL, Math.floor(value)));
}

export function incrementDeeds(current: number): number {
  return clampDeeds(Math.max(0, current) + 1);
}

export function getDeedProgressPercent(count: number): number {
  const safe = clampDeeds(count);
  return Math.round((safe / MAX_DEEDS_GOAL) * 100);
}

export function getDeedFeedback(count: number): string {
  const safe = clampDeeds(count);
  const remaining = MAX_DEEDS_GOAL - safe;
  if (remaining <= 0) {
    return "The North Pole spire is glowing!";
  }
  return `${remaining} more to light the spire`;
}
