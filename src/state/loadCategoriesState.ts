import { loadCategorySettings } from '../data/loadCategorySettings';
import type { KeyValueStore } from '../storage/KeyValueStore';
import { showToast } from '../ui/Toast/showToast';
import { categorySettingsState } from './categorySettingsState';
import { errorMessage } from './errorMessage';

export async function loadCategoriesState(store: KeyValueStore): Promise<void> {
  try {
    categorySettingsState.set(await loadCategorySettings(store));
  } catch (error) {
    showToast(`Не удалось загрузить категории: ${errorMessage(error)}`);
  }
}
