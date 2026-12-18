import { sumYearCategories } from '../../domain/year/sumYearCategories';
import { CategoryTotalHero } from '../Categories/CategoryTotalHero';
import type { YearData } from '../Year/YearData';

export function YearCategoriesHero({ data }: { data: YearData }): React.JSX.Element {
  const rows = sumYearCategories({ ...data, flow: 'expense' });
  return <CategoryTotalHero rows={rows} categories={data.categories} />;
}
