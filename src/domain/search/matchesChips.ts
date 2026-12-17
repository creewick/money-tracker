import type { OperationRecord } from './OperationRecord';
import type { PeriodSearchChip } from './PeriodSearchChip';
import { recordId } from './recordId';
import type { SearchChip } from './SearchChip';

export function matchesChips(record: OperationRecord, chips: readonly SearchChip[]): boolean {
  return (['category', 'account', 'merchant', 'period'] as const).every((kind) => {
    const ofKind = chips.filter((chip) => chip.kind === kind);
    return ofKind.length === 0 || ofKind.some((chip) => matchesChip(record, chip));
  });
}

function matchesChip(record: OperationRecord, chip: SearchChip): boolean {
  if (chip.kind === 'category') return record.categoryId === chip.id;
  if (chip.kind === 'account') return record.accountId === chip.id;
  if (chip.kind === 'merchant') return record.merchantKey === chip.id;
  return matchesPeriod(record, chip);
}

function matchesPeriod(record: OperationRecord, { from, to, records }: PeriodSearchChip): boolean {
  const { date } = record.operation;
  return date >= from && date <= to && (records?.includes(recordId(record)) ?? true);
}
