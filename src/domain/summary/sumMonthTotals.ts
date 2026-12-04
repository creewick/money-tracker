import type { Category } from '../categories/Category';
import { receivedAmount } from '../categories/receivedAmount';
import { spentAmount } from '../categories/spentAmount';
import { monthOf } from '../dates/monthOf';
import { roundMoney } from '../money/roundMoney';
import type { StatementOperation } from '../statement/StatementOperation';
import type { MonthTotals } from './MonthTotals';

export function sumMonthTotals(
  operations: readonly StatementOperation[],
  categories: readonly Category[],
  month: string,
): MonthTotals {
  const inMonth = operations.filter((o) => monthOf(o.date) === month);
  const income = inMonth.reduce((sum, o) => sum + receivedAmount(o, categories), 0);
  const expenses = inMonth.reduce((sum, o) => sum + spentAmount(o, categories), 0);
  return { income: roundMoney(income), expenses: roundMoney(expenses) };
}
