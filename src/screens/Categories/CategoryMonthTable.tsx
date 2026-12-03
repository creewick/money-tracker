import { Placeholder } from '../../ui/Placeholder/Placeholder';
import type { CategoriesData } from './CategoriesData';
import { CategoryAmountTable } from './CategoryAmountTable';
import { monthRows } from './monthRows';

type Props = { data: CategoriesData; month: string };

export function CategoryMonthTable({ data, month }: Props): React.JSX.Element {
  const rows = monthRows(data, month);
  if (rows.length === 0) return <Placeholder text="Расходов нет" />;
  return <CategoryAmountTable rows={rows} categories={data.categories} month={month} />;
}
