import { useCategories } from '../../state/useCategories';
import { Page } from '../../ui/Page/Page';
import { Placeholder } from '../../ui/Placeholder/Placeholder';
import { CategoryEditor } from './CategoryEditor';

export function CategoryScreen({ categoryId }: { categoryId: string }): React.JSX.Element {
  const category = useCategories().find((c) => c.id === categoryId);
  if (category === undefined)
    return <Page title="Категория">{<Placeholder text="Категория не найдена" />}</Page>;
  return <Page title={category.name}>{<CategoryEditor category={category} />}</Page>;
}
