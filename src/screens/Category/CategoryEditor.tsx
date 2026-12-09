import type { Category } from '../../domain/categories/Category';
import { CategoryFields } from './CategoryFields';
import { CategoryStyleAndActions } from './CategoryStyleAndActions';
import { DeleteCategoryButton } from './DeleteCategoryButton';
import { useCategoryUpdate } from './useCategoryUpdate';

export function CategoryEditor({ category }: { category: Category }): React.JSX.Element {
  const update = useCategoryUpdate(category);
  return (
    <>
      <CategoryFields category={category} update={update} />
      <CategoryStyleAndActions category={category} update={update} />
      <DeleteCategoryButton category={category} />
    </>
  );
}
