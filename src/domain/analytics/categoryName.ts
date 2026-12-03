import type { Category } from '../categories/Category';

export function categoryName(categories: readonly Category[], id: string): string {
  return categories.find((c) => c.id === id)?.name ?? id;
}
