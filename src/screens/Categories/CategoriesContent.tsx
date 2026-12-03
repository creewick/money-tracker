import { Placeholder } from '../../ui/Placeholder/Placeholder';
import { CategoriesMonths } from './CategoriesMonths';
import { useCategoriesData } from './useCategoriesData';

export function CategoriesContent(): React.JSX.Element {
  const data = useCategoriesData();
  if (data === null) return <Placeholder text="Выписок пока нет" />;
  return <CategoriesMonths data={data} />;
}
