import type { Category } from '../categories/Category';
import type { OperationRecord } from '../search/OperationRecord';
import { expenseIds } from './expenseIds';
import type { Purchase } from './Purchase';
import { toPurchase } from './toPurchase';

export function purchasesOf(
  records: readonly OperationRecord[],
  categories: readonly Category[],
  hidden: ReadonlySet<string>,
): Purchase[] {
  const ids = expenseIds(categories);
  const wanted = (r: OperationRecord): boolean =>
    ids.has(r.categoryId) && r.operation.amount < 0 && !hidden.has(r.merchantKey);
  return records.filter(wanted).map((r) => toPurchase(r, r.categoryId, -r.operation.amount));
}
