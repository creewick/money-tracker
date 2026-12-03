import type { Category } from './Category';
import { UNCATEGORIZED } from './UNCATEGORIZED';

export function resolveCategoryId(id: string, categories: readonly Category[]): string {
  return categories.some((category) => category.id === id) ? id : UNCATEGORIZED;
}
