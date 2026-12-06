import { loadSummaryLayout } from '../data/loadSummaryLayout';
import type { KeyValueStore } from '../storage/KeyValueStore';
import { showToast } from '../ui/Toast/showToast';
import { errorMessage } from './errorMessage';
import { summaryLayoutState } from './summaryLayoutState';

export async function loadSummaryLayoutState(store: KeyValueStore): Promise<void> {
  try {
    summaryLayoutState.set(await loadSummaryLayout(store));
  } catch (error) {
    showToast(`Не удалось загрузить настройки сводки: ${errorMessage(error)}`);
  }
}
