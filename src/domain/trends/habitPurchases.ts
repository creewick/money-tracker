import type { Purchase } from './Purchase';
import { HABIT_SKIPPED } from './TRENDS';

export function habitPurchases(
  purchases: readonly Purchase[],
  regular: ReadonlySet<string>,
): Purchase[] {
  return purchases.filter(
    (p) => !regular.has(p.record.merchantKey) && !HABIT_SKIPPED.has(p.categoryId),
  );
}
