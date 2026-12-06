import { collectTrends } from './collectTrends';
import { findBigPurchase } from './findBigPurchase';
import { findTrendsFrame } from './findTrendsFrame';
import { purchasesOf } from './purchasesOf';
import { sortTrends } from './sortTrends';
import type { TrendsData } from './TrendsData';
import type { TrendsInput } from './TrendsInput';

export function buildTrends(input: TrendsInput): TrendsData | null {
  const frame = findTrendsFrame(input.records, input.last);
  if (frame === null) return null;
  const purchases = purchasesOf(input.records, input.categories);
  const month = purchases.filter((p) => p.month === frame.month);
  const trends = sortTrends(collectTrends(purchases, frame, input.regularKeys));
  return { month: frame.month, big: findBigPurchase(month, input.regularKeys), trends };
}
