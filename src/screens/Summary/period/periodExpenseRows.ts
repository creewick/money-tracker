import type { Category } from '../../../domain/categories/Category';
import type { Period } from '../../../domain/period/Period';
import type { StatementOperation } from '../../../domain/statement/StatementOperation';
import type { CategoryAmount } from '../../../domain/summary/CategoryAmount';
import { sumCategoryExpenses } from '../../../domain/summary/sumCategoryExpenses';
import { sumYearCategories } from '../../../domain/year/sumYearCategories';

type Source = { operations: readonly StatementOperation[]; categories: readonly Category[] };

export function periodExpenseRows(
  { operations, categories }: Source,
  period: Period,
): CategoryAmount[] {
  if (period.kind === 'month')
    return sumCategoryExpenses({ operations, categories, month: period.id });
  return sumYearCategories({ operations, categories, year: period.id, flow: 'expense' });
}
