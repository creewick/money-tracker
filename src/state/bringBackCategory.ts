import type { Category } from '../domain/categories/Category';
import { restoreCategory } from '../domain/categories/restoreCategory';
import { showToast } from '../ui/Toast/showToast';
import { updateCategorySettings } from './updateCategorySettings';

export function bringBackCategory(category: Category): void {
  updateCategorySettings((settings) => restoreCategory(settings, category.id));
  showToast(`Категория «${category.name}» возвращена`);
}
