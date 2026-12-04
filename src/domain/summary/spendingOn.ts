import type { Category } from '../categories/Category';
import { spentAmount } from '../categories/spentAmount';
import { roundMoney } from '../money/roundMoney';
import type { StatementOperation } from '../statement/StatementOperation';

export function spendingOn(
  operations: readonly StatementOperation[],
  categories: readonly Category[],
  date: string,
): number {
  const onDate = operations.filter((o) => o.date === date);
  return Math.max(0, roundMoney(onDate.reduce((sum, o) => sum + spentAmount(o, categories), 0)));
}
