import { monthOf } from '../../../domain/dates/monthOf';
import { budgetCardOperations } from '../../../domain/summary/budgetCardOperations';
import type { MonthTotals } from '../../../domain/summary/MonthTotals';
import { sumMonthTotals } from '../../../domain/summary/sumMonthTotals';
import type { SummaryInput } from './SummaryInput';

export function monthTotalsOf({ ledger, categories, today }: SummaryInput): MonthTotals {
  return sumMonthTotals(budgetCardOperations(ledger), categories, monthOf(today));
}
