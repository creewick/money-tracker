import { Page } from '../../ui/Page/Page';
import type { YearData } from '../Year/YearData';
import { YearCategoriesHero } from './YearCategoriesHero';
import { YearCategoryTable } from './YearCategoryTable';

export function YearCategoriesPage({ data }: { data: YearData }): React.JSX.Element {
  return (
    <Page title="Категории" aside={<YearCategoriesHero data={data} />}>
      <YearCategoryTable data={data} flow="expense" />
    </Page>
  );
}
