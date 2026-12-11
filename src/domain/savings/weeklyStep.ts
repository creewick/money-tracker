export function weeklyStep(past: readonly (number | null)[]): number {
  const first = past.findIndex((value) => value !== null);
  const span = past.length - 1 - first;
  const growth = (past.at(-1) ?? 0) - (past[first] ?? 0);
  return first < 0 || span < 1 ? 0 : growth / span;
}
