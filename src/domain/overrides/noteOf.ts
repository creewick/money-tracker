import type { StatementOperation } from '../statement/StatementOperation';

export function noteOf(operation: StatementOperation): string {
  return operation.userNote ?? operation.note;
}
