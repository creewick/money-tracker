import { loadFoodSettings } from '../data/loadFoodSettings';
import type { KeyValueStore } from '../storage/KeyValueStore';
import { showToast } from '../ui/Toast/showToast';
import { errorMessage } from './errorMessage';
import { foodSettingsState } from './foodSettingsState';

export async function loadFoodState(store: KeyValueStore): Promise<void> {
  try {
    foodSettingsState.set(await loadFoodSettings(store));
  } catch (error) {
    showToast(`Не удалось загрузить настройки питания: ${errorMessage(error)}`);
  }
}
