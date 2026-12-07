import { sortByIds } from '../ordering/sortByIds';
import { BUILTIN_CATEGORIES } from './BUILTIN_CATEGORIES';
import type { Category } from './Category';
import type { CategorySettings } from './CategorySettings';

export function effectiveCategories(settings: CategorySettings): Category[] {
  const builtin = BUILTIN_CATEGORIES.filter((c) => !settings.deleted.includes(c.id));
  const edited = builtin.map((c): Category => ({ ...c, ...settings.edits[c.id] }));
  return sortByIds([...edited, ...settings.created], settings.order ?? []);
}
