import { median } from '../forecast/median';
import type { BigPurchase } from './BigPurchase';
import { bigCandidates } from './bigCandidates';
import { largestPurchase } from './largestPurchase';
import { monthExpenses } from './monthExpenses';
import type { Purchase } from './Purchase';
import { TRENDS } from './TRENDS';
import type { TrendSources } from './TrendSources';

export function findBigPurchase(sources: TrendSources): BigPurchase | null {
  const pick = bigCandidates(sources);
  const top = largestPurchase(pick);
  const { operations, categories, frame } = sources;
  const expenses = monthExpenses(operations, categories, frame.month);
  if (top === null || pick.length < TRENDS.bigMinPurchases || !standsOut(top, pick)) return null;
  return expenses > 0 ? { purchase: top, share: Math.min(1, top.amount / expenses) } : null;
}

function standsOut(top: Purchase, pick: readonly Purchase[]): boolean {
  const typical = median(pick.map((p) => p.amount));
  return top.amount >= TRENDS.bigMinAmount && top.amount >= typical * TRENDS.bigTimesMedian;
}
