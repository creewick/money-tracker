import { sumYearCategories } from '../../domain/year/sumYearCategories';
import type { YearFlow } from '../../domain/year/YearFlow';
import { Placeholder } from '../../ui/Placeholder/Placeholder';
import { CategoryAmountTable } from '../Categories/CategoryAmountTable';
import type { YearData } from '../Year/YearData';
import { useYearCategorySearch } from './useYearCategorySearch';

type Props = { data: YearData; flow: YearFlow };

export function YearCategoryTable({ data, flow }: Props): React.JSX.Element {
  const rows = sumYearCategories({ ...data, flow });
  const onOpen = useYearCategorySearch(data, flow);
  if (rows.length === 0) return <Placeholder text="Операций нет" />;
  const { categories, year } = data;
  return <CategoryAmountTable rows={rows} categories={categories} title={year} onOpen={onOpen} />;
}
