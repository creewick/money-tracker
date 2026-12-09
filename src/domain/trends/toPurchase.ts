import { dateParts } from '../dates/dateParts';
import { monthOf } from '../dates/monthOf';
import type { OperationRecord } from '../search/OperationRecord';
import type { Purchase } from './Purchase';

export function toPurchase(record: OperationRecord, categoryId: string, amount: number): Purchase {
  const { date } = record.operation;
  return { record, month: monthOf(date), day: dateParts(date).day, categoryId, amount };
}
