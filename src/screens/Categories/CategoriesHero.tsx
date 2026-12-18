import type { CategoriesData } from './CategoriesData';
import { CategoryTotalHero } from './CategoryTotalHero';
import { monthRows } from './monthRows';

type Props = { data: CategoriesData; month: string };

export function CategoriesHero({ data, month }: Props): React.JSX.Element {
  return <CategoryTotalHero rows={monthRows(data, month)} categories={data.categories} />;
}
