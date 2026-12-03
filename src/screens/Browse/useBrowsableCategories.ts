import type { Category } from '../../domain/categories/Category';
import type { CategoryKind } from '../../domain/categories/CategoryKind';
import { SYSTEM_CATEGORY_IDS } from '../../domain/categories/SYSTEM_CATEGORY_IDS';
import { useCategories } from '../../state/useCategories';

export function useBrowsableCategories(kind: CategoryKind): Category[] {
  return useCategories().filter((c) => c.kind === kind && !SYSTEM_CATEGORY_IDS.has(c.id));
}
