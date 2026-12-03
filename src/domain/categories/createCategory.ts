import type { Category } from './Category';
import type { CategoryKind } from './CategoryKind';
import type { CategorySettings } from './CategorySettings';

const NEW_CATEGORY = {
  name: 'Новая категория',
  color: 'blue',
  icon: 'shapes',
  required: false,
  builtin: false,
} as const;

type Draft = { kind: CategoryKind; id: string };
type Created = [CategorySettings, Category];

export function createCategory(settings: CategorySettings, { kind, id }: Draft): Created {
  const category: Category = { ...NEW_CATEGORY, kind, id };
  return [{ ...settings, created: [...settings.created, category] }, category];
}
