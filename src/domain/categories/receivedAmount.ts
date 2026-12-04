import type { StatementOperation } from '../statement/StatementOperation';
import type { Category } from './Category';
import { operationKind } from './operationKind';

export function receivedAmount(
  operation: StatementOperation,
  categories: readonly Category[],
): number {
  return operationKind(operation, categories) === 'income' ? operation.amount : 0;
}
