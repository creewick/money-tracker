import type { Trend } from './Trend';

export function bestPerSubject(trends: readonly Trend[]): Trend[] {
  const best = new Map<string, Trend>();
  for (const trend of trends) {
    const known = best.get(trend.categoryId);
    if (known === undefined || trend.impact > known.impact) best.set(trend.categoryId, trend);
  }
  return [...best.values()];
}
