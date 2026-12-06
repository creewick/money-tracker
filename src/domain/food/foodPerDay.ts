const ROUND_TO = 100;

export function foodPerDay(total: number, days: number): number {
  if (days <= 0) return 0;
  return Math.round(total / days / ROUND_TO) * ROUND_TO;
}
