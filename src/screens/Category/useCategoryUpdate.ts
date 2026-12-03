import type { Category } from '../../domain/categories/Category';
import type { CategoryEdit } from '../../domain/categories/CategoryEdit';
import { editCategory } from '../../domain/categories/editCategory';
import { updateCategorySettings } from '../../state/updateCategorySettings';

export function useCategoryUpdate(category: Category): (edit: CategoryEdit) => void {
  return (edit) => {
    updateCategorySettings((settings) => editCategory(settings, category.id, edit));
  };
}
