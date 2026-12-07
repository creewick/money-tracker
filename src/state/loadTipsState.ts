import { loadClosedTips } from '../data/loadClosedTips';
import type { KeyValueStore } from '../storage/KeyValueStore';
import { showToast } from '../ui/Toast/showToast';
import { closedTipsState } from './closedTipsState';
import { errorMessage } from './errorMessage';

export async function loadTipsState(store: KeyValueStore): Promise<void> {
  try {
    closedTipsState.set(await loadClosedTips(store));
  } catch (error) {
    showToast(`Не удалось загрузить подсказки: ${errorMessage(error)}`);
  }
}
