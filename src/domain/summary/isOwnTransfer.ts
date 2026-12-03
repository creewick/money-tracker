import type { StatementOperation } from '../statement/StatementOperation';

export function isOwnTransfer(operation: StatementOperation): boolean {
  return operation.type === 'own_in' || operation.type === 'own_out';
}
