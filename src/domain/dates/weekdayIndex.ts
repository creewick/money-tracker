const DAYS_IN_WEEK = 7;
const MONDAY_SHIFT = 6;

export function weekdayIndex(isoDate: string): number {
  return (new Date(`${isoDate}T00:00:00Z`).getUTCDay() + MONDAY_SHIFT) % DAYS_IN_WEEK;
}
