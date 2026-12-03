import type { OperationRecord } from '../../domain/search/OperationRecord';
import { useOperationRecords } from '../../state/useOperationRecords';

export function useOperationRecord(
  accountId: string,
  operationKey: string,
): OperationRecord | undefined {
  return useOperationRecords().find(
    (r) => r.accountId === accountId && r.operation.key === operationKey,
  );
}
