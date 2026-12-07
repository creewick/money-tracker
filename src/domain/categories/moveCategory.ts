import type { IdMove } from '../ordering/IdMove';
import { moveId } from '../ordering/moveId';
import type { CategorySettings } from './CategorySettings';
import { effectiveCategories } from './effectiveCategories';

export function moveCategory(settings: CategorySettings, move: IdMove): CategorySettings {
  const ids = effectiveCategories(settings).map(({ id }) => id);
  return { ...settings, order: moveId(ids, move) };
}
