import type { Category } from '../categories/Category';
import { dateParts } from '../dates/dateParts';
import { monthOf } from '../dates/monthOf';
import type { OperationRecord } from '../search/OperationRecord';
import type { Purchase } from './Purchase';

export function purchasesOf(
  records: readonly OperationRecord[],
  categories: readonly Category[],
): Purchase[] {
  const expense = new Set(categories.filter((c) => c.kind === 'expense').map((c) => c.id));
  return records
    .filter((record) => expense.has(record.categoryId) && record.operation.amount < 0)
    .map((record) => toPurchase(record));
}

function toPurchase(record: OperationRecord): Purchase {
  const { date, amount } = record.operation;
  const { categoryId } = record;
  return { record, month: monthOf(date), day: dateParts(date).day, categoryId, amount: -amount };
}
