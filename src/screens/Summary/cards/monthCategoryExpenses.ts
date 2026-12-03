import { monthOf } from '../../../domain/dates/monthOf';
import type { CategoryAmount } from '../../../domain/summary/CategoryAmount';
import { budgetCardOperations } from '../../../domain/summary/budgetCardOperations';
import { sumCategoryExpenses } from '../../../domain/summary/sumCategoryExpenses';
import type { SummaryInput } from './SummaryInput';

export function monthCategoryExpenses({
  ledger,
  categories,
  today,
}: SummaryInput): CategoryAmount[] {
  const operations = budgetCardOperations(ledger);
  return sumCategoryExpenses({ operations, categories, month: monthOf(today) });
}
