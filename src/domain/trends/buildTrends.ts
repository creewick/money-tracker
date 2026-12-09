import { collectTrends } from './collectTrends';
import { findBigPurchase } from './findBigPurchase';
import { findTrendsFrame } from './findTrendsFrame';
import { incomesOf } from './incomesOf';
import { merchantParents } from './merchantParents';
import { purchasesOf } from './purchasesOf';
import { rankTrends } from './rankTrends';
import type { TrendsData } from './TrendsData';
import type { TrendsInput } from './TrendsInput';

export function buildTrends(input: TrendsInput): TrendsData | null {
  const frame = findTrendsFrame(input.records, input.last);
  if (frame === null) return null;
  const purchases = purchasesOf(input.records, input.categories, input.hiddenMerchants);
  const incomes = incomesOf(input.records, input.categories);
  const month = purchases.filter((p) => p.month === frame.month);
  const all = collectTrends({ purchases, incomes, frame, regular: input.regularKeys });
  const trends = rankTrends(all, merchantParents(purchases));
  return { month: frame.month, big: findBigPurchase(month, input.regularKeys), trends, all };
}
