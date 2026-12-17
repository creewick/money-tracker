import type { Category } from '../categories/Category';
import { operationKind } from '../categories/operationKind';
import type { OperationRecord } from '../search/OperationRecord';
import type { Purchase } from './Purchase';
import { toPurchase } from './toPurchase';

export function totalExpenses(
  records: readonly OperationRecord[],
  categories: readonly Category[],
): Purchase[] {
  return records
    .filter((r) => operationKind(r.operation, categories) === 'expense')
    .map((r) => toPurchase(r, r.categoryId, -r.operation.amount));
}
