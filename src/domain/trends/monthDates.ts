import { monthOf } from '../dates/monthOf';
import type { OperationRecord } from '../search/OperationRecord';

export function monthDates(records: readonly OperationRecord[], month: string): string[] {
  const dates = records.map((record) => record.operation.date);
  return dates.filter((date) => monthOf(date) === month).sort();
}
