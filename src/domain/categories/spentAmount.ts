import type { StatementOperation } from '../statement/StatementOperation';
import type { Category } from './Category';
import { operationKind } from './operationKind';

export function spentAmount(
  operation: StatementOperation,
  categories: readonly Category[],
): number {
  return operationKind(operation, categories) === 'expense' ? -operation.amount : 0;
}
