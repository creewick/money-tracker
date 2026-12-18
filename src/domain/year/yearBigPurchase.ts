import type { Category } from '../categories/Category';
import { yearOf } from '../dates/yearOf';
import { UNSORTED_CATEGORY_IDS } from '../periods/UNSORTED_CATEGORY_IDS';
import type { OperationRecord } from '../search/OperationRecord';
import type { BigPurchase } from '../trends/BigPurchase';
import { largestPurchase } from '../trends/largestPurchase';
import type { Purchase } from '../trends/Purchase';
import { purchasesOf } from '../trends/purchasesOf';

type Input = { records: readonly OperationRecord[]; categories: readonly Category[]; year: string };

export function yearBigPurchase({ records, categories, year }: Input): BigPurchase | null {
  const inYear = (p: Purchase): boolean => yearOf(p.record.operation.date) === year;
  const purchases = purchasesOf(records, categories, new Set()).filter(inYear);
  const top = largestPurchase(purchases.filter((p) => !UNSORTED_CATEGORY_IDS.has(p.categoryId)));
  const total = purchases.reduce((sum, p) => sum + p.amount, 0);
  return top === null || total <= 0
    ? null
    : { purchase: top, share: Math.min(1, top.amount / total) };
}
