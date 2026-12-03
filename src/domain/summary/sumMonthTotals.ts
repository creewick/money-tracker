import { monthOf } from '../dates/monthOf';
import { roundMoney } from '../money/roundMoney';
import type { StatementOperation } from '../statement/StatementOperation';
import { isOwnTransfer } from './isOwnTransfer';
import type { MonthTotals } from './MonthTotals';

export function sumMonthTotals(
  operations: readonly StatementOperation[],
  month: string,
): MonthTotals {
  const counted = operations.filter((o) => monthOf(o.date) === month && !isOwnTransfer(o));
  const income = counted.filter((o) => o.amount > 0).reduce((sum, o) => sum + o.amount, 0);
  const expenses = counted.filter((o) => o.amount < 0).reduce((sum, o) => sum - o.amount, 0);
  return { income: roundMoney(income), expenses: roundMoney(expenses) };
}
