import { monthOf } from '../dates/monthOf';
import { previousMonth } from '../dates/previousMonth';
import type { StatementOperation } from '../statement/StatementOperation';

const MONTHS_BACK = 3;

export function historyMonths(operations: readonly StatementOperation[], today: string): string[] {
  const withData = new Set(operations.map((o) => monthOf(o.date)));
  const months: string[] = [];
  let month = monthOf(today);
  for (let step = 0; step < MONTHS_BACK; step++) {
    month = previousMonth(month);
    months.push(month);
  }
  return months.filter((m) => withData.has(m));
}
