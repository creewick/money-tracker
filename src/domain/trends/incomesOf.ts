import type { Category } from '../categories/Category';
import { isShownInTrends } from '../categories/isShownInTrends';
import type { OperationRecord } from '../search/OperationRecord';
import type { Purchase } from './Purchase';
import { toPurchase } from './toPurchase';
import { TRENDS } from './TRENDS';

export function incomesOf(
  records: readonly OperationRecord[],
  categories: readonly Category[],
): Purchase[] {
  const shown = categories.filter((c) => c.kind === 'income' && isShownInTrends(c));
  const ids = new Set(shown.map((c) => c.id));
  const wanted = (r: OperationRecord): boolean => ids.has(r.categoryId) && r.operation.amount > 0;
  return records.filter(wanted).map((r) => toPurchase(r, TRENDS.income, r.operation.amount));
}
