import type { Category } from '../../domain/categories/Category';
import { deleteCategory } from '../../domain/categories/deleteCategory';
import { updateCategorySettings } from '../../state/updateCategorySettings';
import { confirmAction } from '../../telegram/confirmAction';
import { showToast } from '../../ui/Toast/showToast';

export async function confirmAndDeleteCategory(
  category: Category,
  leave: () => void,
): Promise<void> {
  const question = `Удалить категорию «${category.name}»? Её операции станут «Без категории».`;
  if (!(await confirmAction(question))) return;
  leave();
  updateCategorySettings((settings) => deleteCategory(settings, category.id));
  showToast(`Категория «${category.name}» удалена`);
}
