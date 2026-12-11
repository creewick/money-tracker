import type { SavingsPoint } from './SavingsPoint';

export function latestSaving(
  months: readonly string[],
  ends: readonly (number | null)[],
): SavingsPoint | null {
  const index = ends.findLastIndex((value) => value !== null);
  const month = months[index];
  const value = ends[index];
  if (month === undefined || value === undefined || value === null) return null;
  return { month, value };
}
