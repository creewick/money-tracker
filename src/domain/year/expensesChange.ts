const PERCENT = 100;

export function expensesChange(current: number, previous: number): number | null {
  if (previous <= 0) return null;
  return Math.round(((current - previous) / previous) * PERCENT);
}
