import type { CategoryAmount } from '../../domain/summary/CategoryAmount';
import { monthCategoryExpenses } from '../Summary/cards/monthCategoryExpenses';
import type { SummaryInput } from '../Summary/cards/SummaryInput';
import { useSummaryInput } from '../Summary/useSummaryInput';

type CategoryRows = { input: SummaryInput; rows: CategoryAmount[] };

export function useCategoryRows(): CategoryRows | null {
  const input = useSummaryInput();
  if (input === null) return null;
  const rows = monthCategoryExpenses(input);
  return rows.length === 0 ? null : { input, rows };
}
