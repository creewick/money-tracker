import type { CategorySettings } from '../domain/categories/CategorySettings';
import type { KeyValueStore } from '../storage/KeyValueStore';
import { STORAGE_KEYS } from '../storage/STORAGE_KEYS';
import { writeJson } from '../storage/writeJson';

export async function saveCategorySettings(
  store: KeyValueStore,
  settings: CategorySettings,
): Promise<void> {
  await writeJson(store, STORAGE_KEYS.categories, settings);
}
