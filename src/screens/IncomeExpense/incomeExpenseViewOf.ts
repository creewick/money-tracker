import { sumMonthTotals } from '../../domain/summary/sumMonthTotals';
import { usualDailySpending } from '../../domain/summary/usualDailySpending';
import { monthProjectionOf } from '../Summary/cards/monthProjectionOf';
import type { IncomeExpenseData } from './IncomeExpenseData';
import type { IncomeExpenseView } from './IncomeExpenseView';
import { monthClock } from './monthClock';

export function incomeExpenseViewOf(data: IncomeExpenseData, month: string): IncomeExpenseView {
  const { input, operations } = data;
  const { categories } = input;
  const totals = sumMonthTotals(operations, categories, month);
  const { current, asOf } = monthClock(month, input.today);
  const projection = current ? monthProjectionOf(input, totals) : null;
  const usualDaily = usualDailySpending(operations, categories, month);
  return { totals, projection, today: asOf, current, usualDaily };
}
