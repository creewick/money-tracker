import { median } from '../forecast/median';
import { UNSORTED_CATEGORY_IDS } from '../periods/UNSORTED_CATEGORY_IDS';
import type { BigPurchase } from './BigPurchase';
import { largestPurchase } from './largestPurchase';
import type { Purchase } from './Purchase';
import { TRENDS } from './TRENDS';

type Purchases = readonly Purchase[];
type Keys = ReadonlySet<string>;

export function findBigPurchase(month: Purchases, regular: Keys): BigPurchase | null {
  const pick = month.filter(
    (p) => !regular.has(p.record.merchantKey) && !UNSORTED_CATEGORY_IDS.has(p.categoryId),
  );
  const top = largestPurchase(pick);
  if (top === null || pick.length < TRENDS.bigMinPurchases || !standsOut(top, pick)) return null;
  return { purchase: top, share: top.amount / month.reduce((sum, p) => sum + p.amount, 0) };
}

function standsOut(top: Purchase, pick: Purchases): boolean {
  const typical = median(pick.map((p) => p.amount));
  return top.amount >= TRENDS.bigMinAmount && top.amount >= typical * TRENDS.bigTimesMedian;
}
