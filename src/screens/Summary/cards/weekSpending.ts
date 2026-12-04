import { weekDates } from '../../../domain/dates/weekDates';
import { budgetCardOperations } from '../../../domain/summary/budgetCardOperations';
import { spendingOn } from '../../../domain/summary/spendingOn';
import type { SummaryInput } from './SummaryInput';

export function weekSpending({ ledger, categories, today }: SummaryInput): number[] {
  const operations = budgetCardOperations(ledger);
  return weekDates(today).map((date) => spendingOn(operations, categories, date));
}
