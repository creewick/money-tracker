import type { Trend } from './Trend';
import { TRENDS } from './TRENDS';

export function trendImpact({ categoryId, current, usual }: Trend): number {
  return categoryId === TRENDS.total ? Infinity : Math.abs(current - usual);
}
