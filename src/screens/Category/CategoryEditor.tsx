import type { Category } from '../../domain/categories/Category';
import { CategoryAppearance } from './CategoryAppearance';
import { CategoryFields } from './CategoryFields';
import { DeleteCategoryButton } from './DeleteCategoryButton';
import { useCategoryUpdate } from './useCategoryUpdate';

export function CategoryEditor({ category }: { category: Category }): React.JSX.Element {
  const update = useCategoryUpdate(category);
  return (
    <>
      <CategoryFields category={category} update={update} />
      <CategoryAppearance category={category} update={update} />
      <DeleteCategoryButton category={category} />
    </>
  );
}
