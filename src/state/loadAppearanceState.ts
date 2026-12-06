import { loadAppearance } from '../data/loadAppearance';
import type { KeyValueStore } from '../storage/KeyValueStore';
import { showToast } from '../ui/Toast/showToast';
import { appearanceState } from './appearanceState';
import { errorMessage } from './errorMessage';

export async function loadAppearanceState(store: KeyValueStore): Promise<void> {
  try {
    appearanceState.set(await loadAppearance(store));
  } catch (error) {
    showToast(`Не удалось загрузить внешний вид: ${errorMessage(error)}`);
  }
}
