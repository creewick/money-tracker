import type { CategorySettings } from '../domain/categories/CategorySettings';
import { EMPTY_CATEGORY_SETTINGS } from '../domain/categories/EMPTY_CATEGORY_SETTINGS';
import type { KeyValueStore } from '../storage/KeyValueStore';
import { readJson } from '../storage/readJson';
import { categorySettingsSchema } from '../storage/schemas/categorySettingsSchema';
import { STORAGE_KEYS } from '../storage/STORAGE_KEYS';

export async function loadCategorySettings(store: KeyValueStore): Promise<CategorySettings> {
  const stored = await readJson(store, STORAGE_KEYS.categories, categorySettingsSchema);
  return stored ?? EMPTY_CATEGORY_SETTINGS;
}
