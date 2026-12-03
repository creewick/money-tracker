import type { OperationRecord } from './OperationRecord';

export function searchTotal(
  records: readonly OperationRecord[],
  isInternal: (categoryId: string) => boolean,
): number {
  return records
    .filter((r) => !isInternal(r.categoryId))
    .reduce((sum, r) => sum + r.operation.amount, 0);
}
