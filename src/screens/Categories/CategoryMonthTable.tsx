import { formatMonthName } from '../../domain/format/formatMonthName';
import { Placeholder } from '../../ui/Placeholder/Placeholder';
import type { CategoriesData } from './CategoriesData';
import { CategoryAmountTable } from './CategoryAmountTable';
import { monthRows } from './monthRows';
import { useCategorySearch } from './useCategorySearch';

type Props = { data: CategoriesData; month: string };

export function CategoryMonthTable({ data, month }: Props): React.JSX.Element {
  const rows = monthRows(data, month);
  const onOpen = useCategorySearch(month);
  if (rows.length === 0) return <Placeholder text="Расходов нет" />;
  const title = formatMonthName(month);
  return <CategoryAmountTable rows={rows} categories={data.categories} {...{ title, onOpen }} />;
}
