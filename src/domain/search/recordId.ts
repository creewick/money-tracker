import type { OperationRecord } from './OperationRecord';

export function recordId({ accountId, operation }: OperationRecord): string {
  return `${accountId}|${operation.key}`;
}
