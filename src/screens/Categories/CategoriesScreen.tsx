import { Page } from '../../ui/Page/Page';
import { Placeholder } from '../../ui/Placeholder/Placeholder';
import { CategoriesMonths } from './CategoriesMonths';
import { useCategoriesData } from './useCategoriesData';

export function CategoriesScreen(): React.JSX.Element {
  const data = useCategoriesData();
  if (data !== null) return <CategoriesMonths data={data} />;
  return <Page title="Категории">{<Placeholder text="Выписок пока нет" />}</Page>;
}
