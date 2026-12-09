import { fitsLimits } from './fitsLimits';
import type { Trend } from './Trend';
import { TRENDS } from './TRENDS';

export function limitTrends(sorted: readonly Trend[]): Trend[] {
  const add = (picked: Trend[], trend: Trend): Trend[] =>
    picked.length < TRENDS.maxShown && fitsLimits(picked, trend) ? [...picked, trend] : picked;
  return sorted.reduce(add, []);
}
