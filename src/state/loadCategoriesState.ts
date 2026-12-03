import { storage } from '../app/storage';
import { loadCategorySettings } from '../data/loadCategorySettings';
import { showToast } from '../ui/Toast/showToast';
import { categorySettingsState } from './categorySettingsState';
import { errorMessage } from './errorMessage';

export async function loadCategoriesState(): Promise<void> {
  try {
    categorySettingsState.set(await loadCategorySettings(storage));
  } catch (error) {
    showToast(`Не удалось загрузить категории: ${errorMessage(error)}`);
  }
}
