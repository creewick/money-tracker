import { storage } from '../app/storage';
import { saveCategorySettings } from '../data/saveCategorySettings';
import type { CategorySettings } from '../domain/categories/CategorySettings';
import { categoriesSaveQueue } from './categoriesSaveQueue';
import { categorySettingsState } from './categorySettingsState';

export function updateCategorySettings(
  change: (settings: CategorySettings) => CategorySettings,
): void {
  const settings = change(categorySettingsState.get());
  categorySettingsState.set(settings);
  categoriesSaveQueue.push(() => saveCategorySettings(storage, settings));
}
