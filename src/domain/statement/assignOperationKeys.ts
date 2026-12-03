import { operationKey } from './operationKey';
import type { StatementOperation } from './StatementOperation';
import type { UnkeyedOperation } from './UnkeyedOperation';

export function assignOperationKeys(operations: readonly UnkeyedOperation[]): StatementOperation[] {
  const seen = new Map<string, number>();
  return operations.map((operation) => {
    const index = nextOccurrence(seen, operationKey(operation, 0));
    return { ...operation, key: operationKey(operation, index) };
  });
}

function nextOccurrence(seen: Map<string, number>, base: string): number {
  const index = seen.get(base) ?? 0;
  seen.set(base, index + 1);
  return index;
}
