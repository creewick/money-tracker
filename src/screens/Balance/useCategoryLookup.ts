import { useMemo } from 'react';
import type { Category } from '../../domain/categories/Category';
import { useCategories } from '../../state/useCategories';

export function useCategoryLookup(): (id: string) => Category | undefined {
  const categories = useCategories();
  return useMemo(() => {
    const byId = new Map(categories.map((category) => [category.id, category]));
    return (id) => byId.get(id);
  }, [categories]);
}
