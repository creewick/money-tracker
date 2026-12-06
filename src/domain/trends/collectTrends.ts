import { habitTrends } from './habitTrends';
import type { Purchase } from './Purchase';
import { spendingTrends } from './spendingTrends';
import type { Trend } from './Trend';
import type { TrendsFrame } from './TrendsFrame';

export function collectTrends(
  purchases: readonly Purchase[],
  frame: TrendsFrame,
  regular: ReadonlySet<string>,
): Trend[] {
  return [...spendingTrends(purchases, frame), ...habitTrends(purchases, frame, regular)];
}
