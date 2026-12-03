import { monthOf } from '../dates/monthOf';
import type { StatementOperation } from '../statement/StatementOperation';

export function operationMonths(
  operations: readonly StatementOperation[],
  today: string,
): string[] {
  const months = new Set(operations.map((o) => monthOf(o.date)));
  months.add(monthOf(today));
  return [...months].sort();
}
