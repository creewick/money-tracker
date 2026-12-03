import type { Category } from '../../domain/categories/Category';
import { SYSTEM_CATEGORY_IDS } from '../../domain/categories/SYSTEM_CATEGORY_IDS';
import { DangerButton } from '../../ui/DangerButton/DangerButton';
import { useDeleteCategory } from './useDeleteCategory';

export function DeleteCategoryButton({
  category,
}: {
  category: Category;
}): React.JSX.Element | null {
  const remove = useDeleteCategory(category);
  if (SYSTEM_CATEGORY_IDS.has(category.id)) return null;
  return <DangerButton title="Удалить категорию" onClick={remove} />;
}
