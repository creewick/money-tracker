import type { Category } from '../domain/categories/Category';
import type { CategoryKind } from '../domain/categories/CategoryKind';
import { deletedBuiltinCategories } from '../domain/categories/deletedBuiltinCategories';
import { categorySettingsState } from './categorySettingsState';
import { useValueStore } from './useValueStore';

export function useDeletedBuiltinCategories(kind: CategoryKind): Category[] {
  return deletedBuiltinCategories(useValueStore(categorySettingsState), kind);
}
