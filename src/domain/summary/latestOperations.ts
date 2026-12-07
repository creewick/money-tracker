import type { StatementOperation } from '../statement/StatementOperation';

export function latestOperations(
  operations: readonly StatementOperation[],
  count: number,
): StatementOperation[] {
  return [...operations].sort((a, b) => b.date.localeCompare(a.date)).slice(0, count);
}
