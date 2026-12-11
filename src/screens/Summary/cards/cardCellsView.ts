import { monthOf } from '../../../domain/dates/monthOf';
import { budgetCardOperations } from '../../../domain/summary/budgetCardOperations';
import type { MonthTotals } from '../../../domain/summary/MonthTotals';
import { usualDailySpending } from '../../../domain/summary/usualDailySpending';
import type { IncomeExpenseView } from '../../IncomeExpense/IncomeExpenseView';
import type { SummaryInput } from './SummaryInput';

export function cardCellsView(
  input: SummaryInput,
  totals: MonthTotals,
  projection: MonthTotals | null,
): IncomeExpenseView {
  const { ledger, categories, today } = input;
  const operations = budgetCardOperations(ledger);
  const usualDaily = usualDailySpending(operations, categories, monthOf(today));
  return { totals, projection, today, current: true, usualDaily };
}
