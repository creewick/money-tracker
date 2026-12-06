import { monthOf } from '../../domain/dates/monthOf';
import { budgetCardOperations } from '../../domain/summary/budgetCardOperations';
import { usualDailySpending } from '../../domain/summary/usualDailySpending';
import { monthProjectionOf } from '../Summary/cards/monthProjectionOf';
import { monthTotalsOf } from '../Summary/cards/monthTotalsOf';
import { useSummaryInput } from '../Summary/useSummaryInput';
import type { IncomeExpenseView } from './IncomeExpenseView';

export function useIncomeExpense(): IncomeExpenseView | null {
  const input = useSummaryInput();
  if (input === null || input.ledger.accounts.length === 0) return null;
  const { ledger, categories, today } = input;
  const totals = monthTotalsOf(input);
  const usualDaily = usualDailySpending(budgetCardOperations(ledger), categories, monthOf(today));
  return { totals, projection: monthProjectionOf(input, totals), today, usualDaily };
}
