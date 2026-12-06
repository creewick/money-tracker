import type { Trend } from './Trend';

export function sortTrends(trends: readonly Trend[]): Trend[] {
  const steadyLast = (a: Trend, b: Trend): number => Number(a.steady) - Number(b.steady);
  const bySize = (a: Trend, b: Trend): number => Math.abs(b.change) - Math.abs(a.change);
  return [...trends].sort((a, b) => steadyLast(a, b) || bySize(a, b));
}
