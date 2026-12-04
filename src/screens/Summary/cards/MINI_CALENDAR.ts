const CELL = 13;
const GAP = 2.2;
const DAYS_IN_WEEK = 7;
const EDGE = 1;

export const MINI_CALENDAR = {
  cell: CELL,
  step: CELL + GAP,
  radius: 3,
  viewBox: (weeks: number): string => {
    const width = DAYS_IN_WEEK * CELL + (DAYS_IN_WEEK - 1) * GAP + EDGE * 2;
    const height = weeks * CELL + (weeks - 1) * GAP + EDGE * 2;
    return `${String(-EDGE)} ${String(-EDGE)} ${String(width)} ${String(height)}`;
  },
} as const;
