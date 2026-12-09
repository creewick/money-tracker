import { loadMerchantSettings } from '../data/loadMerchantSettings';
import type { KeyValueStore } from '../storage/KeyValueStore';
import { showToast } from '../ui/Toast/showToast';
import { errorMessage } from './errorMessage';
import { merchantSettingsState } from './merchantSettingsState';

export async function loadMerchantsState(store: KeyValueStore): Promise<void> {
  try {
    merchantSettingsState.set(await loadMerchantSettings(store));
  } catch (error) {
    showToast(`Не удалось загрузить продавцов: ${errorMessage(error)}`);
  }
}
