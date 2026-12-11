import type { Category } from '../../domain/categories/Category';
import { useCategories } from '../../state/useCategories';

export function useExpenseCategories(): Category[] {
  return useCategories().filter((category) => category.kind === 'expense');
}
