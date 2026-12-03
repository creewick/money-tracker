import { BUILTIN_CATEGORIES } from './BUILTIN_CATEGORIES';
import type { Category } from './Category';
import type { CategoryKind } from './CategoryKind';
import type { CategorySettings } from './CategorySettings';

export function deletedBuiltinCategories(
  settings: CategorySettings,
  kind: CategoryKind,
): Category[] {
  const deleted = BUILTIN_CATEGORIES.filter(
    (c) => c.kind === kind && settings.deleted.includes(c.id),
  );
  return deleted.map((c): Category => ({ ...c, ...settings.edits[c.id] }));
}
