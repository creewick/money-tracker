import type { Category } from '../domain/categories/Category';
import { categoryLookup } from '../ui/categoryLookup';
import { useCategories } from './useCategories';

export function useCategoryOf(id: string): Category {
  return categoryLookup(useCategories())(id);
}
