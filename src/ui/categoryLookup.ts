import type { Category } from '../domain/categories/Category';

const FALLBACK: Category = {
  id: 'none',
  name: 'Без категории',
  kind: 'expense',
  color: 'gray',
  icon: 'circle-help',
  required: false,
  builtin: true,
};

export function categoryLookup(categories: readonly Category[]): (id: string) => Category {
  const byId = new Map(categories.map((category) => [category.id, category]));
  return (id) => byId.get(id) ?? FALLBACK;
}
