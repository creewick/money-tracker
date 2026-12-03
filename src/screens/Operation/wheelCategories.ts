import type { Category } from '../../domain/categories/Category';
import { categoryLookup } from '../../ui/categoryLookup';

type WheelCategories = { ids: string[]; nameOf: (id: string) => string };

export function wheelCategories(
  categories: readonly Category[],
  currentId: string,
): WheelCategories {
  const lookup = categoryLookup(categories);
  const kind = lookup(currentId).kind;
  const first = (c: Category): number => Number(c.kind === kind);
  const ordered = [...categories].sort((a, b) => first(b) - first(a));
  return { ids: ordered.map((c) => c.id), nameOf: (id) => lookup(id).name };
}
