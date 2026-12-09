import { UNSORTED_CATEGORY_IDS } from '../periods/UNSORTED_CATEGORY_IDS';
import type { Purchase } from './Purchase';

export function habitPurchases(
  purchases: readonly Purchase[],
  regular: ReadonlySet<string>,
): Purchase[] {
  return purchases.filter(
    (p) => !regular.has(p.record.merchantKey) && !UNSORTED_CATEGORY_IDS.has(p.categoryId),
  );
}
