import type { Category } from '../../domain/categories/Category';
import { useCategoryLookup } from '../Balance/useCategoryLookup';
import type { MonthsViewProps } from './MonthsViewProps';
import { monthTableOf, type MonthTable } from './monthTableOf';
import { useMonthColumnWidth } from './useMonthColumnWidth';
import { useOpenMonthCategory } from './useOpenMonthCategory';
import { usePageData } from './usePageData';

type Result = MonthTable & {
  width: number;
  onOpen: (category: Category) => void;
  categoryOf: (id: string) => Category | undefined;
};

export function useMonthTable(view: MonthsViewProps): Result {
  const table = monthTableOf(usePageData(view), view.kind);
  const width = useMonthColumnWidth(table.rows);
  const onOpen = useOpenMonthCategory(table.month);
  const categoryOf = useCategoryLookup();
  return { ...table, width, onOpen, categoryOf };
}
