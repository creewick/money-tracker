import { categoryOf } from '../categories/categoryOf';
import type { StatementOperation } from '../statement/StatementOperation';
import type { DateSpan } from './DateSpan';
import type { SpendingInput } from './SpendingInput';

export function spendingBetween(input: SpendingInput, span: DateSpan): Map<string, number> {
  const expenseIds = new Set(input.categories.filter((c) => c.kind === 'expense').map((c) => c.id));
  const totals = new Map<string, number>();
  input.operations
    .filter((o) => o.amount < 0 && o.date >= span.from && o.date <= span.to)
    .forEach((o) => {
      addSpent(totals, categoryOf(o, input.categories), o);
    });
  return new Map([...totals].filter(([id]) => expenseIds.has(id)));
}

function addSpent(totals: Map<string, number>, id: string, operation: StatementOperation): void {
  totals.set(id, (totals.get(id) ?? 0) - operation.amount);
}
