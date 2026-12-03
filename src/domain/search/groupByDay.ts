import type { DayGroup } from './DayGroup';
import type { OperationRecord } from './OperationRecord';

export function groupByDay(records: readonly OperationRecord[]): DayGroup[] {
  const groups: DayGroup[] = [];
  for (const record of records) {
    const last = groups.at(-1);
    if (last?.date === record.operation.date) last.records.push(record);
    else groups.push({ date: record.operation.date, records: [record] });
  }
  return groups;
}
